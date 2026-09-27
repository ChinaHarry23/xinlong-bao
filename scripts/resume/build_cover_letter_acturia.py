#!/usr/bin/env python3
"""One-page cover letter: Graduate Software Engineer at Acturia AI."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_JUSTIFY, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Frame, Paragraph, Spacer

OUT = Path.home() / "Downloads" / "Xinlong_Bao_Cover_Letter_Acturia_AI.pdf"

NAVY = colors.Color(23 / 255, 50 / 255, 77 / 255)
ACCENT = colors.Color(31 / 255, 93 / 255, 140 / 255)
TEXT = colors.Color(17 / 255, 24 / 255, 39 / 255)
MUTED = colors.Color(71 / 255, 85 / 255, 105 / 255)
RULE = colors.Color(203 / 255, 213 / 255, 225 / 255)

PAGE_W, PAGE_H = A4
MARGIN_X = 18 * mm
MARGIN_TOP = 16 * mm
MARGIN_BOT = 16 * mm


def register_fonts() -> tuple[str, str]:
    candidates = [
        (
            "/System/Library/Fonts/Supplemental/Arial.ttf",
            "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        ),
        ("/Library/Fonts/Arial.ttf", "/Library/Fonts/Arial Bold.ttf"),
    ]
    for regular, bold in candidates:
        if Path(regular).exists() and Path(bold).exists():
            pdfmetrics.registerFont(TTFont("LetterSans", regular))
            pdfmetrics.registerFont(TTFont("LetterSans-Bold", bold))
            return "LetterSans", "LetterSans-Bold"
    return "Helvetica", "Helvetica-Bold"


FONT, FONT_BOLD = register_fonts()


def styles() -> dict[str, ParagraphStyle]:
    return {
        "name": ParagraphStyle(
            "name",
            fontName=FONT_BOLD,
            fontSize=16,
            leading=19,
            textColor=NAVY,
            spaceAfter=1,
        ),
        "contact": ParagraphStyle(
            "contact",
            fontName=FONT,
            fontSize=8.6,
            leading=11.5,
            textColor=MUTED,
            spaceAfter=8,
        ),
        "meta": ParagraphStyle(
            "meta",
            fontName=FONT,
            fontSize=9.5,
            leading=13,
            textColor=TEXT,
            spaceAfter=1,
        ),
        "salute": ParagraphStyle(
            "salute",
            fontName=FONT,
            fontSize=10.5,
            leading=14,
            textColor=TEXT,
            spaceBefore=10,
            spaceAfter=8,
        ),
        "body": ParagraphStyle(
            "body",
            fontName=FONT,
            fontSize=10.2,
            leading=13.8,
            textColor=TEXT,
            alignment=TA_JUSTIFY,
            spaceAfter=8,
        ),
        "close": ParagraphStyle(
            "close",
            fontName=FONT,
            fontSize=10.2,
            leading=13.8,
            textColor=TEXT,
            alignment=TA_LEFT,
            spaceBefore=4,
            spaceAfter=2,
        ),
        "sign": ParagraphStyle(
            "sign",
            fontName=FONT_BOLD,
            fontSize=11,
            leading=14,
            textColor=NAVY,
            spaceBefore=10,
        ),
    }


def story(s: dict[str, ParagraphStyle]) -> list:
    link = lambda href, label: f'<link href="{href}"><font color="#1F5D8C">{label}</font></link>'
    return [
        Paragraph("Xinlong Bao", s["name"]),
        Paragraph(
            "Sydney, Australia<br/>"
            f'{link("mailto:xbao0618@uni.sydney.edu.au", "xbao0618@uni.sydney.edu.au")} '
            "&nbsp;|&nbsp; "
            f'{link("mailto:hhwbxl1314@gmail.com", "hhwbxl1314@gmail.com")}<br/>'
            f'{link("https://xinlong-bao.com", "xinlong-bao.com")} '
            "&nbsp;|&nbsp; "
            f'{link("https://github.com/ChinaHarry23", "github.com/ChinaHarry23")}',
            s["contact"],
        ),
        Paragraph("11 September 2026", s["meta"]),
        Paragraph("Hiring Manager", s["meta"]),
        Paragraph("Acturia AI", s["meta"]),
        Paragraph("Macquarie Park NSW", s["meta"]),
        Paragraph("Dear Hiring Manager,", s["salute"]),
        Paragraph(
            "I am applying for the <b>Graduate Software Engineer &mdash; AI Product / Distributed Web Systems</b> "
            "role at Acturia AI. I graduated in Computer Engineering in April 2025 and I am now a Master of "
            "Computer Science (Advanced) student at the University of Sydney. I live in Sydney and I want the "
            "work this posting describes: a small team, real product problems, and code that has to hold together "
            "across backend services, APIs, retrieval, and the interface.",
            s["body"],
        ),
        Paragraph(
            "The work I keep is the work where several systems have to agree. "
            f'<b>{link("https://xinlong-bao.com/work/aisle", "Aisle")}</b> is a Next.js and React founder desk '
            "with four local-LLM agent seats &mdash; trend, creative, compliance, media &mdash; and a "
            "human-in-the-loop campaign state machine. The useful part is not a chat box. It is the path a brief "
            "takes through research, creatives, a banned-claim check, and a rewrite. "
            f'<b>{link("https://github.com/ChinaHarry23/bossify-with-claude", "Bossify")}</b> is a FastAPI service '
            "with SQLite: import coding-agent traces, score token spend, retrieve across sessions, and optionally "
            "run a local-LLM judge. "
            f'<b>{link("https://github.com/ChinaHarry23/Usyd-Mastery", "Usyd Mastery")}</b> is a JavaScript product '
            "with quizzes, knowledge graphs, and optional chat against a local LM Studio server. At Zhejiang "
            "Jubianyun I also shipped LangChain internal tools beside YOLO and robot work, so I am used to LLM "
            "workflows sitting next to other services rather than living in a demo.",
            s["body"],
        ),
        Paragraph(
            "I write JavaScript and TypeScript in Next.js and React, SQL in SQLite-backed tools, and backend "
            "services in FastAPI, with Node where a project needed it. I use AI-assisted coding every day; "
            "Bossify exists because I treat that workflow as something you can measure. I learn fastest when I "
            "can see the whole path from an API to the screen, which is why this role &mdash; product features "
            "that cut across system boundaries &mdash; is the one I am applying for.",
            s["body"],
        ),
        Paragraph(
            "I can work on-site in Macquarie Park. Evidence of how I think and build is at "
            f'{link("https://xinlong-bao.com/work", "xinlong-bao.com/work")} and '
            f'{link("https://github.com/ChinaHarry23", "github.com/ChinaHarry23")}, especially Aisle, Bossify, '
            "and Usyd Mastery. My CV is attached.",
            s["body"],
        ),
        Paragraph("Thank you for your time. I would welcome a conversation.", s["close"]),
        Paragraph("Yours sincerely,", s["close"]),
        Paragraph("Xinlong Bao", s["sign"]),
    ]


def build(path: Path) -> None:
    s = styles()
    c = canvas.Canvas(str(path), pagesize=A4)
    c.setTitle("Xinlong Bao — Cover Letter, Acturia AI")
    c.setAuthor("Xinlong Bao")
    c.setSubject("Graduate Software Engineer, Acturia AI")

    c.setFillColor(NAVY)
    c.rect(0, PAGE_H - 7 * mm, PAGE_W, 7 * mm, stroke=0, fill=1)
    c.setFillColor(ACCENT)
    c.rect(0, PAGE_H - 8.2 * mm, PAGE_W, 1.2 * mm, stroke=0, fill=1)

    frame = Frame(
        MARGIN_X,
        MARGIN_BOT,
        PAGE_W - 2 * MARGIN_X,
        PAGE_H - MARGIN_TOP - MARGIN_BOT - 4 * mm,
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
        showBoundary=0,
    )
    leftover = story(s)
    before = len(leftover)
    frame.addFromList(leftover, c)
    if leftover:
        raise SystemExit(f"Cover letter overflow: {len(leftover)} of {before} flowables did not fit.")

    c.setFont(FONT, 7)
    c.setFillColor(MUTED)
    c.drawString(MARGIN_X, 10 * mm, "Graduate Software Engineer — Acturia AI, Macquarie Park")
    c.drawRightString(PAGE_W - MARGIN_X, 10 * mm, "xinlong-bao.com")
    c.save()
    print(f"Wrote {path}")


if __name__ == "__main__":
    build(OUT)
