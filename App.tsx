import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { SearchSection } from './components/SearchSection';
import { ContentDisplay } from './components/ContentDisplay';
import { CategoryDisplay } from './components/CategoryDisplay';
import { Footer } from './components/Footer';
import { SermonsPage, MinistryPage, BlogPage, GetInvolvedPage, HomePage } from './components/StaticPages';
import { generatePrincipleAdvice, generateCategoryContent } from './services/geminiService';
import { PrincipleData, CategoryData } from './types';
import { STATIC_TOPICS } from './data/topics';
import { Loader2, AlertCircle } from 'lucide-react';

const DEFAULT_DATA: PrincipleData = {
  title: "“My wife is the main provider. I feel like I’ve failed as a man. Is this biblical?”",
  userContext: "Submitted by: David, 38, TN",
  shortAnswer: "Yes, it can be biblical—and you are not a failure. God’s design is mutual flourishing, not rigid roles based on income. Your calling is to love, serve, and steward—not just to out-earn. Your worth is in Christ—not your W-2.",
  scriptures: [
    {
      text: "The Lord is my shepherd, I lack nothing.",
      reference: "Psalm 23:1",
    },
    {
      text: "Anyone who does not provide for their relatives… has denied the faith.",
      reference: "1 Timothy 5:8",
      note: "Note: “Provide” includes emotional, spiritual, and practical care—not just income."
    },
    {
      text: "Her husband has full confidence in her… She brings him good, not harm…",
      reference: "Proverbs 31:11–12"
    }
  ],
  tags: ["Identity in Christ", "Marriage"],
  domains: ["Identity", "Finances"],
  actionItems: [
    "What’s one non-financial way you provided for your family this week? (e.g., listened deeply, cooked dinner, prayed over your kids)",
    "What does “lead with love” look like in your marriage right now? (Not control—care.)",
    "Who can you thank your wife for being? Text her today: “Thank you for ______. I see you.”"
  ],
  sevenDayPlan: [
    "Write Psalm 23:1 on your mirror.",
    "Ask your wife: “What’s one way I made you feel loved this week?”",
    "Do one household task without being asked.",
    "Pray: “God, show me where I’ve tied my worth to income.”",
    "Share one win (big or small) with a brother in Christ.",
    "Read Proverbs 31:10–31 — highlight her strengths.",
    "Write her a blessing: “Because of you, our family has ______.”"
  ],
  boundary: "Take this to Him in prayer. Wait. Listen. Obey."
};

type ViewMode = 'detail' | 'category';
type PageView = 'home' | 'ai' | 'sermons' | 'ministry' | 'blog' | 'get-involved' | 'search_result';

// Caching Helper Functions
function getFromCache<T>(key: string): T | null {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : null;
  } catch (e) {
    return null;
  }
}

