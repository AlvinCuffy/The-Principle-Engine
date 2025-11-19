import React, { useState } from 'react';
import { CategoryData, CategoryItem } from '../types';
import { LeadMagnet } from './LeadMagnet';
import { ArrowRight, BookOpen, HelpCircle, Tag } from 'lucide-react';

interface CategoryDisplayProps {
  data: CategoryData;
  onItemClick: (query: string) => void;
  onTopicClick: (topic: string) => void;
}

export const CategoryDisplay: React.FC<CategoryDisplayProps> = ({ data, onItemClick, onTopicClick }) => {
  const [filter, setFilter] = useState<'all' | 'question' | 'principle'>('all');

  const filteredItems = data.items.filter(item => 
    filter === 'all' ? true : item.type === filter
  );

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
      
      {/* Category Tabs - Banner removed as it is now in SearchSection */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
        <div className="flex border-b border-gray-100 overflow-x-auto">
          <button 
            onClick={() => setFilter('all')}
            className={`flex-1 md:flex-none px-8 py-5 text-sm font-bold uppercase tracking-wider transition-colors border-b-2 whitespace-nowrap ${filter === 'all' ? 'text-brand-500 border-brand-500 bg-brand-50/50' : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
          >
            All Content
          </button>
          <button 
            onClick={() => setFilter('question')}
            className={`flex-1 md:flex-none px-8 py-5 text-sm font-bold uppercase tracking-wider transition-colors border-b-2 whitespace-nowrap ${filter === 'question' ? 'text-brand-500 border-brand-500 bg-brand-50/50' : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
          >
            Questions
          </button>
          <button 
            onClick={() => setFilter('principle')}
            className={`flex-1 md:flex-none px-8 py-5 text-sm font-bold uppercase tracking-wider transition-colors border-b-2 whitespace-nowrap ${filter === 'principle' ? 'text-brand-500 border-brand-500 bg-brand-50/50' : 'border-transparent text-gray-500 hover:text-gray-900 hover:bg-gray-50'}`}
          >
            Principles
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Grid */}
        <div className="lg:col-span-8">
          <div className="grid gap-6">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <div 
                  key={item.id}
                  onClick={() => onItemClick(item.title)}
                  className="bg-white p-6 md:p-8 rounded-lg shadow-md hover:shadow-xl border border-gray-100 transition-all cursor-pointer group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-brand-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                  
                  <div className="flex items-start justify-between mb-3">
                    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${item.type === 'question' ? 'bg-brand-50 text-brand-600' : 'bg-gray-100 text-gray-600'}`}>
                      {item.type === 'question' ? <HelpCircle className="w-3 h-3" /> : <BookOpen className="w-3 h-3" />}
                      {item.type}
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-brand-500 transition-colors font-serif">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2 leading-relaxed">
                    {item.preview}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <div className="flex gap-2">
                      {item.tags.slice(0, 2).map((tag, idx) => (
                        <button 
                          key={idx} 
                          onClick={(e) => { e.stopPropagation(); onTopicClick(tag); }}
                          className="text-xs text-gray-400 font-medium hover:text-brand-500 transition-colors"
                        >
                          #{tag}
                        </button>
                      ))}
                    </div>
                    <span className="text-brand-500 text-xs font-bold uppercase tracking-widest flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Read Answer <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="bg-white p-12 rounded-lg shadow-md text-center text-gray-500 flex flex-col items-center">
                <HelpCircle className="w-12 h-12 text-gray-300 mb-4" />
                <p className="text-lg font-medium">No items found for this filter.</p>
                <p className="text-sm text-gray-400 mt-2">Try selecting a different tab.</p>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8">
          <LeadMagnet />
          
          {/* Other Categories */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-6 pb-2 border-b border-gray-100">
              Popular Topics
            </h3>
            <div className="flex flex-col gap-3">
              {["Parenting", "Anxiety", "Finances", "Identity", "Suffering", "Leadership"].map((topic) => (
                <button 
                  key={topic}
                  onClick={() => onTopicClick(topic)}
                  className="text-left text-gray-600 hover:text-brand-500 hover:bg-brand-50 p-3 rounded transition-colors font-serif font-medium flex items-center justify-between group"
                >
                  {topic}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};