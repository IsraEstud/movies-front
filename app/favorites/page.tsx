'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Card, CardBody, Spinner } from '@heroui/react';
import Link from 'next/link';
import { authService } from '@/services/auth';
import { favoritesService, FavoriteMovie } from '@/services/favorites';

export default function FavoritesPage() {
  const router = useRouter();
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = authService.getToken();
    if (!token) {
      router.push('/login');
      return;
    }
    loadFavorites();
  }, [router]);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      const response = await favoritesService.getFavorites();
      setFavorites(response.data);
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (favoriteId: string) => {
    try {
      await favoritesService.removeFavorite(favoriteId);
      setFavorites(favorites.filter((f) => f.favoriteId !== favoriteId));
    } catch (error) {
      console.error('Error removing favorite:', error);
    }
  };

  const handleLogout = () => {
    authService.removeToken();
    authService.removeUser();
    router.push('/login');
  };

  const user = authService.getUser();

  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-x-hidden">

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes grain {
          0%, 100% { transform: translate(0,0); }
          10% { transform: translate(-2%,-3%); }
          20% { transform: translate(2%,2%); }
          30% { transform: translate(-1%,3%); }
          40% { transform: translate(3%,-1%); }
          50% { transform: translate(-2%,2%); }
          60% { transform: translate(1%,-2%); }
          70% { transform: translate(-3%,1%); }
          80% { transform: translate(2%,3%); }
          90% { transform: translate(-1%,-2%); }
        }
        @keyframes shimmer-card {
          0%   { background-position: -400px 0; }
          100% { background-position:  400px 0; }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(251,191,36,0.15); }
          50%       { box-shadow: 0 0 40px rgba(251,191,36,0.35); }
        }

        .grain-overlay {
          position: fixed; inset: -200%; width: 400%; height: 400%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          opacity: 0.022; pointer-events: none; z-index: 999;
          animation: grain 0.5s steps(1) infinite;
        }

        .anim-1 { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.05s both; }
        .anim-2 { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s both; }
        .anim-3 { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.25s both; }

        .nav-link {
          color: rgba(255,255,255,0.45); font-size: 0.85rem;
          letter-spacing: 0.03em; text-decoration: none;
          transition: color 0.2s ease; padding: 4px 0;
        }
        .nav-link:hover { color: rgba(255,255,255,0.9); }
        .nav-link.active { color: rgba(255,255,255,0.85); }

        .cta-btn-primary {
          background: linear-gradient(135deg,#fbbf24,#f59e0b) !important;
          color: #0a0a0a !important; font-weight: 600 !important;
          letter-spacing: 0.04em; transition: all 0.3s ease !important;
          animation: pulse-glow 3s ease-in-out infinite; border: none !important;
        }
        .cta-btn-primary:hover {
          transform: translateY(-2px) !important;
          box-shadow: 0 12px 40px rgba(251,191,36,0.4) !important;
          filter: brightness(1.08);
        }

        .logout-btn {
          background: rgba(239,68,68,0.07) !important;
          border: 1px solid rgba(239,68,68,0.2) !important;
          color: rgba(252,165,165,0.8) !important;
          transition: all 0.25s ease !important;
          font-size: 0.8rem !important;
        }
        .logout-btn:hover {
          background: rgba(239,68,68,0.14) !important;
          border-color: rgba(239,68,68,0.35) !important;
          color: rgba(252,165,165,1) !important;
        }

        .movie-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          overflow: hidden;
          transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          animation: fadeUp 0.6s cubic-bezier(.22,1,.36,1) both;
        }
        .movie-card:hover {
          transform: translateY(-6px);
          border-color: rgba(251,191,36,0.25);
          box-shadow: 0 20px 50px rgba(0,0,0,0.55), 0 0 30px rgba(251,191,36,0.04);
        }
        .movie-card:hover .card-overlay {
          opacity: 1;
        }
        .movie-card:hover .remove-btn {
          opacity: 1;
          transform: translateY(0);
        }

        .card-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 50%, transparent 100%);
          opacity: 0; transition: opacity 0.3s ease;
          pointer-events: none;
        }

        .remove-btn {
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.25s ease, transform 0.25s ease;
        }

        .poster-placeholder {
          width: 100%; aspect-ratio: 2/3;
          background: rgba(255,255,255,0.04);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          gap: 8px;
          color: rgba(255,255,255,0.15);
          font-size: 0.78rem; letter-spacing: 0.06em; text-transform: uppercase;
        }

        .badge {
          display: inline-flex; align-items: center; gap: 6px;
          background: rgba(251,191,36,0.07);
          border: 1px solid rgba(251,191,36,0.18);
          color: #fbbf24; font-size: 0.68rem; font-weight: 500;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 5px 14px; border-radius: 99px;
        }

        .divider-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent);
        }

        .admin-badge {
          display: inline-flex; align-items: center; gap: 5px;
          background: rgba(139,92,246,0.1);
          border: 1px solid rgba(139,92,246,0.2);
          color: rgba(167,139,250,0.8);
          font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase;
          padding: 3px 10px; border-radius: 99px;
        }

        .empty-state {
          animation: fadeIn 0.8s ease 0.2s both;
        }

        .skeleton {
          background: linear-gradient(90deg, rgba(255,255,255,0.04) 25%, rgba(255,255,255,0.08) 50%, rgba(255,255,255,0.04) 75%);
          background-size: 400px 100%;
          animation: shimmer-card 1.5s infinite;
          border-radius: 14px;
          aspect-ratio: 2/3;
        }

        .count-pill {
          background: rgba(251,191,36,0.1);
          border: 1px solid rgba(251,191,36,0.2);
          color: #fbbf24; font-size: 0.72rem;
          padding: 2px 10px; border-radius: 99px;
          font-weight: 500;
        }
      `}</style>

      <div className="grain-overlay" aria-hidden="true" />

      {/* ──────────────── HEADER ──────────────── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 50,
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        background: 'rgba(8,8,8,0.88)', backdropFilter: 'blur(24px)',
        height: 64, display: 'flex', alignItems: 'center',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 2rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>

          {/* Logo */}
          <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', flexShrink: 0 }}>
            <span style={{
              width: 28, height: 28,
              background: 'linear-gradient(135deg,#fbbf24,#f59e0b)',
              borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13,
            }}>🎬</span>
            <span style={{ fontSize: '1.1rem', letterSpacing: '0.04em', fontWeight: 600, color: 'white' }}>
              Movie<span style={{ color: '#fbbf24' }}>Platform</span>
            </span>
          </Link>

          {/* Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '1.75rem', flex: 1, justifyContent: 'center' }}>
            <Link href="/catalog" className="nav-link">Catálogo</Link>
            <Link href="/favorites" className="nav-link active" style={{ color: 'rgba(255,255,255,0.85)' }}>
              Favoritos
            </Link>
            {user?.role === 'administrador' && (
              <Link href="/admin" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                Admin
                <span className="admin-badge">Admin</span>
              </Link>
            )}
          </nav>

          {/* User + logout */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexShrink: 0 }}>
            {user?.name && (
              <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.82rem', letterSpacing: '0.03em' }}>
                Hola, <span style={{ color: 'rgba(255,255,255,0.65)' }}>{user.name}</span>
              </span>
            )}
            <Button size="sm" className="logout-btn" onClick={handleLogout} style={{ borderRadius: 8, height: 34, padding: '0 14px' }}>
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      {/* ──────────────── MAIN ──────────────── */}
      <main style={{ maxWidth: 1280, margin: '0 auto', padding: '3rem 2rem 5rem' }}>

        {/* Page heading */}
        <div className="anim-1" style={{ marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                <h1 style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', fontWeight: 300, letterSpacing: '-0.01em', lineHeight: 1.2 }}>
                  Mis <em style={{ fontStyle: 'italic', color: '#fbbf24' }}>favoritos</em>
                </h1>
                {!loading && favorites.length > 0 && (
                  <span className="count-pill">{favorites.length} {favorites.length === 1 ? 'película' : 'películas'}</span>
                )}
              </div>
              <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.875rem' }}>
                Tu colección personal de películas guardadas
              </p>
            </div>
          </div>
        </div>

        <div className="divider-line anim-2" style={{ marginBottom: '2.5rem' }} />

        {/* ── LOADING ── */}
        {loading && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.25rem' }}>
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ animationDelay: `${i * 0.08}s` }} />
              ))}
            </div>
          </div>
        )}

        {/* ── EMPTY STATE ── */}
        {!loading && favorites.length === 0 && (
          <div className="empty-state" style={{ textAlign: 'center', padding: '5rem 1rem' }}>
            <div style={{
              width: 80, height: 80, borderRadius: '50%',
              background: 'rgba(251,191,36,0.07)',
              border: '1px solid rgba(251,191,36,0.15)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '2rem', margin: '0 auto 1.5rem',
            }}>❤️</div>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 300, marginBottom: '0.6rem', letterSpacing: '-0.01em' }}>
              Aún no tienes favoritos
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: '0.9rem', maxWidth: 360, margin: '0 auto 2rem', lineHeight: 1.7 }}>
              Explora el catálogo y guarda las películas que más te gusten para verlas aquí.
            </p>
            <Button as={Link} href="/catalog" size="lg" className="cta-btn-primary" style={{ borderRadius: 10, height: 50, minWidth: 200, fontSize: '0.9rem' }}>
              Explorar catálogo →
            </Button>
          </div>
        )}

        {/* ── GRID ── */}
        {!loading && favorites.length > 0 && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1.25rem' }}>
            {favorites.map((movie, i) => (
              <div
                key={movie.favoriteId}
                className="movie-card"
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                {/* Poster */}
                <div style={{ position: 'relative', overflow: 'hidden' }}>
                  {movie.poster ? (
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      style={{ width: '100%', aspectRatio: '2/3', objectFit: 'cover', display: 'block' }}
                    />
                  ) : (
                    <div className="poster-placeholder">
                      <span style={{ fontSize: '2rem' }}>🎬</span>
                      <span>Sin imagen</span>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="card-overlay" />

                  {/* Year badge */}
                  {movie.releaseYear && (
                    <div style={{
                      position: 'absolute', top: 10, left: 10,
                      background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      color: 'rgba(255,255,255,0.6)', fontSize: '0.68rem',
                      letterSpacing: '0.08em', padding: '3px 8px', borderRadius: 99,
                    }}>
                      {movie.releaseYear}
                    </div>
                  )}

                  {/* Remove button — visible on hover */}
                  <div className="remove-btn" style={{ position: 'absolute', top: 10, right: 10 }}>
                    <button
                      onClick={() => handleRemoveFavorite(movie.favoriteId)}
                      title="Quitar de favoritos"
                      style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: 'rgba(239,68,68,0.15)', backdropFilter: 'blur(8px)',
                        border: '1px solid rgba(239,68,68,0.3)',
                        color: 'rgba(252,165,165,0.9)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'pointer', fontSize: '0.9rem',
                        transition: 'background 0.2s ease, transform 0.2s ease',
                      }}
                      onMouseEnter={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.35)';
                        (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.1)';
                      }}
                      onMouseLeave={e => {
                        (e.currentTarget as HTMLButtonElement).style.background = 'rgba(239,68,68,0.15)';
                        (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)';
                      }}
                    >
                      ✕
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: '0.9rem 1rem 1rem' }}>
                  <h3 style={{
                    fontSize: '0.85rem', fontWeight: 500,
                    color: 'rgba(255,255,255,0.85)',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                    marginBottom: '0.2rem',
                  }}>{movie.title}</h3>
                  <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.04em' }}>
                    {movie.releaseYear || 'Año desconocido'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}