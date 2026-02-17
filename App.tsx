import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeToggle';
import Layout from './components/Layout';
import ConverterView from './pages/ConverterView';

// Component to handle scroll restoration
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <Layout>
          <Routes>
            {/* Main Converter Route */}
            <Route path="/" element={<ConverterView />} />
            
            {/* Dynamic Route for Country/Region Pages (e.g., /uk, /japan) */}
            <Route path="/:slug" element={<ConverterView />} />
            
            {/* Fallback Route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
};

export default App;