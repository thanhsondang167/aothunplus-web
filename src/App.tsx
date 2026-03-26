/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import Admin from './pages/Admin';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import WorkflowPage from './pages/WorkflowPage';
import NewsPage from './pages/NewsPage';
import NewsDetail from './pages/NewsDetail';
import ScrollToTop from './components/ScrollToTop';
import { SettingsProvider } from './context/SettingsContext';

export default function App() {
  return (
    <HelmetProvider>
      <SettingsProvider>
        <Router>
          <ScrollToTop />
          <div className="min-h-screen bg-white font-sans text-zinc-900 selection:bg-orange-500 selection:text-white scroll-smooth">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/danh-muc/:categoryId" element={<CategoryPage />} />
              <Route path="/tin-tuc" element={<NewsPage />} />
              <Route path="/tin-tuc/:slug" element={<NewsDetail />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/gioi-thieu" element={<AboutPage />} />
              <Route path="/lien-he" element={<ContactPage />} />
              <Route path="/quy-trinh" element={<WorkflowPage />} />
            </Routes>
            <Footer />
          </div>
        </Router>
      </SettingsProvider>
    </HelmetProvider>
  );
}
