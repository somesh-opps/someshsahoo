import React, { useState, useEffect } from 'react';
import loadingGif from '../assets/loading.gif';

export const InitialLoader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const duration = 2500; // 2.5 seconds total loading time
    const intervalTime = 50;
    const steps = duration / intervalTime;
    const increment = 100 / steps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev + increment >= 100) {
          clearInterval(timer);
          // Add a small delay at 100% before triggering completion
          setTimeout(onComplete, 400);
          return 100;
        }
        return prev + increment;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-background flex flex-col items-center justify-center font-mono">
      <img 
        src={loadingGif} 
        alt="Loading..." 
        className="w-32 h-32 md:w-48 md:h-48 object-contain mb-8" 
      />
      <div className="text-xl md:text-2xl font-bold text-gray-500 animate-pulse tracking-wide">
        Getting shits done ....{Math.floor(progress)}%
      </div>
    </div>
  );
};
