import React from 'react';
import { PrincipleData } from '../types';
import { LeadMagnet } from './LeadMagnet';
import { Check, Quote, ExternalLink, ArrowRight, BookOpen, Calendar, Tag, Share2, Heart } from 'lucide-react';

interface ContentDisplayProps {
  data: PrincipleData;
  onCategoryClick: (topic: string) => void;
}

export const ContentDisplay: React.FC<ContentDisplayProps> = ({ data, onCategoryClick }) => {
  const getBibleLink = (reference: string) => {
    return `https://www.biblegateway.com/passage/?search=${encodeURIComponent(reference)}&version=NIV`;
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Content Column */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Title / Question Card */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="p-8 md:p-10">
              <div className="flex items-center gap-3 mb-6">
                <span className="bg-brand-50 text-brand-600 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border border-brand-100">
                  Question
                </span>
                <span className="text-gray-400 text-sm font-medium">
                  {new Date().toLocaleDateString()}
                </span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 leading-tight mb-6">
                {data.title}
              </h1>
              
              <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                <span className="text-gray-500 text-sm italic font-medium">
                  {data.userContext}
                </span>
                <div className="flex gap-3">
                  <button className="text-gray-400 hover:text-brand-500 transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="text-gray-400 hover:text-red-500 transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* The Answer Section */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden border-t-4 border-brand-500">
            <div className="p-8 md:p-10">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-8 h-1 bg-brand-500 inline-block"></span>
                The Principle Answer
              </h2>
              <div className="prose prose-lg text-gray-600 leading-relaxed">
                <p className="text-xl font-serif text-gray-800 italic border-l-4 border-gray-200 pl-6 py-2 my-6">
                  "{data.shortAnswer}"
                </p>
              </div>
            </div>
          </div>

          {/* Scriptures */}
          <div className="space-y-4">
             <h3 className="text-lg font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
               <BookOpen className="w-5 h-5 text-brand-500" />
               Biblical Anchors
             </h3>
             <div className="grid md:grid-cols-2 gap-4">
               {data.scriptures.map((verse, idx) => (
                 <div key={idx} className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow border border-gray-100 group">
                   <div className="mb-4 text-brand-500 opacity-20 group-hover:opacity-100 transition-opacity">
                     <Quote className="w-8 h-8 fill-current" />
                   </div>
                   <p className="text-gray-700 font-serif italic mb-4 leading-relaxed">
                     “{verse.text}”
                   </p>
                   <div className="flex flex-col">
                      <a 
                        href={getBibleLink(verse.reference)}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="font-bold text-gray-900 text-sm hover:text-brand-500 inline-flex items-center gap-1"
                      >
                        {verse.reference}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      {verse.note && (
                        <span className="text-xs text-gray-500 mt-1">{verse.note}</span>
                      )}
                   </div>
                 </div>
               ))}
             </div>
          </div>

          {/* 7 Day Plan */}
          <div className="bg-gray-900 text-white rounded-lg shadow-lg overflow-hidden relative">
            <div className="absolute top-0 right-0 p-32 bg-brand-500 opacity-5 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <div className="p-8 md:p-10 relative z-10">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-serif font-bold flex items-center gap-3">
                  <div className="p-2 bg-brand-500 rounded-sm">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  7-Day Action Plan
                </h2>
              </div>
              
              <div className="space-y-4">
                {data.sevenDayPlan.map((step, idx) => (
                  <div key={idx} className="flex gap-4 items-start p-4 bg-white/5 rounded-md border border-white/10 hover:bg-white/10 transition-colors">
                    <div className="flex-shrink-0 w-8 h-8 bg-brand-500 rounded-full flex items-center justify-center font-bold text-sm">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Day {idx + 1}</h4>
                      <p className="text-gray-200 leading-relaxed">{step}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* Immediate Action */}
          <div className="bg-brand-500 text-white rounded-lg shadow-lg p-8">
             <h3 className="text-lg font-bold uppercase tracking-wider mb-6 border-b border-white/20 pb-4">
               Start Today
             </h3>
             <ul className="space-y-4">
               {data.actionItems.map((item, idx) => (
                 <li key={idx} className="flex gap-3 items-start">
                   <div className="mt-1 flex-shrink-0">
                     <div className="w-5 h-5 rounded-full bg-white text-brand-500 flex items-center justify-center">
                       <Check className="w-3 h-3 stroke-[3]" />
                     </div>
                   </div>
                   <span className="text-white/90 font-medium leading-snug text-sm">{item}</span>
                 </li>
               ))}
             </ul>
          </div>

          {/* Lead Magnet */}
          <LeadMagnet />

          {/* Boundary / Wisdom */}
          <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-gray-900">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Spiritual Boundary</h3>
            <p className="text-xl font-serif text-gray-800 italic leading-relaxed text-center">
              {data.boundary}
            </p>
            <div className="mt-6 flex justify-center">
               <div className="w-12 h-1 bg-brand-500 rounded-full"></div>
            </div>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Related Topics
            </h3>
            <div className="flex flex-wrap gap-2">
              {[...data.tags, ...data.domains].map((tag, idx) => (
                <button 
                  key={idx} 
                  onClick={() => onCategoryClick(tag)}
                  className="px-3 py-1 bg-gray-100 hover:bg-brand-50 hover:text-brand-600 text-gray-600 text-xs font-bold rounded-sm transition-colors uppercase tracking-wide cursor-pointer"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};