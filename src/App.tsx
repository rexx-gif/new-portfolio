import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './hooks/use-theme';
import Portfolio from './components/sections/Portfolio';
import AdminDashboard from './components/sections/AdminDashboard';
import { ToastProvider } from './components/ui/toast';
import { LanguageProvider } from './hooks/use-language';

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="portfolio-theme">
      <LanguageProvider>
        <ToastProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Portfolio />} />
              <Route path="/admin" element={<AdminDashboard />} />
            </Routes>
          </Router>
        </ToastProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
