import React from 'react';
import { BookOpen, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 text-gray-400 pt-16 pb-8 border-t border-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
               <div className="w-8 h-8 bg-brand-500 text-white rounded-sm flex items-center justify-center">
                 <BookOpen className="w-4 h-4" />
               </div>
               <span className="text-lg font-serif font-bold text-white uppercase tracking-tight">
                 The Principle Project
               </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              A biblically-grounded wisdom engine helping you apply ancient truth to modern challenges. Built for doers of the Word.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-all">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-all">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-brand-500 hover:text-white transition-all">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Explore</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-500 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Our Pastors</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Sermons</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Events</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Contact</a></li>
            </ul>
          </div>

           {/* Ministry */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Ministries</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-brand-500 transition-colors">Kids & Youth</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Missions</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Worship Team</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Care & Prayer</a></li>
              <li><a href="#" className="hover:text-brand-500 transition-colors">Small Groups</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
             <h4 className="text-white font-bold uppercase tracking-widest text-sm mb-6">Stay Connected</h4>
             <p className="text-sm mb-4">Subscribe to get the latest wisdom and updates.</p>
             <div className="flex">
               <input type="text" placeholder="Email" className="bg-gray-800 border-none text-sm px-4 py-2 w-full focus:ring-1 focus:ring-brand-500 outline-none text-white" />
               <button className="bg-brand-500 text-white px-4 py-2 font-bold uppercase text-xs hover:bg-brand-600">Sub</button>
             </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs font-medium uppercase tracking-wider text-gray-500">
          <p>© {new Date().getFullYear()} The Principle Project. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-white">Privacy Policy</a>
             <a href="#" className="hover:text-white">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
};