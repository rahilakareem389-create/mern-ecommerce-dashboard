import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="glass border-t border-brand-brown/20 dark:border-brand-gold/20 mt-12 py-6">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center justify-center gap-2 flex-wrap">
          <span>Developed with</span>
          <Heart size={16} className="text-red-500 fill-red-500" />
          <span>by</span>
          <span className="font-semibold gradient-text">Rahilakareem</span>
          <span className="text-brand-brown/30 dark:text-brand-gold/30">|</span>
          <span className="text-brand-brown/70 dark:text-brand-gold/70">© {new Date().getFullYear()}</span>
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          All rights reserved • MERN Ecommerce Dashboard
        </p>
      </div>
    </footer>
  );
};

export default Footer;