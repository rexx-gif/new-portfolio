import { Component, type ReactNode } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './hooks/use-theme';
import Portfolio from './components/sections/Portfolio';
import AdminDashboard from './components/sections/AdminDashboard';
import { ToastProvider } from './components/ui/toast';
import { LanguageProvider } from './hooks/use-language';

class GlobalErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch(error: any, errorInfo: any) {
    console.error("Global Error Boundary caught error:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0C0C0C] text-white flex flex-col items-center justify-center p-6 text-center font-mono">
          <h2 className="text-xl font-bold mb-2 text-red-400">System Reset Required</h2>
          <p className="text-xs text-gray-400 mb-4 max-w-sm">An unexpected component error occurred during initialization.</p>
          <button 
            onClick={() => { this.setState({ hasError: false }); window.location.reload(); }}
            className="px-5 py-2.5 bg-primary text-primary-foreground rounded-full text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            Reload Portfolio
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  return (
    <GlobalErrorBoundary>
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
    </GlobalErrorBoundary>
  );
}

export default App;
