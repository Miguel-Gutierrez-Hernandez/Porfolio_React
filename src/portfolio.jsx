import { useState, useEffect } from "react";

// ─── PALETA ─────────────────────────────────────────────────────

const C = {
  bg:          "#F7FAF5",  // Fondo general — blanco con matiz sage
  heroBg:      "#0B2116",  // Hero — verde bosque profundo
  dark:        "#0B2116",  // Títulos sobre fondo claro → ratio 18.4:1 ✓ AAA
  mid:         "#0E6B38",  // Verde medio fuerte → ratio 5.4:1 ✓ AA (títulos grandes)
  midDark:     "#0A5229",  // Verde oscuro para texto pequeño → ratio 7.8:1 ✓ AAA
  muted:       "#2B4A37",  // Texto secundario → ratio 9.2:1 ✓ AAA
  sage:        "#7FB898",  // Solo decorativo, nunca texto encima
  limeBg:      "#C6EDD4",  // Fondo de botón lime — NO usar texto sobre él sin verificar
  limeOnDark:  "#72D49A",  // Lime sobre fondos oscuros → ratio 5.1:1 ✓ AA
  text:        "#0B1A10",  // Texto cuerpo → ratio 19.1:1 ✓ AAA
  sub:         "#243C2D",  // Texto párrafos secundarios → ratio 11.3:1 ✓ AAA
  white:       "#FFFFFF",
  border:      "#B8D4BE",  // Bordes visibles pero discretos
  cardBg:      "#FFFFFF",
  textLight:   "#E8F5ED",  // Texto sobre fondos oscuros → ratio 14.2:1 ✓ AAA
  heroAccent:  "#80DBA8",  // Etiquetas sobre hero oscuro → ratio 6.3:1 ✓ AA
  ctaBg:       "#0E6B38",  // Fondo botón CTA primario
  ctaText:     "#FFFFFF",  // Texto botón → ratio 5.4:1 ✓ AA
  limeBtnBg:   "#C6EDD4",  // Fondo botón secundario
  limeBtnText: "#0A3D20",  // Texto sobre lime → ratio 8.9:1 ✓ AAA
};

// ─── CONFIGURACIÓN DE EMAILJS ──────────────────────────────────
const EMAILJS_SERVICE_ID  = "service_sqmuycp";
const EMAILJS_TEMPLATE_ID = "template_ulcrtbi";
const EMAILJS_PUBLIC_KEY  = "JerGb_ujgzbpzJbRm";
const CONTACT_EMAIL       = "miguel.gu.her@gmail.com";

const SKILLS = ["Python","Inteligencia Artificial","LLMs","LangChain","Whisper","Git/GitHub","MLflow","AWS","SQLite"];

const PROJECTS = [
  {
    emoji: "", color: C.mid,
    title: "StudyFlow AI", tag: "Python · LLMs",
    desc: "Transforma clases, apuntes y documentos en material de estudio estructurado con resumen, temas, palabras clave, trucos y preguntas test.",
    year: "2026", role: "IA Aplicada / Procesamiento documental",
    longDesc: "Plataforma orientada a estudio que automatiza la ingestión de audio, PDF, Word, PowerPoint y texto. El sistema transcribe, extrae contenido, organiza por temas y genera un HTML final con resúmenes, conceptos clave, trucos de memorización y preguntas tipo test.",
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
    emoji: "", color: C.midDark,
    title: "Boti — Asistente personal", tag: "Python · Flet",
    desc: "Asistente de voz y texto para notas, recetas, búsquedas y control multimedia desde una sola interfaz.",
    year: "2026", role: "Desarrollo Full-Stack",
    longDesc: "Asistente personal hecho en Python con Flet que centraliza notas, recetas, búsquedas, comandos de voz y control multimedia. Integra Notion para sincronizar contenido, SQLite para persistencia local y servicios como Spotify, Wikipedia y YouTube.",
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
  emoji: "",
  color: C.dark,
  title: "MARL Traffic",
  tag: "Python · SUMO · MARL",
  desc: "Proyecto de investigación sobre coordinación de semáforos mediante aprendizaje por refuerzo multiagente en SUMO, comparando distintos algoritmos y métricas de tráfico.",
  year: "2026",
  role: "Investigación aplicada / Control de tráfico inteligente",
  longDesc: "Proyecto de fin de máster centrado en el control inteligente de semáforos mediante Multi-Agent Reinforcement Learning. El sistema modela redes de tráfico en SUMO y permite comparar enfoques como IQL, QMIX, MAPPO, MADDPG y CommNet para estudiar su impacto en la reducción de tiempos de espera, colas y paradas, así como en la mejora de la equidad entre intersecciones.",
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

/* ── Componente imagen con fallback al emoji ── */
function ProjectImage({ src, alt, emoji, color, containerStyle, imgStyle }) {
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
        <div style={{
          width: "100%", height: "100%",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          background: `linear-gradient(145deg,${color}18,${color}30)`,
          gap: 8,
        }}>
          <span style={{ fontSize: 48 }}>{emoji}</span>
          <span style={{ fontSize: 12, color: C.muted, fontFamily: "'Space Grotesk',sans-serif" }}>{alt}</span>
        </div>
      )}
    </div>
  );
}

