"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button, Input, Form } from "@heroui/react";
import Link from "next/link";
import { authService } from "@/services/auth";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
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

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      return;
    }

    setLoading(true);

    try {
      const response = await authService.register(name, email, password);
      if (response.statusCode === 201) {
        authService.setToken(response.data.token);
        authService.setUser(response.data.user);
        router.push("/catalog");
      } else {
        setError(response.message || "Error al registrar usuario");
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

        .anim-1 { animation: fadeUp 0.8s cubic-bezier(.22,1,.36,1) 0.05s both; }
        .anim-2 { animation: fadeUp 0.8s cubic-bezier(.22,1,.36,1) 0.18s both; }
        .anim-3 { animation: fadeUp 0.8s cubic-bezier(.22,1,.36,1) 0.30s both; }
        .anim-4 { animation: fadeUp 0.8s cubic-bezier(.22,1,.36,1) 0.44s both; }

        .nav-link {
          color: rgba(255,255,255,0.45);
          font-size: 0.85rem;
          letter-spacing: 0.03em;
          transition: color 0.2s ease;
        }
        .nav-link:hover { color: rgba(255,255,255,0.9); }

        .register-card {
          background: rgba(255,255,255,0.028);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          backdrop-filter: blur(30px);
          box-shadow: 0 40px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04) inset;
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

        .perk {
          display: flex;
          align-items: center;
          gap: 8px;
          color: rgba(255,255,255,0.3);
          font-size: 0.78rem;
          letter-spacing: 0.02em;
        }
        .perk-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: rgba(251,191,36,0.5);
          flex-shrink: 0;
        }

        .step-indicator {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          margin-bottom: 1.75rem;
        }
        .step-dot {
          width: 6px; height: 6px; border-radius: 50%;
          background: rgba(255,255,255,0.15);
        }
        .step-dot.active {
          width: 20px; border-radius: 99px;
          background: #fbbf24;
        }

        /* HeroUi Input custom styles */
        .heroui-input-wrapper {
          border-color: rgba(255,255,255,0.1) !important;
          background: transparent !important;
        }
        .heroui-input-wrapper:hover {
          border-color: rgba(255,255,255,0.2) !important;
        }
        .heroui-input-wrapper:focus-within,
        .heroui-input-wrapper[data-focus=true] {
          border-color: rgba(251,191,36,0.4) !important;
          box-shadow: 0 0 0 1px rgba(251,191,36,0.2) !important;
        }
        .heroui-input {
          color: rgba(255,255,255,0.8) !important;
        }
        .heroui-input::placeholder {
          color: rgba(255,255,255,0.2) !important;
        }
        .heroui-input-label {
          color: rgba(255,255,255,0.4) !important;
          font-size: 0.75rem !important;
          letter-spacing: 0.05em !important;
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

        <div style={{ position: "relative", width: "100%", maxWidth: 440 }}>
          {/* Badge */}
          <div
            className="anim-1"
            style={{ textAlign: "center", marginBottom: "1.75rem" }}
          >
            <span className="badge">✦ Gratis para siempre</span>
          </div>

          {/* Heading */}
          <div
            className="anim-2"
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
              Crea tu cuenta y empieza a<br />
              <em style={{ fontStyle: "italic", color: "#fbbf24" }}>
                descubrir
              </em>
            </h1>
            <p
              style={{
                color: "rgba(255,255,255,0.35)",
                fontSize: "0.875rem",
                lineHeight: 1.7,
              }}
            >
              En menos de un minuto tienes acceso a todo el catálogo
            </p>
          </div>

          {/* Perks row */}
          <div
            className="anim-2"
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "1.5rem",
              flexWrap: "wrap",
              marginBottom: "1.75rem",
            }}
          >
            {[
              "Catálogo ilimitado",
              "Sin tarjeta de crédito",
              "Cancela cuando quieras",
            ].map((p, i) => (
              <div key={i} className="perk">
                <span className="perk-dot" />
                {p}
              </div>
            ))}
          </div>

          {/* Card */}
          <div className="register-card anim-3" style={{ padding: "2.25rem" }}>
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
                  gap: "1rem",
                  width: "100%",
                }}
              >
                <Input
                  type="text"
                  placeholder="Nombre completo"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  isRequired
                  variant="bordered"
                  className="heroui-input-wrapper"
                  classNames={{
                    inputWrapper: "heroui-input-wrapper border-white/10 bg-transparent hover:border-white/20 group-hover:border-white/20",
                    input: "heroui-input text-white/80 placeholder:text-white/30",
                  }}
                />

                <Input
                  label="Correo electrónico"
                  type="email"
                  placeholder="tu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  isRequired
                  variant="bordered"
                  className="heroui-input-wrapper"
                  classNames={{
                    inputWrapper: "heroui-input-wrapper border-white/10 bg-transparent hover:border-white/20 group-hover:border-white/20",
                    label: "heroui-input-label text-white/40 text-xs tracking-wide mb-1 block",
                    input: "heroui-input text-white/80 placeholder:text-white/20",
                  }}
                />

                {/* Password row — side by side on wider card */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "0.75rem",
                  }}
                >
                  <Input
                    label="Contraseña"
                    type="password"
                    placeholder="Min. 8 caracteres"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    isRequired
                    variant="bordered"
                    className="heroui-input-wrapper"
                    classNames={{
                      inputWrapper: "heroui-input-wrapper border-white/10 bg-transparent hover:border-white/20 group-hover:border-white/20",
                      label: "heroui-input-label text-white/40 text-xs tracking-wide mb-1 block",
                      input: "heroui-input text-white/80 placeholder:text-white/20",
                    }}
                  />
                  <Input
                    label="Confirmar"
                    type="password"
                    placeholder="Repite la clave"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    isRequired
                    variant="bordered"
                    className="heroui-input-wrapper"
                    classNames={{
                      inputWrapper: "heroui-input-wrapper border-white/10 bg-transparent hover:border-white/20 group-hover:border-white/20",
                      label: "heroui-input-label text-white/40 text-xs tracking-wide mb-1 block",
                      input: "heroui-input text-white/80 placeholder:text-white/20",
                    }}
                  />
                </div>

                {/* Password strength hint */}
                {password.length > 0 && (
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: 3,
                          borderRadius: 99,
                          background:
                            password.length >= i * 3
                              ? password.length < 6
                                ? "#ef4444"
                                : password.length < 10
                                  ? "#f59e0b"
                                  : "#22c55e"
                              : "rgba(255,255,255,0.08)",
                          transition: "background 0.3s ease",
                        }}
                      />
                    ))}
                    <span
                      style={{
                        fontSize: "0.68rem",
                        letterSpacing: "0.05em",
                        color:
                          password.length < 6
                            ? "rgba(239,68,68,0.7)"
                            : password.length < 10
                              ? "rgba(245,158,11,0.7)"
                              : "rgba(34,197,94,0.7)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {password.length < 6
                        ? "Débil"
                        : password.length < 10
                          ? "Media"
                          : "Fuerte"}
                    </span>
                  </div>
                )}

                <Button
                  type="submit"
                  size="lg"
                  className="cta-btn-primary"
                  isLoading={loading}
                  style={{
                    borderRadius: 10,
                    height: 50,
                    fontSize: "0.9rem",
                    marginTop: "0.5rem",
                    width: "100%",
                  }}
                >
                  {!loading && "Crear cuenta gratis →"}
                </Button>

                {/* Terms */}
                <p
                  style={{
                    textAlign: "center",
                    color: "rgba(255,255,255,0.2)",
                    fontSize: "0.72rem",
                    lineHeight: 1.6,
                  }}
                >
                  Al registrarte aceptas nuestros{" "}
                  <a
                    href="#"
                    style={{
                      color: "rgba(251,191,36,0.5)",
                      textDecoration: "none",
                    }}
                  >
                    Términos de uso
                  </a>{" "}
                  y{" "}
                  <a
                    href="#"
                    style={{
                      color: "rgba(251,191,36,0.5)",
                      textDecoration: "none",
                    }}
                  >
                    Política de privacidad
                  </a>
                </p>
              </div>
            </Form>

            {/* Divider */}
            <div className="divider" style={{ margin: "1.75rem 0" }}>
              o
            </div>

            {/* Login link */}
            <p
              style={{
                textAlign: "center",
                color: "rgba(255,255,255,0.3)",
                fontSize: "0.85rem",
              }}
            >
              ¿Ya tienes cuenta?{" "}
              <Link
                href="/login"
                style={{
                  color: "#fbbf24",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
                onMouseEnter={(e: React.MouseEvent<HTMLAnchorElement>) =>
                  (e.currentTarget.style.opacity = "0.75")
                }
                onMouseLeave={(e: React.MouseEvent<HTMLAnchorElement>) =>
                  (e.currentTarget.style.opacity = "1")
                }
              >
                Inicia sesión
              </Link>
            </p>
          </div>

          {/* Trust row */}
          <div
            className="anim-4"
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
                background: "rgba(255,191,36,0.1)",
              }}
            />
            <span>12K+ usuarios</span>
          </div>
        </div>
      </main>
    </div>
  );
}
