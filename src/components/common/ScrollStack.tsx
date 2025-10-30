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

interface Feature {
  icon?: string;
  title: string;
  description: string;
  color?: string;
}

interface ScrollStackFeaturesProps {
  features: Feature[];
  showHero?: boolean;
  showCTA?: boolean;
}

const ScrollStackFeatures: React.FC<ScrollStackFeaturesProps> = ({ 
  features = [],
  showHero = false,
  showCTA = false
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current || features.length === 0) return;
      
      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const containerTop = rect.top + window.scrollY;
      const containerHeight = rect.height;
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Calculate when container enters and exits viewport
      const scrollStart = containerTop - windowHeight * 0.75;
      const scrollEnd = containerTop + containerHeight - windowHeight * 0.5;
      
      if (scrollPosition < scrollStart) {
        setActiveIndex(0);
      } else if (scrollPosition > scrollEnd) {
        setActiveIndex(features.length - 1);
      } else {
        const progress = (scrollPosition - scrollStart) / (scrollEnd - scrollStart);
        const index = Math.min(
          Math.floor(progress * features.length),
          features.length - 1
        );
        setActiveIndex(Math.max(0, index));
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [features.length]);

  if (!features || features.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-400">No features provided</p>
      </div>
    );
  }

  return (
    <div>
      {/* Optional Hero Section */}
      {showHero && (
        <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
          <div className="text-center">
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
              Built for the Future
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8">
              Discover features that transform the way you work
            </p>
            <div className="text-slate-500 animate-bounce">↓ Scroll to explore</div>
          </div>
        </div>
      )}

      {/* Scroll Stack Section */}
      <div ref={containerRef} className="relative" style={{ minHeight: `${features.length * 80}vh` }}>
        <div className="sticky top-0 py-12">
          <div className="relative w-full mx-auto mt-24" style={{ minHeight: '400px' }}>
            {features.map((feature, index) => {
              const isActive = index === activeIndex;
              const isPast = index < activeIndex;
              
              const scale = isActive ? 1 : isPast ? 0.92 : 0.96;
              const opacity = isActive ? 1 : isPast ? 0 : 0.5;
              const translateY = isPast ? -40 : (index - activeIndex) * 15;
              
              return (
                <div
                  key={index}
                  className="absolute inset-0 transition-all duration-700 ease-out mt-36"
                  style={{
                    transform: `translateY(${translateY}px) scale(${scale})`,
                    opacity: opacity,
                    zIndex: features.length - index,
                  }}
                >
                  <div className="bg-gradient-to-tr from-telomere-600 to-telomere-500 backdrop-blur-xl border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
                  {/* bg-slate-800/50 */}
                    <div className="flex flex-col md:flex-row items-center gap-8">
                      {/* Icon */}
                      {feature.icon && (
                        <div className={`flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-xl bg-gradient-to-br ${feature.color || 'from-blue-400 to-cyan-500'} stroke-1 p-0.5 shadow-lg`}>
                          <div className="w-full h-full bg-telomere-500 rounded-xl flex items-center justify-center">
                            {React.createElement(iconMap[feature.icon as keyof typeof iconMap] || Zap, { className: "w-10 h-10 md:w-12 md:h-12 text-white" })}
                          </div>
                        </div>
                      )}
                      
                      {/* Content */}
                      <div className="flex-1 text-center md:text-left">
                        <h2 className="tracking-tight text-pretty text-xl md:text-2xl font-medium text-white mb-3 md:mb-4">
                          {feature.title}
                        </h2>
                        <p className="text-base md:text-lg lg:text-xl text-slate-300 leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>

                    {/* Progress Indicator */}
                    <div className="flex gap-2 justify-center mt-6 md:mt-8">
                      {features.map((_, i) => (
                        <div
                          key={i}
                          className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === activeIndex
                              ? `w-12 bg-gradient-to-r ${feature.color || 'from-blue-400 to-cyan-500'}`
                              : 'w-8 bg-slate-700'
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

      {/* Optional CTA Section */}
      {showCTA && (
        <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
          <div className="text-center">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-slate-400 mb-8">
              Join thousands of teams already building the future
            </p>
            <button className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 transform hover:scale-105">
              Start Free Trial
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScrollStackFeatures;