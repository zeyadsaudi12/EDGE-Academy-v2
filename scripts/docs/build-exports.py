#!/usr/bin/env python
"""EDGE Academy documentation export builder.

Reads the Markdown sources in docs/ and produces official exports:
  docs/exports/EDGE-Academy-Partnership-Profile.docx / .pdf (01, client-facing)
  docs/exports/EDGE-Academy-Technical-Manual.docx / .pdf   (03, technical)

PDF is rendered from RTL HTML through headless Microsoft Edge, then
page numbers are stamped with PyMuPDF. DOCX is generated with
python-docx using proper complex-script (Arabic) run properties.

Usage:
    python scripts/docs/build-exports.py [--only client|technical]
"""
import html
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
EXPORTS = DOCS / "exports"
BUILD_DATE_AR = "29 ديسمبر 2026"

EXPORTS_CFG = {
    "client": {
        "sources": [DOCS / "01-company-profile.md"],
        "stem": "EDGE-Academy-Partnership-Profile",
        "subtitle": "ملف التعريف بالمنصة وفرص الشراكة",
        "doc_type": "وثيقة تعريف بالمنصة وفرص الشراكة",
    },
    "technical": {
        "sources": [DOCS / "03-technical-manual.md"],
        "stem": "EDGE-Academy-Technical-Manual",
        "subtitle": "الدليل الفني الشامل — المعمارية والبيانات والـ API والتشغيل",
        "doc_type": "دليل فني تفصيلي للمطورين وفريق التشغيل",
    },
}


# --------------------------------------------------------------------------
# Minimal Markdown parser (subset used by our docs)
# --------------------------------------------------------------------------
def parse_markdown(text):
    lines = text.splitlines()
    blocks = []
    i = 0
    n = len(lines)

    def is_table_sep(s):
        return bool(re.match(r"^\s*\|?[\s:|-]+\|?\s*$", s)) and "-" in s

    def split_row(s):
        s = s.strip()
        if s.startswith("|"):
            s = s[1:]
        if s.endswith("|"):
            s = s[:-1]
        return [c.strip() for c in s.split("|")]

    while i < n:
        line = lines[i]
        stripped = line.strip()

        if stripped.startswith("```"):
            buf = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                buf.append(lines[i])
                i += 1
            i += 1
            blocks.append(("code", "\n".join(buf)))
            continue

        if not stripped:
            i += 1
            continue

        m = re.match(r"^(#{1,6})\s+(.*)$", stripped)
        if m:
            blocks.append(("heading", len(m.group(1)), m.group(2).strip()))
            i += 1
            continue

        if re.match(r"^(-{3,}|\*{3,})$", stripped):
            blocks.append(("hr",))
            i += 1
            continue

        if stripped.startswith("|") and i + 1 < n and is_table_sep(lines[i + 1]):
            headers = split_row(stripped)
            rows = []
            i += 2
            while i < n and lines[i].strip().startswith("|"):
                rows.append(split_row(lines[i].strip()))
                i += 1
            blocks.append(("table", headers, rows))
            continue

        if stripped.startswith(">"):
            buf = []
            while i < n and lines[i].strip().startswith(">"):
                buf.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            blocks.append(("quote", " ".join(x.strip() for x in buf if x.strip())))
            continue

        if re.match(r"^[-*]\s+", stripped):
            items = []
            while i < n and re.match(r"^\s*[-*]\s+", lines[i]):
                items.append(re.sub(r"^\s*[-*]\s+", "", lines[i].strip()))
                i += 1
            blocks.append(("ul", items))
            continue

        if re.match(r"^\d+[.)]\s+", stripped):
            items = []
            while i < n and re.match(r"^\s*\d+[.)]\s+", lines[i]):
                items.append(re.sub(r"^\s*\d+[.)]\s+", "", lines[i].strip()))
                i += 1
            blocks.append(("ol", items))
            continue

        buf = [stripped]
        i += 1
        while i < n:
            nxt = lines[i].strip()
            if not nxt:
                break
            if (
                re.match(r"^#{1,6}\s+", nxt)
                or re.match(r"^[-*]\s+", nxt)
                or re.match(r"^\d+[.)]\s+", nxt)
                or nxt.startswith("```")
                or nxt.startswith(">")
                or (nxt.startswith("|") and i + 1 < n and is_table_sep(lines[i + 1]))
            ):
                break
            buf.append(nxt)
            i += 1
        blocks.append(("para", " ".join(buf)))

    return blocks


