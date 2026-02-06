import React from 'react';
import Link from 'next/link';
import { Instagram, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="glass-panel border-t border-red-900/20 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Brand Column */}
                    <div className="md:col-span-4 space-y-4">
                        <Link href="/" className="flex items-center gap-2">
                            <span className="text-2xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-neon-red to-red-800">
                                PHANTOM
                            </span>
                            <span className="text-xl font-bold text-gray-400">ARENA</span>
                        </Link>
                        <p className="text-gray-400 text-sm">
                            The future of esports tournaments. Join the elite, compete for glory, and claim your prize.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="md:col-span-2">
                        <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Platform</h3>
                        <ul className="space-y-2 text-gray-400 text-sm">
                            <li><Link href="/tournaments" className="hover:text-neon-red transition-colors">Tournaments</Link></li>
                            <li><Link href="/leaderboard" className="hover:text-neon-red transition-colors">Leaderboard</Link></li>
                            <li><Link href="/rules" className="hover:text-neon-red transition-colors">Rules</Link></li>
                        </ul>
                    </div>

                    {/* Support & Contact */}
                    <div className="md:col-span-3">
                        <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact & Support</h3>
                        <ul className="space-y-3 text-gray-400 text-sm">
                            <li className="flex items-center gap-3">
                                <Phone size={16} className="text-neon-red shrink-0" />
                                <span>+91 9714811960</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin size={16} className="text-neon-red mt-0.5 shrink-0" />
                                <span>LDRP boys hostel, Gandhinagar, Gujarat, India</span>
                            </li>
                            <li><Link href="/faq" className="hover:text-neon-red transition-colors">FAQ</Link></li>
                            <li><Link href="/" className="hover:text-neon-red transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Socials / Newsletter */}
                    <div className="md:col-span-3">
                        <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Stay Connected</h3>
                        <div className="flex space-x-4 mb-4">
                            {/* Discord */}
                            <a href="https://discord.gg/bbhWYXvUHp" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-[#5865F2] flex items-center justify-center hover:bg-[#4752c4] transition-all transform hover:scale-110 text-white shadow-lg shadow-purple-900/20">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 11.747 11.747 0 0 0-.617-1.25.077.077 0 0 0-.079-.037 19.736 19.736 0 0 0-4.885 1.515.069.069 0 0 0-.032.027C.533 9.048-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.46-.63.862-1.297 1.209-1.99a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.927 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.419-2.157 2.419zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.419-2.157 2.419z" />
                                </svg>
                            </a>
                            {/* Instagram */}
                            <a href="https://www.instagram.com/phantomarena_ff?igsh=MTNjYzd0enp3NThwZg==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 flex items-center justify-center hover:opacity-90 transition-all transform hover:scale-110 text-white shadow-lg shadow-pink-900/20">
                                <Instagram size={20} />
                            </a>
                        </div>
                        <p className="text-xs text-gray-500">© 2026 Phantom Arena. All rights reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