function saveToCache(key: string, data: any) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.warn("Cache storage failed", e);
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [viewMode, setViewMode] = useState<ViewMode>('detail');
  const [principleData, setPrincipleData] = useState<PrincipleData | null>(DEFAULT_DATA);
  const [categoryData, setCategoryData] = useState<CategoryData | null>(null);
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentQuery, setCurrentQuery] = useState('');

  // Debug logging to ensure preview is updating
  useEffect(() => {
    console.log("The Principle Engine: Preview Reloaded");
  }, []);

  // Router Logic: Listen to Hash Changes
  useEffect(() => {
    const handleHashChange = async () => {
      const hash = window.location.hash;
      const decoded = decodeURIComponent(hash.substring(1)); // Remove #
      
      setError(null);

      // 1. Explicit Static Pages
      if (hash === '#sermons') { setActivePage('sermons'); return; }
      if (hash === '#ministry') { setActivePage('ministry'); return; }
      if (hash === '#blog') { setActivePage('blog'); return; }
      if (hash === '#get-involved') { setActivePage('get-involved'); return; }
      
      // 2. Explicit Home Page
      // If hash is empty, or explicitly #home, go to landing page
      if (!hash || hash === '#home' || hash === '#' || decoded === '') {
        setActivePage('home');
        return;
      }

      // 3. Biblical AI (Search Engine)
      // If hash is #ai, go to the search tool
      if (hash === '#ai') {
        setActivePage('ai');
        setViewMode('detail');
        // If we just arrived at #ai without context, ensure we have default data or cleared state
        if (activePage !== 'ai') {
           setPrincipleData(DEFAULT_DATA);
           setCategoryData(null);
        }
        return;
      }

      // 4. Deep Links (Topic or Question) - These effectively load the AI Page
      setActivePage('ai'); // Highlight "Biblical AI" tab
      
      try {
        // Topic Route (#topic/Marriage)
        if (decoded.startsWith('topic/')) {
          const topicRaw = decoded.replace('topic/', '');
          const topicKey = topicRaw.toLowerCase();
          setCurrentQuery(topicRaw);
          const cacheKey = `topic_${topicKey}`;
          
          // A. Check Static Data
          if (STATIC_TOPICS[topicKey]) {
            setCategoryData(STATIC_TOPICS[topicKey]);
            setIsLoading(false);
            setViewMode('category');
            return;
          }

          // B. Check Local Browser Cache
          const cached = getFromCache<CategoryData>(cacheKey);
          if (cached) {
            setCategoryData(cached);
            setIsLoading(false);
            setViewMode('category');
            return;
          }

          // C. Fetch AI
          setIsLoading(true);
          if (!categoryData || categoryData.topic.toLowerCase() !== topicKey) {
            const result = await generateCategoryContent(topicRaw);
            setCategoryData(result);
            saveToCache(cacheKey, result); 
          }
          setIsLoading(false);
          setViewMode('category');
        } 
        
        // Question Route (#q/How do I...)
        else if (decoded.startsWith('q/')) {
          const question = decoded.replace('q/', '');
          setCurrentQuery(question);
          const cacheKey = `q_${question.toLowerCase().replace(/\s+/g, '_')}`;

          // Check Cache
          const cached = getFromCache<PrincipleData>(cacheKey);
          if (cached) {
             setPrincipleData(cached);
             setIsLoading(false);
             setViewMode('detail');
             return;
          }

          // Fetch AI
          setIsLoading(true);
          const result = await generatePrincipleAdvice(question);
          setPrincipleData(result);
          saveToCache(cacheKey, result);
          setViewMode('detail');
          setIsLoading(false);
        }
      } catch (err) {
        setError("We encountered an issue consulting the Word. Please try again shortly.");
        console.error(err);
        setIsLoading(false);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [categoryData, activePage]);

  const navigateToSearch = (query: string) => {
    const queryLower = query.toLowerCase().trim();
    if (STATIC_TOPICS[queryLower]) {
       window.location.hash = `topic/${queryLower}`;
       return;
    }
    const isTopic = query.trim().split(/\s+/).length <= 2 && !query.includes('?');
    if (isTopic) {
      window.location.hash = `topic/${query}`;
    } else {
      window.location.hash = `q/${query}`;
    }
  };

  const navigateToTopic = (topic: string) => {
    window.location.hash = `topic/${topic}`;
  };
  
  const navigateToQuestion = (question: string) => {
     window.location.hash = `q/${question}`;
  };

  const handleRetry = () => {
    setError(null);
    if (currentQuery) {
       // Soft retry by re-triggering hash change logic
       const hash = window.location.hash;
       window.location.hash = '';
       setTimeout(() => { window.location.hash = hash; }, 10);
    } else {
       window.location.hash = '#ai';
    }
  };

  // Determine what Hero/Header content to show
  const getHeroProps = () => {
    if (activePage === 'home') return { title: 'Welcome Home', subtitle: 'The Principle Project', description: 'Applying ancient wisdom to modern life through community, scripture, and service.', showSearch: false };
    if (activePage === 'sermons') return { title: 'Sermons', subtitle: 'Sunday Service', description: 'Join us as we dive deep into the Word of God.', showSearch: false };
    if (activePage === 'ministry') return { title: 'Ministries', subtitle: 'Serve & Grow', description: 'Find your place in the body of Christ.', showSearch: false };
    if (activePage === 'blog') return { title: 'The Blog', subtitle: 'Insights & News', description: 'Read the latest updates and theological musings.', showSearch: false };
    if (activePage === 'get-involved') return { title: 'Get Involved', subtitle: 'Join the Mission', description: 'Volunteer your time and talents.', showSearch: false };
    
    // AI / Search Page (activePage === 'ai')
    return { 
      activeCategory: viewMode === 'category' ? categoryData : null,
      showSearch: true 
    };
  };

  const heroProps = getHeroProps();

  // Render Content
  const renderContent = () => {
    if (activePage === 'home') return <HomePage />;
    if (activePage === 'sermons') return <SermonsPage />;
    if (activePage === 'ministry') return <MinistryPage />;
    if (activePage === 'blog') return <BlogPage />;
    if (activePage === 'get-involved') return <GetInvolvedPage />;

    // AI / Search Mode
    return (
      <>
         {isLoading && (
            <div className="bg-white rounded-lg shadow-xl p-12 flex flex-col items-center justify-center min-h-[400px] animate-in fade-in duration-500">
              <Loader2 className="w-16 h-16 animate-spin mb-6 text-brand-500" />
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-2">Seeking Wisdom</h3>
              <p className="text-gray-500 font-medium">Consulting the principles for "{currentQuery}"...</p>
            </div>
          )}

          {error && (
            <div className="bg-white rounded-lg shadow-xl p-8 border-l-4 border-red-500 flex items-start gap-4">
              <div className="p-3 bg-red-50 rounded-full">
                <AlertCircle className="text-red-600 w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-red-900 text-lg">Unable to Retrieve Content</h3>
                <p className="text-red-700 mt-1 leading-relaxed">{error}</p>
                <button onClick={handleRetry} className="mt-4 text-xs font-bold uppercase tracking-wider text-red-800 underline hover:text-red-900">Try Again</button>
              </div>
            </div>
          )}

          {!isLoading && !error && (
            <>
              {viewMode === 'detail' && principleData && (
                <ContentDisplay data={principleData} onCategoryClick={navigateToTopic} />
              )}
              
              {viewMode === 'category' && categoryData && (
                <CategoryDisplay data={categoryData} onItemClick={navigateToQuestion} onTopicClick={navigateToTopic} />
              )}
            </>
          )}
      </>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 font-sans selection:bg-brand-500 selection:text-white">
      <Header activePage={activePage} />
      
      <SearchSection 
        onSearch={navigateToSearch} 
        isLoading={isLoading}
        {...heroProps}
      />

      <main className="flex-grow -mt-12 relative z-10">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl pb-20">
          {renderContent()}
        </div>
      </main>
      <Footer />
    </div>
  );
}