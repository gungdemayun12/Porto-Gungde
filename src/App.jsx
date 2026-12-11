/**
 * App.jsx: komponen root aplikasi
 * Mengatur routing, layout (Navbar + Footer), dan provider.
 *
 * Catatan performa:
 * - Hanya halaman beranda yang ikut bundel awal; rute lain dimuat dengan
 *   dynamic import saat pengunjung membukanya.
 */
import { lazy, Suspense, useCallback, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LangProvider } from './hooks/useLang';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import RouteTransition from './components/ui/RouteTransition';
import IntroLoader from './components/ui/IntroLoader';

// Halaman sekunder baru diunduh saat rute dibuka.
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const handleIntroDone = useCallback(() => setIntroDone(true), []);

  return (
    <HelmetProvider>
      <LangProvider>
        {/* Intro tirai singkat; hidup sekali saat halaman dimuat. */}
        {!introDone && <IntroLoader onComplete={handleIntroDone} />}

        <BrowserRouter>
          {/* Navbar sticky */}
          <Navbar />

          {/* Konten utama */}
          <main id="main-content">
            <RouteTransition>
              <Suspense
                fallback={
                  <div className="route-fallback" aria-hidden="true">
                    <img src="/favicon.svg" alt="" className="route-fallback__mark" />
                  </div>
                }
              >
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/projects/:slug" element={<ProjectDetail />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </RouteTransition>
          </main>

          {/* Footer */}
          <Footer />
        </BrowserRouter>
      </LangProvider>
    </HelmetProvider>
  );
}
