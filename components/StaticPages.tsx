import React from 'react';
import { Calendar, User, MapPin, ArrowRight, PlayCircle, Heart } from 'lucide-react';

export const SermonsPage: React.FC = () => (
  <div className="container mx-auto px-4 md:px-6 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden group cursor-pointer">
          <div className="h-48 bg-gray-200 relative overflow-hidden">
             <div className="absolute inset-0 bg-gray-900/20 group-hover:bg-gray-900/10 transition-colors"></div>
             <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <PlayCircle className="w-12 h-12 text-white drop-shadow-lg" />
             </div>
             {/* Direct image link to prevent connection errors */}
             <img src={`https://images.unsplash.com/photo-1438232992991-995b7058bbb3?auto=format&fit=crop&w=800&q=80`} alt="Sermon" className="w-full h-full object-cover" />
          </div>
          <div className="p-6">
            <span className="text-xs font-bold text-brand-500 uppercase tracking-wider mb-2 block">Sunday Service</span>
            <h3 className="text-xl font-bold text-gray-900 mb-2 font-serif group-hover:text-brand-500 transition-colors">Walking in Divine Purpose Part {i}</h3>
            <p className="text-gray-500 text-sm mb-4">Pastor John Doe • {new Date().toLocaleDateString()}</p>
            <div className="flex gap-2">
               <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-sm">Faith</span>
               <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-sm">Obedience</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const MinistryPage: React.FC = () => (
  <div className="container mx-auto px-4 md:px-6 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 mb-12 text-center">
        <Heart className="w-12 h-12 text-brand-500 mx-auto mb-6" />
        <h2 className="text-3xl font-serif font-bold text-gray-900 mb-4">Our Heart for the City</h2>
        <p className="text-gray-600 leading-relaxed text-lg">
          We believe ministry happens beyond the four walls of the church. We are dedicated to serving the lost, the broken, and the needy in our community through tangible acts of love and the proclamation of the Gospel.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
         <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-brand-500">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Kids & Youth</h3>
            <p className="text-gray-600 mb-4">Raising up the next generation to know and love the Lord with all their hearts.</p>
            <button className="text-brand-500 font-bold text-sm uppercase tracking-wider flex items-center gap-2">Learn More <ArrowRight className="w-4 h-4"/></button>
         </div>
         <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-brand-500">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Outreach & Missions</h3>
            <p className="text-gray-600 mb-4">Taking the Gospel to the ends of the earth, starting right here in our neighborhood.</p>
            <button className="text-brand-500 font-bold text-sm uppercase tracking-wider flex items-center gap-2">Learn More <ArrowRight className="w-4 h-4"/></button>
         </div>
      </div>
    </div>
  </div>
);

export const BlogPage: React.FC = () => (
  <div className="container mx-auto px-4 md:px-6 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
    <div className="grid md:grid-cols-12 gap-8">
      <div className="md:col-span-8 space-y-8">
        {[1, 2, 3].map((i) => (
          <article key={i} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row">
             <div className="md:w-1/3 h-48 md:h-auto bg-gray-200">
               {/* Direct image link to prevent connection errors */}
               <img src={`https://images.unsplash.com/photo-1455849318743-b2233052fcff?auto=format&fit=crop&w=800&q=80`} alt="Blog" className="w-full h-full object-cover" />
             </div>
             <div className="p-8 md:w-2/3 flex flex-col justify-center">
               <span className="text-brand-500 text-xs font-bold uppercase tracking-wider mb-2">Theological Deep Dive</span>
               <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3 hover:text-brand-500 cursor-pointer">Understanding the Covenants of Scripture</h3>
               <p className="text-gray-600 mb-4 line-clamp-2">A closer look at how God has related to His people throughout history and what it means for us today.</p>
               <a href="#" className="text-gray-900 font-bold text-sm uppercase tracking-wider hover:text-brand-500 transition-colors">Read Article</a>
             </div>
          </article>
        ))}
      </div>
      <div className="md:col-span-4">
         <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6 pb-2 border-b border-gray-100">Categories</h3>
            <div className="space-y-2">
               {['Theology', 'Christian Living', 'Culture', 'Devotional', 'Church News'].map(cat => (
                 <div key={cat} className="flex items-center justify-between text-gray-600 hover:text-brand-500 cursor-pointer p-2 hover:bg-gray-50 rounded transition-colors">
                    <span>{cat}</span>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full text-gray-500">12</span>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  </div>
);

export const GetInvolvedPage: React.FC = () => (
  <div className="container mx-auto px-4 md:px-6 py-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
     <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="bg-brand-500 p-8 text-center text-white">
           <h2 className="text-3xl font-serif font-bold mb-2">Join the Mission</h2>
           <p className="text-brand-100">We are looking for volunteers to serve in various capacities.</p>
        </div>
        <div className="p-8 md:p-12 space-y-6">
           <div className="grid md:grid-cols-2 gap-6">
              <div>
                 <label className="block text-sm font-bold text-gray-700 mb-2">First Name</label>
                 <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-brand-500" placeholder="John" />
              </div>
              <div>
                 <label className="block text-sm font-bold text-gray-700 mb-2">Last Name</label>
                 <input type="text" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-brand-500" placeholder="Doe" />
              </div>
           </div>
           <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input type="email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-brand-500" placeholder="john@example.com" />
           </div>
           <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Area of Interest</label>
              <select className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm focus:outline-none focus:border-brand-500">
                 <option>Worship Team</option>
                 <option>Tech & Media</option>
                 <option>Kids Ministry</option>
                 <option>Greeting / Hospitality</option>
              </select>
           </div>
           <button className="w-full bg-gray-900 hover:bg-brand-500 text-white font-bold py-4 uppercase tracking-wider rounded-sm transition-colors">
              Submit Application
           </button>
        </div>
     </div>
  </div>
);
