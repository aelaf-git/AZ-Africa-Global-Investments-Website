import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import OptimizedImage from '@/components/OptimizedImage';

const heroSlides = [
  {
    src: '/hero.jpg',
    alt: 'Night skyline of Addis Ababa, Ethiopia',
  },
  {
    src: '/hero-entoto.jpg',
    alt: 'Addis Ababa skyline viewed from Mount Entoto',
  },
  {
    src: '/hero-hilton.jpg',
    alt: 'Daytime view of Addis Ababa from the city center',
  },
];

const Hero = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length);
    }, 6500);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-navy pt-20">
      {heroSlides.map((slide, index) => (
        <OptimizedImage
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            index === activeSlide ? 'opacity-100' : 'opacity-0'
          }`}
          width={1920}
          height={1080}
          loading={index === 0 ? 'eager' : 'lazy'}
          fetchPriority={index === 0 ? 'high' : 'low'}
        />
      ))}
      <div className="absolute inset-0 hero-glow" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-3xl animate-fade-in-left">
          <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 mb-6">
            <span className="text-xs font-semibold text-accent uppercase tracking-[0.18em]">
              Founded 2017 · Restructured 2021
            </span>
            <span className="text-xs text-white/40 hidden sm:inline">|</span>
            <span className="text-xs text-white/80 font-medium">Addis Ababa · Pan-African Advisory & Consulting</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-white">
            Empowering Growth,{' '}
            <span className="text-accent">Catalyzing Investments</span>
          </h1>
          <p className="text-lg text-white/85 mb-8 max-w-xl leading-relaxed">
            Award-winning Pan-African advisory, consulting, and investment facilitation for governments,
            financial institutions, and international organizations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" className="px-8 py-6 font-semibold">
              <a href="#services">
                Our Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-white/40 text-white hover:bg-white/10 hover:text-white py-6 bg-transparent"
            >
              <a href="#about">
                Learn More
                <ArrowUpRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-6 sm:gap-8">
            <div>
              <p className="text-2xl font-bold text-white">2017</p>
              <p className="text-sm text-white/70">Founded</p>
            </div>
            <div className="h-12 w-px bg-white/20 hidden sm:block"></div>
            <div>
              <p className="text-2xl font-bold text-white">9+</p>
              <p className="text-sm text-white/70">Service Areas</p>
            </div>
            <div className="h-12 w-px bg-white/20 hidden sm:block"></div>
            <div>
              <p className="text-2xl font-bold text-white">Global</p>
              <p className="text-sm text-white/70">Reach</p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2" aria-label="Addis Ababa hero photos">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Show ${slide.alt}`}
            aria-pressed={index === activeSlide}
            onClick={() => setActiveSlide(index)}
            className={`h-2.5 rounded-full transition-all ${
              index === activeSlide ? 'w-8 bg-accent' : 'w-2.5 bg-white/50 hover:bg-white'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;