def plain(text):
    return re.sub(r"[*`]", "", text).strip()


# --------------------------------------------------------------------------
# DOCX export
# --------------------------------------------------------------------------
BRAND = "1267D6"
BRAND_RGB = None  # set after imports inside function


def build_docx(sources_blocks, cfg, out_path):
    from docx import Document
    from docx.enum.section import WD_SECTION
    from docx.enum.table import WD_TABLE_ALIGNMENT
    from docx.enum.text import WD_ALIGN_PARAGRAPH
    from docx.oxml import OxmlElement
    from docx.oxml.ns import qn
    from docx.shared import Mm, Pt, RGBColor

    brand = RGBColor(0x12, 0x67, 0xD6)
    dark = RGBColor(0x17, 0x25, 0x3F)

    doc = Document()

    # Page setup A4, moderate margins
    for section in doc.sections:
        section.page_width = Mm(210)
        section.page_height = Mm(297)
        section.top_margin = Mm(18)
        section.bottom_margin = Mm(18)
        section.left_margin = Mm(16)
        section.right_margin = Mm(16)
        section.header_distance = Mm(10)
        section.footer_distance = Mm(10)

    arabic_re = re.compile(
        r"[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]"
    )

    def style_run(run, text, bold=False, italic=False, size=11, color=None,
                  font="Calibri", code=False):
        """Style a run with correct Arabic complex-script properties.

        Word requires runs that contain Arabic to be marked as right-to-left
        complex script (w:rtl=1) so the bidi algorithm orders numbers, Latin
        tokens and punctuation correctly inside the RTL paragraph. Runs that
        contain only Latin letters/digits/punctuation must NOT get w:rtl=1,
        otherwise digits and Latin words get reversed or split.

        - complex-script font (w:cs) must be an Arabic-capable font (Arial),
          separate from the Latin font;
        - never force w:iCs=1 unless the run is really italic;
        - code runs are always LTR.
        """
        run.text = text
        rpr = run._element.get_or_add_rPr()
        rfonts = rpr.get_or_add_rFonts()
        latin_font = "Consolas" if code else font
        cs_font = "Consolas" if code else "Arial"
        rfonts.set(qn("w:ascii"), latin_font)
        rfonts.set(qn("w:hAnsi"), latin_font)
        rfonts.set(qn("w:cs"), cs_font)

        is_rtl = (not code) and bool(arabic_re.search(text))
        rtl = rpr.get_or_add_rtl()
        rtl.set(qn("w:val"), "1" if is_rtl else "0")

        run.bold = bold
        run.italic = italic

        # Complex-script bold/italic must mirror the real run style exactly.
        bcs = rpr.get_or_add_bCs()
        bcs.set(qn("w:val"), "1" if bold else "0")
        ics = rpr.get_or_add_iCs()
        ics.set(qn("w:val"), "1" if italic else "0")

        run.font.size = Pt(size)
        # Complex-script size (w:szCs) must match w:sz; insert right after it
        # to keep OOXML child ordering valid.
        sz = rpr.find(qn("w:sz"))
        half_points = str(int(round(size * 2)))
        existing_szcs = rpr.find(qn("w:szCs"))
        szcs = existing_szcs if existing_szcs is not None else OxmlElement("w:szCs")
        szcs.set(qn("w:val"), half_points)
        if existing_szcs is None and sz is not None:
            sz.addnext(szcs)
        elif existing_szcs is None:
            rpr.append(szcs)

        if color is not None:
            run.font.color.rgb = color
        return run

    PPR_ORDER = [
        "w:pStyle", "w:keepNext", "w:keepLines", "w:pageBreakBefore",
        "w:framePr", "w:widowControl", "w:numPr", "w:suppressLineNumbers",
        "w:pBdr", "w:shd", "w:tabs", "w:suppressAutoHyphens", "w:kinsoku",
        "w:wordWrap", "w:overflowPunct", "w:topLinePunct", "w:autoSpaceDE",
        "w:autoSpaceDN", "w:bidi", "w:adjustRightInd", "w:snapToGrid",
        "w:spacing", "w:ind", "w:contextualSpacing", "w:mirrorIndents",
        "w:suppressOverlap", "w:jc", "w:textDirection", "w:textAlignment",
        "w:textboxTightWrap", "w:outlineLvl", "w:divId", "w:cnfStyle",
        "w:rPr", "w:sectPr", "w:pPrChange",
    ]

    def ppr_child(pPr, tag):
        """Get or create a paragraph-property child in schema-correct order."""
        existing = pPr.find(qn(tag))
        if existing is not None:
            return existing
        el = OxmlElement(tag)
        successors = PPR_ORDER[PPR_ORDER.index(tag) + 1:]
        pPr.insert_element_before(el, *successors)
        return el

    def rtl_para(p, align=None, space_after=6, space_before=0):
        """RTL paragraph. Word natively enables bidi with a bare <w:bidi/>
        element and defaults to right alignment; we omit w:jc for that
        default so Word never flips left/right under bidi."""
        pPr = p._p.get_or_add_pPr()
        bidi = ppr_child(pPr, "w:bidi")
        bidi.attrib.pop(qn("w:val"), None)
        if align is not None:
            p.alignment = align
        p.paragraph_format.space_after = Pt(space_after)
        p.paragraph_format.space_before = Pt(space_before)
        return p

    def add_inline(p, text, base_size=11, base_color=None):
        parts = re.split(r"(\*\*.+?\*\*|`.+?`)", text)
        for part in parts:
            if not part:
                continue
            if part.startswith("**") and part.endswith("**"):
                style_run(p.add_run(), part[2:-2], bold=True, size=base_size,
                          color=base_color)
            elif part.startswith("`") and part.endswith("`"):
                style_run(p.add_run(), part[1:-1], size=max(base_size - 1, 8),
                          color=RGBColor(0x0B, 0x4F, 0xA0), code=True)
            else:
                style_run(p.add_run(), part, size=base_size, color=base_color)

    def shade_cell(cell, fill):
        tcPr = cell._tc.get_or_add_tcPr()
        shd = OxmlElement("w:shd")
        shd.set(qn("w:fill"), fill)
        shd.set(qn("w:val"), "clear")
        tcPr.append(shd)

    def add_table(headers, rows):
        cols = max(len(headers), *[len(r) for r in rows], 1)
        table = doc.add_table(rows=1, cols=cols)
        table.style = "Table Grid"
        table.alignment = WD_TABLE_ALIGNMENT.CENTER
        table.autofit = True
        tblPr = table._tbl.tblPr
        tblPr.get_or_add_bidiVisual()
        font_size = 8.5 if cols >= 5 else 9.5

        hdr_cells = table.rows[0].cells
        for idx in range(cols):
            cell = hdr_cells[idx]
            shade_cell(cell, BRAND)
            p = cell.paragraphs[0]
            rtl_para(p, space_after=2)
            add_inline(p, headers[idx] if idx < len(headers) else "",
                       base_size=font_size, base_color=RGBColor(0xFF, 0xFF, 0xFF))
            # force bold white (complex-script bold too)
            for run in p.runs:
                run.bold = True
                run_rpr = run._element.get_or_add_rPr()
                run_rpr.get_or_add_bCs().set(qn("w:val"), "1")
                run.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)

        for r_idx, row in enumerate(rows):
            cells = table.add_row().cells
            for idx in range(cols):
                cell = cells[idx]
                if r_idx % 2 == 1:
                    shade_cell(cell, "F2F6FC")
                p = cell.paragraphs[0]
                rtl_para(p, space_after=2)
                add_inline(p, row[idx] if idx < len(row) else "", base_size=font_size)
        # Keep rows intact across pages and repeat the header row.
        for row in table.rows:
            trPr = row._tr.get_or_add_trPr()
            trPr.append(OxmlElement("w:cantSplit"))
        table.rows[0]._tr.get_or_add_trPr().append(OxmlElement("w:tblHeader"))
        doc.add_paragraph().paragraph_format.space_after = Pt(2)
        return table

    def add_code_block(code_text):
        table = doc.add_table(rows=1, cols=1)
        table.style = "Table Grid"
        cell = table.rows[0].cells[0]
        shade_cell(cell, "EEF2F7")
        for li, line in enumerate(code_text.splitlines()):
            p = cell.paragraphs[0] if li == 0 else cell.add_paragraph()
            # Code stays in a plain LTR paragraph (no w:bidi).
            p.alignment = WD_ALIGN_PARAGRAPH.LEFT
            p.paragraph_format.space_after = Pt(1)
            run = p.add_run()
            style_run(run, line if line else " ", size=9, font="Consolas", code=True)
            run.font.color.rgb = RGBColor(0x0B, 0x2C, 0x52)
        doc.add_paragraph().paragraph_format.space_after = Pt(2)

    # ---- Cover ----
    first_blocks = sources_blocks[0][1]
    title_text = ""
    subtitle_text = cfg["subtitle"]
    body_start = 0
    for idx, blk in enumerate(first_blocks[:4]):
        if blk[0] == "heading" and blk[1] == 1 and not title_text:
            title_text = plain(blk[2])
            body_start = idx + 1
        elif (blk[0] == "heading" and blk[1] == 2 and title_text
              and idx == body_start):
            # An H2 directly under the H1 is the document subtitle.
            subtitle_text = plain(blk[2])
            body_start = idx + 1
            break
        elif title_text:
            # Any other block means the numbered content has started.
            break

    for _ in range(4):
        doc.add_paragraph()
    p = doc.add_paragraph()
    rtl_para(p, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=4)
    style_run(p.add_run(), "EDGE ACADEMY", bold=True, size=13, color=brand,
              font="Calibri")
    p = doc.add_paragraph()
    rtl_para(p, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=10)
    style_run(p.add_run(), title_text, bold=True, size=28, color=brand)
    p = doc.add_paragraph()
    rtl_para(p, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=18)
    style_run(p.add_run(), subtitle_text, size=15, color=dark)
    add_table(
        ["البند", "التفاصيل"],
        [
            ["الجهة المُصدرة", "EDGE Academy"],
            ["تاريخ الإصدار", BUILD_DATE_AR],
            ["نوع المستند", cfg["doc_type"]],
            ["الحالة", "يصف النسخة المنفذة فعلياً اليوم؛ وأي مقترح مستقبلي موسوم بوضوح داخل المستند"],
        ],
    )
    doc.add_page_break()

    # ---- Manual TOC ----
    p = doc.add_paragraph()
    rtl_para(p, space_after=10)
    style_run(p.add_run(), "المحتويات", bold=True, size=20, color=brand)
    for si, (_path, blocks) in enumerate(sources_blocks):
        for bi, blk in enumerate(blocks):
            if blk[0] != "heading":
                continue
            if si == 0 and bi < body_start:
                continue
            if blk[1] == 1:
                p = doc.add_paragraph()
                rtl_para(p, space_after=4, space_before=10)
                style_run(p.add_run(), plain(blk[2]), bold=True, size=13, color=brand)
            elif blk[1] == 2:
                p = doc.add_paragraph()
                rtl_para(p, space_after=2)
                p.paragraph_format.right_indent = Mm(8)
                add_inline(p, plain(blk[2]), base_size=11)
    doc.add_page_break()

    # ---- Body ----
    heading_colors = {1: brand, 2: RGBColor(0x0B, 0x4F, 0xA0), 3: dark}
    heading_sizes = {1: 19, 2: 14.5, 3: 12.5}
    for si, (_path, blocks) in enumerate(sources_blocks):
        if si > 0:
            doc.add_page_break()
        start = body_start if si == 0 else 0
        for blk in blocks[start:]:
            kind = blk[0]
            if kind == "heading":
                lvl = min(blk[1], 3)
                p = doc.add_paragraph()
                rtl_para(p, space_before=14 if lvl == 1 else 10, space_after=6)
                pPr = p._p.get_or_add_pPr()
                outline = pPr.get_or_add_outlineLvl()
                outline.set(qn("w:val"), str(lvl - 1))
                style_run(p.add_run(), plain(blk[2]), bold=True,
                          size=heading_sizes[lvl], color=heading_colors[lvl])
            elif kind == "para":
                p = doc.add_paragraph()
                rtl_para(p, space_after=6)
                add_inline(p, blk[1])
            elif kind == "quote":
                p = doc.add_paragraph()
                rtl_para(p, space_after=8, space_before=4)
                pPr = p._p.get_or_add_pPr()
                shd = ppr_child(pPr, "w:shd")
                shd.set(qn("w:fill"), "EFF4FB")
                shd.set(qn("w:val"), "clear")
                add_inline(p, blk[1], base_size=10.5)
            elif kind in ("ul", "ol"):
                for idx, item in enumerate(blk[1], start=1):
                    p = doc.add_paragraph()
                    rtl_para(p, space_after=3)
                    p.paragraph_format.right_indent = Mm(4)
                    prefix = "•  " if kind == "ul" else f"{idx}.  "
                    pref_run = p.add_run()
                    style_run(pref_run, prefix, bold=(kind == "ol"), size=11, color=brand)
                    add_inline(p, item)
            elif kind == "table":
                add_table(blk[1], blk[2])
            elif kind == "code":
                add_code_block(blk[1])
            elif kind == "hr":
                p = doc.add_paragraph()
                rtl_para(p, space_after=4, space_before=4)
                pPr = p._p.get_or_add_pPr()
                borders = ppr_child(pPr, "w:pBdr")
                bottom = OxmlElement("w:bottom")
                bottom.set(qn("w:val"), "single")
                bottom.set(qn("w:sz"), "6")
                bottom.set(qn("w:color"), BRAND)
                borders.append(bottom)

    # ---- Footer with page number ----
    section = doc.sections[0]
    footer_p = section.footer.paragraphs[0]
    rtl_para(footer_p, align=WD_ALIGN_PARAGRAPH.CENTER, space_after=0)
    style_run(footer_p.add_run(), "EDGE Academy — وثائق رسمية  |  صفحة ", size=9,
              color=RGBColor(0x5B, 0x6B, 0x82))
    run = footer_p.add_run()
    fld_begin = OxmlElement("w:fldChar")
    fld_begin.set(qn("w:fldCharType"), "begin")
    run._r.append(fld_begin)
    run2 = footer_p.add_run()
    instr = OxmlElement("w:instrText")
    instr.set(qn("xml:space"), "preserve")
    instr.text = " PAGE "
    run2._r.append(instr)
    run3 = footer_p.add_run()
    fld_end = OxmlElement("w:fldChar")
    fld_end.set(qn("w:fldCharType"), "end")
    run3._r.append(fld_end)

    doc.core_properties.title = title_text
    doc.core_properties.subject = subtitle_text
    doc.core_properties.author = "EDGE Academy"
    doc.save(out_path)


