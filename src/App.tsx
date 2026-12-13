import {useCallback, useEffect, useState} from 'react';
import {BrowserRouter, Routes, Route, useLocation} from 'react-router';
import {startScroll} from './lib/scroll';
import {useReducedMotion} from './hooks/useReducedMotion';
import {Nav} from './components/Nav';
import {Stage} from './components/Stage';
import {Closing} from './components/Closing';
import Footer from './components/Footer';
import {BagDrawer} from './components/BagDrawer';
import {Preloader} from './components/Preloader';
import {ShopPage} from './pages/ShopPage';
import {ProductPage} from './pages/ProductPage';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {FaqPage} from './pages/FaqPage';
import {PolicyPage} from './pages/PolicyPage';
import {TrackOrderPage} from './pages/TrackOrderPage';
import {NotFoundPage} from './pages/NotFoundPage';

export default function App() {
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const onProgress = useCallback((p: number) => setProgress((cur) => Math.max(cur, p)), []);
  const location = useLocation();

  useEffect(() => startScroll(reduced), [reduced]);

  return (
    <BrowserRouter>
      <div id="top">
        <Preloader progress={progress} />
        <Nav />
        <main>
          <Routes>
            <Route path="/" element={<Stage onProgress={onProgress} />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:handle" element={<ProductPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/policies/shipping" element={<PolicyPage title="Shipping & Returns" />} />
            <Route path="/policies/returns" element={<PolicyPage title="Returns" />} />
            <Route path="/policies/privacy" element={<PolicyPage title="Privacy Policy" />} />
            <Route path="/policies/terms" element={<PolicyPage title="Terms of Service" />} />
            <Route path="/track-order" element={<TrackOrderPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          {location.pathname === '/' && <Closing />}
        </main>
        <Footer />
        <BagDrawer />
        <div className="grain" aria-hidden />
      </div>
    </BrowserRouter>
  );
}