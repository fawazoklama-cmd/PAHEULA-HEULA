import React, { useState, useEffect } from 'react';

interface CountdownProps {
  onComplete?: () => void;
}

export const Countdown: React.FC<CountdownProps> = ({ onComplete }) => {
  const [count, setCount] = useState<number>(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          if (onComplete) onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="text-xs uppercase tracking-widest font-extrabold text-amber-600 dark:text-amber-400 mb-2">
        Bersiaplah...
      </div>
      <div className="text-7xl sm:text-9xl font-black text-emerald-800 dark:text-emerald-300 animate-ping font-mono">
        {count > 0 ? count : 'GO!'}
      </div>
      <p className="text-xs text-stone-500 dark:text-stone-400 mt-4">
        Bel akan aktif dalam hitungan mundur!
      </p>
    </div>
  );
};
