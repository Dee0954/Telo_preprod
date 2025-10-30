import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const HorizontalContentSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);

  // Sample content - replace with your data
  const slides = [
    {
      id: 1,
      title: "Data Analytics Services",
      subtitle: "Data Analytics",
      content: "We Enable your data to tell its story though our Business Intelligence solutions that include interactive dashboards, reporting, analytics, data visualization and more.",
      image: "/images/data_analysis.svg",
      color: "from-blue-600 to-purple-700"
    },
    {
      id: 2,
      title: "Cloud & Infrastructure",
      subtitle: "Cloud",
      content: "From smart automation to predictive insights — we bake intelligence into everything we build.",
      image: "/images/cloud.svg",
      color: "from-green-600 to-blue-700"
    },
    {
      id: 3,
      title: "Program Management & Workflow Process Development",
      subtitle: "Workflow",
      content: "We explore and implement the latest in AI, cloud, automation, and DevOps — keeping you ahead of the curve.",
      image: "images/workflow.svg",
      color: "from-purple-600 to-pink-700"
    },
    {
      id: 4,
      title: "Data Management",
      subtitle: "Data Management",
      content: "Designing systems that grow with your business — secure, stable, and future-ready.",
      image: "/images/data_mgmt.svg",
      color: "from-orange-600 to-red-700"
    }
  ];

  const SLIDE_DURATION = 4000; // 4 seconds per slide

  // Auto-play functionality
  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentSlide(prev => (prev + 1) % slides.length);
        setProgress(0);
      }, SLIDE_DURATION);

      // Progress animation
      progressRef.current = setInterval(() => {
        setProgress(prev => {
          const increment = (100 / (SLIDE_DURATION / 50));
          const newProgress = prev + increment;
          return newProgress >= 100 ? 100 : newProgress;
        });
      }, 50);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [isPlaying, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setProgress(0);
  };

  const nextSlide = () => {
    setCurrentSlide(prev => (prev + 1) % slides.length);
    setProgress(0);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length);
    setProgress(0);
  };

  const togglePlayPause = () => {
    setIsPlaying(!isPlaying);
    if (isPlaying) {
      setProgress(0);
    }
  };

  return (
    <div className="service_container row-span-full col-span-full grid grid-cols-subgrid grid-rows-subgrid gap-4 lg:gap-8 items-center">
      <div className="service_arrows flex items-center">
        {/* Left Arrow - Outside */}
          <button
            onClick={prevSlide}
            className="p-3 bg-white shadow-lg hover:shadow-xl rounded-full transition-all duration-300 z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} className="text-slate-700" />
          </button>
          {/* Right Arrow - Outside */}
          <button
            onClick={nextSlide}
            className="p-3 bg-white shadow-lg hover:shadow-xl rounded-full transition-all duration-300 z-10"
            aria-label="Next slide"
          >
            <ChevronRight size={24} className="text-slate-700" />
          </button>
      </div>
      {/* Subtitles with Progress Indicators */}
      <div className="service_indicator flex flex-wrap justify-center lg:justify-start gap-4">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            onClick={() => goToSlide(index)}
            className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 overflow-hidden ${
              index === currentSlide 
                ?  'bg-telomere-600 text-white' 
                : 'bg-telomere-500 text-telomere-100 hover:bg-telomere-600'
            }`}
          >
            {slide.subtitle}
            {index === currentSlide && (
              <div className="absolute bottom-0 left-0 h-1 bg-telomere-700 rounded-sm transition-all duration-75"
                   style={{ width: `${progress}%` }} />
            )}
          </button>
        ))}
      </div>

      {/* Carousel Container */}
      <div className="relative service_car h-full grid-row-start-2">
        
{/* Carousel Container */}
  <div className="flex-1 relative overflow-hidden pt-5 pb-8">
    <div 
      className="flex transition-transform duration-700 ease-in-out"
      style={{ 
        transform: `translateX(-${currentSlide * 80}%)` // Move by exactly 80% for each slide
      }}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className="w-4/5 flex-shrink-0" // 80% width, no margin needed
          style={{ marginRight: '0' }} // Remove margin to ensure consistent spacing
        >
          <div className="service_slide relative w-[70vw] lg:w-[40vh] rounded-2xl overflow-hidden shadow-xl mr-8" style={{ aspectRatio: '3/5' }}>
            {/* Background Image */}
            <div className="inset-0 w-[70%] text-center mx-auto">
              <img 
                src={slide.image} 
                alt={slide.title}
                className="w-full h-full object-contain "
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${slide.color} opacity-90`}></div>
            </div>

                    {/* 3D Isometric Icon/Graphic Area - Top Right 
                    <div className="absolute top-6 right-6 w-32 h-32 bg-white/10 rounded-2xl backdrop-blur-sm border border-white/20">
                      <div className="w-full h-full flex items-center justify-center">
                        
                        <div className="w-16 h-16 bg-white/30 rounded-lg transform rotate-12"></div>
                      </div>
                    </div>*/}

                    {/* Content */}
                    <div className="relative z-10 h-full flex flex-col py-0 px-8">
                      <div>
                        <h2 className="text-3xl font-medium text-telomere-500 mb-4 tracking-tight text-pretty">
                          {slide.title}
                        </h2>
                        <p className="text-telomere-500/90 text-lg leading-relaxed max-w-md">
                          {slide.content}
                        </p>
                      </div>

                    </div>


                      <div className="flex items-center justify-between px-8">
                        <button className="px-6 py-3 bg-telomere-500 hover:bg-telomere-600 text-white font-medium rounded-lg transition-colors duration-300">
                          Learn more
                        </button>
                        
                        {/* Play/Pause Control */}
                        <button
                          onClick={togglePlayPause}
                          className="p-3 telomere-500/20 hover:telomere-300/30 rounded-full transition-colors duration-300 backdrop-blur-sm"
                          aria-label={isPlaying ? "Pause" : "Play"}
                        >
                          {isPlaying ? 
                            <Pause size={20} className="text-telomere-400" /> : 
                            <Play size={20} className="text-telomere-400 ml-0.5" />
                          }
                        </button>
                      </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
{/* Slide Counter */}
        <div className="text-center lg:text-left mt-6">
          <div className="text-gray-500 text-sm font-medium">
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </div>
        </div>
          
        </div>

        
      </div>
    
  );
};

export default HorizontalContentSlider;