# --------------------------------------------------------------------------
# HTML -> PDF export (rendered by headless Edge)
# --------------------------------------------------------------------------
CSS = """
@page { size: A4; margin: 17mm 15mm 17mm 15mm; }
* { box-sizing: border-box; }
body { font-family: Tahoma, Arial, sans-serif; color: #17253f; font-size: 11.5pt; line-height: 1.75; margin: 0; }
h1 { color: #1267d6; font-size: 20pt; border-bottom: 2.5px solid #1267d6; padding-bottom: 5px; margin: 22px 0 12px; page-break-after: avoid; }
h2 { color: #0b4fa0; font-size: 15pt; margin: 18px 0 8px; page-break-after: avoid; }
h3 { color: #17253f; font-size: 12.5pt; margin: 14px 0 6px; page-break-after: avoid; }
p { margin: 0 0 8px; text-align: justify; }
ul, ol { margin: 4px 0 12px; padding-right: 22px; }
li { margin-bottom: 4px; text-align: justify; }
table { width: 100%; border-collapse: collapse; margin: 10px 0 16px; font-size: 10pt; page-break-inside: auto; }
table.wide { font-size: 8.6pt; }
th { background: #1267d6; color: #fff; padding: 6px 8px; text-align: right; border: 1px solid #b9cbe4; }
td { padding: 5px 8px; border: 1px solid #d7e1ef; vertical-align: top; overflow-wrap: anywhere; }
tr:nth-child(even) td { background: #f2f6fc; }
tr { page-break-inside: avoid; }
code { font-family: Consolas, monospace; direction: ltr; unicode-bidi: embed; background: #eef3fa; color: #0b4fa0; padding: 0 4px; border-radius: 3px; font-size: 9.5pt; }
pre { background: #eef2f7; border: 1px solid #cfdcea; border-radius: 6px; padding: 10px 12px; direction: ltr; text-align: left; overflow-wrap: anywhere; white-space: pre-wrap; }
pre code { background: transparent; padding: 0; }
blockquote { background: #eff4fb; border-right: 4px solid #1267d6; margin: 10px 0; padding: 10px 14px; }
blockquote p { margin: 0; }
hr { border: none; border-bottom: 1.5px solid #1267d6; margin: 16px 0; }
.pagebreak { page-break-before: always; }
.cover { text-align: center; padding-top: 62mm; page-break-after: always; }
.cover .brand { color: #1267d6; font-weight: bold; letter-spacing: 4px; font-size: 13pt; direction: ltr; }
.cover h1 { border: none; font-size: 30pt; text-align: center; }
.cover .subtitle { font-size: 15pt; color: #33465f; }
.cover .meta { margin: 26mm auto 0; width: 78%; text-align: right; }
.toc { page-break-after: always; }
.toc h1 { font-size: 20pt; }
.toc ul { list-style: none; padding: 0; }
.toc li.l1 { font-weight: bold; color: #1267d6; margin-top: 12px; font-size: 12.5pt; }
.toc li.l2 { margin-right: 18px; font-size: 11pt; }
"""


def inline_html(text):
    parts = re.split(r"(\*\*.+?\*\*|`.+?`)", text)
    out = []
    for part in parts:
        if not part:
            continue
        if part.startswith("**") and part.endswith("**"):
            out.append("<strong>" + html.escape(part[2:-2]) + "</strong>")
        elif part.startswith("`") and part.endswith("`"):
            out.append("<code>" + html.escape(part[1:-1]) + "</code>")
        else:
            out.append(html.escape(part))
    return "".join(out)


def blocks_to_html(blocks, skip=0):
    out = []
    for blk in blocks[skip:]:
        kind = blk[0]
        if kind == "heading":
            lvl = min(blk[1], 3)
            # subsequent documents' H1 stays H1 (new page handled by caller)
            out.append(f"<h{lvl}>{html.escape(plain(blk[2]))}</h{lvl}>")
        elif kind == "para":
            out.append(f"<p>{inline_html(blk[1])}</p>")
        elif kind == "quote":
            out.append(f'<blockquote><p>{inline_html(blk[1])}</p></blockquote>')
        elif kind == "ul":
            items = "".join(f"<li>{inline_html(x)}</li>" for x in blk[1])
            out.append(f"<ul>{items}</ul>")
        elif kind == "ol":
            items = "".join(f"<li>{inline_html(x)}</li>" for x in blk[1])
            out.append(f"<ol>{items}</ol>")
        elif kind == "table":
            headers, rows = blk[1], blk[2]
            cls = ' class="wide"' if len(headers) >= 5 else ""
            thead = "".join(f"<th>{inline_html(h)}</th>" for h in headers)
            body_rows = []
            for row in rows:
                cells = "".join(f"<td>{inline_html(c)}</td>" for c in row)
                body_rows.append(f"<tr>{cells}</tr>")
            out.append(
                f"<table{cls}><thead><tr>{thead}</tr></thead>"
                f"<tbody>{''.join(body_rows)}</tbody></table>"
            )
        elif kind == "code":
            out.append("<pre><code>" + html.escape(blk[1]) + "</code></pre>")
        elif kind == "hr":
            out.append("<hr>")
    return "\n".join(out)


