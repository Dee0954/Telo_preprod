import React, { useState, useEffect, useRef } from 'react';
import { ChevronUp, ChevronDown, Play, Pause } from 'lucide-react';

const VerticalContentSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null); //const intervalRef = useRef(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null); //const progressRef = useRef(null);

  // Sample content - replace with your data
  const slides = [
    {
      id: 1,
      title: "Data Analytics Services",
      subtitle: "Leading the Future",
      content: "We Enable your data to tell its story though our Business Intelligence solutions that include interactive dashboards, reporting, analytics, data visualization and more.",
      image: "",
      color: "from-blue-600 to-purple-700"
    },
    {
      id: 2,
      title: "Cloud & Infrastructure",
      subtitle: "Insights That Matter",
      content: "From smart automation to predictive insights — we bake intelligence into everything we build.",
      image: "",
      color: "from-green-600 to-blue-700"
    },
    {
      id: 3,
      title: "Program Management & Workflow Process Development",
      subtitle: "Scale With Confidence",
      content: "We explore and implement the latest in AI, cloud, automation, and DevOps — keeping you ahead of the curve.",
      image: "",
      color: "from-purple-600 to-pink-700"
    },
    {
      id: 4,
      title: "Master Data Management",
      subtitle: "Intelligence Amplified",
      content: "Designing systems that grow with your business — secure, stable, and future-ready.",
      image: "",
      color: "from-orange-600 to-red-700"
    },
    {
      id: 5,
      title: "Product & Tech Leadership (CTO/CPO as-a-Service)",
      subtitle: "Protection First",
      content: "Access senior-level strategy and execution without the overhead — perfect for early and growth-stage startups.",
      image: "",
      color: "from-red-600 to-purple-700"
    },
    {
      id: 6,
      title: "Infrastructure & DevOps",
      subtitle: "Protection First",
      content: "Cloud-native solutions that keep your apps fast, flexible, and fail-proof.",
      image: "",
      color: "from-red-600 to-purple-700"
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
          if (prev >= 100) return 0;
          return prev + (100 / (SLIDE_DURATION / 50));
        });
      }, 50);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [isPlaying, slides.length]);

  const goToSlide = (index: number) => { //const goToSlide = (index) => {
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
    <div className="relative w-full h-full overflow-hidden bg-gray-900">
      {/* Main Slider Container */}
      <div className="relative w-lg h-full border">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
              index === currentSlide 
                ? 'translate-y-0 opacity-100' 
                : 'translate-y-full opacity-0'  // All non-active slides are positioned below
              // index === currentSlide 
              //   ? 'translate-y-0 opacity-100' 
              //   : index < currentSlide 
              //     ? '-translate-y-full opacity-0' 
              //     : 'translate-y-full opacity-0'
            }`}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <img 
                src={slide.image} 
                alt={slide.title}
                className="w-full h-full object-cover"
              />
              <div className={`absolute inset-0 bg-gradient-to-br ${slide.color} opacity-80`}></div>
            </div>
            

            {/* Content */}
            <div className="relative z-10 flex items-center justify-items-start py-3 lg:py-8 h-full px-2 lg:pl-8 lg:pr-20">
              <div className="text-left text-slate-400 max-w-4xl">
                {/*
                <div className="mb-4">
                  <span className="text-sm font-medium tracking-wider uppercase opacity-90">
                    {slide.subtitle}
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl lg:text-3xl font-bold mb-6 leading-tight text-teal-900">
                   slide.title 
                </h1>
                */}

                <p className="text-md md:text-md lg:text-lg opacity-90 mt-18 lg:mt-24 max-w-2xl mx-auto text-slate-700 w-5/6">
                  {slide.content}
                </p>

                
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Controls - Bottom Left */}
      <div className="absolute bottom-8 left-0 z-20">
        <div className="flex flex-col space-y-1">
          
          {/* Slide Indicators */}
          <div className="flex flex-col space-y-1">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className="relative group"
              >
                <div className={`w-1 h-8 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-white' 
                    : 'bg-white/40 hover:bg-white/60'
                }`}>
                  {index === currentSlide && (
                    <div 
                      className="absolute top-0 left-0 w-1 bg-teal-300/60 rounded-full transition-all duration-75"
                      style={{ height: `${progress}%` }}
                    />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Slide Counter */}
          <div className="text-white/80 text-sm font-medium pt-2">
            {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </div>
        </div>
      </div>
      {/* Navigation Arrows */}
          <div className="absolute bottom-3 right-3 text-white z-20 flex flex-col space-y-2 pt-4 border-t border-white/20">
            <button
              onClick={prevSlide}
              className="p-2 bg-slate-500/20 hover:bg-slate-500/30 rounded-full transition-colors duration-300 backdrop-blur-sm"
              aria-label="Previous slide"
            >
              <ChevronUp size={20} className="text-white" />
            </button>
            
            <button
              onClick={togglePlayPause}
              className="p-2 bg-slate-500/20 hover:bg-slate-500/30 rounded-full transition-colors duration-300 backdrop-blur-sm"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? 
                <Pause size={20} className="text-white" /> : 
                <Play size={20} className="text-white ml-0.5" />
              }
            </button>
            
            <button
              onClick={nextSlide}
              className="p-2 bg-slate-500/20 hover:bg-slate-500/30 rounded-full transition-colors duration-300 backdrop-blur-sm"
              aria-label="Next slide"
            >
              <ChevronDown size={20} className="text-white" />
            </button>
          </div>

      {/* Progress Bar - Optional bottom slideshow Indicator */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/20 z-20">
        <div 
          className="h-full bg-white transition-all duration-75"
          style={{ width: `${((currentSlide * 100) + progress) / slides.length}%` }}
        />
      </div>

      {/* Slide Title - Top Right */}
      <div className="absolute top-18 md:left-20 left-5 text-slate-700 z-20 w-full lg:w-4/6 ">
        <div className="text-left">
          <div className="text-sm font-medium tracking-wider uppercase opacity-70 mb-1">
            What We Offer:
          </div>
          <div className="text-2xl lg:text-4xl tracking-tight font-medium">
            {slides[currentSlide].title}
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerticalContentSlider;