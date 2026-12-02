import type { ReactNode } from "react";
import Link from "next/link";
import {
  bench,
  chineseName,
  education,
  email,
  experience,
  faceitUrl,
  githubUrl,
  linkedinUrl,
  publications,
  resumePath,
  scholarUrl,
  xUrl,
} from "@/lib/bio";
import type { Contributions } from "@/lib/contributions";
import { projects, spotlight } from "@/lib/projects";
import { ProjectRows } from "@/components/ProjectRows";
import { Contributions as ContributionGraph } from "@/components/portfolio/Contributions";
import { IsometricMark } from "@/components/portfolio/Mark";
import { CopyEmail, SydneyClock, Tagline } from "@/components/portfolio/widgets";

const taglines = [
  "Curiosity, in motion.",
  "Wearable haptics and spatial computing.",
  "Master's student in Sydney.",
  "Computer science, and the other CS.",
] as const;

const stills = [
  { src: "/life/vision-pro.png", alt: "Apple Vision Pro, the headset the gloves talk to", caption: "Apple Vision Pro" },
  { src: "/life/gloves-bench.png", alt: "Left haptic glove on the bench, ESP32 and fingertip actuators", caption: "The gloves" },
  { src: "/life/vr-desk.jpg", alt: "Escape-room desk with laptop, wall keypad, clock, and candles", caption: "The room" },
];

const stack = [
  {
    name: "Hardware",
    items: [
      ["ESP32", "https://www.espressif.com/en/products/socs/esp32"],
      ["Apple Vision Pro", "https://www.apple.com/apple-vision-pro/"],
      ["Unity", "https://unity.com/"],
      ["UDP", ""],
    ],
  },
  {
    name: "Software",
    items: [
      ["TypeScript", "https://www.typescriptlang.org/"],
      ["Next.js", "https://nextjs.org/"],
      ["React", "https://react.dev/"],
      ["Python", "https://www.python.org/"],
      ["FastAPI", "https://fastapi.tiangolo.com/"],
      ["Swift", "https://www.swift.org/"],
    ],
  },
  {
    name: "Learning",
    items: [
      ["SQLite", "https://www.sqlite.org/"],
      ["KaTeX", "https://katex.org/"],
      ["FSRS", "https://github.com/open-spaced-repetition/fsrs4anki"],
      ["SM-2", ""],
    ],
  },
  {
    name: "Research",
    items: [
      ["LangChain", "https://www.langchain.com/"],
      ["LM Studio", "https://lmstudio.ai/"],
      ["YOLO", "https://docs.ultralytics.com/"],
    ],
  },
] as const;

const socials = [
  { label: "GitHub", href: githubUrl, icon: <GitHubIcon /> },
  { label: "X", href: xUrl, icon: <XIcon /> },
  { label: "LinkedIn", href: linkedinUrl, icon: <LinkedInIcon /> },
  { label: "Google Scholar", href: scholarUrl, icon: <ScholarIcon /> },
  { label: "FACEIT", href: faceitUrl, icon: <FaceitIcon /> },
];

