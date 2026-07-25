import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function useAdminShortcut() {
  const [showAdminModal, setShowAdminModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Listen for Ctrl + Shift + A
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setShowAdminModal(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePasscode = (passcode: string) => {
    // Secret passcode is "1234" for now (or any secure one)
    if (passcode === '1234') {
      sessionStorage.setItem('admin_auth', 'true');
      setShowAdminModal(false);
      navigate('/admin');
      return true;
    }
    return false;
  };

  return { showAdminModal, setShowAdminModal, handlePasscode };
}
