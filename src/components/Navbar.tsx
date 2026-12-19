import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import OptimizedImage from '@/components/OptimizedImage';

const navLinks = [
  { href: '#about', label: 'About Us' },
  { href: '#services', label: 'Services' },
  { href: '#vision-mission', label: 'Vision & Mission' },
  { href: '#why-choose-us', label: 'Why Choose Us' },
  { href: '#partners', label: 'Our Partners' },
  { href: '#news', label: 'News' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full z-50 bg-white/95 backdrop-blur-md transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'py-3 border-b border-navy/10 shadow-sm'
          : 'py-4 border-b border-navy/5'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center min-w-0">
          <Link to="/" className="flex items-center min-w-0" aria-label="AZ Africa Global Investments home">
            <OptimizedImage
              src="/az-main.png"
              alt="AZ Africa Global Investments"
              className="hidden md:block h-12 lg:h-14 w-auto object-contain"
              width={1024}
              height={411}
              loading="eager"
              fetchPriority="high"
            />
            <OptimizedImage
              src="/az-logo.png"
              alt="AZ Africa Global Investments"
              className="md:hidden h-11 w-auto object-contain"
              width={256}
              height={198}
              loading="eager"
              fetchPriority="high"
            />
          </Link>
        </div>

        <ul className="hidden lg:flex items-center space-x-5">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-navy/80 hover:text-green-dark transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center space-x-3 shrink-0">
          <Button asChild variant="ghost" className="text-navy hover:text-green-dark">
            <a href="#contact">Contact</a>
          </Button>
          <Button asChild variant="secondary" className="px-5 font-semibold">
            <a href="#contact">Partner With Us</a>
          </Button>
        </div>

        <button
          className="lg:hidden text-navy shrink-0"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white absolute top-full left-0 w-full py-4 shadow-lg max-h-[80vh] overflow-y-auto border-t border-navy/10">
          <div className="container mx-auto px-4">
            <ul className="flex flex-col space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-navy/80 hover:text-green-dark transition-colors block py-2.5 font-medium"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-4 flex flex-col space-y-3 border-t border-navy/10 mt-2">
                <Button asChild variant="ghost" className="text-navy w-full justify-start">
                  <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
                </Button>
                <Button asChild variant="secondary" className="w-full font-semibold">
                  <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>Partner With Us</a>
                </Button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
