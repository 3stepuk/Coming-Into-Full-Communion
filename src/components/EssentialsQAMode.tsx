import React, { useState } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  Bookmark,
  Layers,
  Sparkles,
  ListFilter,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Eye,
  Check,
} from 'lucide-react';
import { EssentialQA } from '../types';
import { useProgress } from '../context/ProgressContext';

interface Props {
  conversationNumber: number;
  essentials: EssentialQA[];
}

export const EssentialsQAMode: React.FC<Props> = ({
  conversationNumber,
  essentials,
}) => {
  const { state, toggleQAMastered, toggleBookmarkQA } = useProgress();
  const [activeTab, setActiveTab] = useState<'cards' | 'flashcards' | 'quiz'>('cards');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // For Gap Quiz mode
  const [quizAnswers, setQuizAnswers] = useState<Record<number, string[]>>({});
  const [quizChecked, setQuizChecked] = useState<Record<number, boolean>>({});

  const convProgress = state.conversations[conversationNumber] || {
    isRead: false,
    reflectionNotes: '',
    weeklyTaskDone: false,
    weeklyTaskNotes: '',
    prayerDone: false,
    memoryGapsMastered: [],
    qaMastered: [],
  };

  const masteredIds = convProgress.qaMastered || [];
  const currentCard = essentials[flashcardIndex];

  const handleQuizSelectOption = (qaId: number, option: string) => {
    setQuizAnswers((prev) => {
      const current = prev[qaId] || [];
      const updated = current.includes(option)
        ? current.filter((x) => x !== option)
        : [...current, option];
      return { ...prev, [qaId]: updated };
    });
    setQuizChecked((prev) => ({ ...prev, [qaId]: false }));
  };

  const checkQuizAnswer = (qa: EssentialQA) => {
    if (!qa.gapVersion) return;
    setQuizChecked((prev) => ({ ...prev, [qa.id]: true }));
    const selected = quizAnswers[qa.id] || [];
    const needed = qa.gapVersion.missingWords;
    const isCorrect =
      needed.length === selected.length &&
      needed.every((w) => selected.includes(w));

    if (isCorrect && !masteredIds.includes(qa.id)) {
      toggleQAMastered(conversationNumber, qa.id);
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3">
        <div className="flex items-center space-x-1.5 bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('cards')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
              activeTab === 'cards'
                ? 'bg-emerald-500 text-black shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ListFilter className="w-3.5 h-3.5" />
            <span>Essential List</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('flashcards');
              setIsFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
              activeTab === 'flashcards'
                ? 'bg-emerald-500 text-black shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Flashcards</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('quiz')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center space-x-1.5 ${
              activeTab === 'quiz'
                ? 'bg-emerald-500 text-black shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Recall Gaps</span>
          </button>
        </div>

        <div className="text-xs text-slate-400 font-medium flex items-center space-x-2">
          <span>Mastery:</span>
          <span className="font-semibold text-slate-200">
            {masteredIds.length} of {essentials.length}
          </span>
          <div className="w-16 bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-emerald-500 h-full transition-all"
              style={{
                width: `${(masteredIds.length / essentials.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* TAB 1: ESSENTIALS LIST VIEW */}
      {activeTab === 'cards' && (
        <div className="space-y-4">
          {essentials.map((item, idx) => {
            const isMastered = masteredIds.includes(item.id);
            const isBookmarked = (state.savedBookmarkedQAs || []).includes(item.id);

            return (
              <div
                key={item.id}
                className={`border rounded-2xl p-4 md:p-5 transition-all bg-[#141414] ${
                  isMastered
                    ? 'border-emerald-500/30 bg-emerald-950/10 shadow-xs'
                    : 'border-white/5 hover:border-white/10 shadow-xs'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-lg bg-white/5 border border-white/10 text-slate-300 text-xs font-bold flex items-center justify-center mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="space-y-2">
                      <h4 className="font-medium text-white text-base">
                        {item.question}
                      </h4>
                      <p className="font-serif text-slate-300 text-base leading-relaxed pl-3 border-l-2 border-emerald-500">
                        {item.answer}
                      </p>

                      {item.keyTerms && item.keyTerms.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 pt-1">
                          <span className="text-[11px] text-slate-500 font-medium">
                            Key concepts:
                          </span>
                          {item.keyTerms.map((kt) => (
                            <span
                              key={kt}
                              className="text-xs bg-white/5 border border-white/5 text-slate-400 px-2 py-0.5 rounded-md font-medium"
                            >
                              {kt}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center gap-1.5 flex-shrink-0">
                    <button
                      type="button"
                      title={isBookmarked ? 'Remove bookmark' : 'Bookmark for priest discussion'}
                      onClick={() => toggleBookmarkQA(item.id)}
                      className={`p-2 rounded-lg border transition-colors ${
                        isBookmarked
                          ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400'
                          : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleQAMastered(conversationNumber, item.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border flex items-center space-x-1.5 transition-colors ${
                        isMastered
                          ? 'bg-emerald-500 border-emerald-400 text-black font-bold'
                          : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{isMastered ? 'Mastered' : 'Mark Mastered'}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: FLASHCARD MODE */}
      {activeTab === 'flashcards' && currentCard && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Card {flashcardIndex + 1} of {essentials.length}
            </span>
            <span>Tap card to flip answer</span>
          </div>

          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="min-h-[220px] cursor-pointer bg-[#141414] border border-white/5 hover:border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-xs flex flex-col justify-between transition-all"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                  {isFlipped ? 'Catholic Answer' : 'Question # ' + (flashcardIndex + 1)}
                </span>
                <span className="text-xs text-slate-500 flex items-center space-x-1">
                  <RotateCw className="w-3 h-3" />
                  <span>{isFlipped ? 'Click to see Question' : 'Click to Reveal'}</span>
                </span>
              </div>

              {!isFlipped ? (
                <div className="py-4">
                  <h3 className="text-xl md:text-2xl font-serif font-medium text-white leading-snug">
                    {currentCard.question}
                  </h3>
                  <p className="text-xs text-slate-500 mt-4 italic">
                    Think through the exact answer before flipping...
                  </p>
                </div>
              ) : (
                <div className="py-4 space-y-3">
                  <h4 className="text-sm text-slate-400 font-medium">
                    {currentCard.question}
                  </h4>
                  <p className="text-lg md:text-xl font-serif text-slate-100 leading-relaxed pl-3 border-l-2 border-emerald-500">
                    {currentCard.answer}
                  </p>
                  {currentCard.keyTerms && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {currentCard.keyTerms.map((kt) => (
                        <span
                          key={kt}
                          className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-md"
                        >
                          {kt}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
              <span>{isFlipped ? 'Did you recall it accurately?' : 'Try active recall first'}</span>
              {masteredIds.includes(currentCard.id) && (
                <span className="text-emerald-400 font-medium flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mastered</span>
                </span>
              )}
            </div>
          </div>

          {/* Flashcard Navigation */}
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={flashcardIndex === 0}
              onClick={() => {
                setFlashcardIndex((prev) => Math.max(0, prev - 1));
                setIsFlipped(false);
              }}
              className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium flex items-center space-x-1 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() => toggleQAMastered(conversationNumber, currentCard.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border flex items-center space-x-1.5 transition-colors ${
                masteredIds.includes(currentCard.id)
                  ? 'bg-emerald-500 border-emerald-400 text-black shadow-xs'
                  : 'bg-white/5 hover:bg-white/10 border-white/10 text-white'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>
                {masteredIds.includes(currentCard.id) ? 'Mastered ✓' : 'I Know This'}
              </span>
            </button>

            <button
              type="button"
              disabled={flashcardIndex === essentials.length - 1}
              onClick={() => {
                setFlashcardIndex((prev) => Math.min(essentials.length - 1, prev + 1));
                setIsFlipped(false);
              }}
              className="px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-medium flex items-center space-x-1 transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* TAB 3: QUIZ / GAP RECALL MODE */}
      {activeTab === 'quiz' && (
        <div className="space-y-6">
          <div className="p-3.5 bg-emerald-950/20 border border-emerald-500/20 rounded-xl text-xs text-emerald-300">
            <strong>Active Recall Drill:</strong> Select the correct doctrinal phrases to complete the answer accurately.
          </div>

          {essentials.map((item, idx) => {
            const gap = item.gapVersion;
            if (!gap) return null;
            const selected = quizAnswers[item.id] || [];
            const isChecked = quizChecked[item.id];
            const isCorrect =
              gap.missingWords.length === selected.length &&
              gap.missingWords.every((w) => selected.includes(w));

            return (
              <div
                key={item.id}
                className="bg-[#141414] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-medium text-white text-base">
                    <span className="text-emerald-400 font-bold mr-2">#{idx + 1}</span>
                    {item.question}
                  </h4>
                  {isChecked && isCorrect && (
                    <span className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold px-2.5 py-0.5 rounded-full flex items-center space-x-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Correct</span>
                    </span>
                  )}
                </div>

                <div className="font-serif text-slate-200 text-base leading-relaxed bg-[#181818] p-4 rounded-xl border border-white/5">
                  {gap.textWithBlanks.split(/(\[[^\]]+\])/g).map((part, pIdx) => {
                    if (part.startsWith('[') && part.endsWith(']')) {
                      const expectedWord = part.slice(1, -1);
                      const hasSelected = selected.includes(expectedWord);
                      return (
                        <span
                          key={pIdx}
                          className={`inline-block mx-1 px-2.5 py-0.5 rounded-lg font-sans text-sm font-medium border ${
                            isChecked
                              ? hasSelected
                                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300'
                                : 'bg-rose-500/20 border-rose-500 text-rose-300'
                              : hasSelected
                              ? 'bg-emerald-500 text-black font-semibold border-emerald-400'
                              : 'bg-white/5 border-dashed border-white/20 text-slate-500'
                          }`}
                        >
                          {hasSelected ? expectedWord : '[ ________ ]'}
                        </span>
                      );
                    }
                    return <span key={pIdx}>{part}</span>;
                  })}
                </div>

                {/* Options */}
                <div className="space-y-2">
                  <div className="text-xs text-slate-400 font-medium">
                    Tap words to fill into the answer blanks:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {gap.options.map((opt) => {
                      const isSelected = selected.includes(opt);
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleQuizSelectOption(item.id, opt)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                            isSelected
                              ? 'bg-emerald-500 border-emerald-400 text-black font-bold'
                              : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => checkQuizAnswer(item)}
                    disabled={selected.length === 0}
                    className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-black text-xs font-bold rounded-lg transition-colors"
                  >
                    Check Recall
                  </button>

                  {isChecked && !isCorrect && (
                    <span className="text-xs text-rose-400 font-medium">
                      Answer incomplete or inaccurate. Try selecting the exact terms.
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
