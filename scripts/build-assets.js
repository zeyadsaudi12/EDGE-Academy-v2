const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');
const { createCanvas, loadImage } = require('@napi-rs/canvas');

const ROOT = path.resolve(__dirname, '..');
const CSS_SRC = path.join(ROOT, 'public', 'assets', 'css');
const JS_SRC = path.join(ROOT, 'public', 'assets', 'js');
const CSS_DIST = path.join(ROOT, 'public', 'assets', 'dist', 'css');
const JS_DIST = path.join(ROOT, 'public', 'assets', 'dist', 'js');
const IMAGES_DIR = path.join(ROOT, 'public', 'assets', 'images');

async function minifyDirectory(srcDir, distDir, ext, loader) {
    fs.mkdirSync(distDir, { recursive: true });
    const files = [];
    function collectFiles(directory) {
        for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
            const fullPath = path.join(directory, entry.name);
            if (entry.isDirectory()) {
                collectFiles(fullPath);
            } else if (entry.name.endsWith(ext) && !entry.name.endsWith(`.min${ext}`)) {
                files.push(path.relative(srcDir, fullPath));
            }
        }
    }
    collectFiles(srcDir);
    let totalIn = 0;
    let totalOut = 0;

    for (const relativePath of files) {
        const srcPath = path.join(srcDir, relativePath);
        const outPath = path.join(distDir, relativePath);
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        const source = fs.readFileSync(srcPath, 'utf8');
        let code;
        if (loader === 'css' && relativePath === 'style.css' && /@import\s/.test(source)) {
            await esbuild.build({
                entryPoints: [srcPath],
                bundle: true,
                minify: true,
                charset: 'utf8',
                legalComments: 'none',
                outfile: outPath,
                external: ['/imges/*', '/fonts/*', '/uploads/*', 'http://*', 'https://*']
            });
            code = fs.readFileSync(outPath, 'utf8');
        } else {
            const result = await esbuild.transform(source, {
                loader,
                minify: true,
                charset: 'utf8',
                legalComments: 'none'
            });
            code = result.code;
            fs.writeFileSync(outPath, code, 'utf8');
        }
        const inSize = Buffer.byteLength(source, 'utf8');
        const outSize = Buffer.byteLength(code, 'utf8');
        totalIn += inSize;
        totalOut += outSize;
        const pct = ((1 - outSize / inSize) * 100).toFixed(1);
        console.log(`  ${loader.toUpperCase()} ${relativePath}: ${(inSize / 1024).toFixed(1)}KB -> ${(outSize / 1024).toFixed(1)}KB (-${pct}%)`);
    }
    return { totalIn, totalOut };
}

async function compressImagesToWebp() {
    const files = fs.readdirSync(IMAGES_DIR).filter(f =>
        /\.(png|jpe?g)$/i.test(f) && !/^(favicon|edge-tab-)/i.test(f)
    );
    let savedBytes = 0;

    for (const file of files) {
        const srcPath = path.join(IMAGES_DIR, file);
        const srcSize = fs.statSync(srcPath).size;
        if (srcSize < 30 * 1024) continue;

        const webpName = file.replace(/\.(png|jpe?g)$/i, '.webp');
        const webpPath = path.join(IMAGES_DIR, webpName);

        const img = await loadImage(srcPath);
        const maxWidth = /background|banner|^1\.png$/i.test(file) ? 1400 : 800;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));

        const canvas = createCanvas(targetW, targetH);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const webpBuf = await canvas.encode('webp', 82);

        if (webpBuf.length < srcSize) {
            fs.writeFileSync(webpPath, webpBuf);
            savedBytes += srcSize - webpBuf.length;
            const pct = ((1 - webpBuf.length / srcSize) * 100).toFixed(1);
            console.log(`  IMG ${file} (${img.width}x${img.height}, ${(srcSize / 1024).toFixed(1)}KB) -> ${webpName} (${targetW}x${targetH}, ${(webpBuf.length / 1024).toFixed(1)}KB, -${pct}%)`);
        }
    }
    return savedBytes;
}

(async () => {
    console.log('Building minified CSS...');
    const cssStats = await minifyDirectory(CSS_SRC, CSS_DIST, '.css', 'css');
    console.log('Building minified JS...');
    const jsStats = await minifyDirectory(JS_SRC, JS_DIST, '.js', 'js');
    console.log('Compressing images to WebP...');
    const savedImg = await compressImagesToWebp();

    const totalIn = cssStats.totalIn + jsStats.totalIn;
    const totalOut = cssStats.totalOut + jsStats.totalOut;
    console.log(`Done! CSS+JS: ${(totalIn / 1024).toFixed(1)}KB -> ${(totalOut / 1024).toFixed(1)}KB | Images saved: ${(savedImg / 1024).toFixed(1)}KB`);
})();