/* ── Componente foto de perfil con fallback ── */
function ProfilePhoto() {
  const [broken, setBroken] = useState(false);
  return (
    <div className="profile-photo" style={{ width: 260, maxWidth: "100%", height: 300, borderRadius: 20, overflow: "hidden", border: `2px solid ${C.border}`, flexShrink: 0 }}>
      {!broken ? (
        <img src="/assets/mi-foto.jpg" alt="Miguel Gutiérrez" onError={() => setBroken(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      ) : (
        <div style={{ width: "100%", height: "100%", background: `linear-gradient(145deg,${C.mid}22,${C.sage}33)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <span style={{ fontSize: 48 }}>🧑‍💻</span>
          <span style={{ fontSize: 13, fontFamily: "'Space Grotesk',sans-serif", color: C.muted }}>Tu foto aquí</span>
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────── ESTILOS ─────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&display=swap');
  *,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}
  html{scroll-behavior:smooth;}
  body{background:${C.bg};font-family:'Inter',sans-serif;color:${C.text};overflow-x:hidden;}

  @keyframes blob{
    0%,100%{border-radius:60% 40% 30% 70%/60% 30% 70% 40%;transform:translate(0,0) scale(1);}
    33%{border-radius:30% 60% 70% 40%/50% 60% 30% 60%;transform:translate(28px,-18px) scale(1.04);}
    66%{border-radius:50% 30% 50% 70%/40% 70% 30% 50%;transform:translate(-18px,10px) scale(0.96);}
  }
  @keyframes fadeUp{from{opacity:0;transform:translateY(24px);}to{opacity:1;transform:translateY(0);}}
  @keyframes fadeIn{from{opacity:0;}to{opacity:1;}}
  @keyframes slideInLeft{from{opacity:0;transform:translateX(-28px);}to{opacity:1;transform:translateX(0);}}

  /* Blob sobre fondo oscuro del hero */
  .hero-blob{position:absolute;width:480px;height:480px;background:linear-gradient(135deg,${C.mid}50,${C.sage}38);animation:blob 11s ease-in-out infinite;filter:blur(60px);right:-60px;top:-80px;z-index:0;pointer-events:none;}

  .anim-1{animation:fadeUp .65s ease .05s both;}
  .anim-2{animation:fadeUp .65s ease .2s both;}
  .anim-3{animation:fadeUp .65s ease .35s both;}
  .anim-slide{animation:slideInLeft .55s ease both;}
  .anim-fade{animation:fadeIn .45s ease both;}

  /* Texto del hero forzado a la izquierda, con posibilidad de salto de línea en móvil */
  .hero-outline{white-space:nowrap;}

  /* Nav links — sobre fondo claro */
  .nav-link{font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:15px;cursor:pointer;background:none;border:none;padding:4px 0;position:relative;transition:color .2s;}
  .nav-link::after{content:'';position:absolute;bottom:-3px;left:0;width:0;height:2px;background:${C.mid};transition:width .25s;}
  .nav-link-light{color:${C.textLight};}
  .nav-link-light:hover{color:${C.limeOnDark};}
  .nav-link-light::after{background:${C.limeOnDark};}
  .nav-link-light:hover::after{width:100%;}
  .nav-link-dark{color:${C.dark};}
  .nav-link-dark:hover{color:${C.mid};}
  .nav-link-dark::after{background:${C.mid};}
  .nav-link-dark:hover::after{width:100%;}

  /* Tags de habilidad */
  .skill-tag{display:inline-block;padding:7px 18px;border-radius:999px;font-size:13px;font-weight:600;font-family:'Space Grotesk',sans-serif;border:2px solid ${C.midDark};color:${C.midDark};cursor:default;transition:all .2s;}

  /* Pills del stack */
  .tech-pill{display:inline-block;padding:6px 14px;border-radius:8px;font-size:13px;font-weight:600;font-family:'Space Grotesk',sans-serif;background:${C.bg};color:${C.dark};border:2px solid ${C.border};}

  /* Tarjetas de proyecto */
  .proj-card{background:${C.cardBg};border:2px solid ${C.border};border-radius:18px;padding:28px;transition:transform .25s,box-shadow .25s,border-color .25s;display:flex;flex-direction:column;}
  .proj-card:hover{transform:translateY(-6px);box-shadow:0 20px 44px rgba(11,33,22,.12);border-color:${C.mid};}

  /* Tarjetas relacionadas */
  .related-card{background:${C.cardBg};border:2px solid ${C.border};border-radius:16px;padding:22px;transition:transform .25s,box-shadow .25s,border-color .25s;display:flex;flex-direction:column;cursor:pointer;}
  .related-card:hover{transform:translateY(-5px);box-shadow:0 18px 36px rgba(11,33,22,.11);border-color:${C.mid};}

  /* Botones */
  .btn-primary{display:inline-block;padding:14px 32px;background:${C.ctaBg};color:${C.ctaText};border-radius:999px;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:15px;border:none;cursor:pointer;transition:background .2s,transform .2s;}
  .btn-primary:hover{background:${C.dark};transform:translateY(-2px);}
  .btn-primary:disabled{opacity:.6;cursor:not-allowed;transform:none;}

  .btn-secondary{display:inline-block;padding:13px 28px;background:${C.limeBtnBg};color:${C.limeBtnText};border-radius:999px;font-family:'Space Grotesk',sans-serif;font-weight:700;font-size:15px;border:2px solid transparent;cursor:pointer;transition:all .2s;}
  .btn-secondary:hover{background:transparent;border-color:${C.limeBtnText};transform:translateY(-2px);}

  .btn-back{display:inline-flex;align-items:center;gap:8px;padding:10px 22px;background:transparent;color:${C.limeOnDark};border:2px solid ${C.limeOnDark}66;border-radius:999px;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:14px;cursor:pointer;transition:all .2s;}
  .btn-back:hover{background:${C.limeOnDark};color:${C.dark};border-color:${C.limeOnDark};}

  .btn-outline{display:inline-block;padding:11px 24px;background:transparent;color:${C.dark};border-radius:999px;font-family:'Space Grotesk',sans-serif;font-weight:600;font-size:14px;border:2px solid ${C.border};cursor:pointer;transition:all .2s;}
  .btn-outline:hover{background:${C.dark};color:${C.white};border-color:${C.dark};}

  /* Etiquetas de sección */
  .section-label{font-family:'Space Grotesk',sans-serif;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${C.midDark};margin-bottom:14px;display:block;}

  /* Lista de funcionalidades */
  .feature-item{display:flex;align-items:flex-start;gap:12px;padding:14px 0;border-bottom:1px solid ${C.border};}
  .feature-item:last-child{border-bottom:none;}

  /* Campos de formulario */
  .field{width:100%;padding:14px 18px;border:2px solid #2C4B3A;border-radius:12px;font-family:'Inter',sans-serif;font-size:15px;background:#162D1F;color:${C.textLight};outline:none;transition:border-color .2s;resize:vertical;}
  .field::placeholder{color:#6B8B78;}
  .field:focus{border-color:${C.limeOnDark};}

  /* Redes sociales footer oscuro */
  .social-btn{background:none;border:none;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:600;color:${C.sage};transition:color .2s;padding:0;}
  .social-btn:hover{color:${C.limeOnDark};}

  /* Etiqueta "Ver proyecto →" en tarjeta */
  .card-link{background:none;border:none;cursor:pointer;font-family:'Space Grotesk',sans-serif;font-size:14px;font-weight:700;padding:0;transition:opacity .2s;}
  .card-link:hover{opacity:.7;}

  .error-msg{padding:14px 18px;background:rgba(220,80,80,.12);border:1px solid rgba(220,80,80,.4);border-radius:12px;color:#F5B8B8;font-family:'Inter',sans-serif;font-size:14px;line-height:1.6;}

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
    .hero-actions{flex-direction:column!important;align-items:flex-start!important;}
    .hero-actions button{width:100%;text-align:center;}
    .social-row{flex-wrap:wrap!important;gap:18px!important;}
  }
`;

/* ─────────────────── PÁGINA DE DETALLE ─────────────────── */
function ProjectDetail({ project: p, onBack, onProjectClick }) {
  useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, []);
  const related = PROJECTS.filter(pr => pr.title !== p.title);

  return (
    <>
      {/* Header oscuro */}
      <div style={{ background: C.heroBg, padding: "100px 48px 60px", position: "relative", overflow: "hidden", textAlign: "left" }} className="page-pad">
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg,${p.color}30,transparent)`, pointerEvents: "none" }} />
        <div style={{ maxWidth: 860, margin: "0 auto", marginLeft: 0, position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <button className="btn-back anim-fade" onClick={onBack} style={{ marginBottom: 36 }}>
              ← Volver al portfolio
            </button>
          </div>
          <div className="anim-slide" style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 24, justifyContent: "flex-start" }}>
            <span style={{ fontSize: 52 }}>{p.emoji}</span>
            <div style={{ textAlign: "left" }}>
              <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: C.heroAccent }}>{p.tag}</span>
              <h1 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(28px,5vw,50px)", fontWeight: 700, letterSpacing: "-.03em", color: C.textLight, lineHeight: 1.1, marginTop: 6 }}>
                {p.title}
              </h1>
            </div>
          </div>
          <div className="anim-fade" style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "flex-start" }}>
            {[["Año", p.year], ["Rol", p.role]].map(([label, val]) => (
              <div key={label} style={{ background: "rgba(255,255,255,0.08)", padding: "10px 20px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.14)" }}>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: C.sage, marginBottom: 3 }}>{label}</div>
                <div style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 15, fontWeight: 600, color: C.textLight }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Imagen del proyecto */}
      <div style={{ background: C.white, borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1040, margin: "0 auto" }} className="page-pad">
          <ProjectImage
            src={p.image} alt={p.title} emoji={p.emoji} color={p.color}
            containerStyle={{ 
              width: "100%", 
              height: "clamp(250px, 45vh, 450px)",
              borderRadius: "0 0 16px 16px", 
              border: `2px solid ${C.border}`, 
              borderTop: "none",
              background: C.bg
            }}
            imgStyle={{ objectFit: "contain", padding: "5px" }} 
          />
        </div>
      </div>

      {/* Contenido */}
      <div style={{ maxWidth: 1040, margin: "0 auto", padding: "60px 48px 80px" }} className="page-pad">
        
        {/* CAJA DE DESCRIPCIÓN CENTRADA */}
        <div style={{ 
          marginBottom: 64, 
          display: "flex", 
          flexDirection: "column", 
          alignItems: "center", /* Centra el contenido horizontalmente */
          textAlign: "center"   /* Centra el texto */
        }}>
          <span className="section-label">Descripción del Proyecto</span>
          <p style={{ 
            fontSize: 17, 
            color: C.sub, 
            lineHeight: 1.8, 
            maxWidth: 800, 
            margin: "0 auto" /* Asegura que el bloque de texto esté centrado en la pantalla */
          }}>
            {p.longDesc}
          </p>
        </div>

        <div className="detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 80 }}>
          <div>
            <span className="section-label">Funcionalidades</span>
            <div style={{ background: C.white, border: `2px solid ${C.border}`, borderRadius: 16, padding: "4px 22px" }}>
              {p.features.map((f, i) => (
                <div key={i} className="feature-item">
                  <span style={{ color: p.color, fontSize: 16, marginTop: 3, flexShrink: 0 }}>✦</span>
                  <span style={{ fontSize: 15, color: C.text, lineHeight: 1.65 }}>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="section-label">Stack tecnológico</span>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 40 }}>
              {p.stack.map((s, i) => <span key={i} className="tech-pill">{s}</span>)}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ fontSize: 14, padding: "11px 22px", textDecoration: "none" }}>
                GitHub ↗
              </a>
            </div>
          </div>
        </div>

        {/* Proyectos relacionados */}
        {related.length > 0 && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
              <span className="section-label" style={{ marginBottom: 0 }}>Más proyectos</span>
              <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, color: C.midDark }}>
                Ver todos →
              </button>
            </div>
            <div className="related-grid" style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(related.length, 2)}, 1fr)`, gap: 20 }}>
              {related.map((pr, i) => (
                <div key={i} className="related-card" onClick={() => onProjectClick(pr)} role="button" tabIndex={0} onKeyDown={e => e.key === "Enter" && onProjectClick(pr)}>

                  <ProjectImage
                    src={pr.image} alt={pr.title} emoji={pr.emoji} color={pr.color}
                    containerStyle={{ width: "100%", height: 120, borderRadius: 10, marginBottom: 16, border: `1.5px solid ${C.border}`, background: C.bg }}
                    imgStyle={{ objectFit: "contain", padding: "0px" }}
                  />

                  <span style={{ fontSize: 10, fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, color: pr.color, letterSpacing: ".1em", textTransform: "uppercase" }}>{pr.tag}</span>
                  <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 16, fontWeight: 700, margin: "7px 0 8px", color: C.dark }}>{pr.title}</h3>
                  <p style={{ color: C.sub, fontSize: 13, lineHeight: 1.65, flex: 1 }}>{pr.desc}</p>
                  <span style={{ marginTop: 14, fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, fontWeight: 700, color: pr.color }}>Ver proyecto →</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}

/* ─────────────────────────── APP PRINCIPAL ─────────────────────────── */
export default function Portfolio() {
  const [scrolled, setScrolled]             = useState(false);
  const [form, setForm]                     = useState({ name: "", email: "", message: "" });
  const [sent, setSent]                     = useState(false);
  const [sending, setSending]               = useState(false);
  const [error, setError]                   = useState("");
  const [currentProject, setCurrentProject] = useState(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const go = (id) => {
    if (currentProject) setCurrentProject(null);
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  const openProject = (p) => {
    setCurrentProject(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const closeProject = () => {
    setCurrentProject(null);
    setTimeout(() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }), 80);
  };

  const submit = async () => {
    if (!form.name || !form.email) return;
    setSending(true);
    setError("");
    try {
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            from_name: form.name,
            from_email: form.email,
            message: form.message,
            to_email: CONTACT_EMAIL,
          },
        }),
      });
      if (!res.ok) throw new Error("Fallo en el envío");
      setSent(true);
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 4000);
    } catch (err) {
      setError(`No se pudo enviar el mensaje automáticamente. Escríbeme directamente a ${CONTACT_EMAIL}.`);
    } finally {
      setSending(false);
    }
  };

  const navOnDark = currentProject != null;

  return (
    <>
      <style>{CSS}</style>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        padding: "18px 48px", display: "flex", justifyContent: "space-between", alignItems: "center",
        background: navOnDark
          ? "rgba(11,33,22,.95)"
          : scrolled ? "rgba(247,250,245,.94)" : "rgba(11,33,22,.4)", 
        backdropFilter: "blur(14px)", 
        borderBottom: scrolled ? `1px solid ${C.border}` : navOnDark ? "1px solid rgba(255,255,255,.08)" : "1px solid rgba(255,255,255,.05)", 
        transition: "all .3s ease",
      }}>
        <button onClick={() => { setCurrentProject(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          style={{ fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, fontSize: 18, letterSpacing: "-.03em", background: "none", border: "none", cursor: "pointer", color: navOnDark ? C.textLight : scrolled ? C.dark : C.textLight }}>
          M<span style={{ color: C.limeOnDark }}>.</span>Gutiérrez
        </button>
        <div className="nav-links" style={{ display: "flex", gap: 32 }}>
          {[["Inicio", "hero"], ["Sobre mí", "about"], ["Proyectos", "projects"], ["Contacto", "contact"]].map(([l, id]) => (
            <button key={id} className={`nav-link ${navOnDark || !scrolled ? "nav-link-light" : "nav-link-dark"}`} onClick={() => go(id)}>{l}</button>
          ))}
        </div>
      </nav>

      {currentProject ? (
        <ProjectDetail project={currentProject} onBack={closeProject} onProjectClick={openProject} />
      ) : (
        <>
          {/* ── HERO ── */}
          <section id="hero" className="page-pad" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "flex-start", padding: "120px 48px 80px", position: "relative", overflow: "hidden", background: C.heroBg }}>
            <div className="hero-blob" />
            <div style={{ maxWidth: 880, width: "100%", position: "relative", zIndex: 1, textAlign: "left" }}>
              <span className="anim-1" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: C.heroAccent, marginBottom: 14, display: "block" }}>
                Programador · IA aplicada
              </span>
              <h1 className="hero-name anim-2" style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(48px,8.5vw,96px)", fontWeight: 700, lineHeight: 1.02, letterSpacing: "-.04em", marginBottom: 28, color: C.textLight, textAlign: "left" }}>
                Hola, soy<br />
                <span style={{ color: C.limeOnDark }}>Miguel</span><br />
                <span className="hero-outline" style={{ WebkitTextStroke: `2.5px ${C.textLight}`, color: "transparent" }}>Gutiérrez{"\u00a0"}Hernández.</span>
              </h1>
              <p className="anim-2" style={{ fontSize: 19, color: C.sage, maxWidth: 500, lineHeight: 1.8, marginBottom: 44, textAlign: "left" }}>
                Creo herramientas y proyectos de IA aplicada para automatizar procesos y resolver problemas reales.
              </p>
              <div className="anim-3 hero-actions" style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "flex-start" }}>
                <button className="btn-primary" onClick={() => go("projects")}>Ver proyectos</button>
                <button className="btn-secondary" onClick={() => go("contact")}>Contactar</button>
              </div>
            </div>
          </section>

          {/* ── SOBRE MÍ ── */}
          <section id="about" className="page-pad" style={{ padding: "100px 48px", background: C.white, borderTop: `1px solid ${C.border}` }}>
            <div style={{ maxWidth: 1040, margin: "0 auto" }}>
              {/* La etiqueta "Sobre mí" ya no va aquí arriba */}
              
              <div className="about-flex" style={{ display: "flex", gap: 64, alignItems: "flex-start" }}>
                <ProfilePhoto />
                <div style={{ flex: 1 }}>
                  
                  {/* LA PONEMOS AQUÍ: alineada con el texto y más grande (fontSize: 15) */}
                  <span className="section-label" style={{ fontSize: 15, marginBottom: 16 }}>Sobre mí</span>
                  
                  <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: "clamp(28px, 4vw, 38px)", fontWeight: 700, letterSpacing: "-.03em", lineHeight: 1.2, marginBottom: 20, color: C.dark }}>
                    Construyo ideas,<br /><span style={{ color: C.mid }}>línea a línea.</span>
                  </h2>
                  <p style={{ color: C.sub, fontSize: 16, lineHeight: 1.9, marginBottom: 36 }}>
                    Soy ingeniero informático con foco en IA aplicada, automatización y procesamiento de información. Me interesa diseñar soluciones útiles para estudio, productividad e I+D, combinando rapidez para prototipar con atención a la arquitectura, la documentación, la evaluación y la experiencia de usuario.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                    {SKILLS.map(s => <span key={s} className="skill-tag">{s}</span>)}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ── PROYECTOS ── */}
          <section id="projects" className="page-pad" style={{ padding: "100px 48px", borderTop: `1px solid ${C.border}`, background: C.bg }}>
            <div style={{ maxWidth: 1120, margin: "0 auto" }}>
              <span className="section-label">Proyectos</span>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 42, fontWeight: 700, letterSpacing: "-.03em", lineHeight: 1.15, marginBottom: 56, color: C.dark }}>
                Proyectos <span style={{ color: C.mid }}>propios</span>
              </h2>
              <div className="proj-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
                {PROJECTS.map((p, i) => (
                  <div key={i} className="proj-card">
                    {/* Aquí también se utiliza el componente que genera la IMAGEN en el Portfolio */}
                    <ProjectImage
                      src={p.image} alt={p.title} emoji={p.emoji} color={p.color}
                      containerStyle={{ width: "100%", height: 148, borderRadius: 12, marginBottom: 20, border: `1.5px solid ${C.border}` }}
                    />
                    <span style={{ fontSize: 11, fontFamily: "'Space Grotesk',sans-serif", fontWeight: 700, color: p.color, letterSpacing: ".1em", textTransform: "uppercase" }}>{p.tag}</span>
                    <h3 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 19, fontWeight: 700, margin: "8px 0 8px", letterSpacing: "-.02em", color: C.dark }}>{p.title}</h3>
                    <p style={{ color: C.sub, fontSize: 14, lineHeight: 1.7, flex: 1 }}>{p.desc}</p>
                    <button className="card-link" onClick={() => openProject(p)} style={{ marginTop: 18, color: p.color }}>
                      Ver proyecto →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ── CONTACTO ── */}
          <section id="contact" className="page-pad" style={{ padding: "100px 48px", background: C.heroBg, borderTop: `1px solid ${C.border}` }}>
            <div style={{ maxWidth: 600, margin: "0 auto" }}>
              <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: C.heroAccent, marginBottom: 14, display: "block" }}>Contacto</span>
              <h2 style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 42, fontWeight: 700, letterSpacing: "-.03em", color: C.textLight, lineHeight: 1.15, marginBottom: 16 }}>
                ¿Quieres colaborar<br /><span style={{ color: C.limeOnDark }}>en un proyecto?</span>
              </h2>
              <p style={{ color: C.sage, fontSize: 16, lineHeight: 1.8, marginBottom: 48 }}>
                Escríbeme y hablamos. Respondo en menos de 24 horas.
              </p>
              {sent ? (
                <div style={{ padding: "24px 28px", background: "rgba(114,212,154,0.12)", border: `1px solid ${C.limeOnDark}55`, borderRadius: 14, color: C.limeOnDark, fontFamily: "'Space Grotesk',sans-serif", fontSize: 16, fontWeight: 600 }}>
                  ✓ Mensaje enviado. ¡Pronto te escribo!
                </div>
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  <input className="field" placeholder="Tu nombre"     value={form.name}    onChange={e => setForm({ ...form, name: e.target.value })} />
                  <input className="field" type="email" placeholder="tu@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                  <textarea className="field" rows={5} placeholder="Cuéntame sobre tu proyecto…" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                  {error && <div className="error-msg">{error}</div>}
                  <button onClick={submit} className="btn-primary" disabled={sending} style={{ alignSelf: "flex-start" }}>
                    {sending ? "Enviando…" : "Enviar mensaje"}
                  </button>
                </div>
                              )}
                              <div className="social-row" style={{ marginTop: 60, paddingTop: 36, borderTop: "1px solid rgba(255,255,255,.1)", display: "flex", gap: 28 }}>
                  {/* 👇 Mapeamos un array de objetos con nombre y URL */}
                  {[
                    { name: "LinkedIn", url: "https://www.linkedin.com/in/miguel-gutierrez-hernandez" },
                    { name: "GitHub", url: "https://github.com/Miguel-Gutierrez-Hernandez" }
                  ].map(social => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-btn"
                      style={{ textDecoration: "none" }}
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
            </div>
          </section>

          {/* ── FOOTER ── */}
          <footer className="page-pad" style={{ padding: "20px 48px", background: "#060F09", borderTop: "1px solid rgba(255,255,255,.06)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 14, color: C.muted }}>© 2026 Miguel Gutiérrez Hernández</span>
            <span style={{ fontFamily: "'Space Grotesk',sans-serif", fontSize: 13, color: C.muted }}>Diseñado y desarrollado</span>
          </footer>
        </>
      )}
    </>
  );
}
