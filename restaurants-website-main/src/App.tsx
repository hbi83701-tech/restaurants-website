import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader } from '@/components/Loader';
import { Navbar, type PageId } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ScrollToTop } from '@/components/ScrollToTop';
import { Home } from '@/pages/Home';
import { About } from '@/pages/About';
import { Menu } from '@/pages/Menu';
import { Chef } from '@/pages/Chef';
import { Gallery } from '@/pages/Gallery';
import { Reservations } from '@/pages/Reservations';
import { Testimonials } from '@/pages/Testimonials';
import { Contact } from '@/pages/Contact';

function App() {
  const [page, setPage] = useState<PageId>('home');

  const navigate = (p: PageId) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    document.title = `Aurelia — ${
      page === 'home' ? 'Modern Fine Dining' : page.charAt(0).toUpperCase() + page.slice(1)
    }`;
  }, [page]);

  const renderPage = () => {
    switch (page) {
      case 'home': return <Home onNavigate={navigate} />;
      case 'about': return <About onNavigate={navigate} />;
      case 'menu': return <Menu onNavigate={navigate} />;
      case 'chef': return <Chef onNavigate={navigate} />;
      case 'gallery': return <Gallery onNavigate={navigate} />;
      case 'reservations': return <Reservations />;
      case 'testimonials': return <Testimonials onNavigate={navigate} />;
      case 'contact': return <Contact onNavigate={navigate} />;
      default: return <Home onNavigate={navigate} />;
    }
  };

  return (
    <>
      <Loader />
      <Navbar current={page} onNavigate={navigate} />
      <main>
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer onNavigate={navigate} />
      <ScrollToTop />
    </>
  );
}

export default App;
