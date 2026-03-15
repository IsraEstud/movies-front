'use client'

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from '@heroui/react';
import Link from 'next/link';
import { authService, User } from '@/services/auth';
import { moviesService, Movie } from '@/services/movies';

export default function AdminPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    poster: '',
    releaseYear: '',
  });

  useEffect(() => {
    const token = authService.getToken();
    const currentUser = authService.getUser();
    if (!token || currentUser?.role !== 'administrador') {
      router.push('/login');
      return;
    }
    setUser(currentUser);
    loadMovies();
  }, [router]);

  const loadMovies = async () => {
    setLoading(true);
    try {
      const response = await moviesService.getAllMovies();
      const internalMovies = response.data.filter((m) => m.source === 'internal');
      setMovies(internalMovies);
    } catch (error) {
      console.error('Error loading movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingMovie(null);
    setFormData({ title: '', description: '', poster: '', releaseYear: '' });
    onOpen();
  };

  const handleEdit = (movie: Movie) => {
    setEditingMovie(movie);
    setFormData({
      title: movie.title,
      description: movie.description || '',
      poster: movie.poster || '',
      releaseYear: movie.releaseYear?.toString() || '',
    });
    onOpen();
  };

  const handleSubmit = async () => {
    setSaving(true);
    try {
      const movieData = {
        ...formData,
        releaseYear: formData.releaseYear ? parseInt(formData.releaseYear) : undefined,
      };
      if (editingMovie) {
        await moviesService.updateMovie(editingMovie.id, movieData);
      } else {
        await moviesService.createMovie(movieData);
      }
      onClose();
      loadMovies();
    } catch (error) {
      console.error('Error saving movie:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta película?')) return;
    setDeletingId(id);
    try {
      await moviesService.deleteMovie(id);
      setMovies(movies.filter((m) => m.id !== id));
    } catch (error) {
      console.error('Error deleting movie:', error);
    } finally {
      setDeletingId(null);
    }
  };

  const handleLogout = () => {
    authService.removeToken();
    authService.removeUser();
    router.push('/login');
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white overflow-x-hidden">

      <style>{`
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(20px); }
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
        @keyframes shimmer-card {
          0%   { background-position:-400px 0; }
          100% { background-position: 400px 0; }
        }
        @keyframes pulse-glow {
          0%,100% { box-shadow:0 0 20px rgba(251,191,36,0.15); }
          50%      { box-shadow:0 0 40px rgba(251,191,36,0.35); }
        }
        @keyframes spin {
          to { transform:rotate(360deg); }
        }

        .grain-overlay {
          position:fixed; inset:-200%; width:400%; height:400%;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E");
          opacity:0.022; pointer-events:none; z-index:999;
          animation:grain 0.5s steps(1) infinite;
        }

        .anim-1 { animation:fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.05s both; }
        .anim-2 { animation:fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.15s both; }
        .anim-3 { animation:fadeUp 0.7s cubic-bezier(.22,1,.36,1) 0.25s both; }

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

        .create-btn {
          background:linear-gradient(135deg,#fbbf24,#f59e0b) !important;
          color:#0a0a0a !important; font-weight:600 !important;
          letter-spacing:0.04em; transition:all 0.3s ease !important;
          animation:pulse-glow 3s ease-in-out infinite; border:none !important;
        }
        .create-btn:hover {
          transform:translateY(-2px) !important;
          box-shadow:0 12px 40px rgba(251,191,36,0.4) !important;
          filter:brightness(1.08);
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

        /* Movie admin card */
        .movie-admin-card {
          background:rgba(255,255,255,0.03);
          border:1px solid rgba(255,255,255,0.07);
          border-radius:14px; overflow:hidden;
          transition:transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
          animation:fadeUp 0.55s cubic-bezier(.22,1,.36,1) both;
          display:flex; flex-direction:column;
        }
        .movie-admin-card:hover {
          transform:translateY(-4px);
          border-color:rgba(255,255,255,0.12);
          box-shadow:0 16px 45px rgba(0,0,0,0.55);
        }

        .poster-thumb {
          width:100%; height:200px; object-fit:cover; display:block;
        }
        .poster-placeholder-sm {
          width:100%; height:200px;
          background:rgba(255,255,255,0.035);
          display:flex; flex-direction:column;
          align-items:center; justify-content:center; gap:8px;
          color:rgba(255,255,255,0.15); font-size:0.75rem;
          letter-spacing:0.06em; text-transform:uppercase;
        }

        .edit-btn {
          background:rgba(255,255,255,0.06) !important;
          border:1px solid rgba(255,255,255,0.1) !important;
          color:rgba(255,255,255,0.65) !important;
          transition:all 0.2s ease !important; font-size:0.78rem !important;
          flex:1;
        }
        .edit-btn:hover {
          background:rgba(251,191,36,0.08) !important;
          border-color:rgba(251,191,36,0.3) !important;
          color:#fbbf24 !important;
        }

        .delete-btn {
          background:rgba(239,68,68,0.06) !important;
          border:1px solid rgba(239,68,68,0.15) !important;
          color:rgba(252,165,165,0.7) !important;
          transition:all 0.2s ease !important; font-size:0.78rem !important;
          flex:1;
        }
        .delete-btn:hover {
          background:rgba(239,68,68,0.14) !important;
          border-color:rgba(239,68,68,0.35) !important;
          color:rgba(252,165,165,1) !important;
        }

        .skeleton {
          background:linear-gradient(90deg,rgba(255,255,255,0.04) 25%,rgba(255,255,255,0.08) 50%,rgba(255,255,255,0.04) 75%);
          background-size:400px 100%;
          animation:shimmer-card 1.5s infinite;
          border-radius:14px; height:300px;
        }

        .spinner {
          width:16px; height:16px; border-radius:50%;
          border:2px solid rgba(255,255,255,0.1);
          border-top-color:#fbbf24;
          animation:spin 0.7s linear infinite;
          display:inline-block;
        }

        /* Stats bar */
        .stat-item {
          display:flex; flex-direction:column; align-items:center;
          padding:1.1rem 2rem;
          border-right:1px solid rgba(255,255,255,0.06);
        }
        .stat-item:last-child { border-right:none; }
        .stat-number {
          font-size:1.8rem; font-weight:300; color:#fbbf24; line-height:1;
        }
        .stat-label {
          font-size:0.72rem; color:rgba(255,255,255,0.3);
          letter-spacing:0.06em; text-transform:uppercase; margin-top:4px;
        }

        /* Modal overrides */
        [data-slot="base"] {
          background:#111 !important;
          border:1px solid rgba(255,255,255,0.1) !important;
        }
        [data-slot="header"] {
          border-bottom:1px solid rgba(255,255,255,0.06) !important;
        }
        [data-slot="footer"] {
          border-top:1px solid rgba(255,255,255,0.06) !important;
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
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 2rem', width:'100%', display:'flex', alignItems:'center', justifyContent:'space-between', gap:'1rem' }}>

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

          <nav style={{ display:'flex', alignItems:'center', gap:'1.75rem' }}>
            <Link href="/catalog" className="nav-link">Catálogo</Link>
            <Link href="/favorites" className="nav-link">Favoritos</Link>
            <Link href="/admin" className="nav-link active" style={{ display:'flex', alignItems:'center', gap:6 }}>
              Admin <span className="admin-badge">Admin</span>
            </Link>
          </nav>

          <div style={{ display:'flex', alignItems:'center', gap:'1rem', flexShrink:0 }}>
            {user?.name && (
              <span style={{ color:'rgba(255,255,255,0.28)', fontSize:'0.82rem' }}>
                <span style={{ color:'rgba(255,255,255,0.55)' }}>{user.name}</span>
              </span>
            )}
            <Button size="sm" className="logout-btn" onClick={handleLogout} style={{ borderRadius:8, height:34, padding:'0 14px' }}>
              Cerrar sesión
            </Button>
          </div>
        </div>
      </header>

      {/* ──────────────── MAIN ──────────────── */}
      <main style={{ maxWidth:1280, margin:'0 auto', padding:'2.5rem 2rem 5rem' }}>

        {/* Page heading + CTA */}
        <div className="anim-1" style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:'2rem', flexWrap:'wrap', gap:'1rem' }}>
          <div>
            <div style={{ display:'flex', alignItems:'center', gap:'0.75rem', marginBottom:'0.4rem' }}>
              <h1 style={{ fontSize:'clamp(1.5rem,3.5vw,2rem)', fontWeight:300, letterSpacing:'-0.01em' }}>
                Panel de <em style={{ fontStyle:'italic', color:'#fbbf24' }}>administración</em>
              </h1>
              {!loading && (
                <span className="count-pill">{movies.length} películas</span>
              )}
            </div>
            <p style={{ color:'rgba(255,255,255,0.28)', fontSize:'0.85rem' }}>
              Gestiona el catálogo interno de la plataforma
            </p>
          </div>
          <Button className="create-btn" onClick={handleCreate} style={{ borderRadius:10, height:44, padding:'0 22px', fontSize:'0.85rem' }}>
            + Nueva película
          </Button>
        </div>

        {/* Stats bar */}
        {!loading && (
          <div className="anim-2" style={{
            display:'flex', flexWrap:'wrap',
            background:'rgba(255,255,255,0.025)',
            border:'1px solid rgba(255,255,255,0.06)',
            borderRadius:12, marginBottom:'2rem', overflow:'hidden',
          }}>
            <div className="stat-item">
              <span className="stat-number">{movies.length}</span>
              <span className="stat-label">Películas internas</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{movies.filter(m => m.poster).length}</span>
              <span className="stat-label">Con póster</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{movies.filter(m => m.releaseYear).length}</span>
              <span className="stat-label">Con año</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">{movies.filter(m => m.description).length}</span>
              <span className="stat-label">Con descripción</span>
            </div>
          </div>
        )}

        <div className="divider-line anim-2" style={{ marginBottom:'2.5rem' }} />

        {/* ── LOADING ── */}
        {loading && (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:'1.25rem' }}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skeleton" style={{ animationDelay:`${i * 0.07}s` }} />
            ))}
          </div>
        )}

        {/* ── EMPTY ── */}
        {!loading && movies.length === 0 && (
          <div style={{ textAlign:'center', padding:'5rem 1rem', animation:'fadeIn 0.6s ease both' }}>
            <div style={{
              width:72, height:72, borderRadius:'50%',
              background:'rgba(251,191,36,0.07)', border:'1px solid rgba(251,191,36,0.15)',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontSize:'1.8rem', margin:'0 auto 1.5rem',
            }}>🎬</div>
            <h2 style={{ fontSize:'1.3rem', fontWeight:300, marginBottom:'0.5rem' }}>
              No hay películas internas
            </h2>
            <p style={{ color:'rgba(255,255,255,0.28)', fontSize:'0.875rem', maxWidth:340, margin:'0 auto 1.75rem', lineHeight:1.7 }}>
              Crea la primera película del catálogo interno para que aparezca aquí.
            </p>
            <Button className="create-btn" onClick={handleCreate} style={{ borderRadius:10, height:46, padding:'0 28px', fontSize:'0.875rem' }}>
              + Crear primera película
            </Button>
          </div>
        )}

        {/* ── GRID ── */}
        {!loading && movies.length > 0 && (
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:'1.25rem' }}>
            {movies.map((movie, i) => (
              <div key={movie.id} className="movie-admin-card" style={{ animationDelay:`${i * 0.05}s` }}>

                {/* Poster */}
                {movie.poster ? (
                  <img src={movie.poster} alt={movie.title} className="poster-thumb" />
                ) : (
                  <div className="poster-placeholder-sm">
                    <span style={{ fontSize:'2rem' }}>🎬</span>
                    <span>Sin imagen</span>
                  </div>
                )}

                {/* Info */}
                <div style={{ padding:'1rem 1.1rem', flex:1, display:'flex', flexDirection:'column', gap:'0.35rem' }}>
                  <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', gap:'0.5rem' }}>
                    <h3 style={{
                      fontSize:'0.9rem', fontWeight:500,
                      color:'rgba(255,255,255,0.85)', lineHeight:1.35,
                    }}>{movie.title}</h3>
                    {movie.releaseYear && (
                      <span style={{
                        flexShrink:0,
                        background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.09)',
                        color:'rgba(255,255,255,0.4)', fontSize:'0.65rem',
                        padding:'2px 8px', borderRadius:99, letterSpacing:'0.06em',
                      }}>{movie.releaseYear}</span>
                    )}
                  </div>
                  <p style={{
                    fontSize:'0.78rem', color:'rgba(255,255,255,0.28)',
                    lineHeight:1.6, flex:1,
                    display:'-webkit-box', WebkitLineClamp:2,
                    WebkitBoxOrient:'vertical', overflow:'hidden',
                  }}>
                    {movie.description || 'Sin descripción'}
                  </p>
                </div>

                {/* Actions */}
                <div style={{
                  display:'flex', gap:'0.6rem', padding:'0 1.1rem 1.1rem',
                  borderTop:'1px solid rgba(255,255,255,0.05)',
                  paddingTop:'0.9rem',
                }}>
                  <Button
                    size="sm"
                    className="edit-btn"
                    onClick={() => handleEdit(movie)}
                    style={{ borderRadius:8, height:36 }}
                  >
                    ✎ Editar
                  </Button>
                  <Button
                    size="sm"
                    className="delete-btn"
                    isLoading={deletingId === movie.id}
                    onClick={() => handleDelete(movie.id)}
                    style={{ borderRadius:8, height:36 }}
                  >
                    {deletingId !== movie.id && '✕ Eliminar'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* ──────────────── MODAL ──────────────── */}
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        size="lg"
        classNames={{
          base: 'bg-[#111] border border-white/10',
          header: 'border-b border-white/[0.06] pb-4',
          footer: 'border-t border-white/[0.06] pt-4',
          body: 'py-5',
          closeButton: 'text-white/40 hover:text-white/80',
        }}
      >
        <ModalContent>
          <ModalHeader>
            <div style={{ display:'flex', alignItems:'center', gap:'0.75rem' }}>
              <div style={{
                width:32, height:32, borderRadius:8,
                background:'rgba(251,191,36,0.1)', border:'1px solid rgba(251,191,36,0.2)',
                display:'flex', alignItems:'center', justifyContent:'center', fontSize:'0.9rem',
              }}>🎬</div>
              <div>
                <div style={{ fontSize:'1rem', fontWeight:500, color:'rgba(255,255,255,0.9)' }}>
                  {editingMovie ? 'Editar película' : 'Nueva película'}
                </div>
                <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.3)', fontWeight:400, letterSpacing:'0.04em' }}>
                  {editingMovie ? 'Modifica los datos del título' : 'Añade un nuevo título al catálogo interno'}
                </div>
              </div>
            </div>
          </ModalHeader>

          <ModalBody>
            <div style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
              <Input
                label="Título"
                placeholder="Ej: El Padrino"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                variant="bordered"
                classNames={{
                  inputWrapper:'border-white/10 data-[hover=true]:border-white/20 data-[focus=true]:border-amber-400/40 bg-white/[0.03]',
                  label:'text-white/40 text-xs tracking-wide',
                  input:'text-white/80 placeholder:text-white/20',
                }}
              />
              <Input
                label="Descripción"
                placeholder="Sinopsis breve de la película"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                variant="bordered"
                classNames={{
                  inputWrapper:'border-white/10 data-[hover=true]:border-white/20 data-[focus=true]:border-amber-400/40 bg-white/[0.03]',
                  label:'text-white/40 text-xs tracking-wide',
                  input:'text-white/80 placeholder:text-white/20',
                }}
              />
              <Input
                label="URL del póster"
                placeholder="https://imagen.com/poster.jpg"
                value={formData.poster}
                onChange={(e) => setFormData({ ...formData, poster: e.target.value })}
                variant="bordered"
                classNames={{
                  inputWrapper:'border-white/10 data-[hover=true]:border-white/20 data-[focus=true]:border-amber-400/40 bg-white/[0.03]',
                  label:'text-white/40 text-xs tracking-wide',
                  input:'text-white/80 placeholder:text-white/20',
                }}
              />
              <Input
                label="Año de estreno"
                type="number"
                placeholder="Ej: 1972"
                value={formData.releaseYear}
                onChange={(e) => setFormData({ ...formData, releaseYear: e.target.value })}
                variant="bordered"
                classNames={{
                  inputWrapper:'border-white/10 data-[hover=true]:border-white/20 data-[focus=true]:border-amber-400/40 bg-white/[0.03]',
                  label:'text-white/40 text-xs tracking-wide',
                  input:'text-white/80 placeholder:text-white/20',
                }}
              />

              {/* Poster preview */}
              {formData.poster && (
                <div style={{ marginTop:'0.25rem' }}>
                  <div style={{ fontSize:'0.72rem', color:'rgba(255,255,255,0.3)', letterSpacing:'0.06em', textTransform:'uppercase', marginBottom:'0.5rem' }}>
                    Vista previa
                  </div>
                  <img
                    src={formData.poster}
                    alt="Preview"
                    style={{
                      height:120, borderRadius:8, objectFit:'cover',
                      border:'1px solid rgba(255,255,255,0.08)',
                      display:'block',
                    }}
                    onError={(e) => { (e.target as HTMLImageElement).style.display='none'; }}
                  />
                </div>
              )}
            </div>
          </ModalBody>

          <ModalFooter>
            <Button
              onClick={onClose}
              style={{
                background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.1)',
                color:'rgba(255,255,255,0.55)', borderRadius:9, height:42, padding:'0 20px', fontSize:'0.85rem',
              }}
            >
              Cancelar
            </Button>
            <Button
              className="create-btn"
              isLoading={saving}
              onClick={handleSubmit}
              style={{ borderRadius:9, height:42, minWidth:120, fontSize:'0.85rem' }}
            >
              {!saving && (editingMovie ? 'Guardar cambios' : 'Crear película')}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
