#!/usr/bin/env python3
"""Build Xinlong Bao's one-page A4 resume from the portfolio project list."""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_JUSTIFY, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen import canvas
from reportlab.platypus import Frame, Paragraph, Spacer, Table, TableStyle

ROOT = Path(__file__).resolve().parent
HEADSHOT = ROOT / "headshot.png"
OUT_SITE = ROOT.parents[1] / "public" / "xinlong-bao.pdf"
OUT_DOWNLOADS = Path.home() / "Downloads" / "Xinlong_Bao_Resume.pdf"

NAVY = colors.Color(23 / 255, 50 / 255, 77 / 255)
ACCENT = colors.Color(31 / 255, 93 / 255, 140 / 255)
TEXT = colors.Color(17 / 255, 24 / 255, 39 / 255)
MUTED = colors.Color(71 / 255, 85 / 255, 105 / 255)
RULE = colors.Color(203 / 255, 213 / 255, 225 / 255)
WHITE = colors.white

PAGE_W, PAGE_H = A4
MARGIN = 11 * mm
SIDEBAR_W = 58 * mm
GAP = 6.5 * mm
PHOTO_D = 38 * mm


def register_fonts() -> tuple[str, str]:
    candidates = [
        (
            "/System/Library/Fonts/Supplemental/Arial.ttf",
            "/System/Library/Fonts/Supplemental/Arial Bold.ttf",
        ),
        (
            "/Library/Fonts/Arial.ttf",
            "/Library/Fonts/Arial Bold.ttf",
        ),
        (
            "/System/Library/Fonts/Helvetica.ttc",
            "/System/Library/Fonts/Helvetica.ttc",
        ),
    ]
    for regular, bold in candidates:
        if Path(regular).exists() and Path(bold).exists():
            pdfmetrics.registerFont(TTFont("ResumeSans", regular))
            pdfmetrics.registerFont(TTFont("ResumeSans-Bold", bold))
            return "ResumeSans", "ResumeSans-Bold"
    return "Helvetica", "Helvetica-Bold"


FONT, FONT_BOLD = register_fonts()


def styles() -> dict[str, ParagraphStyle]:
    return {
        "name": ParagraphStyle(
            "name",
            fontName=FONT_BOLD,
            fontSize=20,
            leading=22,
            textColor=TEXT,
            spaceAfter=0,
        ),
        "role": ParagraphStyle(
            "role",
            fontName=FONT,
            fontSize=9,
            leading=12,
            textColor=ACCENT,
            spaceAfter=3,
        ),
        "summary": ParagraphStyle(
            "summary",
            fontName=FONT,
            fontSize=8.2,
            leading=10.8,
            textColor=TEXT,
            alignment=TA_JUSTIFY,
            spaceAfter=4,
        ),
        "h": ParagraphStyle(
            "h",
            fontName=FONT_BOLD,
            fontSize=9.4,
            leading=12,
            textColor=ACCENT,
            spaceBefore=4,
            spaceAfter=2,
        ),
        "job": ParagraphStyle(
            "job",
            fontName=FONT_BOLD,
            fontSize=9,
            leading=11.5,
            textColor=TEXT,
        ),
        "meta": ParagraphStyle(
            "meta",
            fontName=FONT,
            fontSize=8,
            leading=10.5,
            textColor=MUTED,
            alignment=TA_RIGHT,
        ),
        "detail": ParagraphStyle(
            "detail",
            fontName=FONT,
            fontSize=8.3,
            leading=11,
            textColor=TEXT,
            spaceAfter=1,
        ),
        "bullet": ParagraphStyle(
            "bullet",
            fontName=FONT,
            fontSize=8.2,
            leading=10.8,
            textColor=TEXT,
            leftIndent=8,
            bulletIndent=0,
            spaceAfter=1.2,
        ),
        "proj_block": ParagraphStyle(
            "proj_block",
            fontName=FONT,
            fontSize=8.2,
            leading=10.8,
            textColor=TEXT,
            spaceBefore=2.5,
            spaceAfter=3,
        ),
        "proj": ParagraphStyle(
            "proj",
            fontName=FONT_BOLD,
            fontSize=9.2,
            leading=12,
            textColor=ACCENT,
            spaceBefore=4,
            spaceAfter=1,
        ),
        "tech": ParagraphStyle(
            "tech",
            fontName=FONT,
            fontSize=8,
            leading=10.6,
            textColor=TEXT,
        ),
        "side_h": ParagraphStyle(
            "side_h",
            fontName=FONT_BOLD,
            fontSize=8.6,
            leading=11,
            textColor=WHITE,
            spaceBefore=8,
            spaceAfter=3,
        ),
        "side_k": ParagraphStyle(
            "side_k",
            fontName=FONT_BOLD,
            fontSize=7.4,
            leading=9.4,
            textColor=colors.Color(186 / 255, 230 / 255, 253 / 255),
            spaceBefore=3,
            spaceAfter=0.5,
        ),
        "side_v": ParagraphStyle(
            "side_v",
            fontName=FONT,
            fontSize=7.4,
            leading=9.6,
            textColor=WHITE,
            spaceAfter=1.5,
        ),
        "side_link": ParagraphStyle(
            "side_link",
            fontName=FONT,
            fontSize=7.4,
            leading=9.6,
            textColor=WHITE,
            spaceAfter=1.5,
        ),
    }


