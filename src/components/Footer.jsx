import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Globe, ExternalLink, Send } from 'lucide-react';
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaTelegramPlane } from 'react-icons/fa';

const Footer = () => {
  // Scroll to top function
  const handleLinkClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mapUrl = "https://maps.app.goo.gl/tLVTFNiTwWSfaGpY9?g_st=awb";
  const embedMapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3672.433583483951!2d72.62547077589635!3d23.00782351656811!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8677732958f3%3A0xc074697d8985160!2sMigdal%20Impex!5e0!3m2!1sen!2sin!4v1715636102341!5m2!1sen!2sin";

  return (
    <footer className="bg-[#000022] text-gray-300 pt-16 pb-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Column 1: Branding & Socials */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2 text-white">
            <Globe className="h-8 w-8 text-secondary" />
            <span className="text-xl font-extrabold tracking-tighter uppercase">
              MIGDAL <span className="text-secondary">IMPEX</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            A trusted leader in international commerce, connecting global markets with premium industrial and agricultural solutions.
          </p>
          <div className="flex space-x-4">
            {/* eslint-disable-next-line react/jsx-no-target-blank */}
            <a href="https://t.me/Migdal_impex" target="_blank" rel="noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-[#0088cc] hover:text-white transition-all shadow-lg" title="Telegram">
              <FaTelegramPlane size={18} />
            </a>
            {/* eslint-disable-next-line react/jsx-no-target-blank */}
            <a href="https://instagram.com/Migdal_impex" target="_blank" rel="noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-[#e4405f] hover:text-white transition-all shadow-lg" title="Instagram">
              <FaInstagram size={18} />
            </a>
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid, react/jsx-no-target-blank */}
            <a href="https://linkedin.com/company/migdal-impex" target="_blank" rel="noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-secondary hover:text-white transition-all shadow-lg">
              <FaLinkedinIn size={18} />
            </a>
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid, react/jsx-no-target-blank */}
            <a href="https://facebook.com/migdalimpex" target="_blank" rel="noreferrer" className="p-2 bg-white/5 rounded-full hover:bg-secondary hover:text-white transition-all shadow-lg">
              <FaFacebookF size={18} />
            </a>
          </div>
        </div>

        {/* Column 2: Navigation */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Navigation</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/" onClick={handleLinkClick} className="hover:text-secondary transition-colors">Home</Link></li>
            <li><Link to="/services" onClick={handleLinkClick} className="hover:text-secondary transition-colors">Our Services</Link></li>
            <li><Link to="/products" onClick={handleLinkClick} className="hover:text-secondary transition-colors">Products</Link></li>
            <li><Link to="/industries" onClick={handleLinkClick} className="hover:text-secondary transition-colors">Industries</Link></li>
            <li><Link to="/contact" onClick={handleLinkClick} className="hover:text-secondary transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Column 3: Direct Contact */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Contact Us</h4>
          <div className="space-y-5 text-sm">
            {/* eslint-disable-next-line jsx-a11y/anchor-is-valid, react/jsx-no-target-blank */}
            <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 group hover:text-secondary transition-colors">
              <MapPin size={18} className="text-secondary shrink-0" />
              <span>Bole brace, Addis Ababa, Ethiopia</span>
            </a>
            <div className="flex items-center gap-3">
              <Phone size={18} className="text-secondary shrink-0" />
              <a href="tel:+251976334444" className="hover:text-secondary transition-colors tracking-wider font-medium">+251 976 33 4444</a>
            </div>
            <div className="flex items-center gap-3">
              <Send size={18} className="text-secondary shrink-0" />
              {/* eslint-disable-next-line react/jsx-no-target-blank */}
              <a href="https://t.me/Migdal_impex" target="_blank" rel="noreferrer" className="hover:text-secondary transition-colors">@Migdal_impex (Telegram)</a>
            </div>
            <div className="flex items-center gap-3">
              <Mail size={18} className="text-secondary shrink-0" />
              <a href="mailto:info@migdalimpex.com" className="hover:text-secondary transition-colors">info@migdalimpex.com</a>
            </div>
          </div>
        </div>

        {/* Column 4: Map */}
        <div>
          <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm">Headquarters</h4>
          <div className="w-full h-40 rounded-xl overflow-hidden border border-white/10 shadow-2xl group">
            <iframe 
              title="Migdal Impex Location"
              src={embedMapUrl} 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              className="grayscale group-hover:grayscale-0 transition-all duration-700"
            ></iframe>
          </div>
          {/* eslint-disable-next-line jsx-a11y/anchor-is-valid, react/jsx-no-target-blank */}
          <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="mt-3 flex items-center gap-2 text-xs text-secondary hover:text-white transition-colors uppercase font-bold tracking-tighter">
            View on Google Maps <ExternalLink size={12} />
          </a>
        </div>

      </div>
      
      {/* Footer Bottom: Copyright & Developer Credit */}
      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 space-y-4 md:space-y-0">
        <p>&copy; {new Date().getFullYear()} Migdal Impex. Leading Global Trade Solutions.</p>
        
        <p className="text-center md:text-right">
          Developed by <span className="text-gray-400 font-medium">Dave</span> | 
          <a href="tel:+251943852394" className="ml-1 hover:text-secondary transition-colors font-semibold">
            +251 943 85 2394
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;