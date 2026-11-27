# -*- coding: utf-8 -*-
"""
Gerador Consolidado da Monografia do TCC ValiDate com as Atualizações de Arquitetura e Firestore
"""

import os
import docx
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import parse_xml
from docx.oxml.ns import nsdecls

def create_document():
    doc = Document()

    # 1. Margens ABNT (Superior 3cm, Esquerda 3cm, Inferior 2cm, Direita 2cm)
    for s in doc.sections:
        s.top_margin = Inches(1.18)      # 3.0 cm
        s.left_margin = Inches(1.18)     # 3.0 cm
        s.bottom_margin = Inches(0.79)   # 2.0 cm
        s.right_margin = Inches(0.79)    # 2.0 cm
        s.page_width = Inches(8.27)      # A4
        s.page_height = Inches(11.69)    # A4

        # Numeração de página no canto superior direito conforme ABNT
        s.different_first_page_header_footer = False
        header = s.header
        hp = header.paragraphs[0]
        hp.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        hrun = hp.add_run()
        hrun.font.name = 'Arial'
        hrun.font.size = Pt(10)
        hrun.font.color.rgb = RGBColor(0x55, 0x55, 0x55)
        fld1 = parse_xml(r'<w:fldChar %s w:fldCharType="begin"/>' % nsdecls('w'))
        instr = parse_xml(r'<w:instrText %s xml:space="preserve"> PAGE </w:instrText>' % nsdecls('w'))
        fld2 = parse_xml(r'<w:fldChar %s w:fldCharType="separate"/>' % nsdecls('w'))
        fld3 = parse_xml(r'<w:fldChar %s w:fldCharType="end"/>' % nsdecls('w'))
        hrun._r.append(fld1)
        hrun._r.append(instr)
        hrun._r.append(fld2)
        hrun._r.append(fld3)

    # Funções de Estilo ABNT
    def p_body(text, indent=True, space_after=6):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.line_spacing = 1.5
        p.paragraph_format.space_after = Pt(space_after)
        if indent:
            p.paragraph_format.first_line_indent = Inches(0.49)
        run = p.add_run(text)
        run.font.name = 'Arial'
        run.font.size = Pt(12)
        run.font.color.rgb = RGBColor(0x11, 0x18, 0x27)
        return p

    def p_citacao_longa(text, ref):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.JUSTIFY
        p.paragraph_format.left_indent = Inches(1.57) # 4 cm recuo
        p.paragraph_format.line_spacing = 1.0
        p.paragraph_format.space_before = Pt(6)
        p.paragraph_format.space_after = Pt(6)
        run = p.add_run(f'"{text}" ({ref})')
        run.font.name = 'Arial'
        run.font.size = Pt(10)
        run.font.color.rgb = RGBColor(0x1F, 0x29, 0x37)
        return p

    def h1(title):
        doc.add_page_break()
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p.paragraph_format.line_spacing = 1.5
        p.paragraph_format.space_before = Pt(20)
        p.paragraph_format.space_after = Pt(12)
        run = p.add_run(title.upper())
        run.font.name = 'Arial'
        run.font.size = Pt(14)
        run.font.bold = True
        run.font.color.rgb = RGBColor(0x0F, 0x24, 0x3D)
        return p

    def h2(title):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p.paragraph_format.line_spacing = 1.5
        p.paragraph_format.space_before = Pt(14)
        p.paragraph_format.space_after = Pt(6)
        run = p.add_run(title)
        run.font.name = 'Arial'
        run.font.size = Pt(12)
        run.font.bold = True
        run.font.color.rgb = RGBColor(0x0F, 0x24, 0x3D)
        return p

    def h3(title):
        p = doc.add_paragraph()
        p.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p.paragraph_format.line_spacing = 1.5
        p.paragraph_format.space_before = Pt(10)
        p.paragraph_format.space_after = Pt(4)
        run = p.add_run(title)
        run.font.name = 'Arial'
        run.font.size = Pt(12)
        run.font.bold = True
        run.font.italic = True
        run.font.color.rgb = RGBColor(0x1F, 0x29, 0x37)
        return p

    def add_figura(caption, descricao_visual, fonte="Fonte: Autoria própria (2026)."):
        p_t = doc.add_paragraph()
        p_t.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_t.paragraph_format.space_before = Pt(12)
        p_t.paragraph_format.space_after = Pt(4)
        run_t = p_t.add_run(caption)
        run_t.font.name = 'Arial'
        run_t.font.size = Pt(10)
        run_t.font.bold = True

        tbl = doc.add_table(rows=1, cols=1)
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        cell = tbl.cell(0, 0)
        cell.width = Inches(5.8)
        
        shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="F8FAFC"/>')
        cell._tc.get_or_add_tcPr().append(shd)
        tcBorders = parse_xml(
            f'<w:tcBorders {nsdecls("w")}>'
            f'<w:top w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>'
            f'<w:left w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>'
            f'<w:bottom w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>'
            f'<w:right w:val="single" w:sz="6" w:space="0" w:color="CBD5E1"/>'
            f'</w:tcBorders>'
        )
        cell._tc.get_or_add_tcPr().append(tcBorders)
        
        cp = cell.paragraphs[0]
        cp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        cp.paragraph_format.space_before = Pt(18)
        cp.paragraph_format.space_after = Pt(18)
        crun = cp.add_run(f"[ EVIDÊNCIA VISUAL DO SISTEMA VALIDATE ]\n\n{descricao_visual}")
        crun.font.name = 'Arial'
        crun.font.size = Pt(10)
        crun.font.italic = True
        crun.font.color.rgb = RGBColor(0x33, 0x41, 0x55)

        p_s = doc.add_paragraph()
        p_s.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_s.paragraph_format.space_before = Pt(4)
        p_s.paragraph_format.space_after = Pt(12)
        run_s = p_s.add_run(fonte)
        run_s.font.name = 'Arial'
        run_s.font.size = Pt(10)

    def add_table_data(caption, headers, rows, fonte="Fonte: Autoria própria (2026)."):
        p_c = doc.add_paragraph()
        p_c.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_c.paragraph_format.space_before = Pt(12)
        p_c.paragraph_format.space_after = Pt(4)
        run_c = p_c.add_run(caption)
        run_c.font.name = 'Arial'
        run_c.font.size = Pt(10)
        run_c.font.bold = True

        tbl = doc.add_table(rows=len(rows)+1, cols=len(headers))
        tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
        
        hdr_cells = tbl.rows[0].cells
        for i, header_text in enumerate(headers):
            hdr_cells[i].text = header_text
            p = hdr_cells[i].paragraphs[0]
            p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            p.paragraph_format.line_spacing = 1.15
            for r in p.runs:
                r.font.name = 'Arial'
                r.font.size = Pt(9.5)
                r.font.bold = True
                r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
            shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="0F243D"/>')
            hdr_cells[i]._tc.get_or_add_tcPr().append(shd)

        for r_idx, row_data in enumerate(rows):
            row_cells = tbl.rows[r_idx+1].cells
            for c_idx, cell_value in enumerate(row_data):
                row_cells[c_idx].text = str(cell_value)
                p = row_cells[c_idx].paragraphs[0]
                p.paragraph_format.line_spacing = 1.15
                for r in p.runs:
                    r.font.name = 'Arial'
                    r.font.size = Pt(9)
                if r_idx % 2 == 1:
                    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="F1F5F9"/>')
                    row_cells[c_idx]._tc.get_or_add_tcPr().append(shd)

        p_s = doc.add_paragraph()
        p_s.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_s.paragraph_format.space_before = Pt(4)
        p_s.paragraph_format.space_after = Pt(12)
        run_s = p_s.add_run(fonte)
        run_s.font.name = 'Arial'
        run_s.font.size = Pt(10)

    return doc, p_body, p_citacao_longa, h1, h2, h3, add_figura, add_table_data

print("Módulo construtor do Word inicializado.")
