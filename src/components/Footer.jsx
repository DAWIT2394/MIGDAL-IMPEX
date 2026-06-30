import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ExternalLink, Send } from 'lucide-react';
import { FaLinkedinIn, FaInstagram, FaTelegramPlane, FaFacebookF } from 'react-icons/fa';

const Footer = () => {
  // Scroll to top function
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mapUrl = "https://maps.app.goo.gl/tLVTFNiTwWSfaGpY9?g_st=awb";
  const embedMapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.433583483951!2d72.62547077589635!3d23.00782351656811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8677732958f3%3A0xc074697d8985160!2sMigdal%20Impex!5e0!3m2!1sen!2sin!4v1715636102341!5m2!1sen!2sin";

  return (
    <footer className="bg-black text-zinc-400 pt-20 pb-10 border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        
        {/* Column 1: Branding & Socials */}
        <div className="space-y-8">
          <div className="flex items-center space-x-3 text-white">
            <img src="/logo.png" alt="Logo" className="h-8 w-auto" />
            <span className="text-xl font-black tracking-tighter uppercase">
              MIGDAL <span className="text-[#FFD700]">IMPEX</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed font-light">
            A trusted leader in international commerce, connecting global markets with premium industrial and agricultural solutions through golden-standard reliability.
          </p>
          <div className="flex space-x-4">
            <a href="https://t.me/Migdal_impex" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 rounded-full text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition-all shadow-lg border border-zinc-800" title="Telegram">
              <FaTelegramPlane size={18} />
            </a>
            <a href="https://instagram.com/Migdal_impex" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 rounded-full text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition-all shadow-lg border border-zinc-800" title="Instagram">
              <FaInstagram size={18} />
            </a>
            {/* Fixed: Replaced # with platform link to remove warning */}
            <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 rounded-full text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition-all shadow-lg border border-zinc-800">
              <FaLinkedinIn size={18} />
            </a>
            <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="p-3 bg-zinc-900 rounded-full text-[#FFD700] hover:bg-[#FFD700] hover:text-black transition-all shadow-lg border border-zinc-800">
              <FaFacebookF size={18} />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div>
          <h4 className="text-white font-black mb-8 uppercase tracking-[0.2em] text-xs">Navigation</h4>
          <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
            <li><Link to="/" onClick={handleLinkClick} className="hover:text-[#FFD700] transition-colors">Home</Link></li>
            <li><Link to="/services" onClick={handleLinkClick} className="hover:text-[#FFD700] transition-colors">Our Services</Link></li>
            <li><Link to="/products" onClick={handleLinkClick} className="hover:text-[#FFD700] transition-colors">Products</Link></li>
            <li><Link to="/industries" onClick={handleLinkClick} className="hover:text-[#FFD700] transition-colors">Industries</Link></li>
            <li><Link to="/contact" onClick={handleLinkClick} className="hover:text-[#FFD700] transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact */}
        <div>
          <h4 className="text-white font-black mb-8 uppercase tracking-[0.2em] text-xs">Contact Us</h4>
          <div className="space-y-6 text-sm">
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
              <MapPin size={20} className="text-[#FFD700] shrink-0" />
              <span className="group-hover:text-white transition-colors">Bole brace, Addis Ababa, Ethiopia</span>
            </a>
            <div className="flex items-center gap-4">
              <Phone size={20} className="text-[#FFD700] shrink-0" />
              <a href="tel:+251976334444" className="text-white font-bold hover:text-[#FFD700] transition-colors tracking-widest">+251 976 33 4444</a>
            </div>
            <div className="flex items-center gap-4">
              <Send size={20} className="text-[#FFD700] shrink-0" />
              <a href="https://t.me/Migdal_impex" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">@Migdal_impex</a>
            </div>
            <div className="flex items-center gap-4">
              <Mail size={20} className="text-[#FFD700] shrink-0" />
              <a href="mailto:info@migdalimpex.com" className="hover:text-white transition-colors lowercase">info@migdalimpex.com</a>
            </div>
          </div>
        </div>

        {/* Column 4: Location */}
        <div>
          <h4 className="text-white font-black mb-8 uppercase tracking-[0.2em] text-xs">Headquarters</h4>
          <div className="w-full h-44 rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl group relative">
            <iframe 
              title="Migdal Impex Location"
              src={embedMapUrl} 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              className="grayscale group-hover:grayscale-0 transition-all duration-700 opacity-60 group-hover:opacity-100"
            ></iframe>
          </div>
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-2 text-[10px] text-[#FFD700] hover:text-white transition-colors uppercase font-black tracking-widest">
            View on Google Maps <ExternalLink size={12} />
          </a>
        </div>

      </div>
      
      {/* Footer Bottom: Copyright & Developer Credit */}
      <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-zinc-600 space-y-4 md:space-y-0">
        <p>&copy; {new Date().getFullYear()} Migdal Impex. All Rights Reserved.</p>
        
        <p className="text-center md:text-right">
          Site by <span className="text-[#FFD700] font-black">Dave</span> | 
          <a href="tel:+251943852394" className="ml-2 hover:text-white transition-colors font-black">
            +251 943 85 2394
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;