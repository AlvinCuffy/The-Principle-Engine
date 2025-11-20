import React from 'react';
import { BookOpen, Menu, Search } from 'lucide-react';

interface HeaderProps {
  activePage: string;
}

export const Header: React.FC<HeaderProps> = ({ activePage }) => {
  const getLinkClass = (pageName: string) => {
    const isActive = activePage === pageName;
    return isActive 
      ? "text-brand-500 border-b-2 border-brand-500 pb-1" 
      : "hover:text-brand-500 transition-colors pb-1 border-b-2 border-transparent";
  };

  return (
    <header className="bg-white text-gray-900 shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        
        {/* Logo Area */}
        <a href="#home" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="flex items-center justify-center w-10 h-10 bg-brand-500 text-white rounded-sm">
            <BookOpen className="w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-serif font-bold uppercase tracking-tight leading-none text-gray-900">
              The Principle
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-semibold">
              Engine
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wider text-gray-700">
          <a href="#home" className={getLinkClass('home')}>Home</a>
          <a href="#sermons" className={getLinkClass('sermons')}>Sermons</a>
          <a href="#ministry" className={getLinkClass('ministry')}>Ministry</a>
          <a href="#ai" className={getLinkClass('ai')}>Biblical AI</a>
          <a href="#blog" className={getLinkClass('blog')}>Blog</a>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <a href="#ai" className="hidden md:flex items-center justify-center w-10 h-10 text-gray-400 hover:text-brand-500 transition-colors" title="Search">
            <Search className="w-5 h-5" />
          </a>
          <a href="#get-involved" className="bg-gray-900 hover:bg-brand-500 text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest rounded-sm transition-all duration-300 flex items-center">
            Get Involved
          </a>
          <button className="md:hidden text-gray-900">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};