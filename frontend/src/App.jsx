import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { ApiProvider } from './context/ApiContext';
import SidebarNav from './components/layout/SidebarNav';
import Header from './components/layout/Header';
import Dashboard from './pages/Dashboard';
import Records from './pages/Records';
import 'leaflet/dist/leaflet.css'; // Leaflet styles

function PageTransition({ children }) {
  const location = useLocation();

  return (
    <motion.div
      key={location.pathname}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.3 }}
    >
      {children}
    </motion.div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ApiProvider>
        <Router>
<div className="flex min-h-screen">
            <SidebarNav />
            <div className="flex-1 ml-0 lg:ml-64 transition-all duration-300">
              <Header />
              <main className="p-4 sm:p-6 lg:p-8">
                <Routes>
                  <Route path="/dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
                  <Route path="/records" element={<PageTransition><Records /></PageTransition>} />
                  <Route path="/check" element={<PageTransition>Check page TBD</PageTransition>} />
                  <Route path="/stats" element={<PageTransition>Stats page TBD</PageTransition>} />
                  <Route path="/map" element={<PageTransition>Map page TBD</PageTransition>} />
                  <Route path="/" element={<PageTransition><Dashboard /></PageTransition>} />
                </Routes>
              </main>
            </div>
          </div>
        </Router>
      </ApiProvider>
    </ThemeProvider>
  );
}

