import { Zap, Twitter, Facebook, Instagram } from 'lucide-react';
export function AppFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <a href="/" className="flex items-center gap-2">
              <Zap className="h-7 w-7 text-blue-500" />
              <span className="text-2xl font-bold text-white">Elec'trove</span>
            </a>
            <p className="text-sm text-gray-400">Premium home appliances for a modern lifestyle.</p>
            <div className="flex space-x-4">
              <a href="/" className="text-gray-400 hover:text-white transition-colors"><Twitter /></a>
              <a href="/" className="text-gray-400 hover:text-white transition-colors"><Facebook /></a>
              <a href="/" className="text-gray-400 hover:text-white transition-colors"><Instagram /></a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Shop</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="/" className="text-base text-gray-400 hover:text-white transition-colors">Kitchen</a></li>
              <li><a href="/" className="text-base text-gray-400 hover:text-white transition-colors">Cleaning</a></li>
              <li><a href="/" className="text-base text-gray-400 hover:text-white transition-colors">Personal Care</a></li>
              <li><a href="/" className="text-base text-gray-400 hover:text-white transition-colors">Coffee & Tea</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">About</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="/" className="text-base text-gray-400 hover:text-white transition-colors">Our Story</a></li>
              <li><a href="/" className="text-base text-gray-400 hover:text-white transition-colors">Careers</a></li>
              <li><a href="/" className="text-base text-gray-400 hover:text-white transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase">Support</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="/" className="text-base text-gray-400 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="/" className="text-base text-gray-400 hover:text-white transition-colors">FAQ</a></li>
              <li><a href="/" className="text-base text-gray-400 hover:text-white transition-colors">Shipping & Returns</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Elec'trove. All rights reserved.</p>
          <p className="mt-1">Built with ❤️ at Cloudflare</p>
        </div>
      </div>
    </footer>
  );
}