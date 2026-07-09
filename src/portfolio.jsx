import { useState, useEffect, useRef } from "react";

// ─── PALETA ────────────────────────────────────────────────────────────────
const C = {
  bg: "#F7FAF5",
  heroBg: "#0B2116",
  dark: "#0B2116",
  mid: "#0E6B38",
  midDark: "#0A5229",
  muted: "#2B4A37",
  sage: "#7FB898",
  limeOnDark: "#72D49A",
  text: "#0B1A10",
  sub: "#243C2D",
  white: "#FFFFFF",
  border: "#B8D4BE",
  cardBg: "#FFFFFF",
  textLight: "#E8F5ED",
  heroAccent: "#80DBA8",
  ctaBg: "#0E6B38",
  ctaText: "#FFFFFF",
  limeBtnBg: "#C6EDD4",
  limeBtnText: "#0A3D20",
  footerBg: "#08110C",
  footerText: "#EAF5ED",
};

// ─── EMAILJS — desde variables de entorno ──────────────────────────────────
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "";
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "";
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "";

// ─── CONSTANTES DE SEGURIDAD DEL FORMULARIO ───────────────────────────────
const MAX_NAME_LEN = 100;
const MAX_EMAIL_LEN = 254;
const MAX_MESSAGE_LEN = 2000;
const COOLDOWN_MS = 60_000;

// ─── UTILIDADES ────────────────────────────────────────────────────────────
function stripHtml(str) {
  return str.replace(/<[^>]*>/g, "").trim();
}

function skipTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

const SKILLS = [
  "Python",
  "Inteligencia Artificial",
  "LLMs",
  "LangChain",
  "Whisper",
  "Git/GitHub",
  "MLflow",
  "AWS",
  "SQLite",
];

const PROJECTS = [
  {
    color: C.mid,
    title: "StudyFlow AI",
    tag: "Python · LLMs",
    desc: "Transforma clases, apuntes y documentos en material de estudio estructurado con resumen, temas, palabras clave, trucos y preguntas test.",
    year: "2026",
    role: "IA Aplicada / Procesamiento documental",
    longDesc:
      "Plataforma orientada a estudio que automatiza la ingestión de audio, PDF, Word, PowerPoint y texto. El sistema transcribe, extrae contenido, organiza por temas y genera un HTML final con resúmenes, conceptos clave, trucos de memorización y preguntas tipo test.",
    features: [
      "Ingesta multimodal: audio, PDF, Word, PowerPoint y TXT",
      "Transcripción automática con Whisper",
      "Generación de resumen, temas y palabras clave",
      "Preguntas test y trucos de memorización",
      "Exportación a HTML para repaso",
    ],
    stack: ["Python", "Whisper", "LLMs", "HTML/CSS", "SQLite", "MLflow"],
    github: "https://github.com/Miguel-Gutierrez-Hernandez/Studyflow.git",
    image: "/assets/StudyFlow_logo.png",
  },
  {
    color: C.midDark,
    title: "Boti — Asistente personal",
    tag: "Python · Flet",
    desc: "Asistente de voz y texto para notas, recetas, búsquedas y control multimedia desde una sola interfaz.",
    year: "2026",
    role: "Desarrollo Full-Stack",
    longDesc:
      "Asistente personal hecho en Python con Flet que centraliza notas, recetas, búsquedas, comandos de voz y control multimedia. Integra Notion para sincronizar contenido, SQLite para persistencia local y servicios como Spotify, Wikipedia y YouTube.",
    features: [
      "Chat de texto y voz con Claude",
      "Sincronización con Notion",
      "Recetario y datos persistentes con SQLite",
      "Comandos para YouTube, Spotify y Wikipedia",
      "Interfaz multiplataforma con Flet",
    ],
    stack: ["Python", "Flet", "SQLite", "Notion API", "Anthropic API", "Spotify API"],
    github: "https://github.com/Miguel-Gutierrez-Hernandez/Recetario.git",
    image: "/assets/Boti_icono_logo.png",
  },
  {
    color: C.dark,
    title: "MARL Traffic",
    tag: "Python · SUMO · MARL",
    desc: "Proyecto de investigación sobre coordinación de semáforos mediante aprendizaje por refuerzo multiagente en SUMO, comparando distintos algoritmos y métricas de tráfico.",
    year: "2026",
    role: "Investigación aplicada / Control de tráfico inteligente",
    longDesc:
      "Proyecto de fin de máster centrado en el control inteligente de semáforos mediante Multi-Agent Reinforcement Learning. El sistema modela redes de tráfico en SUMO y permite comparar enfoques como IQL, QMIX, MAPPO, MADDPG y CommNet para estudiar su impacto en la reducción de tiempos de espera, colas y paradas, así como en la mejora de la equidad entre intersecciones.",
    features: [
      "Simulación de tráfico urbano con SUMO",
      "Comparación de algoritmos MARL",
      "Evaluación con métricas de espera, cola, throughput y equidad",
      "Entrenamiento y análisis reproducible",
      "Base sólida para experimentación en I+D",
    ],
    stack: ["Python", "SUMO", "Gymnasium", "PyTorch", "MARL", "MLflow"],
    github: "https://github.com/Miguel-Gutierrez-Hernandez/MARL.git",
    image: "/assets/MARL_Traffic_logo.png",
  },
];

