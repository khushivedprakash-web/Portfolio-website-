import React, { useState, useEffect } from 'react';
import { ChevronUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  if (!visible) return null;

  return (
    <button
      id="back-to-top-btn"
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-[#D7FF4F] hover:bg-[#c5f035] text-[#050B0D] border border-[#D7FF4F] flex items-center justify-center rounded-lg shadow-lg shadow-black/60 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer animate-in fade-in duration-200"
      aria-label="Scroll back to top"
      title="Back to Top"
    >
      <ChevronUp className="w-6 h-6 stroke-[2.5]" />
    </button>
  );
};
