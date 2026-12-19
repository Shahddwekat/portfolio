import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { Button, Card, Chip, Tabs, buttonVariants } from "@heroui/react";
import { me, stats, projects, moreProjects, experience, education, skills, categories, type Project } from "./data";

// A link that looks like a HeroUI button
const LinkButton = ({ href, variant = "outline", className = "", children }: { href: string; variant?: "primary" | "outline" | "secondary" | "ghost"; className?: string; children: ReactNode }) => (
  <a href={href} className={`${buttonVariants({ variant })} ${className}`}>{children}</a>
);

// Small numbered label above each section title, like "01 — Selected work"
const Eyebrow = ({ n, children }: { n: string; children: ReactNode }) => <p className="eyebrow">{n} — {children}</p>;

// Gentle fade-in as things scroll into view
function useReveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((el) => { el.classList.add("rv"); io.observe(el); });
    return () => io.disconnect();
  }, []);
}
const delay = (i: number) => ({ "--d": `${(i % 3) * 80}ms` }) as CSSProperties;

function ProjectCard({ p, i, pop }: { p: Project; i: number; pop: boolean }) {
  return (
    <Card id={p.id} className={pop ? "proj pop" : "proj"} data-reveal={pop ? undefined : true} style={delay(i)}>
      {/* coloured title block */}
      <Card.Header className="proj-head">
        <div className="proj-top">
          <span className="label">{p.label}</span>
          {p.meta && <span className={p.meta === "Live" ? "meta live-dot" : "meta"}>{p.meta}</span>}
        </div>
        <Card.Title className="proj-title">{p.title}</Card.Title>
      </Card.Header>
      {/* round icon in the corner: opens the live site, the words show on hover */}
      {p.live && (
        <a className="live" href={p.live}>
          <span>{p.liveLabel ?? "Open app"}</span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="M7 4H3.5v10.5H14V11M10 3h5v5M15 3L8 10" /></svg>
        </a>
      )}
      <Card.Content className="proj-body">
        {p.text.map((t) => <p key={t}>{t}</p>)}
      </Card.Content>
      <div className="tags">
        {p.tags.map((t) => <Chip key={t} size="sm" variant="secondary" className="tag">{t}</Chip>)}
      </div>
      {/* "View code" fills the bottom edge */}
      {p.code && (
        <Card.Footer className="proj-foot">
          <a href={p.code}>View code <span aria-hidden="true">→</span></a>
        </Card.Footer>
      )}
    </Card>
  );
}

const FILTERS = ["All", ...categories] as const;

