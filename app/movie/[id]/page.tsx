"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { Button } from "@heroui/react";
import Link from "next/link";
import { authService } from "@/services/auth";
import { moviesService, Movie } from "@/services/movies";
import { favoritesService, FavoriteMovie } from "@/services/favorites";

export default function MovieDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [favorite, setFavorite] = useState<FavoriteMovie | null>(null);
  const [toggling, setToggling] = useState(false);

  useEffect(() => {
    const token = authService.getToken();
    if (!token) {
      router.push("/login");
      return;
    }
    loadMovie();
    checkFavorite();
  }, [router, params.id]);

  const loadMovie = async () => {
    setLoading(true);
    try {
      const response = await moviesService.getMovieById(params.id as string);
      setMovie(response.data);
    } catch (err) {
      setError("Error al cargar la película");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const checkFavorite = async () => {
    try {
      const response = await favoritesService.getFavorites();
      const fav = response.data.find(f => f.id === params.id);
      setFavorite(fav || null);
    } catch (err) {
      console.error("Error checking favorite:", err);
    }
  };

  const handleLogout = () => {
    authService.removeToken();
    authService.removeUser();
    router.push("/login");
  };

  const handleToggleFavorite = async () => {
    if (!movie) return;
    setToggling(true);
    try {
      if (favorite) {
        await favoritesService.removeFavorite(favorite.favoriteId);
        setFavorite(null);
      } else {
        const response = await favoritesService.addFavorite(movie.id);
        setFavorite(response.data);
      }
    } catch (err) {
      console.error("Error toggling favorite:", err);
    } finally {
      setToggling(false);
    }
  };

  const user = authService.getUser();

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#080808",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <style>{`
          @keyframes spin { to { transform: rotate(360deg); } }
          @keyframes pulse { 0%,100%{opacity:0.4} 50%{opacity:1} }
        `}</style>
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              border: "2px solid rgba(255,255,255,0.08)",
              borderTopColor: "#fbbf24",
              animation: "spin 0.8s linear infinite",
              margin: "0 auto 1rem",
            }}
          />
          <p
            style={{
              color: "rgba(255,255,255,0.2)",
              fontSize: "0.8rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              animation: "pulse 1.5s ease infinite",
            }}
          >
            Cargando
          </p>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#080808",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          gap: "1.5rem",
        }}
      >
        <div style={{ fontSize: "3rem" }}>🎬</div>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 300 }}>
          Película no encontrada
        </h1>
        <Button
          as={Link}
          href="/catalog"
          style={{
            background: "linear-gradient(135deg,#fbbf24,#f59e0b)",
            color: "#0a0a0a",
            fontWeight: 600,
            borderRadius: 10,
            height: 46,
            padding: "0 24px",
          }}
        >
          Volver al catálogo
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-x-hidden">
      <style>{`
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(28px); }
          to   { opacity:1; transform:translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity:0; }
          to   { opacity:1; }
        }
        @keyframes grain {
          0%,100% { transform:translate(0,0); }
          10% { transform:translate(-2%,-3%); }
          20% { transform:translate(2%,2%); }
          30% { transform:translate(-1%,3%); }
          40% { transform:translate(3%,-1%); }
          50% { transform:translate(-2%,2%); }
          60% { transform:translate(1%,-2%); }
          70% { transform:translate(-3%,1%); }
          80% { transform:translate(2%,3%); }
          90% { transform:translate(-1%,-2%); }
        }
        @keyframes pulse-glow {
          0%,100% { box-shadow:0 0 20px rgba(251,191,36,0.15); }
          50%      { box-shadow:0 0 40px rgba(251,191,36,0.35); }
        }

        .grain-overlay {
          position:fixed; inset:-200%; width:400%; height:400%;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          opacity:0.022; pointer-events:none; z-index:999;
          animation:grain 0.5s steps(1) infinite;
        }

        .anim-1 { animation:fadeUp 0.75s cubic-bezier(.22,1,.36,1) 0.05s both; }
        .anim-2 { animation:fadeUp 0.75s cubic-bezier(.22,1,.36,1) 0.18s both; }
        .anim-3 { animation:fadeUp 0.75s cubic-bezier(.22,1,.36,1) 0.30s both; }
        .anim-4 { animation:fadeUp 0.75s cubic-bezier(.22,1,.36,1) 0.42s both; }

        .nav-link {
          color:rgba(255,255,255,0.45); font-size:0.85rem;
          letter-spacing:0.03em; text-decoration:none;
          transition:color 0.2s ease;
        }
        .nav-link:hover { color:rgba(255,255,255,0.9); }

        .logout-btn {
          background:transparent !important; border:none !important;
          color:rgba(255,255,255,0.35) !important; font-size:0.82rem !important;
          transition:color 0.2s ease !important;
        }
        .logout-btn:hover { color:rgba(255,255,255,0.7) !important; }

        .cta-btn-primary {
          background:linear-gradient(135deg,#fbbf24,#f59e0b) !important;
          color:#0a0a0a !important; font-weight:600 !important;
          letter-spacing:0.04em; transition:all 0.3s ease !important;
          animation:pulse-glow 3s ease-in-out infinite; border:none !important;
        }
        .cta-btn-primary:hover {
          transform:translateY(-2px) !important;
          box-shadow:0 12px 40px rgba(251,191,36,0.4) !important;
          filter:brightness(1.08);
        }

        .fav-btn {
          background:rgba(255,255,255,0.05) !important;
          border:1px solid rgba(255,255,255,0.12) !important;
          color:rgba(255,255,255,0.6) !important;
          transition:all 0.3s ease !important;
        }
        .fav-btn:hover, .fav-btn.active {
          background:rgba(239,68,68,0.1) !important;
          border-color:rgba(239,68,68,0.3) !important;
          color:rgba(252,100,100,0.95) !important;
        }

        .back-btn {
          background:rgba(255,255,255,0.05) !important;
          border:1px solid rgba(255,255,255,0.1) !important;
          color:rgba(255,255,255,0.55) !important;
          transition:all 0.25s ease !important; font-size:0.85rem !important;
        }
        .back-btn:hover {
          border-color:rgba(255,255,255,0.2) !important;
          color:rgba(255,255,255,0.85) !important;
          background:rgba(255,255,255,0.08) !important;
        }

        .meta-pill {
          display:inline-flex; align-items:center; gap:5px;
          background:rgba(255,255,255,0.06); border:1px solid rgba(255,255,255,0.1);
          color:rgba(255,255,255,0.5); font-size:0.78rem;
          letter-spacing:0.05em; padding:5px 14px; border-radius:99px;
        }

        .source-pill {
          display:inline-flex; align-items:center; gap:5px;
          background:rgba(251,191,36,0.08); border:1px solid rgba(251,191,36,0.18);
          color:#fbbf24; font-size:0.7rem;
          letter-spacing:0.1em; text-transform:uppercase;
          padding:4px 12px; border-radius:99px;
        }

        .divider-line {
          height:1px;
          background:linear-gradient(90deg,rgba(255,255,255,0.08),transparent);
        }

        .detail-label {
          font-size:0.68rem; letter-spacing:0.12em; text-transform:uppercase;
          color:rgba(255,255,255,0.25); margin-bottom:0.4rem; font-weight:500;
        }
        .detail-value {
          color:rgba(255,255,255,0.7); font-size:0.88rem; line-height:1.5;
        }

        .poster-card {
          position:relative; flex-shrink:0;
          filter:drop-shadow(0 30px 60px rgba(0,0,0,0.8));
          transition:transform 0.4s ease;
        }
        .poster-card:hover { transform:scale(1.015); }
      `}</style>

      <div className="grain-overlay" aria-hidden="true" />

      {/* ── BACKDROP ── */}
      {movie.poster && (
        <>
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              height: "75vh",
              backgroundImage: `url(${movie.poster})`,
              backgroundSize: "cover",
              backgroundPosition: "center 20%",
              opacity: 0.18,
              zIndex: 0,
              animation: "fadeIn 1s ease both",
            }}
          />
          {/* Vignette layers */}
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              height: "75vh",
              zIndex: 1,
              pointerEvents: "none",
              background:
                "linear-gradient(to bottom, rgba(8,8,8,0.2) 0%, rgba(8,8,8,0.5) 50%, #080808 100%)",
            }}
          />
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              bottom: 0,
              width: "35%",
              zIndex: 1,
              pointerEvents: "none",
              background:
                "linear-gradient(to right, #080808 0%, transparent 100%)",
            }}
          />
          <div
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "35%",
              zIndex: 1,
              pointerEvents: "none",
              background:
                "linear-gradient(to left, #080808 0%, transparent 100%)",
            }}
          />
        </>
      )}

      {/* ── HEADER ── */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(8,8,8,0.8)",
          backdropFilter: "blur(24px)",
          height: 64,
          display: "flex",
          alignItems: "center",
        }}
      >
        <div
          style={{
            maxWidth: 1280,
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
              flexShrink: 0,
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

          <nav
            style={{ display: "flex", alignItems: "center", gap: "1.75rem" }}
          >
            <Link href="/catalog" className="nav-link">
              Catálogo
            </Link>
            <Link href="/favorites" className="nav-link">
              Favoritos
            </Link>
            {user?.role === "administrador" && (
              <Link
                href="/admin"
                className="nav-link"
                style={{ display: "flex", alignItems: "center", gap: 6 }}
              >
                Admin
                <span
                  style={{
                    background: "rgba(139,92,246,0.1)",
                    border: "1px solid rgba(139,92,246,0.2)",
                    color: "rgba(167,139,250,0.8)",
                    fontSize: "0.62rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    padding: "2px 7px",
                    borderRadius: 99,
                  }}
                >
                  Admin
                </span>
              </Link>
            )}
            {user?.name && (
              <span
                style={{ color: "rgba(255,255,255,0.28)", fontSize: "0.82rem" }}
              >
                <span style={{ color: "rgba(255,255,255,0.5)" }}>
                  {user.name}
                </span>
              </span>
            )}
            <Button
              size="sm"
              className="logout-btn"
              onPress={handleLogout}
              style={{ height: 34 }}
            >
              Cerrar sesión
            </Button>
          </nav>
        </div>
      </header>

      {/* ── MAIN ── */}
      <main
        style={{
          position: "relative",
          zIndex: 2,
          minHeight: "100vh",
          paddingTop: "clamp(100px, 22vh, 160px)",
        }}
      >
        <div
          style={{ maxWidth: 1000, margin: "0 auto", padding: "0 2rem 6rem" }}
        >
          {/* Breadcrumb */}
          <div className="anim-1" style={{ marginBottom: "2rem" }}>
            <Link
              href="/catalog"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                color: "rgba(255,255,255,0.28)",
                fontSize: "0.8rem",
                textDecoration: "none",
                letterSpacing: "0.04em",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.6)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "rgba(255,255,255,0.28)")
              }
            >
              ← Volver al catálogo
            </Link>
          </div>

          {/* ── HERO ROW ── */}
          <div
            style={{
              display: "flex",
              gap: "clamp(1.5rem,4vw,3rem)",
              alignItems: "flex-start",
              flexWrap: "wrap",
            }}
          >
            {/* Poster */}
            <div
              className="poster-card anim-2"
              style={{ width: "clamp(160px,22vw,240px)" }}
            >
              {movie.poster ? (
                <img
                  src={movie.poster}
                  alt={movie.title}
                  style={{
                    width: "100%",
                    aspectRatio: "2/3",
                    objectFit: "cover",
                    borderRadius: 14,
                    display: "block",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "100%",
                    aspectRatio: "2/3",
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 14,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    color: "rgba(255,255,255,0.15)",
                    fontSize: "0.75rem",
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                  }}
                >
                  <span style={{ fontSize: "2.5rem" }}>🎬</span>
                  Sin imagen
                </div>
              )}
            </div>

            {/* Details */}
            <div style={{ flex: 1, minWidth: 280 }}>
              {/* Source + year badges */}
              <div
                className="anim-2"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  marginBottom: "1rem",
                  flexWrap: "wrap",
                }}
              >
                <span className="source-pill">
                  {movie.source === "tmdb" ? "⬡ TMDB" : "✦ Interna"}
                </span>
                {movie.releaseYear && (
                  <span className="meta-pill">📅 {movie.releaseYear}</span>
                )}
              </div>

              {/* Title */}
              <h1
                className="anim-3"
                style={{
                  fontSize: "clamp(2rem, 5.5vw, 3.5rem)",
                  fontWeight: 300,
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em",
                  marginBottom: "1.5rem",
                }}
              >
                {movie.title}
              </h1>

              {/* Divider */}
              <div
                className="divider-line anim-3"
                style={{ marginBottom: "1.75rem" }}
              />

              {/* Synopsis */}
              <div className="anim-3" style={{ marginBottom: "2rem" }}>
                <div className="detail-label">Sinopsis</div>
                <p
                  style={{
                    color: "rgba(255,255,255,0.65)",
                    fontSize: "clamp(0.9rem,1.5vw,1.05rem)",
                    lineHeight: 1.85,
                    maxWidth: 600,
                  }}
                >
                  {movie.description ||
                    "No hay descripción disponible para esta película."}
                </p>
              </div>

              {/* Meta grid */}
              {(movie.releaseYear || movie.source) && (
                <div
                  className="anim-3"
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fill, minmax(120px, 1fr))",
                    gap: "1px",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: 12,
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.05)",
                    marginBottom: "2rem",
                    maxWidth: 400,
                  }}
                >
                  {movie.releaseYear && (
                    <div
                      style={{ background: "#0d0d0d", padding: "1rem 1.25rem" }}
                    >
                      <div className="detail-label">Año</div>
                      <div className="detail-value">{movie.releaseYear}</div>
                    </div>
                  )}
                  <div
                    style={{ background: "#0d0d0d", padding: "1rem 1.25rem" }}
                  >
                    <div className="detail-label">Fuente</div>
                    <div className="detail-value">
                      {movie.source === "tmdb" ? "TMDB" : "Interna"}
                    </div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div
                className="anim-4"
                style={{
                  display: "flex",
                  gap: "0.85rem",
                  flexWrap: "wrap",
                  alignItems: "center",
                }}
              >
                <Button
                  size="lg"
                  className={favorite ? "fav-btn-active" : "cta-btn-primary"}
                  style={{
                    borderRadius: 10,
                    height: 50,
                    padding: "0 28px",
                    fontSize: "0.88rem",
                    background: favorite ? "rgba(251,191,36,0.15)" : undefined,
                    border: favorite ? "1px solid rgba(251,191,36,0.4)" : undefined,
                    color: favorite ? "#fbbf24" : undefined,
                  }}
                  onPress={handleToggleFavorite}
                  isLoading={toggling}
                >
                  {favorite ? "♥ En favoritos" : "♡ Añadir a favoritos"}
                </Button>
                <Button
                  as={Link}
                  href="/catalog"
                  size="lg"
                  className="back-btn"
                  style={{
                    borderRadius: 10,
                    height: 50,
                    padding: "0 24px",
                    fontSize: "0.88rem",
                  }}
                >
                  ← Catálogo
                </Button>
              </div>
            </div>
          </div>

          {/* ── BOTTOM GLOW ── */}
          <div
            style={{
              position: "fixed",
              bottom: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "600px",
              height: "200px",
              pointerEvents: "none",
              zIndex: 0,
              background:
                "radial-gradient(ellipse at 50% 100%, rgba(251,191,36,0.04) 0%, transparent 70%)",
            }}
          />
        </div>
      </main>
    </div>
  );
}
