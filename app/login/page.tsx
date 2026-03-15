"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button, Card, CardBody, Input, Form } from "@heroui/react";
import Link from "next/link";
import { authService } from "@/services/auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authService.getToken()) {
      router.replace("/catalog");
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await authService.login(email, password);
      if (response.statusCode === 200) {
        authService.setToken(response.data.token);
        authService.setUser(response.data.user);
        router.push("/catalog");
      } else {
        setError(response.message || "Error al iniciar sesión");
      }
    } catch {
      setError("Error al conectar con el servidor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-x-hidden">
      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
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
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(251,191,36,0.15); }
          50%       { box-shadow: 0 0 40px rgba(251,191,36,0.35); }
        }
        @keyframes shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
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

        .anim-fade-up-1 { animation: fadeUp 0.8s cubic-bezier(.22,1,.36,1) 0.05s both; }
        .anim-fade-up-2 { animation: fadeUp 0.8s cubic-bezier(.22,1,.36,1) 0.18s both; }
        .anim-fade-up-3 { animation: fadeUp 0.8s cubic-bezier(.22,1,.36,1) 0.30s both; }
        .anim-fade-up-4 { animation: fadeUp 0.8s cubic-bezier(.22,1,.36,1) 0.42s both; }
        .anim-fade-up-5 { animation: fadeUp 0.8s cubic-bezier(.22,1,.36,1) 0.54s both; }

        .nav-link {
          color: rgba(255,255,255,0.45);
          font-size: 0.85rem;
          letter-spacing: 0.03em;
          transition: color 0.2s ease;
        }
        .nav-link:hover { color: rgba(255,255,255,0.9); }

        .login-card {
          background: rgba(255,255,255,0.028);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          backdrop-filter: blur(30px);
          box-shadow: 0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04) inset;
        }

        .input-wrapper {
          position: relative;
          width: 100%;
        }
        .input-wrapper label {
          display: block;
          font-size: 0.75rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.35);
          margin-bottom: 8px;
          font-weight: 500;
        }

        .cta-btn-primary {
          background: linear-gradient(135deg, #fbbf24, #f59e0b) !important;
          color: #0a0a0a !important;
          font-weight: 600 !important;
          letter-spacing: 0.04em;
          transition: all 0.3s ease !important;
          animation: pulse-glow 3s ease-in-out infinite;
          border: none !important;
        }
        .cta-btn-primary:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 12px 40px rgba(251,191,36,0.4) !important;
          filter: brightness(1.08);
        }

        .cta-btn-secondary {
          border: 1px solid rgba(255,255,255,0.1) !important;
          color: rgba(255,255,255,0.65) !important;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease !important;
          background: rgba(255,255,255,0.04) !important;
        }
        .cta-btn-secondary:hover {
          border-color: rgba(251,191,36,0.35) !important;
          color: #fbbf24 !important;
          background: rgba(251,191,36,0.05) !important;
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          color: rgba(255,255,255,0.18);
          font-size: 0.72rem;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }
        .divider::before, .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.07);
        }

        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: rgba(251,191,36,0.07);
          border: 1px solid rgba(251,191,36,0.18);
          color: #fbbf24;
          font-size: 0.68rem;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          padding: 5px 14px;
          border-radius: 99px;
        }

        .error-box {
          padding: 14px 16px;
          border-radius: 10px;
          background: rgba(239,68,68,0.07);
          border: 1px solid rgba(239,68,68,0.2);
          color: rgba(252,165,165,0.9);
          font-size: 0.83rem;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        /* Override HeroUI Input styles */
        [data-slot="input-wrapper"] {
          background: rgba(255,255,255,0.04) !important;
          border: 1px solid rgba(255,255,255,0.1) !important;
          border-radius: 10px !important;
          transition: border-color 0.2s ease, box-shadow 0.2s ease !important;
        }
        [data-slot="input-wrapper"]:hover {
          border-color: rgba(255,255,255,0.18) !important;
        }
        [data-slot="input-wrapper"][data-focus=true] {
          border-color: rgba(251,191,36,0.45) !important;
          box-shadow: 0 0 0 3px rgba(251,191,36,0.08) !important;
        }
        [data-slot="input"] {
          color: rgba(255,255,255,0.85) !important;
          font-size: 0.9rem !important;
        }
        [data-slot="label"] {
          color: rgba(255,255,255,0.38) !important;
          font-size: 0.78rem !important;
          letter-spacing: 0.04em !important;
        }
      `}</style>

      {/* Grain overlay */}
      <div className="grain-overlay" aria-hidden="true" />

      {/* ──────────────── HEADER ──────────────── */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(8,8,8,0.85)",
          backdropFilter: "blur(24px)",
          height: 64,
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            maxWidth: 1152,
            margin: "0 auto",
            padding: "0 2rem",
            width: "100%",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
            }}
          >
            <span
              style={{
                width: 28,
                height: 28,
                background: "linear-gradient(135deg,#fbbf24,#f59e0b)",
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 13,
              }}
            >
              🎬
            </span>
            <span
              style={{
                fontSize: "1.1rem",
                letterSpacing: "0.04em",
                fontWeight: 600,
                color: "white",
              }}
            >
              Movie<span style={{ color: "#fbbf24" }}>Platform</span>
            </span>
          </Link>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Button
              as={Link}
              href="/login"
              variant="flat"
              size="sm"
              className="nav-link"
              style={{ background: "transparent" }}
            >
              Iniciar sesión
            </Button>
            <Button
              as={Link}
              href="/register"
              size="sm"
              className="cta-btn-primary"
              style={{
                borderRadius: 8,
                padding: "0 18px",
                height: 34,
                fontSize: "0.8rem",
              }}
            >
              Registrarse
            </Button>
          </div>
        </div>
      </header>

      {/* ──────────────── MAIN ──────────────── */}
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "6rem 1.25rem 3rem",
        }}
      >
        {/* Background glows */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(251,191,36,0.07) 0%, transparent 65%)",
          }}
        />
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "500px",
            height: "250px",
            pointerEvents: "none",
            background:
              "radial-gradient(ellipse at 50% 100%, rgba(251,191,36,0.05) 0%, transparent 70%)",
          }}
        />

        {/* Grid texture */}
        <div
          style={{
            position: "fixed",
            inset: 0,
            pointerEvents: "none",
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse 80% 80% at 50% 0%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 50% 0%, #000 40%, transparent 100%)",
          }}
        />

        <div style={{ position: "relative", width: "100%", maxWidth: 420 }}>
          {/* Top label */}
          <div
            className="anim-fade-up-1"
            style={{ textAlign: "center", marginBottom: "1.75rem" }}
          >
            <span className="badge">🎬 Bienvenido de nuevo</span>
          </div>

          {/* Heading */}
          <div
            className="anim-fade-up-2"
            style={{ textAlign: "center", marginBottom: "2rem" }}
          >
            <h1
              style={{
                fontSize: "2rem",
                fontWeight: 300,
                letterSpacing: "-0.01em",
                lineHeight: 1.2,
                marginBottom: "0.5rem",
              }}
            >
              Inicia sesión en tu
              <br />
              <em style={{ fontStyle: "italic", color: "#fbbf24" }}>cuenta</em>
            </h1>
            <p
              style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: "0.875rem",
                lineHeight: 1.7,
              }}
            >
              Accede al catálogo y tus favoritos guardados
            </p>
          </div>

          {/* Card */}
          <div
            className="login-card anim-fade-up-3"
            style={{ padding: "2.25rem" }}
          >
            {/* Error */}
            {error && (
              <div className="error-box" style={{ marginBottom: "1.5rem" }}>
                <span style={{ fontSize: "1rem" }}>⚠</span>
                {error}
              </div>
            )}

            <Form onSubmit={handleSubmit}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1.1rem",
                  width: "100%",
                }}
              >
                <Input
                  label="Email"
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  isRequired
                  variant="bordered"
                />
                <Input
                  label="Contraseña"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  isRequired
                  variant="bordered"
                />

                {/* Forgot password */}
                <div style={{ textAlign: "right", marginTop: "-0.4rem" }}>
                  <a
                    href="#"
                    style={{
                      color: "rgba(251,191,36,0.6)",
                      fontSize: "0.78rem",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "#fbbf24")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "rgba(251,191,36,0.6)")
                    }
                  >
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="cta-btn-primary"
                  isLoading={loading}
                  style={{
                    borderRadius: 10,
                    height: 50,
                    fontSize: "0.9rem",
                    marginTop: "0.25rem",
                    width: "100%",
                  }}
                >
                  {!loading && "Iniciar sesión →"}
                </Button>
              </div>
            </Form>

            {/* Divider */}
            <div className="divider" style={{ margin: "1.75rem 0" }}>
              o
            </div>

            {/* Register link */}
            <p
              style={{
                textAlign: "center",
                color: "rgba(255,255,255,0.3)",
                fontSize: "0.85rem",
              }}
            >
              ¿No tienes cuenta?{" "}
              <Link
                href="/register"
                style={{
                  color: "#fbbf24",
                  fontWeight: 500,
                  textDecoration: "none",
                  transition: "opacity 0.2s",
                }}
                onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) =>
                  (e.currentTarget.style.opacity = "0.75")
                }
                onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) =>
                  (e.currentTarget.style.opacity = "1")
                }
              >
                Regístrate gratis
              </Link>
            </p>
          </div>

          {/* Trust row */}
          <div
            className="anim-fade-up-5"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1.25rem",
              marginTop: "1.5rem",
              flexWrap: "wrap",
              color: "rgba(255,255,255,0.2)",
              fontSize: "0.72rem",
              letterSpacing: "0.05em",
            }}
          >
            <span>🔒 Conexión segura</span>
            <span
              style={{
                width: 1,
                height: 12,
                background: "rgba(255,255,255,0.1)",
              }}
            />
            <span>✦ Sin publicidad</span>
            <span
              style={{
                width: 1,
                height: 12,
                background: "rgba(255,255,255,0.1)",
              }}
            />
            <span>12K+ usuarios</span>
          </div>
        </div>
      </main>
    </div>
  );
}

