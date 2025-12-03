import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { SplashScreen } from './components/SplashScreen';
import { Onboarding } from './components/Onboarding';
import { DashboardLayout } from './components/DashboardLayout';
import { DashboardHome } from './components/DashboardHome';
import { ChatInterface } from './components/ChatInterface';
import { AppState, Language, DashboardView } from './types';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.LOADING);
  const [language, setLanguage] = useState<Language>('en');
  const [currentView, setCurrentView] = useState<DashboardView>(DashboardView.MINING);
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'th' : 'en');
  };

  const handleSplashComplete = () => {
    setAppState(AppState.ONBOARDING);
  };

  const handleOnboardingComplete = () => {
      setAppState(AppState.DASHBOARD);
  };

  // When chat is requested from sidebar, we toggle the modal
  const handleViewChange = (view: DashboardView) => {
    if (view === DashboardView.CHAT) {
        setIsChatOpen(true);
    } else {
        setCurrentView(view);
    }
  };

  return (
    <div className="w-full h-screen bg-slate-950 text-white selection:bg-cyan-500/30 font-sans">
      <AnimatePresence mode="wait">
        
        {/* State 1: Loading */}
        {appState === AppState.LOADING && (
          <SplashScreen 
            key="splash" 
            onComplete={handleSplashComplete} 
            language={language}
          />
        )}

        {/* State 2: Onboarding */}
        {appState === AppState.ONBOARDING && (
          <Onboarding 
            key="onboarding" 
            onComplete={handleOnboardingComplete} 
            language={language}
            onToggleLanguage={toggleLanguage}
          />
        )}

        {/* State 3: Dashboard (Main App) */}
        {appState === AppState.DASHBOARD && (
          <DashboardLayout
             key="dashboard"
             currentView={currentView}
             onChangeView={handleViewChange}
             language={language}
             onToggleLanguage={toggleLanguage}
             isChatOpen={isChatOpen}
             onCloseChat={() => setIsChatOpen(false)}
          >
             {/* Main Content Area */}
             {currentView === DashboardView.MINING && (
                <DashboardHome language={language} />
             )}
             
             {/* Chat is now handled by DashboardLayout as a SlideOver, 
                 but if we wanted it embedded we could do it here too. 
                 For now, DashboardHome covers the 'home' view.
             */}

             {/* Placeholder for other views */}
             {currentView !== DashboardView.MINING && (
                <div className="flex flex-col items-center justify-center h-full text-slate-500">
                    <p>View {currentView} is under construction.</p>
                </div>
             )}
             
             {/* Pass ChatInterface to Layout to render inside the slide-over */}
             <div id="chat-container-target" className="hidden">
                 <ChatInterface language={language} onClose={() => setIsChatOpen(false)} />
             </div>

          </DashboardLayout>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;