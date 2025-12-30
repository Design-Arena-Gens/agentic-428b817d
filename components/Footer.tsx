import { Facebook, Twitter, Instagram, Youtube, Mail, Shield, Clock, Headphones } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-dark-900 border-t border-dark-800 mt-16">
      {/* Trust Badges */}
      <section className="bg-dark-800/50 py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-primary-500" />
              <div>
                <div className="font-semibold">SSL Encrypted</div>
                <div className="text-xs text-gray-400">100% Secure</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Clock className="w-8 h-8 text-primary-500" />
              <div>
                <div className="font-semibold">Fast Payouts</div>
                <div className="text-xs text-gray-400">Within 24h</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Headphones className="w-8 h-8 text-primary-500" />
              <div>
                <div className="font-semibold">24/7 Support</div>
                <div className="text-xs text-gray-400">Always Here</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="w-8 h-8 text-primary-500" />
              <div>
                <div className="font-semibold">Licensed</div>
                <div className="text-xs text-gray-400">Regulated Gaming</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center font-bold text-xl">
                G
              </div>
              <span className="text-xl font-bold">Gamting</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Your trusted online casino and sports betting platform. Play responsibly and enjoy premium entertainment.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="p-2 bg-dark-800 hover:bg-primary-500 rounded-lg transition-colors" aria-label="Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-dark-800 hover:bg-primary-500 rounded-lg transition-colors" aria-label="Twitter">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-dark-800 hover:bg-primary-500 rounded-lg transition-colors" aria-label="Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 bg-dark-800 hover:bg-primary-500 rounded-lg transition-colors" aria-label="YouTube">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Games</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Promotions</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">VIP Program</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Affiliates</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-primary-500 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Payment Methods</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Responsible Gaming</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Terms & Conditions</a></li>
              <li><a href="#" className="hover:text-primary-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-lg mb-4">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get exclusive bonuses and promotions.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2 bg-dark-800 border border-dark-700 rounded-lg focus:outline-none focus:border-primary-500 text-sm"
              />
              <button className="p-2 bg-primary-500 hover:bg-primary-600 rounded-lg transition-colors" aria-label="Subscribe">
                <Mail className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-dark-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
            <p>&copy; 2024 Gamting Casino. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>18+ Only</span>
              <span>|</span>
              <span>Gamble Responsibly</span>
              <span>|</span>
              <a href="#" className="hover:text-primary-500 transition-colors">Terms</a>
            </div>
          </div>
          <p className="mt-4 text-xs text-gray-500 text-center md:text-left">
            Gambling can be addictive. Play responsibly. Gamting is licensed and regulated by the appropriate gaming authorities.
          </p>
        </div>
      </div>
    </footer>
  );
}
