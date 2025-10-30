import React, { useEffect, useRef, useState } from 'react';
import { Zap, Shield, Sparkles, Rocket, Star, Globe, Lock, TrendingUp } from 'lucide-react';

const iconMap = {
  zap: Zap,
  shield: Shield,
  sparkles: Sparkles,
  rocket: Rocket,
  star: Star,
  globe: Globe,
  lock: Lock,
  trending: TrendingUp,
};

interface ScrollItem {
  icon?: string;
  image?: string;
  title: string;
  description: string;
  color?: string;
  button?: {
    text: string;
    link: string;
  };
}

interface TwoColumnScrollStackProps {
  leftContent: {
    title: string;
    subtitle?: string;
    description: string;
  };
  rightItems: ScrollItem[];
}

const TwoColumnScrollStack: React.FC<TwoColumnScrollStackProps> = ({ 
  leftContent,
  rightItems = []
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || rightItems.length === 0) return;
      
      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const containerTop = rect.top + window.scrollY;
      const containerHeight = rect.height;
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      const scrollStart = containerTop - windowHeight * 0.5;
      const scrollEnd = containerTop + containerHeight - windowHeight * 0.5;
      
      if (scrollPosition < scrollStart) {
        setActiveIndex(0);
      } else if (scrollPosition > scrollEnd) {
        setActiveIndex(rightItems.length - 1);
      } else {
        const progress = (scrollPosition - scrollStart) / (scrollEnd - scrollStart);
        const index = Math.min(
          Math.floor(progress * rightItems.length),
          rightItems.length - 1
        );
        setActiveIndex(Math.max(0, index));
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [rightItems.length]);

  if (!rightItems || rightItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-400">No items provided</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative" style={{ minHeight: `${rightItems.length * 80}vh` }}>
      <div className="sticky top-0 py-12 mainservice ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 md:mt-36">
          
          {/* Left Column - Fixed Content */}
          <div className="flex flex-col justify-center lg:pr-8">
            {leftContent.subtitle && (
              <p className="text-sm font-medium tracking-wide uppercase mb-4 text-slate-500">
                {leftContent.subtitle}
              </p>
            )}
            <h2 className="text-3xl font-medium tracking-tight text-balance md:text-pretty text-telomere-500 md:text-5xl md:leading-tight ">
             {/* className="text-2xl font-medium tracking-tight text-balance text-teal-800 md:text-3xl md:leading-tight "> */}
              {leftContent.title}
            </h2>
            <div 
              className="text-lg md:text-xl text-slate-600 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: leftContent.description }}
            />

            {/* Progress Indicator - Desktop */}
            <div className="hidden lg:flex flex-col gap-3 mt-12">
              {rightItems.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div 
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i === activeIndex 
                        ? `w-16 bg-gradient-to-r ${item.color || 'from-blue-500 to-cyan-500'}` 
                        : 'w-8 bg-slate-300'
                    }`}
                  />
                  <span className={`text-sm font-medium transition-all duration-300 ${
                    i === activeIndex ? 'text-slate-900' : 'text-slate-400'
                  }`}>
                    {item.title}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Scroll Stack */}
          <div className="relative" style={{ minHeight: '500px' }}>
            {rightItems.map((item, index) => {
              const isActive = index === activeIndex;
              const isPast = index < activeIndex;
              
              const scale = isActive ? 1 : isPast ? 0.92 : 0.96;
              const opacity = isActive ? 1 : isPast ? 0 : 0.5;
              const translateY = isPast ? -40 : (index - activeIndex) * 15;
              
              return (
                <div
                  key={index}
                  className="absolute inset-0 transition-all duration-700 ease-out mt-42"
                  style={{
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    opacity: opacity,
                    zIndex: rightItems.length - index,
                  }}
                >
                  <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">

                    <div className="flex flex-row justify-between">
                      <h3 className="mb-4 mt-0 md:mt-8 mb-6 md:mb-8 font-medium text-telomere-500 tracking-tight text-pretty text-xl md:text-2xl">
                        {item.title}
                      </h3>
                      {/* Icon or Image */}
                    {item.image ? (
                      <div className="w-24 h-24 rounded-full flex items-center justify-center mb-6">
                        <img 
                          src={item.image} 
                          alt={item.title}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : item.icon ? (
                      <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${item.color || 'from-blue-500 to-cyan-500'} p-0.5 shadow-md mb-6`}>
                        <div className="w-full h-full bg-white rounded-xl flex items-center justify-center">
                          {React.createElement(iconMap[item.icon as keyof typeof iconMap] || Zap, { 
                            className: "w-8 h-8 text-slate-900" 
                          })}
                        </div>
                      </div>
                    ) : null}
                    </div>
                    
                    
                    {/* Content */}
                    
                    <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Optional Button */}
                    {item.button && (
                      <div className="mt-6">
                        <a 
                          href={item.button.link}
                          className="inline-flex items-center gap-2 px-6 py-3 bg-telomere-500 text-white font-medium rounded-lg hover:bg-telomere-600 transition-colors duration-200"
                        >
                          {item.button.text}
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    )}

                    {/* Progress Indicator - Mobile */}
                    <div className="flex lg:hidden gap-2 mt-6">
                      {rightItems.map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === activeIndex
                              ? `w-12 bg-gradient-to-r ${item.color || 'from-blue-500 to-cyan-500'}`
                              : 'w-8 bg-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TwoColumnScrollStack;