def build_html(sources_blocks, cfg, out_path):
    first = sources_blocks[0][1]
    title_text = ""
    subtitle_text = cfg["subtitle"]
    body_start = 0
    for idx, blk in enumerate(first[:4]):
        if blk[0] == "heading" and blk[1] == 1 and not title_text:
            title_text = plain(blk[2])
            body_start = idx + 1
        elif (blk[0] == "heading" and blk[1] == 2 and title_text
              and idx == body_start):
            subtitle_text = plain(blk[2])
            body_start = idx + 1
            break
        elif title_text:
            break

    # TOC
    toc_items = []
    for si, (_p, blocks) in enumerate(sources_blocks):
        for bi, blk in enumerate(blocks):
            if blk[0] != "heading":
                continue
            if si == 0 and bi < body_start:
                continue
            if blk[1] == 1:
                toc_items.append(f'<li class="l1">{html.escape(plain(blk[2]))}</li>')
            elif blk[1] == 2:
                toc_items.append(f'<li class="l2">{html.escape(plain(blk[2]))}</li>')
    toc_html = (
        '<div class="toc"><h1>المحتويات</h1><ul>'
        + "".join(toc_items)
        + "</ul></div>"
    )

    cover_html = f"""
<div class="cover">
  <div class="brand">EDGE ACADEMY</div>
  <h1>{html.escape(title_text)}</h1>
  <div class="subtitle">{html.escape(subtitle_text)}</div>
  <div class="meta">
    <table>
      <tr><th>البند</th><th>التفاصيل</th></tr>
      <tr><td>الجهة المُصدرة</td><td>EDGE Academy</td></tr>
      <tr><td>تاريخ الإصدار</td><td>{BUILD_DATE_AR}</td></tr>
      <tr><td>نوع المستند</td><td>{html.escape(cfg["doc_type"])}</td></tr>
      <tr><td>الحالة</td><td>يصف النسخة المنفذة فعلياً اليوم؛ وأي مقترح مستقبلي موسوم بوضوح داخل المستند</td></tr>
    </table>
  </div>
</div>
"""

    body_parts = [blocks_to_html(sources_blocks[0][1], skip=body_start)]
    for _p, blocks in sources_blocks[1:]:
        body_parts.append('<div class="pagebreak"></div>')
        body_parts.append(blocks_to_html(blocks, skip=0))

    doc_html = f"""<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>{html.escape(title_text)} — EDGE Academy</title>
<style>{CSS}</style>
</head>
<body>
{cover_html}
{toc_html}
{"".join(body_parts)}
</body>
</html>"""
    out_path.write_text(doc_html, encoding="utf-8")
    return title_text