def section_heading(text: str, s: dict[str, ParagraphStyle]) -> list:
    return [
        Paragraph(text.upper(), s["h"]),
        Table(
            [[""]],
            colWidths=[PAGE_W - MARGIN * 2 - SIDEBAR_W - GAP],
            rowHeights=[0.6],
            style=TableStyle(
                [
                    ("LINEBELOW", (0, 0), (-1, -1), 0.6, RULE),
                    ("TOPPADDING", (0, 0), (-1, -1), 0),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                    ("LEFTPADDING", (0, 0), (-1, -1), 0),
                    ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ]
            ),
        ),
    ]


def two_col(left: str, right: str, s: dict[str, ParagraphStyle], width: float) -> Table:
    t = Table(
        [[Paragraph(left, s["job"]), Paragraph(right, s["meta"])]],
        colWidths=[width * 0.76, width * 0.24],
    )
    t.setStyle(
        TableStyle(
            [
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("TOPPADDING", (0, 0), (-1, -1), 1),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0.5),
            ]
        )
    )
    return t


def draw_circle_photo(c: canvas.Canvas, x: float, y: float, d: float) -> None:
    c.saveState()
    p = c.beginPath()
    p.circle(x + d / 2, y + d / 2, d / 2)
    c.clipPath(p, stroke=0, fill=0)
    c.drawImage(str(HEADSHOT), x, y, d, d, mask="auto")
    c.restoreState()
    c.setStrokeColor(WHITE)
    c.setLineWidth(1.6)
    c.circle(x + d / 2, y + d / 2, d / 2, stroke=1, fill=0)


def draw_sidebar(c: canvas.Canvas, s: dict[str, ParagraphStyle]) -> None:
    x = MARGIN
    y = MARGIN
    h = PAGE_H - 2 * MARGIN
    c.setFillColor(NAVY)
    c.roundRect(x, y, SIDEBAR_W, h, 8, stroke=0, fill=1)

    inner_x = x + 5.5 * mm
    inner_w = SIDEBAR_W - 11 * mm
    photo_x = x + (SIDEBAR_W - PHOTO_D) / 2
    photo_y = PAGE_H - MARGIN - 8 * mm - PHOTO_D
    draw_circle_photo(c, photo_x, photo_y, PHOTO_D)
    top = photo_y - 5 * mm

    story: list = []
    story.append(Paragraph("CONTACT", s["side_h"]))
    story.append(Paragraph("Email", s["side_k"]))
    story.append(
        Paragraph(
            '<link href="mailto:hhwbxl1314@gmail.com"><font color="white">hhwbxl1314@gmail.com</font></link>',
            s["side_link"],
        )
    )
    story.append(Paragraph("USYD email", s["side_k"]))
    story.append(
        Paragraph(
            '<link href="mailto:xbao0618@uni.sydney.edu.au"><font color="white">xbao0618@uni.sydney.edu.au</font></link>',
            s["side_link"],
        )
    )
    story.append(Paragraph("Location", s["side_k"]))
    story.append(Paragraph("Sydney, Australia", s["side_v"]))
    story.append(Paragraph("Website", s["side_k"]))
    story.append(
        Paragraph(
            '<link href="https://xinlong-bao.com"><font color="white">xinlong-bao.com</font></link>',
            s["side_link"],
        )
    )
    story.append(Paragraph("GitHub", s["side_k"]))
    story.append(
        Paragraph(
            '<link href="https://github.com/ChinaHarry23"><font color="white">github.com/ChinaHarry23</font></link>',
            s["side_link"],
        )
    )
    story.append(Paragraph("LinkedIn", s["side_k"]))
    story.append(
        Paragraph(
            '<link href="https://www.linkedin.com/in/xinlong-bao-52066a343/"><font color="white">linkedin.com/in/xinlong-bao</font></link>',
            s["side_link"],
        )
    )
    story.append(Paragraph("Google Scholar", s["side_k"]))
    story.append(
        Paragraph(
            '<link href="https://scholar.google.com/citations?user=PgAwSFwAAAAJ"><font color="white">scholar.google.com/citations</font></link>',
            s["side_link"],
        )
    )

    story.append(Paragraph("CORE SKILLS", s["side_h"]))
    story.append(Paragraph("AI/ML", s["side_k"]))
    story.append(
        Paragraph(
            "Machine learning, deep learning, reinforcement learning, computer vision, local LLMs",
            s["side_v"],
        )
    )
    story.append(Paragraph("Engineering", s["side_k"]))
    story.append(
        Paragraph(
            "Robotics, embedded systems, haptic systems, full-stack apps, native macOS",
            s["side_v"],
        )
    )
    story.append(Paragraph("Tools", s["side_k"]))
    story.append(
        Paragraph(
            "PyTorch, TensorFlow, LangChain, ROS, Unity, Next.js, FastAPI, SwiftUI, Git, Linux, Docker, LM Studio, Ollama",
            s["side_v"],
        )
    )

    story.append(Paragraph("LANGUAGES", s["side_h"]))
    story.append(Paragraph("Chinese Mandarin - Native", s["side_v"]))
    story.append(Paragraph("English - Fluent", s["side_v"]))
    story.append(Paragraph("TOEFL iBT 104, CEFR C1", s["side_v"]))

    frame = Frame(
        inner_x,
        y + 6 * mm,
        inner_w,
        top - (y + 6 * mm),
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
        showBoundary=0,
    )
    frame.addFromList(story, c)


