import React from 'react';
import './Footer.css';
import {
  Linkedin,
  Github,
  Instagram,
  Mail,
  Phone,
  FileText,
  ShieldCheck,
  Rss,
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      {/* Background Lighting */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div id="wrap" className="h-full">
          <div id="lightings" className="h-full">
            <section id="one" className="h-full"></section>
            <section id="two" className="h-full"></section>
            <section id="three" className="h-full"></section>
            <section id="four" className="h-full"></section>
            <section id="five" className="h-full"></section>
          </div>
        </div>
      </div>

      {/* Footer Content */}
      <div className="relative z-10 p-8 md:p-12 lg:p-16">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Newsletter Signup */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-white">
              Stay Updated
            </h2>
            <p className="text-gray-300">
              Subscribe to our newsletter to receive the latest news and updates.
            </p>
            <form>
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/20 text-white border-gray-700 placeholder-text-gray-400"
              />
              <button
                type="submit"
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                Subscribe
              </button>
            </form>
          </div>

          {/* Social Icons */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-white">
              Connect with Us
            </h2>
            <div className="flex gap-4">
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Linkedin className="w-6 h-6" />
              </a>
              <a
                href="#"
                aria-label="GitHub"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Github className="w-6 h-6" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-gray-300 hover:text-white transition-colors"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Mini Footer Navigation */}
          <div className="flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-white">
              Useful Links
            </h2>
            <ul className="flex flex-col gap-2 text-gray-300">
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  Portfolio
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  Let's Connect
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                +27 78 279 2747
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-white transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  samie@bowhle.co.za
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} My Company. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
