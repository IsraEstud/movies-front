"use client";

import { Button, Card, CardBody } from "@heroui/react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-x-hidden">
      {/* Google Fonts */}
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        @keyframes scrollTicker {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(251,191,36,0.15); }
          50%       { box-shadow: 0 0 40px rgba(251,191,36,0.35); }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50%       { transform: translateY(-8px); }
        }
        @keyframes grain {
          0%, 100% { transform: translate(0, 0); }
          10%       { transform: translate(-2%, -3%); }
          20%       { transform: translate(2%, 2%); }
          30%       { transform: translate(-1%, 3%); }
          40%       { transform: translate(3%, -1%); }
          50%       { transform: translate(-2%, 2%); }
          60%       { transform: translate(1%, -2%); }
          70%       { transform: translate(-3%, 1%); }
          80%       { transform: translate(2%, 3%); }
          90%       { transform: translate(-1%, -2%); }
        }

        .anim-fade-up-1 { animation: fadeUp 0.9s cubic-bezier(.22,1,.36,1) 0.1s both; }
        .anim-fade-up-2 { animation: fadeUp 0.9s cubic-bezier(.22,1,.36,1) 0.25s both; }
        .anim-fade-up-3 { animation: fadeUp 0.9s cubic-bezier(.22,1,.36,1) 0.4s both; }
        .anim-fade-up-4 { animation: fadeUp 0.9s cubic-bezier(.22,1,.36,1) 0.55s both; }
        .anim-fade-in   { animation: fadeIn 1.2s ease 0.2s both; }

        .shimmer-text {
          background: linear-gradient(90deg, #fbbf24 0%, #f59e0b 30%, #fff8e0 50%, #f59e0b 70%, #fbbf24 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        .ticker-track {
          display: flex;
          width: max-content;
          animation: scrollTicker 28s linear infinite;
        }
        .ticker-track:hover { animation-play-state: paused; }

        .stat-card:hover { transform: translateY(-4px); transition: transform 0.3s ease; }

        .feature-card {
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
        }
        .feature-card:hover {
          transform: translateY(-6px);
          border-color: rgba(251,191,36,0.3) !important;
          box-shadow: 0 20px 60px rgba(0,0,0,0.6), 0 0 40px rgba(251,191,36,0.05);
        }

        .cta-btn-primary {
          background: linear-gradient(135deg, #fbbf24, #f59e0b);
          color: #0a0a0a;
          font-weight: 600;
          letter-spacing: 0.04em;
          transition: all 0.3s ease;
          animation: pulse-glow 3s ease-in-out infinite;
        }
        .cta-btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(251,191,36,0.4);
          filter: brightness(1.1);
        }

        .cta-btn-secondary {
          border: 1px solid rgba(255,255,255,0.15);
          color: rgba(255,255,255,0.8);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          background: rgba(255,255,255,0.04);
        }
        .cta-btn-secondary:hover {
          border-color: rgba(251,191,36,0.4);
          color: #fbbf24;
          background: rgba(251,191,36,0.06);
          transform: translateY(-2px);
        }

        .film-strip {
          background-image: repeating-linear-gradient(
            90deg,
            transparent,
            transparent 60px,
            rgba(255,255,255,0.03) 60px,
            rgba(255,255,255,0.03) 62px
          );
        }

        .grain-overlay {
          position: fixed;
          inset: -200%;
          width: 400%;
          height: 400%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.022;
          pointer-events: none;
          z-index: 999;
          animation: grain 0.5s steps(1) infinite;
        }

        .divider-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(251,191,36,0.3), transparent);
        }

        .number-highlight {
          font-family: 'Cormorant Garamond', serif;
          font-size: 3rem;
          font-weight: 300;
          color: #fbbf24;
          line-height: 1;
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(251,191,36,0.08);
          border: 1px solid rgba(251,191,36,0.2);
          color: #fbbf24;
          font-size: 0.7rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 99px;
        }

        .nav-link {
          color: rgba(255,255,255,0.55);
          font-size: 0.85rem;
          letter-spacing: 0.03em;
          transition: color 0.2s ease;
          font-family: 'DM Sans', sans-serif;
        }
        .nav-link:hover { color: rgba(255,255,255,0.95); }

        .scroll-line {
          width: 1px;
          height: 60px;
          background: linear-gradient(to bottom, rgba(251,191,36,0.6), transparent);
          margin: 0 auto;
          animation: float 2s ease-in-out infinite;
        }

        .testimonial-card {
          border: 1px solid rgba(255,255,255,0.06);
          background: rgba(255,255,255,0.025);
          backdrop-filter: blur(20px);
          transition: border-color 0.3s ease;
        }
        .testimonial-card:hover {
          border-color: rgba(251,191,36,0.2);
        }

        .star { color: #fbbf24; }

        .plan-card {
          transition: all 0.3s ease;
          cursor: default;
        }
        .plan-card.featured {
          border-color: rgba(251,191,36,0.35) !important;
          background: rgba(251,191,36,0.04) !important;
        }
        .plan-card:hover {
          transform: translateY(-4px);
        }

        .check-icon {
          width: 18px; height: 18px;
          background: rgba(251,191,36,0.12);
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          flex-shrink: 0;
          margin-top: 1px;
        }
      `}</style>

      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* ──────────────── HEADER ──────────────── */}
      <header
        className="fixed top-0 left-0 right-0 z-50 font-body"
        style={{
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(8,8,8,0.85)",
          backdropFilter: "blur(24px)",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <span
              style={{
                width: 28,
                height: 28,
                background: "linear-gradient(135deg,#fbbf24,#f59e0b)",
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 14,
              }}
            >
              🎬
            </span>
            <span
              style={{
                fontFamily: "Cormorant Garamond, serif",
                fontSize: "1.15rem",
                letterSpacing: "0.04em",
                fontWeight: 600,
              }}
            >
              Movie<span style={{ color: "#fbbf24" }}>Platform</span>
            </span>
          </Link>

          <nav className="hidden sm:flex items-center gap-8">
            <a href="#features" className="nav-link">
              Características
            </a>
            <a href="#stats" className="nav-link">
              Por qué elegirnos
            </a>
            <a href="#pricing" className="nav-link">
              Planes
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Button
              as={Link}
              href="/login"
              variant="flat"
              size="sm"
              className="nav-link font-body"
              style={{ background: "transparent", padding: "0 14px" }}
            >
              Iniciar sesión
            </Button>
            <Button
              as={Link}
              href="/register"
              size="sm"
              className="cta-btn-primary font-body"
              style={{ borderRadius: 8, padding: "0 20px", height: 36 }}
            >
              Empezar gratis
            </Button>
          </div>
        </div>
      </header>

      {/* ──────────────── HERO ──────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 text-center overflow-hidden">
        {/* Ambient glows */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 55% at 50% 10%, rgba(251,191,36,0.09) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "300px",
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(251,191,36,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Grid texture */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.025) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.025) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 50% 0%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 50% 0%, #000 40%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        <div
          className="relative max-w-4xl mx-auto"
          style={{ paddingTop: "6rem" }}
        >
          <div className="anim-fade-up-1 flex justify-center mb-6">
            <span className="badge">✦ Tu cine, a un clic de distancia</span>
          </div>

          <h1
            className="font-display anim-fade-up-2"
            style={{
              fontSize: "clamp(2.8rem, 8vw, 5.5rem)",
              fontWeight: 300,
              lineHeight: 1.08,
              letterSpacing: "-0.01em",
              marginBottom: "0.4em",
            }}
          >
            El lugar donde viven
            <br />
            <em style={{ fontStyle: "italic", fontWeight: 300 }}>
              tus películas
            </em>
          </h1>

          <div
            className="anim-fade-up-2"
            style={{
              marginBottom: "1.5rem",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <span
              className="shimmer-text font-display"
              style={{
                fontSize: "clamp(2.8rem, 8vw, 5.5rem)",
                fontWeight: 300,
                lineHeight: 1.08,
                letterSpacing: "-0.01em",
                display: "block",
              }}
            >
              favoritas.
            </span>
          </div>

          <p
            className="font-body anim-fade-up-3"
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: "clamp(1rem, 2vw, 1.15rem)",
              maxWidth: 520,
              margin: "0 auto 2.5rem",
              lineHeight: 1.75,
              fontWeight: 300,
            }}
          >
            Descubre títulos, guarda favoritos y lleva el control de todo lo que
            quieres ver. Una experiencia construida para verdaderos amantes del
            cine.
          </p>

          <div className="anim-fade-up-4 flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              as={Link}
              href="/register"
              size="lg"
              className="cta-btn-primary font-body"
              style={{
                borderRadius: 10,
                minWidth: 210,
                height: 52,
                fontSize: "0.9rem",
              }}
            >
              Crear cuenta gratuita →
            </Button>
            <Button
              as={Link}
              href="/login"
              size="lg"
              className="cta-btn-secondary font-body"
              style={{
                borderRadius: 10,
                minWidth: 180,
                height: 52,
                fontSize: "0.9rem",
              }}
            >
              Ver demo
            </Button>
          </div>

          {/* Social proof bar */}
          <div
            className="anim-fade-in font-body"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.5rem",
              color: "rgba(255,255,255,0.3)",
              fontSize: "0.78rem",
              letterSpacing: "0.04em",
              flexWrap: "wrap",
            }}
          >
            <span>
              ⭐⭐⭐⭐⭐{" "}
              <span style={{ color: "rgba(255,255,255,0.5)" }}>4.9 / 5</span>
            </span>
            <span
              style={{
                width: 1,
                height: 16,
                background: "rgba(255,255,255,0.1)",
              }}
            />
            <span>+12,000 usuarios activos</span>
            <span
              style={{
                width: 1,
                height: 16,
                background: "rgba(255,255,255,0.1)",
              }}
            />
            <span>Sin tarjeta de crédito</span>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "2.5rem",
            left: "50%",
            transform: "translateX(-50%)",
          }}
        >
          <div className="scroll-line" />
        </div>
      </section>

      {/* ──────────────── TICKER ──────────────── */}
      <div
        className="film-strip"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          padding: "14px 0",
          overflow: "hidden",
          background: "rgba(255,255,255,0.01)",
        }}
      >
        <div
          className="ticker-track font-body"
          style={{
            color: "rgba(255,255,255,0.2)",
            fontSize: "0.75rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          {[
            "Catálogo Ilimitado",
            "·",
            "Lista de Favoritos",
            "·",
            "Búsqueda Avanzada",
            "·",
            "Recomendaciones IA",
            "·",
            "Multidispositivo",
            "·",
            "Sin publicidad",
            "·",
            "Actualizaciones constantes",
            "·",
            "Catálogo Ilimitado",
            "·",
            "Lista de Favoritos",
            "·",
            "Búsqueda Avanzada",
            "·",
            "Recomendaciones IA",
            "·",
            "Multidispositivo",
            "·",
            "Sin publicidad",
            "·",
            "Actualizaciones constantes",
            "·",
          ].map((t, i) => (
            <span key={i} style={{ marginRight: "2rem", whiteSpace: "nowrap" }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* ──────────────── STATS ──────────────── */}
      <section id="stats" className="py-24 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "1px",
              background: "rgba(255,255,255,0.07)",
              borderRadius: 16,
              overflow: "hidden",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {[
              {
                number: "50K+",
                label: "Películas en catálogo",
                sub: "Actualizado diariamente",
              },
              {
                number: "12K+",
                label: "Usuarios activos",
                sub: "En todo el mundo",
              },
              {
                number: "98%",
                label: "Satisfacción",
                sub: "Basado en reseñas",
              },
              {
                number: "24/7",
                label: "Disponibilidad",
                sub: "Sin interrupciones",
              },
            ].map((s, i) => (
              <div
                key={i}
                className="stat-card"
                style={{
                  padding: "2.5rem 2rem",
                  background: "#0d0d0d",
                  textAlign: "center",
                }}
              >
                <div className="number-highlight">{s.number}</div>
                <div
                  className="font-body"
                  style={{
                    color: "rgba(255,255,255,0.75)",
                    fontSize: "0.85rem",
                    marginTop: 8,
                    fontWeight: 500,
                  }}
                >
                  {s.label}
                </div>
                <div
                  className="font-body"
                  style={{
                    color: "rgba(255,255,255,0.25)",
                    fontSize: "0.72rem",
                    marginTop: 4,
                    letterSpacing: "0.04em",
                  }}
                >
                  {s.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-line max-w-4xl mx-auto" />

      {/* ──────────────── FEATURES ──────────────── */}
      <section id="features" className="py-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span
              className="badge"
              style={{ marginBottom: "1.2rem", display: "inline-flex" }}
            >
              ✦ Características
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.2rem)",
                fontWeight: 300,
                marginBottom: "1rem",
                lineHeight: 1.15,
              }}
            >
              Todo lo que necesitas,
              <br />
              <em>nada que no necesitas</em>
            </h2>
            <p
              className="font-body"
              style={{
                color: "rgba(255,255,255,0.38)",
                maxWidth: 480,
                margin: "0 auto",
                lineHeight: 1.8,
                fontSize: "0.95rem",
              }}
            >
              Diseñado con una sola obsesión: que encontrar y disfrutar
              películas sea una experiencia sin fricción.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              {
                icon: "🎬",
                title: "Catálogo Inteligente",
                desc: "Más de 50,000 títulos organizados por género, año, director y valoración. Filtros avanzados para que nunca pierdas tiempo buscando.",
                tag: "Descubrimiento",
              },
              {
                icon: "❤️",
                title: "Favoritos & Watchlist",
                desc: "Guarda lo que ya viste, lo que quieres ver y lo que te encantó. Tu biblioteca personal, siempre contigo.",
                tag: "Organización",
              },
              {
                icon: "⭐",
                title: "Valoraciones & Reseñas",
                desc: "Puntúa las películas que has visto y lee las opiniones de otros cinéfilos. Una comunidad que habla tu idioma.",
                tag: "Comunidad",
              },
              {
                icon: "✨",
                title: "Recomendaciones IA",
                desc: "Cuanto más usas la plataforma, más precisas se vuelven las sugerencias. Películas que realmente te van a gustar.",
                tag: "Inteligencia",
              },
              {
                icon: "📱",
                title: "Multidispositivo",
                desc: "Accede desde el móvil, tablet u ordenador. Sincronización instantánea para que siempre estés al día.",
                tag: "Accesibilidad",
              },
              {
                icon: "🚀",
                title: "Actualizaciones constantes",
                desc: "El catálogo se renueva cada día con los últimos estrenos y clásicos recuperados. Siempre hay algo nuevo que descubrir.",
                tag: "Contenido",
              },
            ].map((f, i) => (
              <div
                key={i}
                className="feature-card"
                style={{
                  padding: "2.25rem",
                  background: "rgba(255,255,255,0.025)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 14,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    justifyContent: "space-between",
                    marginBottom: "1.25rem",
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      background: "rgba(251,191,36,0.08)",
                      border: "1px solid rgba(251,191,36,0.15)",
                      borderRadius: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "1.3rem",
                    }}
                  >
                    {f.icon}
                  </div>
                  <span
                    className="font-body"
                    style={{
                      fontSize: "0.65rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "rgba(251,191,36,0.5)",
                      background: "rgba(251,191,36,0.06)",
                      border: "1px solid rgba(251,191,36,0.1)",
                      borderRadius: 99,
                      padding: "3px 10px",
                    }}
                  >
                    {f.tag}
                  </span>
                </div>
                <h3
                  className="font-display"
                  style={{
                    fontSize: "1.3rem",
                    fontWeight: 400,
                    marginBottom: "0.6rem",
                    color: "rgba(255,255,255,0.9)",
                  }}
                >
                  {f.title}
                </h3>
                <p
                  className="font-body"
                  style={{
                    color: "rgba(255,255,255,0.38)",
                    fontSize: "0.85rem",
                    lineHeight: 1.75,
                  }}
                >
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-line max-w-4xl mx-auto" />

      {/* ──────────────── TESTIMONIALS ──────────────── */}
      <section className="py-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span
              className="badge"
              style={{ marginBottom: "1.2rem", display: "inline-flex" }}
            >
              ✦ Lo que dicen
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                fontWeight: 300,
                lineHeight: 1.2,
              }}
            >
              Cinéfilos que ya <em>confían en nosotros</em>
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              {
                name: "Sofía M.",
                role: "Directora creativa",
                text: "Finalmente una plataforma que entiende cómo piensan los que amamos el cine. El catálogo es brutal y la interfaz es preciosa.",
                stars: 5,
                avatar: "SM",
              },
              {
                name: "Andrés T.",
                role: "Crítico de cine indie",
                text: "Las recomendaciones son sorprendentemente acertadas. Llevaba meses buscando algo así y aquí está. Sin duda la mejor del mercado.",
                stars: 5,
                avatar: "AT",
              },
              {
                name: "Laura V.",
                role: "Estudiante de cine",
                text: "La watchlist me cambió la vida. Ahora tengo todo organizado: lo que vi, lo pendiente, los clásicos que necesito recuperar.",
                stars: 5,
                avatar: "LV",
              },
            ].map((t, i) => (
              <div
                key={i}
                className="testimonial-card"
                style={{ padding: "2rem", borderRadius: 14 }}
              >
                <div style={{ marginBottom: "1rem" }}>
                  {"★★★★★"
                    .slice(0, t.stars * 1)
                    .split("")
                    .map((s, j) => (
                      <span
                        key={j}
                        className="star"
                        style={{ fontSize: "0.85rem" }}
                      >
                        ★
                      </span>
                    ))}
                </div>
                <p
                  className="font-body"
                  style={{
                    color: "rgba(255,255,255,0.6)",
                    fontSize: "0.9rem",
                    lineHeight: 1.8,
                    marginBottom: "1.5rem",
                    fontStyle: "italic",
                  }}
                >
                  "{t.text}"
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      background: "rgba(251,191,36,0.12)",
                      border: "1px solid rgba(251,191,36,0.2)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      color: "#fbbf24",
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div
                      className="font-body"
                      style={{
                        color: "rgba(255,255,255,0.85)",
                        fontSize: "0.85rem",
                        fontWeight: 500,
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      className="font-body"
                      style={{
                        color: "rgba(255,255,255,0.3)",
                        fontSize: "0.72rem",
                      }}
                    >
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-line max-w-4xl mx-auto" />

      {/* ──────────────── PRICING ──────────────── */}
      <section id="pricing" className="py-24 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <span
              className="badge"
              style={{ marginBottom: "1.2rem", display: "inline-flex" }}
            >
              ✦ Planes
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(1.8rem, 4vw, 3rem)",
                fontWeight: 300,
                lineHeight: 1.2,
              }}
            >
              Simple y <em>transparente</em>
            </h2>
            <p
              className="font-body"
              style={{
                color: "rgba(255,255,255,0.38)",
                marginTop: "0.75rem",
                fontSize: "0.95rem",
              }}
            >
              Empieza gratis. Actualiza cuando quieras.
            </p>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {[
              {
                name: "Gratuito",
                price: "0",
                period: "Para siempre",
                desc: "Perfecto para empezar",
                features: [
                  "Catálogo completo",
                  "Lista de favoritos (20)",
                  "Búsqueda básica",
                  "Sin tarjeta de crédito",
                ],
                cta: "Empezar gratis",
                href: "/register",
                featured: false,
              },
              {
                name: "Pro",
                price: "4.99",
                period: "por mes",
                desc: "Para cinéfilos de verdad",
                features: [
                  "Todo lo de Gratuito",
                  "Favoritos ilimitados",
                  "Recomendaciones IA",
                  "Sin publicidad",
                  "Soporte prioritario",
                ],
                cta: "Probar 14 días gratis",
                href: "/register",
                featured: true,
              },
            ].map((p, i) => (
              <div
                key={i}
                className={`plan-card ${p.featured ? "featured" : ""}`}
                style={{
                  padding: "2.5rem",
                  background: p.featured
                    ? "rgba(251,191,36,0.04)"
                    : "rgba(255,255,255,0.02)",
                  border: `1px solid ${p.featured ? "rgba(251,191,36,0.3)" : "rgba(255,255,255,0.07)"}`,
                  borderRadius: 16,
                  position: "relative",
                }}
              >
                {p.featured && (
                  <div
                    style={{
                      position: "absolute",
                      top: -12,
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: "linear-gradient(135deg,#fbbf24,#f59e0b)",
                      color: "#0a0a0a",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      padding: "4px 16px",
                      borderRadius: 99,
                      fontFamily: "DM Sans, sans-serif",
                    }}
                  >
                    Más popular
                  </div>
                )}
                <div
                  className="font-body"
                  style={{
                    color: "rgba(255,255,255,0.45)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "0.5rem",
                  }}
                >
                  {p.name}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: "0.25rem",
                    marginBottom: "0.3rem",
                  }}
                >
                  <span
                    className="font-display"
                    style={{
                      fontSize: "3.5rem",
                      fontWeight: 300,
                      lineHeight: 1,
                      color: p.featured ? "#fbbf24" : "white",
                    }}
                  >
                    ${p.price}
                  </span>
                  <span
                    className="font-body"
                    style={{
                      color: "rgba(255,255,255,0.3)",
                      fontSize: "0.8rem",
                    }}
                  >
                    {p.period}
                  </span>
                </div>
                <p
                  className="font-body"
                  style={{
                    color: "rgba(255,255,255,0.35)",
                    fontSize: "0.82rem",
                    marginBottom: "1.75rem",
                  }}
                >
                  {p.desc}
                </p>
                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "1.5rem",
                    marginBottom: "1.75rem",
                  }}
                >
                  {p.features.map((f, j) => (
                    <div
                      key={j}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "0.6rem",
                        marginBottom: "0.75rem",
                      }}
                    >
                      <span className="check-icon" style={{ color: "#fbbf24" }}>
                        ✓
                      </span>
                      <span
                        className="font-body"
                        style={{
                          color: "rgba(255,255,255,0.6)",
                          fontSize: "0.85rem",
                        }}
                      >
                        {f}
                      </span>
                    </div>
                  ))}
                </div>
                <Button
                  as={Link}
                  href={p.href}
                  size="md"
                  className={
                    p.featured
                      ? "cta-btn-primary font-body"
                      : "cta-btn-secondary font-body"
                  }
                  style={{
                    width: "100%",
                    borderRadius: 9,
                    height: 46,
                    fontSize: "0.85rem",
                  }}
                >
                  {p.cta}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider-line max-w-4xl mx-auto" />

      {/* ──────────────── FINAL CTA ──────────────── */}
      <section className="py-28 px-5 sm:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <div
            style={{
              position: "relative",
              background: "rgba(255,255,255,0.025)",
              border: "1px solid rgba(251,191,36,0.15)",
              borderRadius: 20,
              padding: "clamp(3rem, 8vw, 5rem) clamp(2rem, 6vw, 4rem)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(251,191,36,0.06) 0%, transparent 70%)",
                pointerEvents: "none",
              }}
            />
            <span
              className="badge"
              style={{ marginBottom: "1.5rem", display: "inline-flex" }}
            >
              ✦ Únete hoy
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                fontWeight: 300,
                lineHeight: 1.15,
                marginBottom: "1.2rem",
              }}
            >
              Tu próxima película favorita
              <br />
              <em>ya está esperándote</em>
            </h2>
            <p
              className="font-body"
              style={{
                color: "rgba(255,255,255,0.38)",
                fontSize: "1rem",
                lineHeight: 1.8,
                maxWidth: 440,
                margin: "0 auto 2.5rem",
              }}
            >
              Únete a más de 12,000 cinéfilos que ya organizan, descubren y
              disfrutan el cine de otra manera.
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "1rem",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: "1rem",
                  flexWrap: "wrap",
                  justifyContent: "center",
                }}
              >
                <Button
                  as={Link}
                  href="/register"
                  size="lg"
                  className="cta-btn-primary font-body"
                  style={{
                    borderRadius: 10,
                    minWidth: 220,
                    height: 54,
                    fontSize: "0.9rem",
                  }}
                >
                  Crear cuenta gratuita →
                </Button>
                <Button
                  as={Link}
                  href="/login"
                  size="lg"
                  className="cta-btn-secondary font-body"
                  style={{
                    borderRadius: 10,
                    minWidth: 160,
                    height: 54,
                    fontSize: "0.9rem",
                  }}
                >
                  Iniciar sesión
                </Button>
              </div>
              <span
                className="font-body"
                style={{
                  color: "rgba(255,255,255,0.2)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.05em",
                }}
              >
                Sin tarjeta de crédito · Cancela cuando quieras
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── FOOTER ──────────────── */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.05)",
          padding: "2.5rem 2rem",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "1.5rem",
              textAlign: "center",
            }}
          >
            <span
              className="font-display"
              style={{ fontSize: "1.1rem", letterSpacing: "0.04em" }}
            >
              Movie<span style={{ color: "#fbbf24" }}>Platform</span>
            </span>
            <div
              style={{
                display: "flex",
                gap: "2rem",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {[
                "Iniciar sesión",
                "Registrarse",
                "Características",
                "Planes",
              ].map((label, i) => {
                const hrefs: Record<string, string> = {
                  "Iniciar sesión": "/login",
                  Registrarse: "/register",
                  Características: "#features",
                  Planes: "#pricing",
                };
                return (
                  <a
                    key={i}
                    href={hrefs[label]}
                    className="font-body nav-link"
                    style={{ fontSize: "0.82rem" }}
                  >
                    {label}
                  </a>
                );
              })}
            </div>
            <span
              className="font-body"
              style={{
                color: "rgba(255,255,255,0.18)",
                fontSize: "0.75rem",
                letterSpacing: "0.05em",
              }}
            >
              © 2025 MoviePlatform · Proyecto académico - By Israel Mendoza -
              TESA
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
