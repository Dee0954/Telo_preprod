import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const TestimonialContentSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);

  // Sample content - replace with your data
  const slides = [
    {
      id: 1,
      author: "Priya Mehta",
      designation: "Director of Strategy, GlobalTech Solutions",
      quote: "The insights delivered transformed how we approached strategy. What would’ve taken us a year was achieved in weeks — and with measurable ROI.",
      image: "/images/clients/logo1.png",
    },
    {
      id: 2,
      author: "James Carter",
      designation: "VP Operations, Horizon Manufacturing",
      quote: "AI-driven analysis cut through our data chaos. We gained clarity fast, and the cost efficiency compared to big consultancies was remarkable.",
      image: "/images/clients/logo2.png",
    },
    {
      id: 3,
      author: "Sophia Klein",
      designation: "Chief Innovation Officer, BusinessTech",
      quote: "Complex problems became clear, manageable solutions — all delivered in days, not years.",
      image: "/images/clients/logo3.png",
    },
    {
      id: 4,
      author: "James O’Neill",
      designation: "Director of Analytics, Data Management Inc",
      quote: "Their approach unlocked hidden value in our data and directly improved decision-making across the business.",
      image: "/images/clients/logo4.png",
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
  <div className="col-span-full  gap-4 items-start">  
    
      {/* Subtitles with Progress Indicators 
      <div className="cols-span-4 col-start-5 flex flex-wrap justify-center lg:justify-start gap-4">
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
            {slide.designation}
            {index === currentSlide && (
              <div className="absolute bottom-0 left-0 h-1 bg-telomere-700 rounded-sm transition-all duration-75"
                   style={{ width: `${progress}%` }} />
            )}
          </button>
        ))}
      </div> */}

      {/* Carousel Container */}
      <div className="relative  h-full flex-1 relative overflow-hidden pt-5 pb-8">
       {/* col-span-8 grid-row-start-2 */}
        
{/* Carousel Container */}
  
    <div 
      className="flex transition-transform duration-700 ease-in-out"
      style={{ 
        transform: `translateX(-${currentSlide * 100}%)` // Move by exactly 80% for each slide
      }}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className="w-full flex-shrink-0 testicard shadow-sm" // 100% width, no margin needed
          style={{ marginRight: '0' }} // Remove margin to ensure consistent spacing
        >
        
        {/* <!-- Testimonial Card --> */}

        <div className="flex flex-col justify-start items-start flex-wrap gap-4 rounded-lg p-6 md:p-8 mx-auto">

            {/* <!-- Quote and Image Layout --> */}
            <div className="flex flex-col md:flex-row justify-start items-start gap-4">
                {/* <!-- Quote Icon --> */}
                    <div className="mb-4 w-18 h-18 md:w-24 md:h-24 ">
                        <svg className="tm_qmark" width="80" height="56" viewBox="0 0 80 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0 41.9933C0 28.0456 2.6178 17.7645 7.8534 11.1501C13.7173 3.81681 23.281 0.150146 36.5445 0.150146V17.405C27.7487 17.405 22.5829 22.0783 21.0471 31.4247C20.4887 34.4443 20.2094 37.9671 20.2094 41.9933V55.1501H0V41.9933ZM43.4555 41.9933C43.4555 28.0456 46.0733 17.7645 51.3089 11.1501C57.1728 3.81681 66.7365 0.150146 80 0.150146V17.405C71.2042 17.405 66.0384 22.0783 64.5026 31.4247C63.9442 34.4443 63.6649 37.9671 63.6649 41.9933V55.1501H43.4555V41.9933Z" fill="#CAF0F8"/>
                        </svg>
                    </div>
                {/* <!-- Image Placeholder (Top Left) --> */}
                <div className="mx-auto md:mx-0">
                    
                    {/* <!-- Quote Text tm_quotes--> */}
                    <blockquote className="mb-4 mt-0 md:mt-8 mb-6 md:mb-8  w-full lg:w-4xl font-medium text-telomere-500 tracking-tight text-pretty text-xl md:text-2xl leading-relaxed ">
                        {slide.quote}
                    </blockquote>
                </div>
            </div>
            {/* <!-- Quote Content --> */}
                <div className="flex flex-row justify-start items-start flex-nowrap gap-4">

                    <div className="w-24 h-24 rounded-full flex items-center justify-center">
                      <div className="tm_logo inset-0 text-center mx-auto">
                        <img 
                          src={slide.image} 
                          alt={slide.author }
                          className="w-full h-full object-contain "
                        />
                      </div>
                    </div>
                    
                    <div className="tm_author border-t border-gray-200 pt-4 md:pt-6">
                        <p className="font-semibold text-telomere-500/90 text-lg">{slide.author }</p>
                        <p className="text-telomere-500/60">{slide.designation}</p>
                    </div>
                </div>
        </div>
        
          
                </div>
              ))}
            </div>
          
        <div className="flex flex-row justify-end">
              {/* Slide Counter */}
      <div className="text-center lg:text-left items-center justify-center gap-8 p-6">
        <div className="text-gray-500 text-sm font-medium">
          {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
        </div>
      </div>
      <div className="col-span-4 flex items-center justify-between gap-8">
        {/* Left Arrow - Outside */}
          <button
            onClick={prevSlide}
            className="telomere-500/20 hover:telomere-300/30 rounded-full transition-colors duration-300 backdrop-blur-sm z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft size={24} className="text-telomere-400" />
          </button>
          {/* Right Arrow - Outside */}
          <button
            onClick={nextSlide}
            className="telomere-500/20 hover:telomere-300/30 rounded-full transition-colors duration-300 backdrop-blur-sm z-10"
            aria-label="Next slide"
          >
            <ChevronRight size={24} className="text-telomere-400" />
          </button>
      </div>
      <div className="flex items-center justify-between px-8">                 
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

        

    </div>
  );
};

export default TestimonialContentSlider;