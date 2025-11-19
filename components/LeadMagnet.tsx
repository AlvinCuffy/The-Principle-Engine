import React, { useState } from 'react';
import { Download, Mail, ArrowRight, CheckCircle2 } from 'lucide-react';

export const LeadMagnet: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail('');
    }, 3000);
  };

  return (
    <div className="bg-gray-900 rounded-lg shadow-lg overflow-hidden text-white relative">
      <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500 rounded-bl-full opacity-20"></div>
      
      <div className="p-8">
        <div className="w-12 h-12 bg-white/10 rounded-sm flex items-center justify-center mb-4">
          <Download className="w-6 h-6 text-brand-500" />
        </div>
        
        <h3 className="font-serif font-bold text-xl mb-2 text-white">
          Free Growth Resources
        </h3>
        <p className="text-gray-400 text-sm mb-6 leading-relaxed">
          Get the printable <strong>7-Day Principle Plan PDF</strong> and the <strong>Freedom Number Worksheet</strong> delivered to your inbox.
        </p>

        {submitted ? (
          <div className="bg-green-500/20 border border-green-500/50 text-green-200 p-4 rounded-sm text-sm flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Resources have been sent to your inbox!</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full py-3 px-4 bg-white/5 border border-white/10 rounded-sm text-sm text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 transition-colors"
              />
            </div>
            <button
              type="submit"
              className="bg-brand-500 hover:bg-brand-600 text-white font-bold py-3 px-4 rounded-sm text-sm transition-all flex items-center justify-center gap-2 uppercase tracking-wider"
            >
              Send Resources
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};