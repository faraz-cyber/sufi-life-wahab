import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Videos from './pages/Videos';
import VideoPage from './pages/VideoPage';
import { Teachers, TeacherPage } from './pages/Teachers';
import EventsPage from './pages/EventsPage';
import { Books, BookPage } from './pages/Books';
import { Blog, BlogPost } from './pages/Blog';
import Live from './pages/Live';
import { About, Contact, Donate, Privacy } from './pages/Simple';
import NotFound from './pages/NotFound';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return; // the homepage slides to the section itself
    window.scrollTo(0, 0);
    // New page: same soft blur-in as the section slide (change 1)
    const main = document.getElementById('main');
    if (!main || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    main.classList.remove('page-in');
    void main.offsetWidth;
    main.classList.add('page-in');
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { t } = useTranslation();
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <ScrollToTop />
      <Header />
      <main id="main" aria-label={t('nav.main')}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/videos/:id" element={<VideoPage />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/teachers/:slug" element={<TeacherPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books/:slug" element={<BookPage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/live" element={<Live />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
