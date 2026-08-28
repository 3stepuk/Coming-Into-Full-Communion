import React, { useState, useEffect } from 'react';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { IntroView } from './components/IntroView';
import { ConversationView } from './components/ConversationView';
import { MasterRecallDrill } from './components/MasterRecallDrill';
import { AppendicesView } from './components/AppendicesView';
import { CandidateProfileModal } from './components/CandidateProfileModal';
import { PrintSummaryModal } from './components/PrintSummaryModal';
import { CONVERSATIONS_DATA } from './data/conversations';

function MainAppContent() {
  const [activeView, setActiveView] = useState<'intro' | 'conversation' | 'recall' | 'appendix'>('intro');
  const [activeConvNumber, setActiveConvNumber] = useState<number>(1);
  const [activeAppendixTab, setActiveAppendixTab] = useState<string>('A');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeView, activeConvNumber, activeAppendixTab]);

  const handleSelectView = (view: string, id?: number) => {
    if (view === 'intro') {
      setActiveView('intro');
    } else if (view === 'recall') {
      setActiveView('recall');
    } else if (view === 'conversation' && id) {
      setActiveView('conversation');
      setActiveConvNumber(id);
    } else if (view === 'appendix') {
      setActiveView('appendix');
      if (id) {
        setActiveAppendixTab(String.fromCharCode(id));
      }
    }
  };

  const currentConversation =
    CONVERSATIONS_DATA.find((c) => c.number === activeConvNumber) || CONVERSATIONS_DATA[0];

  return (
    <div className="min-h-screen bg-[#0F0F0F] text-slate-200 flex flex-col font-sans selection:bg-emerald-500 selection:text-black">
      {/* Top Navigation */}
      <Navbar
        onOpenProfile={() => setIsProfileModalOpen(true)}
        onOpenPrint={() => setIsPrintModalOpen(true)}
        onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        isSidebarOpen={isSidebarOpen}
        onSelectView={handleSelectView}
      />

      {/* Main Layout Area */}
      <div className="flex-1 flex">
        {/* Left Sidebar */}
        <Sidebar
          activeView={activeView}
          activeConvId={
            activeView === 'conversation'
              ? activeConvNumber
              : activeView === 'appendix'
              ? activeAppendixTab.charCodeAt(0)
              : 0
          }
          onSelectView={handleSelectView}
          isOpen={isSidebarOpen}
          onCloseMobile={() => setIsSidebarOpen(false)}
        />

        {/* Content View Container */}
        <main className="flex-1 lg:pl-80 p-4 sm:p-6 lg:p-10 max-w-7xl w-full mx-auto">
          {activeView === 'intro' && (
            <IntroView
              onStartConversation={(num) => {
                setActiveConvNumber(num);
                setActiveView('conversation');
              }}
              onOpenProfile={() => setIsProfileModalOpen(true)}
              onOpenDrill={() => setActiveView('recall')}
            />
          )}

          {activeView === 'conversation' && (
            <ConversationView
              conversation={currentConversation}
              onNavigate={(nextNum) => {
                setActiveConvNumber(nextNum);
              }}
              totalConversations={CONVERSATIONS_DATA.length}
            />
          )}

          {activeView === 'recall' && <MasterRecallDrill />}

          {activeView === 'appendix' && (
            <AppendicesView initialTab={activeAppendixTab} />
          )}
        </main>
      </div>

      {/* Modals */}
      <CandidateProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
      />

      <PrintSummaryModal
        isOpen={isPrintModalOpen}
        onClose={() => setIsPrintModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <MainAppContent />
    </ProgressProvider>
  );
}