def main_story(s: dict[str, ParagraphStyle], width: float) -> list:
    b = lambda t: Paragraph(f"• {t}", s["bullet"])
    story: list = [
        Paragraph("Xinlong Bao", s["name"]),
        Paragraph(
            "Master of Computer Science Student | AI &amp; Robotics Engineer | LLM, Computer Vision and Reinforcement Learning",
            s["role"],
        ),
        Paragraph(
            "Master of Computer Science (Advanced) student at the University of Sydney with a Computer Engineering background and industry experience in AI robotics, LLM applications, computer vision and embedded systems. Builds practical systems across robotics, AR haptics and local-first AI tools, with two IEEE publications. Portfolio: <link href='https://xinlong-bao.com/work'><font color='#1F5D8C'>xinlong-bao.com/work</font></link>.",
            s["summary"],
        ),
    ]

    story += section_heading("Education", s)
    story.append(two_col("University of Sydney (USYD)", "Sydney, Australia", s, width))
    story.append(
        Paragraph(
            "Master of Computer Science (Advanced) | Expected graduation: November 2027",
            s["detail"],
        )
    )
    story.append(
        two_col(
            "De La Salle University, Gokongwei College of Engineering",
            "Manila, Philippines",
            s,
            width,
        )
    )
    story.append(
        Paragraph(
            "Bachelor of Science in Computer Engineering | Graduated: April 2025",
            s["detail"],
        )
    )
    story.append(Spacer(1, 2))
    story += section_heading("Experience", s)
    story.append(
        two_col(
            "Zhejiang Jubianyun Technology Co., Ltd.",
            "Feb 2025 – Aug 2025",
            s,
            width,
        )
    )
    story.append(
        Paragraph("AI &amp; Robotics Algorithm Engineer | Ningbo, China", s["detail"])
    )
    story.append(
        b(
            "Led reinforcement learning training and secondary development for Unitree Go2 EDU and Agibot X1 humanoid robots in nuclear power plant scenarios."
        )
    )
    story.append(
        b(
            "Applied YOLO-based computer vision for construction-site classification and monitoring; supported local and cloud recognition systems."
        )
    )
    story.append(
        b(
            "Built LLM-powered internal applications with LM Studio APIs and LangChain, including web chatbot workflows."
        )
    )
    story.append(
        b(
            "Provided Chinese-English technical translation for EDF visits, presentations and closed-door technical meetings."
        )
    )
    story.append(Spacer(1, 1.5))
    story.append(
        two_col(
            "DLSU Institute of Biomedical Engineering",
            "May–Aug 2024",
            s,
            width,
        )
    )
    story.append(
        Paragraph("Software Engineering Intern | Health Technologies | Manila, Philippines", s["detail"])
    )
    story.append(
        b(
            "Prototyped Android, iOS and web apps for rehabilitation robotics; contributed to UI/UX and production-ready delivery."
        )
    )
    story.append(Spacer(1, 2))
    story += section_heading("Selected Projects", s)

    story.append(
        Paragraph(
            '<link href="https://xinlong-bao.com/work/haptic-glove">Haptic Glove for Apple Vision Pro</link> · 2023–24',
            s["proj"],
        )
    )
    story.append(
        b("Co-developed an ESP32 wearable for an AR escape room, combining force, pin-array, vibration and thermoelectric feedback.")
    )
    story.append(
        b("Linked Unity XR Hands collision events to three ESP32 nodes over Wi-Fi/UDP to trigger feedback during virtual object interactions.")
    )
    story.append(
        Paragraph(
            '<link href="https://github.com/ChinaHarry23/bossify-with-claude">Bossify</link> · 2026',
            s["proj"],
        )
    )
    story.append(
        b("Built a local-first auditor that imports Claude Code, Codex, Cursor and Aider sessions and scores outcomes against token spend.")
    )
    story.append(
        b("Implemented a FastAPI dashboard backed by SQLite, with session-level cost breakdowns and optional LLM reviews via LM Studio or Ollama.")
    )

    supporting_projects = [
        (
            '<link href="https://github.com/ChinaHarry23/Usyd-Mastery">Usyd Mastery</link> · 2026',
            "Bilingual USYD course hubs with quizzes, SM-2 flashcards, knowledge graphs and an optional local AI tutor.",
        ),
        (
            '<link href="https://xinlong-bao.com/work/learnpdf">LearnPDF</link> · 2026',
            "SwiftUI macOS study app with PDF and Office import, FSRS flashcards and AI-generated quizzes.",
        ),
    ]
    for title, blurb in supporting_projects:
        story.append(
            Paragraph(
                f'<font color="#1F5D8C"><b>{title}</b></font><br/>{blurb}',
                s["proj_block"],
            )
        )

    story.append(Spacer(1, 3))
    story += section_heading("Publications", s)
    story.append(
        Paragraph(
            'IEEE GEM 2025: Design and Development of Haptic Gloves and Temperature Feedback Module for Apple Vision Pro',
            s["detail"],
        )
    )
    story.append(
        Paragraph(
            'IEEE HNICEM 2023: A Software Management System Solution for Digitalization and Automation in Construction Sector',
            s["detail"],
        )
    )

    story.append(Spacer(1, 4))
    story += section_heading("Technical Summary", s)
    story.append(
        Paragraph(
            "<b>Programming:</b> Python, C/C++, Java, Swift, JavaScript/TypeScript &nbsp;&nbsp; <b>AI/ML:</b> ML, DL, RL, CV, LLMs",
            s["tech"],
        )
    )
    story.append(
        Paragraph(
            "<b>Frameworks:</b> PyTorch, TensorFlow, LangChain, ROS, Unity, Next.js, FastAPI, SwiftUI",
            s["tech"],
        )
    )
    story.append(
        Paragraph(
            "<b>Hardware:</b> PCB design, embedded systems, robotics prototyping, haptic systems",
            s["tech"],
        )
    )
    return story


def build(path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    s = styles()
    main_x = MARGIN + SIDEBAR_W + GAP
    main_w = PAGE_W - main_x - MARGIN
    main_y = MARGIN + 5 * mm
    main_h = PAGE_H - 2 * MARGIN - 6 * mm

    c = canvas.Canvas(str(path), pagesize=A4)
    c.setTitle("Xinlong Bao — Resume")
    c.setAuthor("Xinlong Bao")
    c.setSubject("AI, robotics, computer vision and local LLM systems")
    draw_sidebar(c, s)

    frame = Frame(
        main_x,
        main_y,
        main_w,
        main_h,
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
        showBoundary=0,
    )
    story = main_story(s, main_w)
    frame.addFromList(story, c)
    if story:
        raise SystemExit("Resume content exceeds one A4 page.")

    c.setFont(FONT, 6.5)
    c.setFillColor(MUTED)
    c.drawRightString(
        PAGE_W - MARGIN,
        7 * mm,
        "Clickable links enabled in PDF  ·  xinlong-bao.com",
    )
    c.save()
    print(f"Wrote {path} (1 page)")


if __name__ == "__main__":
    build(OUT_SITE)
    build(OUT_DOWNLOADS)
