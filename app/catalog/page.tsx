'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Input, Button } from '@heroui/react';
import Link from 'next/link';
import { authService, User } from '@/services/auth';
import { moviesService, Movie } from '@/services/movies';
import { favoritesService, FavoriteMovie } from '@/services/favorites';

export default function CatalogPage() {
  const router = useRouter();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searching, setSearching] = useState(false);
  const [addingId, setAddingId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const token = authService.getToken();
    if (!token) {
      router.push('/login');
      return;
    }
    const storedUser = authService.getUser();
    setUser(storedUser);
    loadMovies();
    loadFavorites();
  }, [router]);

  const loadMovies = async () => {
    setLoading(true);
    try {
      const response = await moviesService.getAllMovies();
      setMovies(response.data);
    } catch (error) {
      console.error('Error loading movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadFavorites = async () => {
    try {
      const response = await favoritesService.getFavorites();
      const list = Array.isArray(response?.data) ? response.data : [];
      setFavorites(list.filter((f): f is FavoriteMovie => Boolean(f && f.id)));
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      loadMovies();
      return;
    }
    setSearching(true);
    try {
      const response = await moviesService.searchMovies(searchQuery);
      setMovies(response.data);
    } catch (error) {
      console.error('Error searching movies:', error);
    } finally {
      setSearching(false);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    loadMovies();
  };

  const handleLogout = () => {
    authService.removeToken();
    authService.removeUser();
    router.push('/login');
  };

  const handleToggleFavorite = async (e: React.MouseEvent, movie: Movie) => {
    e.preventDefault();
    e.stopPropagation();
    
    const favorite = (favorites || []).find(f => f && f.id === movie.id);
    setAddingId(movie.id);
    
    try {
      if (favorite) {
        await favoritesService.removeFavorite(favorite.favoriteId);
        setFavorites(prev => (prev || []).filter(f => f && f.id !== movie.id));
      } else {
        const response = await favoritesService.addFavorite(movie.id);
        const newFav = response?.data;
        if (newFav?.id) setFavorites(prev => [...prev, newFav]);
      }
    } catch (error) {
      console.error('Error toggling favorite:', error);
    } finally {
      setAddingId(null);
    }
  };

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
        @keyframes shimmer-card {
          0%   { background-position: -400px 0; }
          100% { background-position:  400px 0; }
        }
        @keyframes pulse-glow {
          0%,100% { box-shadow: 0 0 20px rgba(251,191,36,0.15); }
          50%      { box-shadow: 0 0 40px rgba(251,191,36,0.35); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .grain-overlay {
          position:fixed; inset:-200%; width:400%; height:400%;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          opacity:0.022; pointer-events:none; z-index:999;
          animation:grain 0.5s steps(1) infinite;
        }

        .anim-1 { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.05s both; }
        .anim-2 { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s both; }
        .anim-3 { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.25s both; }

        .nav-link {
          color:rgba(255,255,255,0.45); font-size:0.85rem;
          letter-spacing:0.03em; text-decoration:none;
          transition:color 0.2s ease;
        }
        .nav-link:hover { color:rgba(255,255,255,0.9); }
        .nav-link.active { color:rgba(255,255,255,0.85); }

        .logout-btn {
          background:rgba(239,68,68,0.07) !important;
          border:1px solid rgba(239,68,68,0.2) !important;
          color:rgba(252,165,165,0.8) !important;
          transition:all 0.25s ease !important; font-size:0.8rem !important;
        }
        .logout-btn:hover {
          background:rgba(239,68,68,0.14) !important;
          border-color:rgba(239,68,68,0.35) !important;
          color:rgba(252,165,165,1) !important;
        }

        .search-wrapper {
          position:relative; display:flex; align-items:center;
          background:rgba(255,255,255,0.04);
          border:1px solid rgba(255,255,255,0.09);
          border-radius:12px; overflow:hidden;
          transition:border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .search-wrapper:focus-within {
          border-color:rgba(251,191,36,0.35);
          box-shadow:0 0 0 3px rgba(251,191,36,0.07);
        }
        .search-input {
          flex:1; background:transparent; border:none; outline:none;
          color:rgba(255,255,255,0.8); font-size:0.875rem;
          padding:0 1rem; height:44px;
          letter-spacing:0.02em;
        }
        .search-input::placeholder { color:rgba(255,255,255,0.2); }
        .search-btn {
          height:44px; padding:0 1.25rem;
          background:linear-gradient(135deg,#fbbf24,#f59e0b);
          color:#0a0a0a; font-weight:600; font-size:0.82rem;
          letter-spacing:0.06em; text-transform:uppercase;
          border:none; cursor:pointer;
          transition:filter 0.2s ease;
          display:flex; align-items:center; gap:6px;
          flex-shrink:0;
        }
        .search-btn:hover { filter:brightness(1.1); }
        .search-btn:disabled { opacity:0.6; cursor:not-allowed; }

        .movie-card {
          background:rgba(255,255,255,0.03);
          border:1px solid rgba(255,255,255,0.07);
          border-radius:14px; overflow:hidden;
          transition:transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          animation:fadeUp 0.55s cubic-bezier(.22,1,.36,1) both;
          cursor:pointer;
        }
        .movie-card:hover {
          transform:translateY(-7px);
          border-color:rgba(251,191,36,0.22);
          box-shadow:0 24px 55px rgba(0,0,0,0.6), 0 0 30px rgba(251,191,36,0.04);
        }
        .movie-card:hover .card-overlay { opacity:1; }
        .movie-card:hover .fav-btn { opacity:1; transform:translateY(0); }
        .movie-card:hover .source-badge { opacity:0; }

        .card-overlay {
          position:absolute; inset:0;
          background:linear-gradient(to top,rgba(0,0,0,0.88) 0%,rgba(0,0,0,0.25) 55%,transparent 100%);
          opacity:0; transition:opacity 0.3s ease; pointer-events:none;
        }

        .fav-btn {
          position:absolute; bottom:0; left:0; right:0;
          padding:0.75rem 1rem;
          opacity:0; transform:translateY(8px);
          transition:opacity 0.25s ease, transform 0.25s ease;
          display:flex; align-items:center; justify-content:center; gap:6px;
          background:transparent; border:none; cursor:pointer;
          color:rgba(255,255,255,0.85); font-size:0.78rem; font-weight:500;
          letter-spacing:0.06em; text-transform:uppercase;
          z-index:2;
        }
        .fav-btn:hover { color:#fbbf24; }

        .source-badge {
          position:absolute; top:10px; right:10px;
          background:rgba(0,0,0,0.65); backdrop-filter:blur(8px);
          border:1px solid rgba(255,255,255,0.08);
          color:rgba(255,255,255,0.45); font-size:0.62rem;
          letter-spacing:0.1em; text-transform:uppercase;
          padding:3px 8px; border-radius:99px;
          transition:opacity 0.2s ease;
        }

        .year-badge {
          position:absolute; top:10px; left:10px;
          background:rgba(0,0,0,0.65); backdrop-filter:blur(8px);
          border:1px solid rgba(255,255,255,0.07);
          color:rgba(255,255,255,0.55); font-size:0.65rem;
          letter-spacing:0.08em; padding:3px 8px; border-radius:99px;
        }

        .poster-placeholder {
          width:100%; aspect-ratio:2/3;
          background:rgba(255,255,255,0.035);
          display:flex; flex-direction:column;
          align-items:center; justify-content:center; gap:8px;
          color:rgba(255,255,255,0.15); font-size:0.75rem;
          letter-spacing:0.06em; text-transform:uppercase;
        }

        .skeleton {
          background:linear-gradient(90deg,rgba(255,255,255,0.04) 25%,rgba(255,255,255,0.08) 50%,rgba(255,255,255,0.04) 75%);
          background-size:400px 100%;
          animation:shimmer-card 1.5s infinite;
          border-radius:14px; aspect-ratio:2/3;
        }

        .divider-line {
          height:1px;
          background:linear-gradient(90deg,transparent,rgba(255,255,255,0.07),transparent);
        }

        .admin-badge {
          display:inline-flex; align-items:center;
          background:rgba(139,92,246,0.1); border:1px solid rgba(139,92,246,0.2);
          color:rgba(167,139,250,0.8); font-size:0.65rem;
          letter-spacing:0.1em; text-transform:uppercase;
          padding:2px 8px; border-radius:99px;
        }

        .count-pill {
          background:rgba(251,191,36,0.1); border:1px solid rgba(251,191,36,0.2);
          color:#fbbf24; font-size:0.72rem; padding:2px 10px;
          border-radius:99px; font-weight:500;
        }

        .spinner {
          width:20px; height:20px; border-radius:50%;
          border:2px solid rgba(255,255,255,0.1);
          border-top-color:#fbbf24;
          animation:spin 0.7s linear infinite;
          display:inline-block;
        }
      `}</style>

      <div className="grain-overlay" aria-hidden="true" />

      {/* ──────────────── HEADER ──────────────── */}
      <header style={{
        position:'sticky', top:0, zIndex:50,
        borderBottom:'1px solid rgba(255,255,255,0.05)',
        background:'rgba(8,8,8,0.88)', backdropFilter:'blur(24px)',
        height:64, display:'flex', alignItems:'center',
      }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 2rem', width:'100%', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'1.5rem' }}>

          {/* Logo */}
          <Link href="/" style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none', flexShrink:0 }}>
            <span style={{
              width:28, height:28,
              background:'linear-gradient(135deg,#fbbf24,#f59e0b)',
              borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center', fontSize:13,
            }}>🎬</span>
            <span style={{ fontSize:'1.1rem', letterSpacing:'0.04em', fontWeight:600, color:'white' }}>
              Movie<span style={{ color:'#fbbf24' }}>Platform</span>
            </span>
          </Link>

          {/* Search bar — center */}
          <form onSubmit={handleSearch} style={{ flex:1, maxWidth:480 }}>
            <div className="search-wrapper">
              <span style={{ paddingLeft:'1rem', color:'rgba(255,255,255,0.25)', fontSize:'0.9rem', flexShrink:0 }}>🔍</span>
              <input
                className="search-input"
                placeholder="Buscar por título, género, director..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  style={{
                    background:'transparent', border:'none', cursor:'pointer',
                    color:'rgba(255,255,255,0.25)', fontSize:'1rem', padding:'0 0.5rem',
                    lineHeight:1, flexShrink:0,
                  }}
                >✕</button>
              )}
              <button type="submit" className="search-btn" disabled={searching}>
                {searching ? <span className="spinner" style={{ width:14, height:14, borderWidth:2 }} /> : 'Buscar'}
              </button>
            </div>
          </form>

          {/* Nav */}
          <nav style={{ display:'flex', alignItems:'center', gap:'1.5rem', flexShrink:0 }}>
            <Link href="/catalog" className="nav-link active" style={{ color:'rgba(255,255,255,0.85)' }}>Catálogo</Link>
            <Link href="/favorites" className="nav-link">Favoritos</Link>
            {user?.role === 'administrador' && (
              <Link href="/admin" className="nav-link" style={{ display:'flex', alignItems:'center', gap:6 }}>
                Admin <span className="admin-badge">Admin</span>
              </Link>
            )}
            {user?.name && (
              <span style={{ color:'rgba(255,255,255,0.28)', fontSize:'0.82rem' }}>
                <span style={{ color:'rgba(255,255,255,0.55)' }}>{user.name}</span>
              </span>
            )}
            <Button size="sm" className="logout-btn" onClick={handleLogout} style={{ borderRadius:8, height:34, padding:'0 14px' }}>
              Salir
            </Button>
          </nav>
        </div>
      </header>

      {/* ──────────────── MAIN ──────────────── */}
      <main style={{ maxWidth:1280, margin:'0 auto', padding:'2.5rem 2rem 5rem' }}>

        {/* Page heading */}
        <div className="anim-1" style={{ marginBottom:'2rem' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'0.4rem', flexWrap:'wrap' }}>
            <h1 style={{ fontSize:'clamp(1.5rem,3.5vw,2rem)', fontWeight:300, letterSpacing:'-0.01em', lineHeight:1.2 }}>
              {searchQuery && !loading
                ? <>Resultados para <em style={{ fontStyle:'italic', color:'#fbbf24' }}>"{searchQuery}"</em></>
                : <>Catálogo de <em style={{ fontStyle:'italic', color:'#fbbf24' }}>películas</em></>
              }
            </h1>
            {!loading && movies.length > 0 && (
              <span className="count-pill">{movies.length} títulos</span>
            )}
          </div>
          <p style={{ color:'rgba(255,255,255,0.28)', fontSize:'0.85rem' }}>
            {searchQuery ? 'Mostrando resultados de búsqueda' : 'Explora, descubre y guarda tus favoritos'}
          </p>
        </div>

        <div className="divider-line anim-2" style={{ marginBottom:'2.5rem' }} />

        {/* ── LOADING ── */}
        {loading && (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(175px,1fr))', gap:'1.25rem' }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ animationDelay:`${i * 0.06}s` }} />
            ))}
          </div>
        )}

        {/* ── EMPTY ── */}
        {!loading && movies.length === 0 && (
          <div style={{ textAlign:'center', padding:'5rem 1rem', animation:'fadeIn 0.6s ease both' }}>
            <div style={{
              width:72, height:72, borderRadius:'50%',
              background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'1.8rem', margin:'0 auto 1.5rem',
            }}>🔍</div>
            <h2 style={{ fontSize:'1.3rem', fontWeight:300, marginBottom:'0.5rem' }}>
              Sin resultados
            </h2>
            <p style={{ color:'rgba(255,255,255,0.28)', fontSize:'0.875rem', marginBottom:'1.75rem', maxWidth:340, margin:'0 auto 1.75rem', lineHeight:1.7 }}>
              No encontramos películas para "{searchQuery}". Intenta con otro término.
            </p>
            <button
              onClick={handleClearSearch}
              style={{
                background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.1)',
                color:'rgba(255,255,255,0.65)', borderRadius:10, padding:'10px 24px',
                cursor:'pointer', fontSize:'0.85rem', transition:'all 0.2s ease',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor='rgba(251,191,36,0.3)'; (e.currentTarget as HTMLButtonElement).style.color='#fbbf24'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor='rgba(255,255,255,0.1)'; (e.currentTarget as HTMLButtonElement).style.color='rgba(255,255,255,0.65)'; }}
            >
              Ver todo el catálogo
            </button>
          </div>
        )}

        {/* ── GRID ── */}
        {!loading && movies.length > 0 && (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(175px,1fr))', gap:'1.25rem' }}>
            {movies.map((movie, i) => (
              <Link
                key={movie.id}
                href={`/movie/${movie.id}`}
                className="movie-card"
                style={{ 
                  animationDelay:`${i * 0.04}s`,
                  textDecoration: 'none',
                  display: 'block',
                }}
              >
                <div style={{ position:'relative', overflow:'hidden' }}>
                  {movie.poster ? (
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      style={{ width:'100%', aspectRatio:'2/3', objectFit:'cover', display:'block' }}
                    />
                  ) : (
                    <div className="poster-placeholder">
                      <span style={{ fontSize:'2rem' }}>🎬</span>
                      <span>Sin imagen</span>
                    </div>
                  )}

                  <div className="card-overlay" />

                  {/* Year */}
                  {movie.releaseYear && (
                    <span className="year-badge">{movie.releaseYear}</span>
                  )}

                  {/* Source */}
                  <span className="source-badge">
                    {movie.source === 'tmdb' ? 'TMDB' : 'Interna'}
                  </span>

                  {/* Add to favorites on hover */}
                  <button 
                    className="fav-btn" 
                    onClick={(e) => handleToggleFavorite(e, movie)}
                    disabled={addingId === movie.id}
                    style={{
                      ...((favorites || []).find(f => f?.id === movie.id) ? { color: '#fbbf24' } : {}),
                    }}
                  >
                    <span style={{ color: (favorites || []).find(f => f?.id === movie.id) ? '#fbbf24' : 'inherit' }}>
                      {(favorites || []).find(f => f?.id === movie.id) ? '♥' : '♡'}
                    </span>
                    {(favorites || []).find(f => f?.id === movie.id) ? 'Favorito' : 'Favorito'}
                  </button>
                </div>

                {/* Info */}
                <div style={{ padding:'0.85rem 1rem 1rem' }}>
                  <h3 style={{
                    fontSize:'0.85rem', fontWeight:500,
                    color:'rgba(255,255,255,0.85)',
                    whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis',
                    marginBottom:'0.2rem',
                  }}>{movie.title}</h3>
                  <p style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.25)', letterSpacing:'0.04em' }}>
                    {movie.releaseYear || 'Año desconocido'}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}