// ─── IMAGEN CON FALLBACK ────────────────────────────────────────────────────
function ProjectImage({ src, alt, color, containerStyle, imgStyle }) {
  const [broken, setBroken] = useState(false);
  return (
    <div style={{ ...containerStyle, overflow: "hidden", position: "relative" }}>
      {!broken ? (
        <img
          src={src}
          alt={alt}
          onError={() => setBroken(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", ...imgStyle }}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `linear-gradient(145deg,${color}18,${color}30)`,
          }}
        >
          <span style={{ fontSize: 13, color: C.muted, fontFamily: "'Space Grotesk',sans-serif" }}>{alt}</span>
        </div>
      )}
    </div>
  );
}

// ─── FOTO DE PERFIL ─────────────────────────────────────────────────────────
function ProfilePhoto() {
  const [broken, setBroken] = useState(false);
  return (
    <div
      className="profile-photo"
      style={{
        width: 260,
        maxWidth: "100%",
        height: 300,
        borderRadius: 20,
        overflow: "hidden",
        border: `2px solid ${C.border}`,
        flexShrink: 0,
      }}
    >
      {!broken ? (
        <img
          src="/assets/mi-foto.jpg"
          alt="Foto de Miguel Gutiérrez Hernández"
          onError={() => setBroken(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      ) : (
        <div
          role="img"
          aria-label="Foto de perfil no disponible"
          style={{
            width: "100%",
            height: "100%",
            background: `linear-gradient(145deg,${C.mid}22,${C.sage}33)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ fontSize: 13, fontFamily: "'Space Grotesk',sans-serif", color: C.muted }}>
            Foto no disponible
          </span>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ p, onOpen }) {
  return (
    <article className="proj-card">
      <ProjectImage
        src={p.image}
        alt={p.title}
        color={p.color}
        containerStyle={{
          width: "100%",
          height: 148,
          borderRadius: 12,
          marginBottom: 20,
          border: `1.5px solid ${C.border}`,
        }}
        imgStyle={{ objectFit: "contain", padding: "6px" }}
      />
      <span
        style={{
          fontSize: 11,
          fontFamily: "'Space Grotesk',sans-serif",
          fontWeight: 700,
          color: p.color,
          letterSpacing: ".1em",
          textTransform: "uppercase",
        }}
      >
        {p.tag}
      </span>
      <h3
        style={{
          fontFamily: "'Space Grotesk',sans-serif",
          fontSize: 19,
          fontWeight: 700,
          margin: "8px 0 8px",
          letterSpacing: "-.02em",
          color: C.dark,
        }}
      >
        {p.title}
      </h3>
      <p style={{ color: C.sub, fontSize: 14, lineHeight: 1.7, flex: 1 }}>{p.desc}</p>
      <button
        className="card-link"
        onClick={() => onOpen(p)}
        style={{ marginTop: 18, color: p.color, alignSelf: "flex-start" }}
        aria-label={`Ver proyecto ${p.title}`}
        type="button"
      >
        Ver proyecto →
      </button>
    </article>
  );
}

function useCooldown(ms) {
  const [remaining, setRemaining] = useState(0);
  const timerRef = useRef(null);

  const start = () => {
    setRemaining(ms);
    const started = Date.now();
    timerRef.current = setInterval(() => {
      const left = ms - (Date.now() - started);
      if (left <= 0) {
        setRemaining(0);
        clearInterval(timerRef.current);
      } else {
        setRemaining(left);
      }
    }, 500);
  };

  useEffect(() => () => clearInterval(timerRef.current), []);
  return { remaining, start, active: remaining > 0 };
}

// ─── DETALLE DEL PROYECTO ───────────────────────────────────────────────────
function ProjectDetail({ project: p, onBack, onProjectClick }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [p.title]);

  const related = PROJECTS.filter((pr) => pr.title !== p.title);

  return (
    <main id="main-content">
      <div
        style={{
          background: C.heroBg,
          padding: "100px 48px 60px",
          position: "relative",
          overflow: "hidden",
          textAlign: "left",
        }}
        className="page-pad"
      >
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(135deg,${p.color}30,transparent)`,
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 860, margin: "0 auto", marginLeft: 0, position: "relative", zIndex: 1 }}>
          <button className="btn-back anim-fade" onClick={onBack} style={{ marginBottom: 36, marginLeft: 0 }} type="button">
            ← Volver al portfolio
          </button>
          <div className="anim-slide" style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24, justifyContent: "flex-start" }}>
            <div style={{ textAlign: "left" }}>
              <span
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: ".14em",
                  textTransform: "uppercase",
                  color: C.heroAccent,
                }}
              >
                {p.tag}
              </span>
              <h1
                style={{
                  fontFamily: "'Space Grotesk',sans-serif",
                  fontSize: "clamp(28px,5vw,50px)",
                  fontWeight: 700,
                  letterSpacing: "-.03em",
                  color: C.textLight,
                  lineHeight: 1.1,
                  marginTop: 6,
                }}
              >
                {p.title}
              </h1>
            </div>
          </div>
          <div className="anim-fade" style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "flex-start" }}>
            {[
              ["Año", p.year],
              ["Rol", p.role],
            ].map(([label, val]) => (
              <div
                key={label}
                style={{
                  background: "rgba(255,255,255,0.08)",
                  padding: "10px 20px",
                  borderRadius: 10,
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: ".12em",
                    textTransform: "uppercase",
                    color: C.sage,
                    marginBottom: 3,
                  }}
                >
                  {label}
                </div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 600, color: C.textLight }}>
                  {val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ background: C.white, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }} className="page-pad">
          <ProjectImage
            src={p.image}
            alt={p.title}
            color={p.color}
            containerStyle={{
              width: "100%",
              height: "clamp(250px, 45vh, 450px)",
              borderRadius: "0 0 16px 16px",
              border: `2px solid ${C.border}`,
              borderTop: "none",
              background: C.bg,
            }}
            imgStyle={{ objectFit: "contain", padding: "5px" }}
          />
        </div>
      </div>

      <div style={{ maxWidth: 1040, margin: "0 auto", padding: "60px 48px 80px" }} className="page-pad">
        <section aria-labelledby="project-description" style={{ marginBottom: 64, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          <span className="section-label" id="project-description">
            Descripción del Proyecto
          </span>
          <p style={{ fontSize: 17, color: C.sub, lineHeight: 1.8, maxWidth: 800, margin: "0 auto" }}>{p.longDesc}</p>
        </section>

        <div className="detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 80 }}>
          <section aria-labelledby="project-features">
            <span className="section-label" id="project-features">
              Funcionalidades
            </span>
            <div style={{ background: C.white, border: `2px solid ${C.border}`, borderRadius: 16, padding: "4px 22px" }}>
              {p.features.map((f, i) => (
                <div key={i} className="feature-item">
                  <span style={{ color: p.color, fontSize: 16, marginTop: 3, flexShrink: 0 }}>✦</span>
                  <span style={{ fontSize: 15, color: C.text, lineHeight: 1.65 }}>{f}</span>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="project-stack">
            <span className="section-label" id="project-stack">
              Stack tecnológico
            </span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 40 }}>
              {p.stack.map((s, i) => (
                <span key={i} className="tech-pill">
                  {s}
                </span>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: 14, padding: "11px 22px", textDecoration: "none" }}>
                GitHub ↗
              </a>
            </div>
          </section>
        </div>

        {related.length > 0 && (
          <section aria-labelledby="more-projects">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <span className="section-label" id="more-projects" style={{ marginBottom: 0 }}>
                Más proyectos
              </span>
              <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, color: C.midDark }} type="button">
                Ver todos →
              </button>
            </div>
            <div className="related-grid" style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(related.length, 2)}, 1fr)`, gap: 20 }}>
              {related.map((pr, i) => (
                <button
                  key={i}
                  className="related-card"
                  onClick={() => onProjectClick(pr)}
                  type="button"
                  style={{ textAlign: "left" }}
                >
                  <ProjectImage
                    src={pr.image}
                    alt={pr.title}
                    color={pr.color}
                    containerStyle={{
                      width: "100%",
                      height: 120,
                      borderRadius: 10,
                      marginBottom: 16,
                      border: `1.5px solid ${C.border}`,
                      background: C.bg,
                    }}
                    imgStyle={{ objectFit: "contain", padding: "0px" }}
                  />
                  <span style={{ fontSize: 10, fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, color: pr.color, letterSpacing: ".1em", textTransform: "uppercase" }}>
                    {pr.tag}
                  </span>
                  <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 16, fontWeight: 700, margin: "7px 0 8px", color: C.dark }}>
                    {pr.title}
                  </h3>
                  <p style={{ color: C.sub, fontSize: 13, lineHeight: 1.65, flex: 1 }}>{pr.desc}</p>
                  <span style={{ marginTop: 14, fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, color: pr.color }}>
                    Ver proyecto →
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

// ─── CSS ────────────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
  html{scroll-behavior:smooth;}
  body{background:${C.bg};font-family:'Inter',sans-serif;color:${C.text};overflow-x:hidden;}
  :focus-visible{outline:3px solid ${C.limeOnDark};outline-offset:3px;border-radius:4px;}
  :focus:not(:focus-visible){outline:none;}

  @media(prefers-reduced-motion:reduce){
    html{scroll-behavior:auto;}
    *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;}
    .hero-blob{display:none;}
  }

  .hero-blob{
    position:absolute;width:480px;height:480px;
    background:linear-gradient(135deg,${C.mid}50,${C.sage}38);
    animation:blob 11s ease-in-out infinite;
    filter:blur(60px);right:-60px;top:-80px;z-index:0;pointer-events:none;
  }

  @keyframes blob{
    0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%;transform:translate(0,0) scale(1);}
    33%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%;transform:translate(28px,-18px) scale(1.04);}
    66%{border-radius:50% 30% 50% 70%/40% 70% 30% 50%;transform:translate(-18px,10px) scale(0.96);}
  }

  @keyframes fadeUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
  @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
  @keyframes slideInLeft{from{opacity:0;transform:translateX(-28px);}to{opacity:1;transform:translateX(0);}}

  .anim-1{animation:fadeUp .65s ease .05s both;}
  .anim-2{animation:fadeUp .65s ease .2s both;}
  .anim-3{animation:fadeUp .65s ease .35s both;}
  .anim-slide{animation:slideInLeft .55s ease both;}
  .anim-fade{animation:fadeIn .45s ease both;}

  .hero-outline{white-space:nowrap;}

  .nav-link{
    font-family:'Space Grotesk',sans-serif;
    font-weight:600;
    font-size:15px;
    cursor:pointer;
    background:none;
    border:none;
    padding:8px 4px;
    position:relative;
    transition:color .2s;
    min-height:44px;
  }
  .nav-link::after{
    content:'';
    position:absolute;
    bottom:3px;
    left:4px;
    width:0;
    height:2px;
    transition:width .25s;
  }
  .nav-link-light{color:${C.textLight};}
  .nav-link-light:hover{color:${C.limeOnDark};}
  .nav-link-light::after{background:${C.limeOnDark};}
  .nav-link-light:hover::after{width:calc(100% - 8px);}
  .nav-link-dark{color:${C.dark};}
  .nav-link-dark:hover{color:${C.mid};}
  .nav-link-dark::after{background:${C.mid};}
  .nav-link-dark:hover::after{width:calc(100% - 8px);}

  .skill-tag{
    display:inline-block;padding:7px 18px;border-radius:999px;
    font-size:13px;font-weight:600;font-family:'Space Grotesk',sans-serif;
    border:2px solid ${C.midDark};color:${C.midDark};cursor:default;
  }
  .tech-pill{
    display:inline-block;padding:6px 14px;border-radius:8px;font-size:13px;
    font-weight:600;font-family:'Space Grotesk',sans-serif;
    background:${C.bg};color:${C.dark};border:2px solid ${C.border};
  }
  .proj-card{
    background:${C.cardBg};border:2px solid ${C.border};border-radius:18px;
    padding:28px;transition:transform .25s,box-shadow .25s,border-color .25s;
    display:flex;flex-direction:column;
  }
  .proj-card:hover{transform:translateY(-6px);box-shadow:0 20px 44px rgba(11,33,22,.12);border-color:${C.mid};}
  .related-card{
    background:${C.cardBg};border:2px solid ${C.border};border-radius:16px;
    padding:22px;transition:transform .25s,box-shadow .25s,border-color .25s;
    display:flex;flex-direction:column;cursor:pointer;width:100%;text-align:left;
  }
  .related-card:hover{transform:translateY(-5px);box-shadow:0 18px 36px rgba(11,33,22,.11);border-color:${C.mid};}

  .btn-primary{
    display:inline-flex;align-items:center;justify-content:center;
    padding:14px 32px;background:${C.ctaBg};color:${C.ctaText};
    border-radius:999px;font-family:'Space Grotesk',sans-serif;
    font-weight:700;font-size:15px;border:none;cursor:pointer;
    transition:background .2s,transform .2s;min-height:48px;
  }
  .btn-primary:hover:not(:disabled){background:${C.dark};transform:translateY(-2px);}
  .btn-primary:disabled{opacity:.6;cursor:not-allowed;transform:none;}

  .btn-secondary{
    display:inline-flex;align-items:center;justify-content:center;
    padding:13px 28px;background:${C.limeBtnBg};color:${C.limeBtnText};
    border-radius:999px;font-family:'Space Grotesk',sans-serif;
    font-weight:700;font-size:15px;border:2px solid transparent;
    cursor:pointer;transition:all .2s;min-height:48px;
  }
  .btn-secondary:hover{
    background:transparent;
    border-color:${C.limeBtnText};
    color:${C.limeBtnText};
    transform:translateY(-2px);
  }

  .btn-back{
    display:inline-flex;align-items:center;gap:8px;padding:10px 22px;
    background:transparent;color:${C.limeOnDark};
    border:2px solid ${C.limeOnDark}66;border-radius:999px;
    font-family:'Space Grotesk',sans-serif;font-weight:600;
    font-size:14px;cursor:pointer;transition:all .2s;min-height:44px;
  }
  .btn-back:hover{background:${C.limeOnDark};color:${C.dark};border-color:${C.limeOnDark};}

  .btn-outline{
    display:inline-flex;align-items:center;justify-content:center;
    padding:11px 24px;background:transparent;color:${C.dark};
    border-radius:999px;font-family:'Space Grotesk',sans-serif;
    font-weight:600;font-size:14px;border:2px solid ${C.border};
    cursor:pointer;transition:all .2s;min-height:44px;text-decoration:none;
  }
  .btn-outline:hover{background:${C.dark};color:${C.white};border-color:${C.dark};}

  .section-label{
    font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:700;
    letter-spacing:.14em;text-transform:uppercase;color:${C.midDark};
    margin-bottom:14px;display:block;
  }

  .feature-item{
    display:flex;align-items:flex-start;gap:12px;padding:14px 0;border-bottom:1px solid ${C.border};
  }
  .feature-item:last-child{border-bottom:none;}

  .form-label{
    display:block;font-family:'Space Grotesk',sans-serif;font-size:13px;
    font-weight:600;color:${C.sage};margin-bottom:6px;
  }
  .form-label .req{color:${C.limeOnDark};margin-left:2px;}
  .field{
    width:100%;padding:14px 18px;border:2px solid #2C4B3A;border-radius:12px;
    font-family:'Inter',sans-serif;font-size:15px;background:#162D1F;color:${C.textLight};
    outline:none;transition:border-color .2s;resize:vertical;
  }
  .field::placeholder{color:#6B8B78;}
  .field:focus-visible{border-color:${C.limeOnDark};}
  .field[aria-invalid="true"]{border-color:#E87070;}
  .field-error-msg{
    display:flex;align-items:flex-start;gap:6px;margin-top:6px;
    color:#F9C0C0;font-family:'Inter',sans-serif;font-size:13px;line-height:1.5;
  }
  .error-msg{
    padding:14px 18px;background:rgba(220,80,80,.12);
    border:2px solid rgba(220,80,80,.4);border-radius:12px;color:#F9C0C0;
    font-family:'Inter',sans-serif;font-size:14px;line-height:1.6;
  }
  .cooldown-bar{
    height:3px;background:${C.midDark};border-radius:999px;margin-top:12px;overflow:hidden;
  }
  .cooldown-bar-fill{height:100%;background:${C.limeOnDark};transition:width 1s linear;}
  .hp-field{position:absolute;left:-9999px;top:-9999px;opacity:0;pointer-events:none;tab-index:-1;}

  .social-btn{
    background:none;border:none;cursor:pointer;font-family:'Space Grotesk',sans-serif;
    font-size:14px;font-weight:600;color:${C.sage};transition:color .2s;padding:4px 0;
    text-decoration:none;min-height:44px;display:inline-flex;align-items:center;
  }
  .social-btn:hover{color:${C.limeOnDark};}
  .card-link{
    background:none;border:none;cursor:pointer;font-family:'Space Grotesk',sans-serif;
    font-size:14px;font-weight:700;padding:4px 0;transition:opacity .2s;
    min-height:44px;display:inline-flex;align-items:center;align-self:flex-start;
  }
  .card-link:hover{opacity:.7;}
  .sr-only{
    position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;
    clip:rect(0,0,0,0);white-space:nowrap;border:0;
  }

  .skip-link{
    position:fixed;top:12px;left:12px;z-index:9999;padding:12px 22px;
    background:${C.limeOnDark};color:${C.dark};border-radius:8px;
    font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:14px;
    text-decoration:none;transform:translateY(-200%);transition:transform .2s ease;
  }
  .skip-link:focus{transform:translateY(0);}

  @media(max-width:900px){
    nav{padding-left:24px!important;padding-right:24px!important;}
    .hero-name{font-size:clamp(40px,9vw,70px)!important;}
    .proj-grid{grid-template-columns:1fr 1fr!important;}
    .about-flex{flex-direction:column!important;gap:36px!important;}
    .profile-photo{width:100%!important;max-width:280px;height:280px!important;margin:0 auto;}
    .nav-links{display:none!important;}
    .detail-grid{grid-template-columns:1fr!important;}
    .related-grid{grid-template-columns:1fr!important;}
    .page-pad{padding-left:28px!important;padding-right:28px!important;}
    section{padding-top:64px!important;padding-bottom:64px!important;}
  }
  @media(max-width:600px){
    nav{padding-left:18px!important;padding-right:18px!important;}
    .proj-grid{grid-template-columns:1fr!important;}
    .page-pad{padding-left:20px!important;padding-right:20px!important;}
    .hero-outline{white-space:normal!important;}
    .hero-actions{flex-direction:column!important;align-items:stretch!important;}
    .hero-actions button{width:100%;justify-content:center;}
    .social-row{flex-wrap:wrap!important;gap:18px!important;}
  }
`;

// ─── APP PRINCIPAL ──────────────────────────────────────────────────────────
export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [currentProject, setCurrentProject] = useState(null);
  const cooldown = useCooldown(COOLDOWN_MS);

  useEffect(() => {
    document.documentElement.lang = "es";
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => {
    if (currentProject) setCurrentProject(null);
    setTimeout(() => skipTo(id), 80);
  };

  const openProject = (p) => {
    setCurrentProject(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeProject = () => {
    setCurrentProject(null);
    setTimeout(() => skipTo("projects"), 80);
  };

  const sanitize = (str, maxLen) => stripHtml(str).slice(0, maxLen);

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "El nombre es obligatorio.";
    if (!form.email.trim()) errs.email = "El correo electrónico es obligatorio.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Introduce un correo electrónico válido.";
    if (!form.message.trim()) errs.message = "El mensaje es obligatorio.";
    setFieldErrors(errs);
    if (errs.name) {
      document.getElementById("contact-name")?.focus();
      return false;
    }
    if (errs.email) {
      document.getElementById("contact-email")?.focus();
      return false;
    }
    if (errs.message) {
      document.getElementById("contact-message")?.focus();
      return false;
    }
    return true;
  };

  const submit = async (e) => {
    e.preventDefault();

    if (honeypot) {
      setSent(true);
      setTimeout(() => setSent(false), 4000);
      return;
    }

    if (cooldown.active) return;
    if (!validate()) return;

    setSending(true);
    setSubmitError("");

    const safeName = sanitize(form.name, MAX_NAME_LEN);
    const safeEmail = sanitize(form.email, MAX_EMAIL_LEN);
    const safeMessage = sanitize(form.message, MAX_MESSAGE_LEN);

    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: safeName,
            from_email: safeEmail,
            message: safeMessage,
          },
        }),
      });
      if (!res.ok) throw new Error("Fallo en el envío");
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setFieldErrors({});
      cooldown.start();
      setTimeout(() => setSent(false), 5000);
    } catch {
      setSubmitError("No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme directamente por LinkedIn.");
    } finally {
      setSending(false);
    }
  };

  const navOnDark = currentProject != null;

  return (
    <>
      <style>{CSS}</style>

      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      <header>
        <nav
          aria-label="Navegación principal"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 200,
            padding: "18px 48px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: navOnDark ? "rgba(11,33,22,.95)" : scrolled ? "rgba(247,250,245,.94)" : "rgba(11,33,22,.95)",
            backdropFilter: "blur(14px)",
            borderBottom: navOnDark ? "1px solid rgba(255,255,255,.08)" : scrolled ? `1px solid ${C.border}` : "1px solid rgba(255,255,255,.08)",
            transition: "all .3s ease",
          }}
        >
          <button
            type="button"
            onClick={() => {
              setCurrentProject(null);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            aria-label="Ir al inicio"
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 700,
              fontSize: 18,
              letterSpacing: "-.03em",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: navOnDark ? C.textLight : scrolled ? C.dark : C.textLight,
            }}
          >
            M<span style={{ color: C.limeOnDark }}>.</span>Gutiérrez
          </button>

          <div className="nav-links" style={{ display: "flex", gap: 32 }}>
            {[
              ["Inicio", "hero"],
              ["Sobre mí", "about"],
              ["Proyectos", "projects"],
              ["Contacto", "contact"],
            ].map(([label, id]) => (
              <button
                key={id}
                type="button"
                className={`nav-link ${navOnDark || !scrolled ? "nav-link-light" : "nav-link-dark"}`}
                onClick={() => go(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </nav>
      </header>

      <div style={{ paddingTop: 76 }}>
        {currentProject ? (
          <ProjectDetail project={currentProject} onBack={closeProject} onProjectClick={openProject} />
        ) : (
          <main id="main-content">
            <section
              id="hero"
              aria-labelledby="hero-title"
              className="page-pad"
              style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                padding: "120px 48px 80px",
                position: "relative",
                overflow: "hidden",
                background: C.heroBg,
                textAlign: "left",
              }}
            >
              <div className="hero-blob" aria-hidden="true" />
              <div style={{ maxWidth: 880, width: "100%", position: "relative", zIndex: 1, textAlign: "left" }}>
                <span
                  className="anim-1"
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: C.heroAccent,
                    marginBottom: 14,
                    display: "block",
                  }}
                >
                  Programador · IA aplicada
                </span>
                <h1
                  id="hero-title"
                  className="hero-name anim-2"
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: "clamp(48px,8.5vw,96px)",
                    fontWeight: 700,
                    lineHeight: 1.02,
                    letterSpacing: "-.04em",
                    marginBottom: 28,
                    color: C.textLight,
                    textAlign: "left",
                  }}
                >
                  Hola, soy
                  <br />
                  <span style={{ color: C.limeOnDark }}>Miguel</span>
                  <br />
                  <span className="hero-outline" style={{ WebkitTextStroke: `2.5px ${C.textLight}`, color: "transparent" }}>
                    Gutiérrez{"\u00a0"}Hernández.
                  </span>
                </h1>
                <p className="anim-2" style={{ fontSize: 19, color: C.sage, maxWidth: 500, lineHeight: 1.8, marginBottom: 44, textAlign: "left" }}>
                  Creo herramientas y proyectos de IA aplicada para automatizar procesos y resolver problemas reales.
                </p>
                <div
                  className="anim-3 hero-actions"
                  style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "flex-start" }}
                >
                  <button type="button" className="btn-primary" onClick={() => go("projects")}>
                    Ver proyectos
                  </button>
                  <button type="button" className="btn-secondary" onClick={() => go("contact")}>
                    Contactar
                  </button>
                </div>
              </div>
            </section>

            <section
              id="about"
              aria-labelledby="about-title"
              className="page-pad"
              style={{ padding: "100px 48px", background: C.white, borderTop: `1px solid ${C.border}` }}
            >
              <div style={{ maxWidth: 1040, margin: "0 auto" }}>
                <div className="about-flex" style={{ display: "flex", gap: 64, alignItems: "flex-start" }}>
                  <ProfilePhoto />
                  <div style={{ flex: 1 }}>
                    <span className="section-label" style={{ fontSize: 15, marginBottom: 16 }}>
                      Sobre mí
                    </span>
                    <h2
                      id="about-title"
                      style={{
                        fontFamily: "'Space Grotesk',sans-serif",
                        fontSize: "clamp(28px, 4vw, 38px)",
                        fontWeight: 700,
                        letterSpacing: "-.03em",
                        lineHeight: 1.2,
                        marginBottom: 20,
                        color: C.dark,
                      }}
                    >
                      Construyo ideas,
                      <br />
                      <span style={{ color: C.mid }}>línea a línea.</span>
                    </h2>
                    <p style={{ color: C.sub, fontSize: 16, lineHeight: 1.9, marginBottom: 36 }}>
                      Soy ingeniero informático con foco en IA aplicada, automatización y procesamiento de información. Me interesa diseñar soluciones útiles para estudio, productividad e I+D, combinando rapidez para prototipar con atención a la arquitectura, la documentación, la evaluación y la experiencia de usuario.
                    </p>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                      {SKILLS.map((s) => (
                        <span key={s} className="skill-tag">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section
              id="projects"
              aria-labelledby="projects-title"
              className="page-pad"
              style={{ padding: "100px 48px", borderTop: `1px solid ${C.border}`, background: C.bg }}
            >
              <div style={{ maxWidth: 1120, margin: "0 auto" }}>
                <span className="section-label">Proyectos</span>
                <h2
                  id="projects-title"
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: 42,
                    fontWeight: 700,
                    letterSpacing: "-.03em",
                    lineHeight: 1.15,
                    marginBottom: 56,
                    color: C.dark,
                  }}
                >
                  Proyectos <span style={{ color: C.mid }}>propios</span>
                </h2>
                <div
                  className="proj-grid"
                  style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}
                >
                  {PROJECTS.map((p, i) => (
                    <ProjectCard key={i} p={p} onOpen={openProject} />
                  ))}
                </div>
              </div>
            </section>

            <section
              id="contact"
              aria-labelledby="contact-title"
              className="page-pad"
              style={{ padding: "100px 48px", background: C.heroBg, borderTop: `1px solid ${C.border}` }}
            >
              <div style={{ maxWidth: 600, margin: "0 auto" }}>
                <span
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: ".14em",
                    textTransform: "uppercase",
                    color: C.heroAccent,
                    marginBottom: 14,
                    display: "block",
                  }}
                >
                  Contacto
                </span>
                <h2
                  id="contact-title"
                  style={{
                    fontFamily: "'Space Grotesk',sans-serif",
                    fontSize: 42,
                    fontWeight: 700,
                    letterSpacing: "-.03em",
                    color: C.textLight,
                    lineHeight: 1.15,
                    marginBottom: 16,
                  }}
                >
                  ¿Quieres colaborar
                  <br />
                  <span style={{ color: C.limeOnDark }}>en un proyecto?</span>
                </h2>
                <p style={{ color: C.sage, fontSize: 16, lineHeight: 1.8, marginBottom: 48 }}>
                  Escríbeme y hablamos. Respondo en menos de 24 horas.
                </p>

                {sent ? (
                  <div
                    role="status"
                    aria-live="polite"
                    style={{
                      padding: "24px 28px",
                      background: "rgba(114,212,154,0.12)",
                      border: `1px solid ${C.limeOnDark}55`,
                      borderRadius: 14,
                      color: C.limeOnDark,
                      fontFamily: "'Space Grotesk',sans-serif",
                      fontSize: 16,
                      fontWeight: 600,
                    }}
                  >
                    ✓ Mensaje enviado. ¡Pronto te escribo!
                  </div>
                ) : (
                  <form
                    onSubmit={submit}
                    style={{ display: "flex", flexDirection: "column", gap: 14 }}
                    aria-describedby={submitError ? "contact-error" : undefined}
                    noValidate
                  >
                    <div className="hp-field" aria-hidden="true">
                      <label htmlFor="hp-website">Website</label>
                      <input
                        id="hp-website"
                        type="text"
                        name="website"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-name" className="form-label">
                        Nombre <span className="req" aria-hidden="true">*</span>
                        <span className="sr-only">(obligatorio)</span>
                      </label>
                      <input
                        id="contact-name"
                        className="field"
                        type="text"
                        placeholder="Tu nombre completo"
                        value={form.name}
                        maxLength={MAX_NAME_LEN}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: "" }));
                        }}
                        autoComplete="name"
                        aria-required="true"
                        aria-invalid={!!fieldErrors.name}
                        aria-describedby={fieldErrors.name ? "error-name" : undefined}
                      />
                      {fieldErrors.name && (
                        <p id="error-name" className="field-error-msg" role="alert">
                          <span aria-hidden="true">⚠</span> {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="form-label">
                        Correo electrónico <span className="req" aria-hidden="true">*</span>
                        <span className="sr-only">(obligatorio)</span>
                      </label>
                      <input
                        id="contact-email"
                        className="field"
                        type="email"
                        placeholder="tu@email.com"
                        value={form.email}
                        maxLength={MAX_EMAIL_LEN}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: "" }));
                        }}
                        autoComplete="email"
                        aria-required="true"
                        aria-invalid={!!fieldErrors.email}
                        aria-describedby={fieldErrors.email ? "error-email" : undefined}
                      />
                      {fieldErrors.email && (
                        <p id="error-email" className="field-error-msg" role="alert">
                          <span aria-hidden="true">⚠</span> {fieldErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="form-label">
                        Mensaje <span className="req" aria-hidden="true">*</span>
                        <span className="sr-only">(obligatorio)</span>
                      </label>
                      <textarea
                        id="contact-message"
                        className="field"
                        rows={5}
                        placeholder="Cuéntame sobre tu proyecto…"
                        value={form.message}
                        maxLength={MAX_MESSAGE_LEN}
                        onChange={(e) => {
                          setForm({ ...form, message: e.target.value });
                          if (fieldErrors.message) setFieldErrors((p) => ({ ...p, message: "" }));
                        }}
                        autoComplete="off"
                        aria-required="true"
                        aria-invalid={!!fieldErrors.message}
                        aria-describedby={fieldErrors.message ? "error-message" : undefined}
                      />
                      <p style={{ fontSize: 12, color: C.muted, marginTop: 4, fontFamily: "'Inter',sans-serif" }} aria-live="polite">
                        {form.message.length}/{MAX_MESSAGE_LEN} caracteres
                      </p>
                      {fieldErrors.message && (
                        <p id="error-message" className="field-error-msg" role="alert">
                          <span aria-hidden="true">⚠</span> {fieldErrors.message}
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <div id="contact-error" className="error-msg" role="alert" aria-live="assertive">
                        <span aria-hidden="true">⚠</span> {submitError}
                      </div>
                    )}

                    <div>
                      <button
                        type="submit"
                        className="btn-primary"
                        disabled={sending || cooldown.active}
                        aria-busy={sending}
                        style={{ alignSelf: "flex-start" }}
                      >
                        {sending ? "Enviando…" : cooldown.active ? `Espera ${Math.ceil(cooldown.remaining / 1000)}s` : "Enviar mensaje"}
                      </button>
                      {cooldown.active && (
                        <div
                          className="cooldown-bar"
                          role="progressbar"
                          aria-label="Tiempo de espera antes del próximo envío"
                          aria-valuenow={Math.ceil(cooldown.remaining / 1000)}
                          aria-valuemin={0}
                          aria-valuemax={COOLDOWN_MS / 1000}
                        >
                          <div className="cooldown-bar-fill" style={{ width: `${(cooldown.remaining / COOLDOWN_MS) * 100}%` }} />
                        </div>
                      )}
                    </div>
                  </form>
                )}

                <div
                  className="social-row"
                  style={{
                    marginTop: 60,
                    paddingTop: 36,
                    borderTop: "1px solid rgba(255,255,255,.1)",
                    display: "flex",
                    gap: 28,
                  }}
                >
                  {[
                    { name: "LinkedIn", url: "https://www.linkedin.com/in/miguel-gutierrez-hernandez" },
                    { name: "GitHub", url: "https://github.com/Miguel-Gutierrez-Hernandez" },
                  ].map((social) => (
                    <a key={social.name} href={social.url} target="_blank" rel="noopener noreferrer" className="social-btn" style={{ textDecoration: "none" }}>
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </section>

            <footer
              className="page-pad"
              style={{
                padding: "20px 48px",
                background: C.footerBg,
                borderTop: "1px solid rgba(255,255,255,.10)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, color: C.footerText }}>
                © 2026 Miguel Gutiérrez Hernández
              </span>
              <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, color: C.footerText }}>
                Diseñado y desarrollado
              </span>
            </footer>
          </main>
        )}
      </div>
    </>
  );
}