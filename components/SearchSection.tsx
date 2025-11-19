import React, { useState, useCallback, useEffect } from 'react';
import { Search, ArrowRight } from 'lucide-react';
import { CategoryData } from '../types';

interface SearchSectionProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
  activeCategory?: CategoryData | null;
}

// These match the keys in STATIC_TOPICS for instant loading
const POPULAR_TOPICS = ["Marriage", "Parenting", "Finances", "Identity"];

export const SearchSection: React.FC<SearchSectionProps> = ({ onSearch, isLoading, activeCategory }) => {
  const [input, setInput] = useState('');

  // Reset input when category changes
  useEffect(() => {
    setInput('');
  }, [activeCategory]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      onSearch(input.trim());
    }
  }, [input, isLoading, onSearch]);

  // Dynamic Content based on current page
  // If activeCategory is provided (either real topic or mocked for static page), use it.
  const title = activeCategory ? activeCategory.topic : "What Guidance Do You Seek Today?";
  const subtitle = activeCategory ? "Biblical Wisdom" : "Biblical Wisdom for Modern Life";
  
  // Special case for Topics (like Multiplication) vs Static Pages (like Sermons)
  // If description exists, it's a topic.
  const description = activeCategory?.description;
  
  const placeholder = activeCategory?.topic 
    ? `Search questions about ${activeCategory.topic}...`
    : "E.g., 'How do I handle conflict at work?'";

  // Determine if we are on a "Page" (like Sermons) where we might NOT want the search bar 
  // or if we are on a "Topic" where we DO want it. 
  // For now, as per request "keep it static throughout the entire site", we keep the search bar everywhere.

  return (
    <section className="relative bg-dark-900 pt-20 pb-32 md:pt-24 md:pb-40 -mt-px text-center px-4 transition-colors duration-500">
      
      <div className="container mx-auto relative z-10">
        <span className="inline-block text-brand-500 font-bold text-sm uppercase tracking-widest mb-4 animate-in fade-in slide-in-from-bottom-2 duration-700">
          {subtitle}
        </span>
        
        <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
          {activeCategory ? (
            <span>{title}</span>
          ) : (
             <>What Guidance Do <br/> You Seek Today?</>
          )}
        </h1>

        {description && (
           <p className="text-gray-300 max-w-3xl mx-auto mb-8 text-lg font-serif italic leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 px-4">
             "{description}"
           </p>
        )}
        
        {/* Search Bar Container with dashed border effect matching screenshot if desired, or just clean card */}
        <div className={`max-w-2xl mx-auto relative animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200 ${activeCategory ? 'mb-0' : 'mb-8'}`}>
          
          {/* Optional: The blue dashed border container from screenshot concept */}
          {activeCategory && activeCategory.description && (
             <div className="absolute -inset-4 border-2 border-dashed border-brand-300/30 rounded-lg pointer-events-none hidden md:block"></div>
          )}

          <div className="bg-white p-2 rounded-md shadow-2xl relative">
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-2">
              <div className="relative flex-grow">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={placeholder}
                  className="w-full h-14 px-6 text-lg text-gray-700 placeholder-gray-400 border-none outline-none focus:ring-0 bg-transparent"
                  disabled={isLoading}
                />
              </div>
              <button 
                type="submit"
                disabled={isLoading || !input.trim()}
                className="h-14 px-8 bg-brand-500 hover:bg-gray-800 text-white font-bold uppercase tracking-wider rounded-sm transition-colors duration-300 flex items-center justify-center gap-2 shrink-0"
              >
                <span>Seek Wisdom</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
        
        {!activeCategory && (
          <p className="text-gray-400 mt-6 text-sm font-medium animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            Popular: {POPULAR_TOPICS.map((topic, index) => (
              <React.Fragment key={topic}>
                <button
                  type="button"
                  onClick={() => onSearch(topic)}
                  className="text-gray-300 hover:text-brand-500 cursor-pointer transition-colors bg-transparent border-none p-0 mx-1 underline-offset-4 hover:underline"
                >
                  {topic}
                </button>
                {index < POPULAR_TOPICS.length - 1 && ", "}
              </React.Fragment>
            ))}
          </p>
        )}
      </div>
    </section>
  );
};