def find_edge():
    candidates = [
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
        r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    ]
    for c in candidates:
        if Path(c).exists():
            return c
    found = shutil.which("msedge")
    return found


def build_pdf(html_path, pdf_path):
    edge = find_edge()
    if not edge:
        raise RuntimeError("Microsoft Edge not found — cannot render PDF")
    url = html_path.resolve().as_uri()
    cmd = [
        edge,
        "--headless",
        "--disable-gpu",
        "--no-first-run",
        "--disable-extensions",
        f"--print-to-pdf={pdf_path}",
        "--no-pdf-header-footer",
        url,
    ]
    result = subprocess.run(cmd, capture_output=True, text=True, timeout=180)
    if not pdf_path.exists() or pdf_path.stat().st_size == 0:
        raise RuntimeError(f"Edge PDF render failed:\n{result.stdout}\n{result.stderr}")
    # Stamp page numbers with PyMuPDF
    try:
        import fitz

        doc = fitz.open(pdf_path)
        total = doc.page_count
        for idx, page in enumerate(doc, start=1):
            rect = page.rect
            footer_html = (
                "<div style='text-align:center; font-family:Arial, Tahoma, sans-serif; "
                "font-size:8pt; color:#5b6b82'>"
                f"EDGE Academy &nbsp;|&nbsp; صفحة {idx} من {total}</div>"
            )
            page.insert_htmlbox(
                fitz.Rect(0, rect.height - 30, rect.width, rect.height - 6),
                footer_html,
            )
        tmp = pdf_path.with_suffix(".stamped.pdf")
        doc.save(tmp, garbage=4, deflate=True)
        doc.close()
        shutil.move(str(tmp), str(pdf_path))
    except ImportError:
        print("  (PyMuPDF not available — PDF left without stamped page numbers)", flush=True)


