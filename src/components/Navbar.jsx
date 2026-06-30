import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Moon, Sun } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Initialize state from localStorage or default to Dark
  const [isDark, setIsDark] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme ? savedTheme === 'dark' : true;
  });

  // Handle Theme Toggling
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  // Handle Scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Industries', path: '/industries' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolled 
          ? (isDark ? 'bg-black border-b border-[#FFD700]/10 shadow-xl' : 'bg-white border-b border-gray-200 shadow-md') 
          : 'bg-transparent' 
      } py-4`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
          {/* Logo Section */}
          <Link to="/" onClick={handleNavClick} className="flex items-center space-x-3 group">
            <img 
              src="/logo.png" 
              alt="Logo" 
              className="h-10 w-auto object-contain transition-transform group-hover:scale-110"
            />
            <span className={`text-xl md:text-2xl font-black uppercase tracking-tighter transition-colors ${
              scrolled && !isDark ? 'text-black' : 'text-white'
            }`}>
              MIGDAL <span className="text-[#FFD700]">IMPEX</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={handleNavClick}
                className={`font-bold uppercase text-[11px] tracking-[0.2em] transition-all hover:text-[#FFD700] ${
                  scrolled && !isDark ? 'text-gray-800' : 'text-gray-100'
                }`}
              >
                {link.name}
              </Link>
            ))}
            
            {/* Theme Toggle Button */}
            <button 
              onClick={() => setIsDark(!isDark)} 
              className={`p-2 rounded-full transition-colors ${
                scrolled && !isDark ? 'hover:bg-gray-100 text-black' : 'hover:bg-white/5 text-[#FFD700]'
              }`}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className={scrolled && !isDark ? 'text-black' : 'text-[#FFD700]'}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className={`md:hidden absolute w-full h-screen shadow-2xl transition-colors duration-300 ${
          isDark ? 'bg-black' : 'bg-white'
        }`}>
          <div className="px-6 pt-10 pb-6 space-y-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={handleNavClick}
                className={`block text-2xl font-black uppercase tracking-tighter ${
                  isDark ? 'text-gray-100 hover:text-[#FFD700]' : 'text-gray-900 hover:text-[#FFD700]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className={`pt-10 border-t ${isDark ? 'border-zinc-800' : 'border-gray-200'}`}>
               <button 
                onClick={() => setIsDark(!isDark)} 
                className="flex items-center gap-3 font-bold uppercase text-xs tracking-widest text-[#FFD700]"
              >
                {isDark ? <><Sun size={20}/> Light Mode</> : <><Moon size={20}/> Dark Mode</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;