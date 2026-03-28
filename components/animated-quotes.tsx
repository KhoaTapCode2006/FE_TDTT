'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface Quote {
  text: string;
  duration: number;
  isSpecial?: boolean;
}

const quotes: Quote[] = [
  { text: 'Tim noi nghi ngoi hoan hao cho ban', duration: 10000 },
  { text: 'Gia tri cot loi: Day du, tien loi, nhanh chong, an toan', duration: 10000 },
  { text: 'Hop tac voi nhung khach san hang dau the gioi', duration: 10000 },
  { text: 'Tan huong chuyen du lich voi nhung khach san dep de, doc dao', duration: 10000 },
  { text: 'Hay de chung toi dem den cho ban su tien nghi tot nhat!', duration: 10000 },
];

const specialQuote = {
  title: '4LU',
  lines: [
    '4 Core Values: Complete, Convenient, Fast, Secure',
    'Leverage your experience',
    'Upgrade the quality of your vacations'
  ],
  duration: 20000
};

export function AnimatedQuotes() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [showSpecial, setShowSpecial] = useState(false);
  const [hasShownSpecial, setHasShownSpecial] = useState(false);

  const totalQuotes = quotes.length;

  useEffect(() => {
    const showNextQuote = () => {
      // Fade out
      setIsVisible(false);
      
      setTimeout(() => {
        if (currentIndex >= totalQuotes - 1 && !hasShownSpecial) {
          // Show special quote after all regular quotes
          setShowSpecial(true);
          setHasShownSpecial(true);
        } else if (showSpecial) {
          // After special quote, go back to first
          setShowSpecial(false);
          setCurrentIndex(0);
        } else {
          setCurrentIndex((prev) => (prev + 1) % totalQuotes);
        }
        // Fade in
        setIsVisible(true);
      }, 500);
    };

    const duration = showSpecial ? specialQuote.duration : quotes[currentIndex].duration;
    const timer = setTimeout(showNextQuote, duration);

    return () => clearTimeout(timer);
  }, [currentIndex, showSpecial, hasShownSpecial, totalQuotes]);

  return (
    <div className="h-28 md:h-24 flex items-center justify-center overflow-hidden">
      <div
        className={cn(
          'text-center transition-all duration-500 ease-in-out',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        )}
      >
        {showSpecial ? (
          <div className="space-y-2">
            <h2 className="text-3xl md:text-4xl font-bold mb-3">
              <span className="text-5xl md:text-6xl">4</span>
              <span className="text-3xl md:text-4xl">LU</span>
            </h2>
            {specialQuote.lines.map((line, index) => (
              <p key={index} className="text-sm md:text-base opacity-90">
                {line}
              </p>
            ))}
          </div>
        ) : (
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-balance px-4">
            {quotes[currentIndex].text}
          </h1>
        )}
      </div>
    </div>
  );
}
