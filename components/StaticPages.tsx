import React from 'react';
import { Calendar, User, MapPin, ArrowRight, PlayCircle, Heart, Clock, Sparkles, BookOpen, PenTool } from 'lucide-react';

export const HomePage: React.FC = () => (
  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-12">
    
    {/* Welcome Section */}
    <div className="bg-white rounded-lg shadow-xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center">
       <div className="space-y-6">
          <div className="flex items-center gap-2">
             <span className="w-8 h-1 bg-brand-500"></span>
             <span className="text-brand-500 font-bold uppercase tracking-widest text-sm">Welcome</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 leading-tight">
             Faith in Action, <br/> Rooted in Truth.
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
             The Principle Project is more than a church; it's a movement dedicated to understanding God's design for our lives. 
             We combine ancient scripture with modern application to help you live a life of purpose.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
             <a href="#ai" className="px-8 py-4 bg-brand-500 text-white font-bold uppercase tracking-wider rounded-sm hover:bg-brand-600 transition-colors text-center flex items-center justify-center gap-2">
               <Sparkles className="w-5 h-5" />
               Ask Biblical AI
             </a>
             <a href="#sermons" className="px-8 py-4 bg-white border-2 border-gray-900 text-gray-900 font-bold uppercase tracking-wider rounded-sm hover:bg-gray-900 hover:text-white transition-colors text-center">
               Watch Sermons
             </a>
          </div>
       </div>
       <div className="relative h-[400px] rounded-lg overflow-hidden shadow-2xl">
          <img 
             src="https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=800&q=80" 
             alt="Community" 
             className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
          <div className="absolute bottom-8 left-8 text-white">
             <p className="font-serif italic text-xl">"Do not be merely hearers of the word, but doers."</p>
             <p className="text-sm font-bold uppercase tracking-wider mt-2 opacity-80">- James 1:22</p>
          </div>
       </div>
    </div>

    {/* Quick Links Grid */}
    <div className="grid md:grid-cols-3 gap-8">
       {/* Feature 1: Sermons */}
       <a href="#sermons" className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-shadow border-t-4 border-gray-200 hover