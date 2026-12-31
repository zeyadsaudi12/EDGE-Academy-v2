const fs = require('fs');
const path = require('path');
const parse5 = require('parse5');
const styleToObject = require('style-to-object');
const esbuild = require('esbuild');
const React = require('react');
const { renderToString } = require('react-dom/server');
const registry = require('../config/page-registry.json');
const root = path.resolve(__dirname, '..');
const temp = path.join(root, '.react-build');
const output = path.join(temp, 'output');
const published = path.join(root, 'public/react');
for (const dir of [temp, output]) {
    fs.rmSync(dir, { recursive: true, force: true });
    fs.mkdirSync(dir, { recursive: true });
}
for (const dir of ['pages', 'entries', 'ssr']) fs.mkdirSync(path.join(temp, dir), { recursive: true });
for (const dir of ['pages', 'assets']) fs.mkdirSync(path.join(output, dir), { recursive: true });
const names = {
    class: 'className', for: 'htmlFor', tabindex: 'tabIndex', readonly: 'readOnly',
    maxlength: 'maxLength', minlength: 'minLength', colspan: 'colSpan', rowspan: 'rowSpan',
    autocomplete: 'autoComplete', autofocus: 'autoFocus', srcset: 'srcSet', crossorigin: 'crossOrigin',
    spellcheck: 'spellCheck', contenteditable: 'contentEditable', allowfullscreen: 'allowFullScreen',
    frameborder: 'frameBorder', enctype: 'encType', inputmode: 'inputMode', datetime: 'dateTime',
    playsinline: 'playsInline', disablepictureinpicture: 'disablePictureInPicture',
    disableremoteplayback: 'disableRemotePlayback', controlslist: 'controlsList', xwebkitairplay: 'xwebkitairplay',
    'accept-charset': 'acceptCharset', 'http-equiv': 'httpEquiv'
};
const booleans = new Set(['disabled','checked','selected','multiple','required','readonly','autofocus','hidden','controls','autoplay','loop','muted','open','novalidate','formnovalidate','allowfullscreen','reversed','download']);
const eventNames = { onclick:'onClick', onchange:'onChange', oninput:'onInput', onerror:'onError', onkeydown:'onKeyDown', onmouseout:'onMouseOut', onmouseover:'onMouseOver', onreset:'onReset', onsubmit:'onSubmit' };
const camel = s => s.replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, c) => c.toUpperCase());
function props(node) {
    const result = [];
    for (const attr of node.attrs || []) {
        const n = attr.name, v = attr.value;
        if (eventNames[n]) {
            const code = 'function(event){const result=(function(event){' + v + '\n}).call(event.currentTarget,event);if(result===false)event.preventDefault();}';
            result.push(JSON.stringify(eventNames[n]) + ':' + code);
        } else if (n === 'style') {
            const style = {};
            const parsed = styleToObject(v) || {};
            for (const [key, value] of Object.entries(parsed)) style[key.startsWith('--') ? key : camel(key)] = value;
            result.push('"style":' + JSON.stringify(style));
        } else {
            let key = names[n] || (n.includes('-') && !/^(aria|data)-/.test(n) ? camel(n) : n);
            let value = booleans.has(n) && !(n === 'download' && v) ? true : v;
            if (n === 'value' && ['input','select','textarea'].includes(node.tagName)) key = 'defaultValue';
            if (n === 'checked' && node.tagName === 'input') key = 'defaultChecked';
            if (n === 'selected') continue;
            result.push(JSON.stringify(key) + ':' + JSON.stringify(value));
        }
    }
    return '{' + result.join(',') + '}';
}
function expression(node, dashboard) {
    if (node.nodeName === '#text') {
        if (!node.value.trim() && /\n/.test(node.value)) return null;
        return JSON.stringify(node.value);
    }
    if (node.nodeName === '#comment') return null;
    if (!node.tagName) return null;
    if (node.tagName === 'script' && executableScript(node)) return null;
    if (dashboard && (node.attrs || []).some(a => a.name === 'class' && a.value.split(/\s+/).includes('sd-shell'))) return 'React.createElement(StudentDashboard)';
    let p = props(node);
    if (['script','style'].includes(node.tagName)) {
        const raw = (node.childNodes || []).map(n => n.value || '').join('');
        p = 'Object.assign(' + p + ',{dangerouslySetInnerHTML:{__html:' + JSON.stringify(raw) + '}})';
        return 'React.createElement(' + JSON.stringify(node.tagName) + ',' + p + ')';
    }
    const children = (node.childNodes || []).map(n => expression(n, dashboard)).filter(Boolean);
    return 'React.createElement(' + JSON.stringify(node.tagName) + ',' + p + (children.length ? ',' + children.join(',') : '') + ')';
}
function jsx(node, dashboard) {
    if (node.nodeName === '#text') {
        if (!node.value.trim() && /\n/.test(node.value)) return '';
        return '{' + JSON.stringify(node.value) + '}';
    }
    if (!node.tagName || (node.tagName === 'script' && executableScript(node))) return '';
    if (dashboard && (node.attrs || []).some(a => a.name === 'class' && a.value.split(/\s+/).includes('sd-shell'))) return '<StudentDashboard />';
    const fields = props(node).slice(1, -1);
    const attr = fields ? '{...{' + fields + '}}' : '';
    if (['script', 'style'].includes(node.tagName)) {
        const raw = (node.childNodes || []).map(n => n.value || '').join('');
        return '<' + node.tagName + ' ' + attr + ' dangerouslySetInnerHTML={{__html:' + JSON.stringify(raw) + '}} />';
    }
    const children = (node.childNodes || []).map(n => jsx(n, dashboard)).join('');
    return children ? '<' + node.tagName + ' ' + attr + '>' + children + '</' + node.tagName + '>'
        : '<' + node.tagName + ' ' + attr + ' />';
}
function executableScript(node) {
    const type = (node.attrs || []).find(a => a.name === 'type')?.value || '';
    return !type || ['text/javascript', 'application/javascript', 'module'].includes(type.toLowerCase());
}
function collectScripts(node, scripts = []) {
    if (node.tagName === 'script' && executableScript(node)) scripts.push(node);
    else for (const child of node.childNodes || []) collectScripts(child, scripts);
    return scripts;
}
const escapeAttribute = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
function find(node, tag) {
    if (node.tagName === tag) return node;
    for (const child of node.childNodes || []) {
        const found = find(child, tag);
        if (found) return found;
    }
}
async function main() {
    for (const [name, relative] of Object.entries(registry)) {
        let html = fs.readFileSync(path.join(root, 'public/pages', relative), 'utf8');
        const doc = parse5.parse(html, { sourceCodeLocationInfo: true });
        const body = find(doc, 'body'), head = find(doc, 'head');
        if (!body?.sourceCodeLocation?.endTag || !head?.sourceCodeLocation?.startTag) throw new Error('Missing document tags: ' + name);
        const dashboard = name === 'student-dashboard';
        const sourceDir = path.join(root, 'frontend/pages');
        const pageFile = path.join(sourceDir, name + '.jsx');
        if (process.argv.includes('--export-pages')) {
            fs.mkdirSync(sourceDir, { recursive: true });
            if (fs.existsSync(pageFile)) throw new Error('Refusing to overwrite ' + pageFile);
            const children = (body.childNodes || []).map(n => jsx(n, dashboard)).join('');
            const moduleSource = 'import React from "react";\n' + (dashboard ? 'import StudentDashboard from "../components/StudentDashboard.jsx";\n' : '') +
                'export default function Page(){return <React.Fragment>' + children + '</React.Fragment>}';
            fs.writeFileSync(pageFile, moduleSource);
        }
        if (!fs.existsSync(pageFile)) throw new Error('Missing React page: ' + pageFile);
        const entry = path.join(temp, 'entries', name + '.js');
        fs.writeFileSync(entry, 'import React from "react";import {hydrateRoot} from "react-dom/client";import {flushSync} from "react-dom";import Page from "../../frontend/pages/' + name + '.jsx";flushSync(()=>hydrateRoot(document.body,React.createElement(Page)));');
        const ssrFile = path.join(temp, 'ssr', name + '.cjs');
        esbuild.buildSync({ entryPoints: [pageFile], outfile: ssrFile, bundle: true, platform: 'node', format: 'cjs', external: ['react','react-dom'], logLevel: 'silent' });
        const Page = require(ssrFile).default;
        const markup = renderToString(React.createElement(Page));
        const early = [], late = [];
        collectScripts(body).forEach((script, index) => {
            const attrs = Object.fromEntries((script.attrs || []).map(a => [a.name, a.value]));
            const deferred = 'defer' in attrs || attrs.type === 'module';
            if (!attrs.src) {
                const filename = name + '-inline-' + index + '.js';
                fs.writeFileSync(path.join(output, 'assets', filename), (script.childNodes || []).map(n => n.value || '').join(''));
                attrs.src = '/react/assets/' + filename;
            }
            delete attrs.async;
            attrs.defer = '';
            const tag = '<script ' + Object.entries(attrs).map(([k,v]) => k + '="' + escapeAttribute(v) + '"').join(' ') + '></script>';
            (deferred ? late : early).push(tag);
        });
        const edits = [
            [body.sourceCodeLocation.startTag.endOffset, body.sourceCodeLocation.endTag.startOffset, markup],
            [head.sourceCodeLocation.endTag.startOffset, head.sourceCodeLocation.endTag.startOffset, late.join('')],
            [head.sourceCodeLocation.startTag.endOffset, head.sourceCodeLocation.startTag.endOffset, '<script defer src="/react/assets/' + name + '.js"></script>' + (name === 'index' ? '<link rel="stylesheet" href="/css/pages/home/react-catalogue.css">' : '') + early.join('')]
        ];
        for (const [start, end, replacement] of edits.sort((a,b) => b[0]-a[0])) html = html.slice(0,start) + replacement + html.slice(end);
        const migratedScripts = {
            'student-dashboard': '/js/pages/student/student-dashboard.js',
            teachers: '/js/pages/teachers/teachers.js',
            'teacher-profile': '/js/pages/teachers/teacher-profile.js',
            'course-view': '/js/pages/courses/course-view.js',
            index: '/js/pages/home/index.js',
            subjects: '/js/pages/courses/subjects.js',
            support: 'support.js'
        };
        const oldScript = migratedScripts[name];
        if (oldScript) {
            html = html.replace(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/g,
                (tag, src) => src.split('?')[0] === oldScript ? '' : tag);
        }
        fs.writeFileSync(path.join(output, 'pages', name + '.html'), html);
    }
    await esbuild.build({ entryPoints: Object.keys(registry).map(name => path.join(temp, 'entries', name + '.js')), outdir: path.join(output, 'assets'), bundle: true, minify: true, define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'warning' });
    fs.rmSync(published, { recursive: true, force: true });
    fs.renameSync(output, published);
    console.log('React pages built:', Object.keys(registry).length);
}
main().catch(error => { console.error(error); process.exitCode = 1; });