export function HomePortfolio({ contributions }: { contributions: Contributions | null }) {
  return (
    <>
      <section className="profile-block bleed" aria-labelledby="profile-name">
        <p className="dim-w" aria-hidden="true"><span>768</span></p>
        <div className="profile">
          <IsometricMark />
          <div className="avatar-wrap">
            <p className="dim-d" aria-hidden="true">Ø 160</p>
            <img
              className="avatar"
              src="/portrait.png"
              alt="Xinlong Bao"
              width={460}
              height={460}
              fetchPriority="high"
            />
          </div>
          <div className="identity">
            <h1 id="profile-name">
              Xinlong Bao <span className="font-cjk" lang="zh-Hans">{chineseName}</span>
            </h1>
            <Tagline lines={taglines} />
          </div>
        </div>
      </section>

      <section className="overview" aria-label="Overview">
        <div className="intro span-2">
          <CodeIcon />
          <p>
            Computer science student <span className="muted">@</span>{" "}
            <a href="#education">University of Sydney</a>
          </p>
        </div>
        <div className="intro">
          <PinIcon />
          <p>
            <a href="https://www.google.com/maps/search/?api=1&query=Sydney%20Australia" target="_blank" rel="noreferrer">
              Sydney, Australia
            </a>
          </p>
        </div>
        <div className="intro">
          <ClockIcon />
          <p><SydneyClock /></p>
        </div>
        <div className="intro">
          <MailIcon />
          <p>
            <a href={`mailto:${email}`}>{email}</a>
            <CopyEmail email={email} />
          </p>
        </div>
        <div className="intro">
          <FileIcon />
          <p><a href={resumePath}>Résumé (PDF)</a></p>
        </div>
      </section>

      <div className="social-block bleed">
        <p className="hand-note hand-note-left" aria-hidden="true">follow me</p>
        <ul className="socials">
          {socials.map((item) => (
            <li key={item.label}>
              <a href={item.href} target="_blank" rel="noreferrer" aria-label={item.label} title={item.label}>
                {item.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <section className="bleed" aria-label="Activity calendar">
        <ContributionGraph github={contributions} />
      </section>

      <div className="stripe" aria-hidden="true" />

      <section className="bleed" aria-labelledby="about">
        <header className="panel-head"><h2 id="about">About</h2></header>
        <div className="prose">
          <ul className="bullets">
            <li>
              I’m Xinlong Bao — Harry, <span className="font-cjk" lang="zh-Hans">{chineseName}</span> — studying computer science in Sydney and building across wearable haptics, spatial computing, and software.
            </li>
            <li>
              I care about the loop from a line of code to something you can hold: gloves that answer a Vision Pro collision, local study tools, agent desks.
            </li>
            <li>
              The other CS is Counter-Strike. Same letters, different queue. On FACEIT I am{" "}
              <a href={faceitUrl} target="_blank" rel="noreferrer">Chinaharry17</a>.
            </li>
          </ul>
        </div>
      </section>

      <section className="bleed" aria-label="Numbers">
        <dl className="stats">
          <div><dt>Projects</dt><dd>{String(projects.length).padStart(2, "0")}</dd></div>
          <div><dt>First-author IEEE papers</dt><dd>{String(publications.length).padStart(2, "0")}</dd></div>
          <div><dt>Machines on the bench</dt><dd>{String(bench.length).padStart(2, "0")}</dd></div>
        </dl>
      </section>

      <div className="stripe" aria-hidden="true" />

      <section className="bleed" aria-labelledby="selected">
        <header className="panel-head"><h2 id="selected"><a href="#selected">Selected</a></h2></header>
        {stills.map((still) => (
          <figure key={still.src} className="still">
            <Link href="/work/haptic-glove">
              <img src={still.src} alt={still.alt} />
            </Link>
            <figcaption>
              <span>{still.caption}</span>
              <Link href="/work/haptic-glove">Case study</Link>
            </figcaption>
          </figure>
        ))}
      </section>

      <div className="stripe" aria-hidden="true" />

      <section className="bleed" aria-labelledby="projects">
        <header className="panel-head">
          <h2 id="projects"><a href="#projects">Projects</a><sup>{spotlight.length}</sup></h2>
        </header>
        <ProjectRows projects={spotlight} />
        <p className="more-link"><Link href="/work">All {projects.length} projects</Link></p>
      </section>

      <div className="stripe" aria-hidden="true" />

      <section className="bleed" aria-labelledby="stack">
        <header className="panel-head"><h2 id="stack"><a href="#stack">Stack</a></h2></header>
        {stack.map((group, index) => (
          <div key={group.name} className="stack-row">
            <h3 id={`stack-${group.name.toLowerCase()}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {group.name}
            </h3>
            <ul className="pills" aria-labelledby={`stack-${group.name.toLowerCase()}`}>
              {group.items.map(([name, href]) => (
                <li key={name}>
                  {href ? <a href={href} target="_blank" rel="noreferrer">{name}</a> : <span>{name}</span>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <div className="stripe" aria-hidden="true" />

      <section className="bleed" aria-labelledby="experience">
        <header className="panel-head"><h2 id="experience"><a href="#experience">Experience</a></h2></header>
        {experience.map((job) => (
          <article key={job.place} className="record">
            <div className="record-top">
              <h3>{job.place}</h3>
              <p>{job.where}</p>
            </div>
            <p className="record-meta">{job.detail}</p>
            <ul className="bullets">
              {job.notes.map((note) => <li key={note}>{note}</li>)}
            </ul>
          </article>
        ))}
      </section>

      <div className="stripe" aria-hidden="true" />

      <section className="bleed" aria-labelledby="education">
        <header className="panel-head"><h2 id="education"><a href="#education">Education</a></h2></header>
        {education.map((row) => (
          <article key={row.place} className="record">
            <div className="record-top">
              <h3>
                {row.place.startsWith("University of Sydney") ? (
                  <a href="https://www.sydney.edu.au/" target="_blank" rel="noreferrer">{row.place}</a>
                ) : row.place.startsWith("De La Salle") ? (
                  <a href="https://www.dlsu.edu.ph/" target="_blank" rel="noreferrer">{row.place}</a>
                ) : row.place}
              </h3>
              <p>{row.where}</p>
            </div>
            <p className="record-meta">{row.detail}</p>
          </article>
        ))}
      </section>

      <div className="stripe" aria-hidden="true" />

      <section className="bleed" aria-labelledby="papers">
        <header className="panel-head"><h2 id="papers"><a href="#papers">Papers</a></h2></header>
        {publications.map((paper) => (
          <article key={paper.title} className="record">
            <h3>{paper.title}</h3>
            <p className="record-meta">{paper.venue}</p>
          </article>
        ))}
        <p className="more-link"><a href={scholarUrl} target="_blank" rel="noreferrer">Google Scholar</a></p>
      </section>

      <div className="stripe" aria-hidden="true" />

      <section className="bleed" aria-labelledby="bench">
        <header className="panel-head"><h2 id="bench"><a href="#bench">Bench</a></h2></header>
        <ul className="bench-rows">
          {bench.map((machine) => (
            <li key={`${machine.name}-${machine.kind}`}>
              <img src={machine.src} alt={machine.alt} data-fit={machine.fit} />
              <div>
                <h3>{machine.name} <span>{machine.kind}</span></h3>
                <p className="spec">{machine.spec}</p>
                {machine.note && <p>{machine.note}</p>}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <div className="stripe" aria-hidden="true" />

      <section className="closing" aria-labelledby="off-duty">
        <header className="panel-head"><h2 id="off-duty"><a href="#off-duty">Two kinds of CS</a></h2></header>
        <div className="prose">
          <p>
            Computer science by degree. Counter-Strike by habit — AWP, on FACEIT as{" "}
            <a href={faceitUrl} target="_blank" rel="noreferrer">Chinaharry17</a>.
            Master’s now, expected November 2027. The PhD is the longer queue.
          </p>
        </div>
      </section>
    </>
  );
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

function CodeIcon() {
  return <Icon><path d="m8 8-4 4 4 4M16 8l4 4-4 4" /></Icon>;
}
function PinIcon() {
  return <Icon><path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11Z" /><circle cx="12" cy="10" r="2.2" /></Icon>;
}
function ClockIcon() {
  return <Icon><circle cx="12" cy="12" r="8" /><path d="M12 8v4.5L15 15" /></Icon>;
}
function MailIcon() {
  return <Icon><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></Icon>;
}
function FileIcon() {
  return <Icon><path d="M7 3.5h7l4 4V20.5H7Z" /><path d="M14 3.5V8h4.5" /></Icon>;
}
function GitHubIcon() {
  return <Icon><path d="M9 19c-4 1.2-4-2-6-2m12 4v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.3 1.2a11.4 11.4 0 0 0-6 0C6.7 1.6 5.7 1.9 5.7 1.9a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.3 8.3c0 4.6 2.8 5.6 5.5 6a2.8 2.8 0 0 0-.8 2.2V21" /></Icon>;
}
function XIcon() {
  return <Icon><path d="M5 5 19 19M19 5 5 19" /></Icon>;
}
function LinkedInIcon() {
  return <Icon><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 11v6M8 8h.01M12 17v-4.2a2 2 0 0 1 4 0V17" /></Icon>;
}
function ScholarIcon() {
  return <Icon><path d="m3 10 9-5 9 5-9 5-9-5Z" /><path d="M7 12.5V17c0 .8 2.2 2.5 5 2.5s5-1.7 5-2.5v-4.5" /></Icon>;
}
function FaceitIcon() {
  return <Icon><circle cx="12" cy="12" r="7" /><path d="M12 3.5V7M12 17v3.5M3.5 12H7M17 12h3.5" /></Icon>;
}