def main():
    only = None
    if "--only" in sys.argv:
        only = sys.argv[sys.argv.index("--only") + 1]
    EXPORTS.mkdir(parents=True, exist_ok=True)
    tmpdir = Path(tempfile.mkdtemp(prefix="edge-docs-"))
    print(f"Building exports into {EXPORTS} (temp: {tmpdir})", flush=True)

    for key, cfg in EXPORTS_CFG.items():
        if only and key != only:
            continue
        sources_blocks = []
        for src in cfg["sources"]:
            if not src.exists():
                raise FileNotFoundError(src)
            sources_blocks.append((src, parse_markdown(src.read_text(encoding="utf-8"))))

        docx_out = EXPORTS / f'{cfg["stem"]}.docx'
        pdf_out = EXPORTS / f'{cfg["stem"]}.pdf'
        html_out = tmpdir / f'{cfg["stem"]}.html'

        print(f"[{key}] DOCX -> {docx_out.name}", flush=True)
        build_docx(sources_blocks, cfg, docx_out)

        print(f"[{key}] HTML -> PDF -> {pdf_out.name}", flush=True)
        build_html(sources_blocks, cfg, html_out)
        if pdf_out.exists():
            pdf_out.unlink()
        build_pdf(html_out, pdf_out)

        print(f"[{key}] done: {docx_out.stat().st_size} bytes, {pdf_out.stat().st_size} bytes", flush=True)

    print("All exports built successfully.", flush=True)


if __name__ == "__main__":
    main()
