import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Sparkles,
  MessageSquare,
  BookmarkCheck,
  HeartHandshake,
  CalendarCheck,
  ChevronLeft,
  ChevronRight,
  Send,
  HelpCircle,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { Conversation } from '../types';
import { useProgress } from '../context/ProgressContext';
import { MemoryGapExercise } from './MemoryGapExercise';
import { EssentialsQAMode } from './EssentialsQAMode';

interface Props {
  conversation: Conversation;
  onNavigate: (convNum: number) => void;
  totalConversations: number;
}

export const ConversationView: React.FC<Props> = ({
  conversation,
  onNavigate,
  totalConversations,
}) => {
  const {
    state,
    markConversationRead,
    saveReflection,
    toggleWeeklyTask,
    saveWeeklyTaskNotes,
    togglePrayerDone,
    markMemoryGapMastered,
  } = useProgress();

  const [activeMode, setActiveMode] = useState<'study' | 'memory-gap'>('study');
  const [reflectionInput, setReflectionInput] = useState(
    state.conversations[conversation.number]?.reflectionNotes || ''
  );
  const [taskNotesInput, setTaskNotesInput] = useState(
    state.conversations[conversation.number]?.weeklyTaskNotes || ''
  );
  const [savedToast, setSavedToast] = useState(false);
  const [prayerFocusMode, setPrayerFocusMode] = useState(false);

  const currentProgress = state.conversations[conversation.number] || {
    isRead: false,
    reflectionNotes: '',
    weeklyTaskDone: false,
    weeklyTaskNotes: '',
    prayerDone: false,
    memoryGapsMastered: [],
    qaMastered: [],
  };

  const isRememberMastered = (currentProgress.memoryGapsMastered || []).includes(
    conversation.rememberGaps?.id || ''
  );

  const handleSaveReflection = () => {
    saveReflection(conversation.number, reflectionInput);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  const handleSaveTaskNotes = () => {
    saveWeeklyTaskNotes(conversation.number, taskNotesInput);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Top Header Card */}
      <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2.5">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-emerald-500 text-black font-bold text-sm">
              {conversation.number}
            </span>
            <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
              Conversation {conversation.number} of {totalConversations}
            </span>
          </div>

          <button
            type="button"
            onClick={() =>
              markConversationRead(conversation.number, !currentProgress.isRead)
            }
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border flex items-center space-x-1.5 transition-all ${
              currentProgress.isRead
                ? 'bg-emerald-500 border-emerald-400 text-black font-bold shadow-xs'
                : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
            }`}
          >
            <BookmarkCheck className="w-4 h-4" />
            <span>{currentProgress.isRead ? 'Completed ✓' : 'Mark as Read'}</span>
          </button>
        </div>

        <div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-white leading-tight">
            {conversation.title}
          </h1>
          <p className="text-slate-400 text-sm md:text-base mt-2 font-medium">
            <strong className="text-slate-300">Purpose:</strong> {conversation.purpose}
          </p>
        </div>

        {conversation.scriptureReferences && (
          <div className="flex items-center space-x-2 text-xs text-slate-400 bg-[#101010] p-2.5 rounded-lg border border-white/5">
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span><strong className="text-slate-300">Scripture:</strong> {conversation.scriptureReferences}</span>
          </div>
        )}
      </div>

      {/* SECTION 1: REMEMBER (Core Doctrinal Anchor) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            <span>Core Truth to Remember</span>
          </h2>

          {conversation.rememberGaps && (
            <div className="flex items-center space-x-1 bg-white/5 p-1 rounded-lg border border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setActiveMode('study')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                  activeMode === 'study'
                    ? 'bg-emerald-500 text-black font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Text
              </button>
              <button
                type="button"
                onClick={() => setActiveMode('memory-gap')}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors flex items-center space-x-1 ${
                  activeMode === 'memory-gap'
                    ? 'bg-emerald-500 text-black font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>Memory Gap Drill</span>
              </button>
            </div>
          )}
        </div>

        {activeMode === 'study' ? (
          <div className="bg-[#161616] border border-white/5 rounded-2xl p-6 shadow-xs space-y-3">
            <div className="flex items-start justify-between gap-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                REMEMBER
              </span>
              {isRememberMastered && (
                <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center space-x-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Gap Recalled</span>
                </span>
              )}
            </div>
            <p className="font-serif text-lg md:text-xl text-slate-100 leading-relaxed font-medium">
              {conversation.remember}
            </p>
          </div>
        ) : (
          conversation.rememberGaps && (
            <MemoryGapExercise
              gapItem={conversation.rememberGaps}
              isAlreadyMastered={isRememberMastered}
              onMastered={() =>
                markMemoryGapMastered(conversation.number, conversation.rememberGaps!.id)
              }
            />
          )
        )}
      </section>

      {/* SECTION 2: CONCISE TEACHING */}
      <section className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-6 shadow-xs">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Concise Catholic Teaching
        </h2>
        <div className="space-y-4 text-slate-300 font-serif text-lg md:text-xl leading-relaxed">
          {conversation.teachingParagraphs.map((p, idx) => (
            <p key={idx} className="leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* SECTION 3: TALK ABOUT IT (Honest Discussion & Journal) */}
      <section className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-5 shadow-xs">
        <div className="flex items-center space-x-2 text-slate-200">
          <MessageSquare className="w-5 h-5 text-emerald-400" />
          <h2 className="text-sm font-bold uppercase tracking-wider">
            Talk About It (Honest Discussion)
          </h2>
        </div>

        <div className="p-4 bg-[#181818] border border-emerald-500/20 rounded-xl shadow-xs">
          <p className="font-serif text-lg text-slate-200 italic leading-relaxed">
            "{conversation.talkAboutIt}"
          </p>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Your Personal Reflections & Questions for your Sponsor or Priest:
          </label>
          <textarea
            rows={4}
            value={reflectionInput}
            onChange={(e) => setReflectionInput(e.target.value)}
            placeholder="Write down your honest thoughts, doubts, or points you want to discuss..."
            className="w-full bg-[#101010] border border-white/10 rounded-xl p-3.5 text-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          />
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs text-slate-500">
              Saved privately in your local browser storage.
            </span>
            <button
              type="button"
              onClick={handleSaveReflection}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs rounded-lg transition-colors flex items-center space-x-1.5 shadow-xs"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Save Reflection</span>
            </button>
          </div>
        </div>
      </section>

      {/* SECTION 4: THE ESSENTIALS (5 Essential Q&As with Flashcards and Gaps) */}
      <section className="space-y-4">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />
            <span>The Essentials (5 Core Questions & Answers)</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Master these 5 core truths with interactive list, flashcards, and memory gap fill.
          </p>
        </div>

        <EssentialsQAMode
          conversationNumber={conversation.number}
          essentials={conversation.essentials}
        />
      </section>

      {/* SECTION 5: PRAYER */}
      <section className="bg-[#121212] border border-white/10 text-slate-200 rounded-2xl p-6 md:p-8 space-y-4 shadow-sm relative overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold tracking-wider uppercase text-emerald-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">
            PRAYER
          </span>

          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={() => setPrayerFocusMode(!prayerFocusMode)}
              className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-lg border border-white/10 transition-colors"
            >
              {prayerFocusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{prayerFocusMode ? 'Exit Focus' : 'Focus Mode'}</span>
            </button>

            <button
              type="button"
              onClick={() => togglePrayerDone(conversation.number)}
              className={`text-xs font-semibold px-3 py-1 rounded-lg border transition-colors flex items-center space-x-1.5 ${
                currentProgress.prayerDone
                  ? 'bg-emerald-500 border-emerald-400 text-black font-bold'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{currentProgress.prayerDone ? 'Prayed ✓' : 'Mark as Prayed'}</span>
            </button>
          </div>
        </div>

        <div className={`transition-all ${prayerFocusMode ? 'py-10 text-center max-w-xl mx-auto' : 'py-2'}`}>
          <p className="font-serif text-lg md:text-xl text-slate-100 leading-relaxed italic">
            "{conversation.prayer}"
          </p>
        </div>
      </section>

      {/* SECTION 6: THIS WEEK (Concrete Step) */}
      <section className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-6 md:p-7 space-y-4 shadow-xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-emerald-400">
            <CalendarCheck className="w-5 h-5 text-emerald-400" />
            <h2 className="text-xs font-bold uppercase tracking-wider">
              This Week's Concrete Step
            </h2>
          </div>

          <button
            type="button"
            onClick={() => toggleWeeklyTask(conversation.number)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border flex items-center space-x-1.5 transition-all ${
              currentProgress.weeklyTaskDone
                ? 'bg-emerald-500 border-emerald-400 text-black font-bold shadow-xs'
                : 'bg-white/5 hover:bg-white/10 border-emerald-500/30 text-emerald-300'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{currentProgress.weeklyTaskDone ? 'Step Completed ✓' : 'Mark Completed'}</span>
          </button>
        </div>

        <p className="font-serif text-base text-slate-200 leading-relaxed font-medium">
          {conversation.thisWeek}
        </p>

        <div className="space-y-2 pt-2 border-t border-emerald-500/20">
          <label className="block text-xs font-medium text-emerald-400">
            Notes / Output for this week's step:
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={taskNotesInput}
              onChange={(e) => setTaskNotesInput(e.target.value)}
              placeholder="e.g. My 3 graces and reasons..."
              className="flex-1 bg-[#101010] border border-white/10 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
            <button
              type="button"
              onClick={handleSaveTaskNotes}
              className="px-3.5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold text-xs rounded-lg transition-colors"
            >
              Save Note
            </button>
          </div>
        </div>
      </section>

      {/* Floating Save Toast */}
      {savedToast && (
        <div className="fixed bottom-6 right-6 bg-[#181818] border border-emerald-500/30 text-white px-4 py-2.5 rounded-xl shadow-2xl text-xs font-semibold flex items-center space-x-2 z-50 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Progress saved to local storage</span>
        </div>
      )}

      {/* BOTTOM NAVIGATION */}
      <div className="flex items-center justify-between pt-6 border-t border-white/5">
        <button
          type="button"
          disabled={conversation.number <= 1}
          onClick={() => onNavigate(conversation.number - 1)}
          className="px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed text-sm font-semibold flex items-center space-x-2 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Conversation</span>
        </button>

        <button
          type="button"
          disabled={conversation.number >= totalConversations}
          onClick={() => {
            markConversationRead(conversation.number, true);
            onNavigate(conversation.number + 1);
          }}
          className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-black text-sm font-bold flex items-center space-x-2 shadow-xs transition-colors"
        >
          <span>Next Conversation</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
