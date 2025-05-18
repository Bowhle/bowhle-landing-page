import React from 'react';
import './Footer.css';
import {
    Linkedin,
    Github,
    Instagram,
    Mail,
    Phone,
    // FileText,  // Not used in your code
    // ShieldCheck, // Not used in your code
    // Rss,        // Not used in your code
} from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            {/* Background Lighting */}
            <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
                <div id="wrap" className="h-full">
                    <div className="lighting-container">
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
                                className="input-field"
                            />
                            <button
                                type="submit"
                                className="submit-button"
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
                        <div className="social-links">
                            <a
                                href="#"
                                aria-label="LinkedIn"
                                className="social-link"
                            >
                                <Linkedin className="w-6 h-6" />
                            </a>
                            <a
                                href="#"
                                aria-label="GitHub"
                                className="social-link"
                            >
                                <Github className="w-6 h-6" />
                            </a>
                            <a
                                href="#"
                                aria-label="Instagram"
                                className="social-link"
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
                                    href="about"
                                    className="hover:text-white transition-colors flex items-center gap-2"
                                >
                                    About
                                </a>
                            </li>
                            <li>
                                <a
                                    href="services"
                                    className="hover:text-white transition-colors flex items-center gap-2"
                                >
                                    Services
                                </a>
                            </li>
                            <li>
                                <a
                                    href="portfolio"
                                    className="hover:text-white transition-colors flex items-center gap-2"
                                >
                                    Portfolio
                                </a>
                            </li>
                            <li>
                                <a
                                    href="let's connect"
                                    className="hover:text-white transition-colors flex items-center gap-2"
                                >
                                    Let's Connect
                                </a>
                            </li>
                            <li>
                                <a
                                    href="tel:+27782792747"
                                    className="hover:text-white transition-colors flex items-center gap-2"
                                >
                                    <Phone className="w-4 h-4" />
                                    +27 78 279 2747
                                </a>
                            </li>
                            <li>
                                <a
                                    href="mailto:samie@bowhle.co.za"
                                    className="hover:text-white transition-colors flex items-center gap-2"
                                >
                                    <Mail className="w-4 h-4" />
                                    samie@bowhle.co.za
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;