export default function App() {
  const [filter, setFilter] = useState("All");
  const [changed, setChanged] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  useReveal();

  const pick = (list: Project[]) => (filter === "All" ? list : list.filter((p) => p.cats.includes(filter as never)));
  const main = pick(projects);
  const more = pick(moreProjects);
  const [degree, ...courses] = education;

  const copy = async () => {
    try { await navigator.clipboard.writeText(me.email); setCopied("Copied"); }
    catch { setCopied("Select the address"); }
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <>
      {/* Opening screen: your name, then the page */}
      <div className="intro" aria-hidden="true"><b>{me.name.join(" ")}</b><i /></div>

      {/* ===== TOP: menu, name, intro, numbers ===== */}
      <header className="top" id="top">
        <nav className="bar in" aria-label="Main">
          <a className="logo" href="#top">{me.logo}</a>
          <div className="links">
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#education">Education</a>
          </div>
          <LinkButton href="#contact" variant="primary" className="pill mint">Get in touch</LinkButton>
        </nav>

        <svg className="rings" viewBox="0 0 600 600" aria-hidden="true">
          <circle cx="360" cy="300" r="260" /><circle cx="360" cy="300" r="180" /><circle cx="360" cy="300" r="100" /><path d="M360 0V600" />
        </svg>

        <div className="hero in">
          <div>
            <Chip variant="secondary" className="status"><i aria-hidden="true" />{me.status}</Chip>
            <h1>{me.name[0]}<br />{me.name[1]}</h1>
            <p className="role">{me.role}</p>
          </div>
          <div className="hero-text">
            <p>{me.intro}</p>
            <div className="acts">
              <LinkButton href="#projects" variant="primary" className="pill mint">See my projects</LinkButton>
              <LinkButton href={me.github} className="pill">GitHub</LinkButton>
              <LinkButton href={me.linkedin} className="pill">LinkedIn</LinkButton>
            </div>
          </div>
        </div>

        <dl className="stats in">
          {stats.map((s) => (
            <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
          ))}
        </dl>
      </header>

      <main>
        {/* ===== PROJECTS ===== */}
        <section className="band" id="projects">
          <div className="in">
            <Tabs className="filter" selectedKey={filter} onSelectionChange={(k) => { setFilter(String(k)); setChanged(true); }}>
              <div className="sechead">
                <div>
                  <Eyebrow n="01">Selected work</Eyebrow>
                  <h2>Projects</h2>
                </div>
                <Tabs.ListContainer>
                  <Tabs.List aria-label="Filter projects">
                    {FILTERS.map((t) => (
                      <Tabs.Tab key={t} id={t}>{t}<Tabs.Indicator /></Tabs.Tab>
                    ))}
                  </Tabs.List>
                </Tabs.ListContainer>
              </div>

              {FILTERS.map((t) => (
                <Tabs.Panel key={t} id={t} className="panel">
                  {main.length > 0 && (
                    <div className="cards">
                      {main.map((p, i) => <ProjectCard key={p.id} p={p} i={i} pop={changed} />)}
                    </div>
                  )}

                  {more.length > 0 && (
                    <>
                      <h3 className="sub">More projects</h3>
                      <ul className="more">
                        {more.map((p) => (
                          <li key={p.id} className={changed ? "pop" : undefined}>
                            <div>
                              <h4>{p.title}</h4>
                              <p className="mono">{p.tags.join(" · ")}</p>
                            </div>
                            <p>{p.text[0]}</p>
                            {p.code && <a href={p.code}>View code <span aria-hidden="true">→</span></a>}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </Tabs.Panel>
              ))}
            </Tabs>
          </div>
        </section>

        {/* ===== EXPERIENCE and EDUCATION, side by side ===== */}
        <section className="band two in">
          <div id="experience">
            <Eyebrow n="02">Experience</Eyebrow>
            <h2>Where I've worked</h2>
            <ol className="jobs">
              {experience.map((e, i) => (
                <li key={e.title} data-reveal style={delay(i)}>
                  {e.date && <p className="when">{e.date}</p>}
                  <h3>{e.title}</h3>
                  {e.where && <p className="where">{e.where}</p>}
                  {e.text && <p>{e.text}</p>}
                </li>
              ))}
            </ol>
          </div>

          <div id="education">
            <Eyebrow n="03">Education</Eyebrow>
            <h2>Learning</h2>
            <Card className="degree" data-reveal>
              <p className="when">{degree.date}</p>
              <h3>{degree.title}</h3>
              <p>{degree.where}</p>
            </Card>
            <ul className="courses">
              {courses.map((c) => (
                <li key={c.title}>
                  <div><h3>{c.title}</h3><p>{c.where}</p></div>
                  <span>{c.date}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ===== SKILLS ===== */}
        <section className="band" id="skills" style={{ paddingTop: 0 }}>
          <div className="in">
            <Eyebrow n="04">Skills</Eyebrow>
            <h2>Toolkit</h2>
            <div className="skills">
              {skills.map((s, i) => (
                <Card key={s.title} className="skill" data-reveal style={delay(i)}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ===== CONTACT ===== */}
      <footer className="contact" id="contact">
        <div className="in">
          <Eyebrow n="05">Contact</Eyebrow>
          <h2>{me.contactTitle}</h2>
          <p className="lead">{me.contactLine}</p>
          <div className="acts">
            <LinkButton href={`mailto:${me.email}`} variant="primary" className="pill mint mail">{me.email}</LinkButton>
            <Button variant="outline" onPress={copy} className="pill">{copied ?? "Copy email"}</Button>
          </div>
          <div className="foot">
            <p>© 2026 {me.name.join(" ")} · {me.place}</p>
            <div>
              <a href={me.github}>GitHub</a>
              <a href={me.linkedin}>LinkedIn</a>
              <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
