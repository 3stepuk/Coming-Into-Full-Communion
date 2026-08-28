import React, { useState, useMemo } from 'react';
import {
  BrainCircuit,
  Layers,
  Sparkles,
  Search,
  CheckCircle2,
  AlertCircle,
  RotateCw,
  ChevronLeft,
  ChevronRight,
  Filter,
  Award,
  Check,
  RefreshCw,
} from 'lucide-react';
import { APPENDIX_D_THINGS_TO_KNOW, MasterThingToKnow } from '../data/appendices';
import { useProgress } from '../context/ProgressContext';

export const MasterRecallDrill: React.FC = () => {
  const { state, recordThingToKnowResult } = useProgress();
  const [activeMode, setActiveMode] = useState<'gap' | 'flashcards' | 'quiz' | 'browse'>('gap');
  const [searchTerm, setSearchTerm] = useState('');
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);

  // Flashcard State
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Gap State
  const [activeGapId, setActiveGapId] = useState<number>(1);
  const [selectedWords, setSelectedWords] = useState<Record<number, string[]>>({});
  const [gapChecked, setGapChecked] = useState<Record<number, boolean>>({});

  // Quiz State
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCurrentIndex, setQuizCurrentIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  const filteredItems = useMemo(() => {
    return APPENDIX_D_THINGS_TO_KNOW.filter((item) => {
      const isMastered = !!state.thingsToKnowMastery[item.id]?.mastered;
      if (onlyUnmastered && isMastered) return false;
      if (!searchTerm) return true;
      const term = searchTerm.toLowerCase();
      return (
        item.question.toLowerCase().includes(term) ||
        item.answer.toLowerCase().includes(term)
      );
    });
  }, [searchTerm, onlyUnmastered, state.thingsToKnowMastery]);

  const totalMastered = Object.values(state.thingsToKnowMastery).filter(
    (t: { mastered: boolean; lastTested?: string; attempts: number }) => t.mastered
  ).length;
  const masteryPercentage = Math.round((totalMastered / APPENDIX_D_THINGS_TO_KNOW.length) * 100);

  // Current gap item
  const currentGapItem = APPENDIX_D_THINGS_TO_KNOW.find((i) => i.id === activeGapId) || APPENDIX_D_THINGS_TO_KNOW[0];
  const currentCard = filteredItems[cardIndex] || APPENDIX_D_THINGS_TO_KNOW[0];

  const handleToggleWord = (id: number, word: string) => {
    setSelectedWords((prev) => {
      const current = prev[id] || [];
      const updated = current.includes(word)
        ? current.filter((w) => w !== word)
        : [...current, word];
      return { ...prev, [id]: updated };
    });
    setGapChecked((prev) => ({ ...prev, [id]: false }));
  };

  const handleVerifyGap = (item: MasterThingToKnow) => {
    setGapChecked((prev) => ({ ...prev, [item.id]: true }));
    const chosen = selectedWords[item.id] || [];
    const correct = item.gapPrompt.correctWords;
    const isSuccess =
      chosen.length === correct.length &&
      correct.every((w) => chosen.includes(w));

    recordThingToKnowResult(item.id, isSuccess);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-[#161616] text-slate-200 rounded-3xl p-6 md:p-8 border border-white/5 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-semibold tracking-wider uppercase">
              <BrainCircuit className="w-4 h-4" />
              <span>Appendix D: Active Doctrinal Recall</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
              24 Things to Know Clearly
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed font-serif">
              "You do not need a theological examination. You should, however, be able to explain these truths honestly in ordinary words."
            </p>
          </div>

          <div className="bg-[#121212] border border-white/10 p-4 rounded-2xl flex-shrink-0 flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-400">{totalMastered} / 24</div>
              <div className="text-xs text-slate-500">Mastered</div>
            </div>
            <div className="w-px h-10 bg-white/10" />
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{masteryPercentage}%</div>
              <div className="text-xs text-slate-500">Readiness</div>
            </div>
          </div>
        </div>
      </div>

      {/* Mode Switches */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3">
        <div className="flex flex-wrap items-center gap-1.5 bg-[#121212] border border-white/5 p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => setActiveMode('gap')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 ${
              activeMode === 'gap'
                ? 'bg-emerald-500 text-black font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Memory Gap Challenge</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveMode('flashcards');
              setIsFlipped(false);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 ${
              activeMode === 'flashcards'
                ? 'bg-emerald-500 text-black font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Flashcard Mastery</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveMode('quiz');
              setQuizStarted(false);
              setQuizFinished(false);
              setQuizCurrentIndex(0);
              setQuizScore(0);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 ${
              activeMode === 'quiz'
                ? 'bg-emerald-500 text-black font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>Readiness Mock Oral</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('browse')}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center space-x-2 ${
              activeMode === 'browse'
                ? 'bg-emerald-500 text-black font-bold shadow-xs'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Complete 24 Reference</span>
          </button>
        </div>

        {/* Filter controls */}
        {activeMode === 'browse' && (
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search doctrines..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 text-xs bg-[#181818] border border-white/10 text-slate-200 placeholder-slate-500 rounded-xl focus:outline-none focus:ring-1 focus:ring-emerald-500 w-44"
              />
            </div>
            <button
              type="button"
              onClick={() => setOnlyUnmastered(!onlyUnmastered)}
              className={`px-2.5 py-1.5 text-xs font-medium rounded-xl border flex items-center space-x-1 transition-colors ${
                onlyUnmastered
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-[#181818] border-white/10 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Filter className="w-3 h-3" />
              <span>Unmastered Only</span>
            </button>
          </div>
        )}
      </div>

      {/* MODE 1: MEMORY GAP CHALLENGE */}
      {activeMode === 'gap' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Quick picker */}
          <div className="lg:col-span-4 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 px-1">
              Select Question (1-24)
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-4 gap-2">
              {APPENDIX_D_THINGS_TO_KNOW.map((item) => {
                const isMastered = !!state.thingsToKnowMastery[item.id]?.mastered;
                const isSelected = item.id === activeGapId;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveGapId(item.id);
                    }}
                    className={`h-11 rounded-xl text-xs font-bold transition-all relative flex items-center justify-center border ${
                      isSelected
                        ? 'bg-emerald-500 text-black border-emerald-400 shadow-md ring-2 ring-emerald-500/30'
                        : isMastered
                        ? 'bg-emerald-950/20 text-emerald-300 border-emerald-500/30 hover:border-emerald-500/50'
                        : 'bg-[#141414] text-slate-300 border-white/5 hover:border-white/20 hover:bg-[#181818]'
                    }`}
                  >
                    <span>#{item.id}</span>
                    {isMastered && (
                      <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Memory Gap Arena */}
          <div className="lg:col-span-8 space-y-4">
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-7 space-y-5 shadow-xs">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                  Truth #{currentGapItem.id} of 24
                </span>
                {state.thingsToKnowMastery[currentGapItem.id]?.mastered && (
                  <span className="text-xs font-semibold text-emerald-300 bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-1 rounded-full flex items-center space-x-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Mastered</span>
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-xl font-medium text-white font-serif">
                  {currentGapItem.question}
                </h3>
              </div>

              {/* Cloze Box */}
              <div className="bg-[#181818] border border-white/5 rounded-xl p-5 font-serif text-lg leading-relaxed text-slate-200">
                {currentGapItem.gapPrompt.clozeText
                  .split(/(\[[^\]]+\])/g)
                  .map((part, pIdx) => {
                    if (part.startsWith('[') && part.endsWith(']')) {
                      const expectedWord = part.slice(1, -1);
                      const chosen = (selectedWords[currentGapItem.id] || []).includes(
                        expectedWord
                      );
                      const checked = gapChecked[currentGapItem.id];

                      return (
                        <span
                          key={pIdx}
                          className={`inline-block mx-1.5 px-3 py-1 rounded-lg font-sans text-base font-medium border transition-all ${
                            checked
                              ? chosen
                                ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/30'
                                : 'bg-rose-500/20 border-rose-500 text-rose-300 ring-2 ring-rose-500/30'
                              : chosen
                              ? 'bg-white/10 border-white/20 text-white'
                              : 'bg-white/5 border-dashed border-white/20 text-slate-500'
                          }`}
                        >
                          {chosen ? expectedWord : '[ Missing Key Doctrine ]'}
                        </span>
                      );
                    }
                    return <span key={pIdx}>{part}</span>;
                  })}
              </div>

              {/* Word Bank */}
              <div className="space-y-2 pt-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Select the theological words that fill the blanks:
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentGapItem.gapPrompt.wordOptions.map((opt) => {
                    const isSelected = (
                      selectedWords[currentGapItem.id] || []
                    ).includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleToggleWord(currentGapItem.id, opt)}
                        className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-all ${
                          isSelected
                            ? 'bg-emerald-500 border-emerald-400 text-black font-bold shadow-xs'
                            : 'bg-[#181818] hover:bg-white/10 border-white/10 text-slate-300'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/5">
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleVerifyGap(currentGapItem)}
                    className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-bold rounded-xl shadow-xs flex items-center space-x-1.5 transition-colors"
                  >
                    <Check className="w-4 h-4" />
                    <span>Check Truth</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedWords((prev) => ({ ...prev, [currentGapItem.id]: [] }));
                      setGapChecked((prev) => ({ ...prev, [currentGapItem.id]: false }));
                    }}
                    className="px-3 py-2 text-slate-400 hover:text-white hover:bg-white/5 text-sm font-medium rounded-xl flex items-center space-x-1 transition-colors"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    disabled={currentGapItem.id <= 1}
                    onClick={() => setActiveGapId((prev) => Math.max(1, prev - 1))}
                    className="p-2 rounded-xl border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 disabled:opacity-30 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={currentGapItem.id >= 24}
                    onClick={() => setActiveGapId((prev) => Math.min(24, prev + 1))}
                    className="p-2 rounded-xl border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 disabled:opacity-30 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: FLASHCARD DRILL */}
      {activeMode === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>
              Card {cardIndex + 1} of {filteredItems.length}
            </span>
            <span>Tap card to reveal answer</span>
          </div>

          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="min-h-[260px] cursor-pointer bg-[#141414] border border-white/5 hover:border-emerald-500/40 rounded-2xl p-7 md:p-9 shadow-xl flex flex-col justify-between transition-all"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                  {isFlipped ? 'Catholic Explanation' : `Truth #${currentCard.id}`}
                </span>
                <span className="text-xs text-slate-400 flex items-center space-x-1">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>{isFlipped ? 'Show Question' : 'Flip to Reveal'}</span>
                </span>
              </div>

              {!isFlipped ? (
                <div className="py-6">
                  <h3 className="text-2xl font-serif font-medium text-white leading-snug">
                    {currentCard.question}
                  </h3>
                  <p className="text-xs text-slate-500 mt-4 italic">
                    Formulate your answer in ordinary words before checking...
                  </p>
                </div>
              ) : (
                <div className="py-4 space-y-3">
                  <h4 className="text-sm text-slate-400 font-medium">{currentCard.question}</h4>
                  <p className="text-xl font-serif text-slate-100 leading-relaxed pl-3 border-l-2 border-emerald-500">
                    {currentCard.answer}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
              <span>{isFlipped ? 'Evaluate your recall' : 'Active recall practice'}</span>
              {state.thingsToKnowMastery[currentCard.id]?.mastered && (
                <span className="text-emerald-400 font-medium flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Mastered</span>
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={cardIndex === 0}
              onClick={() => {
                setCardIndex((prev) => Math.max(0, prev - 1));
                setIsFlipped(false);
              }}
              className="px-4 py-2 rounded-xl border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 disabled:opacity-30 text-sm font-medium flex items-center space-x-1 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              type="button"
              onClick={() => recordThingToKnowResult(currentCard.id, !state.thingsToKnowMastery[currentCard.id]?.mastered)}
              className={`px-4 py-2 rounded-xl text-sm font-bold border flex items-center space-x-1.5 transition-colors ${
                state.thingsToKnowMastery[currentCard.id]?.mastered
                  ? 'bg-emerald-500 border-emerald-400 text-black'
                  : 'bg-white/10 hover:bg-white/20 border-white/10 text-white'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>
                {state.thingsToKnowMastery[currentCard.id]?.mastered ? 'Mastered ✓' : 'Mark as Mastered'}
              </span>
            </button>

            <button
              type="button"
              disabled={cardIndex === filteredItems.length - 1}
              onClick={() => {
                setCardIndex((prev) => Math.min(filteredItems.length - 1, prev + 1));
                setIsFlipped(false);
              }}
              className="px-4 py-2 rounded-xl border border-white/10 text-slate-300 hover:text-white hover:bg-white/5 disabled:opacity-30 text-sm font-medium flex items-center space-x-1 transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* MODE 3: READINESS MOCK ORAL */}
      {activeMode === 'quiz' && (
        <div className="max-w-2xl mx-auto">
          {!quizStarted && !quizFinished && (
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 text-center space-y-5 shadow-xs">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-serif font-bold text-white">
                  Readiness Self-Assessment
                </h3>
                <p className="text-sm text-slate-400 max-w-md mx-auto">
                  Take a guided walk through 10 randomly selected core truths from Appendix D to test your confidence for the pastoral readiness conversation.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuizStarted(true);
                  setQuizCurrentIndex(0);
                  setQuizScore(0);
                }}
                className="px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-bold rounded-xl transition-colors shadow-xs"
              >
                Begin 10-Question Drill
              </button>
            </div>
          )}

          {quizStarted && !quizFinished && (
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-7 space-y-6 shadow-xs">
              <div className="flex items-center justify-between text-xs text-slate-500 border-b border-white/5 pb-3">
                <span>Question {quizCurrentIndex + 1} of 10</span>
                <span>Self-Assessment</span>
              </div>

              <div className="space-y-4">
                <h3 className="text-xl font-serif font-medium text-white">
                  {APPENDIX_D_THINGS_TO_KNOW[quizCurrentIndex % APPENDIX_D_THINGS_TO_KNOW.length].question}
                </h3>
                <div className="p-4 bg-[#181818] border border-white/5 rounded-xl text-slate-200 font-serif text-base leading-relaxed">
                  {APPENDIX_D_THINGS_TO_KNOW[quizCurrentIndex % APPENDIX_D_THINGS_TO_KNOW.length].answer}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  How confident are you explaining this truth in your own words?
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizScore((prev) => prev + 1);
                      if (quizCurrentIndex >= 9) {
                        setQuizFinished(true);
                        setQuizStarted(false);
                      } else {
                        setQuizCurrentIndex((prev) => prev + 1);
                      }
                    }}
                    className="p-3 bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-500/40 text-emerald-300 rounded-xl text-sm font-semibold transition-colors text-center"
                  >
                    ✓ Confident & Ready
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (quizCurrentIndex >= 9) {
                        setQuizFinished(true);
                        setQuizStarted(false);
                      } else {
                        setQuizCurrentIndex((prev) => prev + 1);
                      }
                    }}
                    className="p-3 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 rounded-xl text-sm font-semibold transition-colors text-center"
                  >
                    Need Review / Questions
                  </button>
                </div>
              </div>
            </div>
          )}

          {quizFinished && (
            <div className="bg-[#141414] border border-white/5 rounded-2xl p-7 text-center space-y-5 shadow-xs">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-serif font-bold text-white">
                  Assessment Complete
                </h3>
                <p className="text-slate-300 text-sm">
                  You felt confident on <strong className="text-emerald-400 font-bold">{quizScore}</strong> out of 10 key truths.
                </p>
              </div>
              <div className="p-4 bg-[#181818] border border-white/5 rounded-xl text-xs text-slate-400 text-left">
                <strong className="text-slate-200">Remember the Pastoral Standard:</strong> Readiness is not an academic exam or perfect memorization; it is the sincere desire to profess the Catholic faith with honest conviction.
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuizFinished(false);
                  setQuizStarted(false);
                }}
                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold rounded-xl transition-colors"
              >
                Restart Drill
              </button>
            </div>
          )}
        </div>
      )}

      {/* MODE 4: COMPLETE 24 REFERENCE BROWSER */}
      {activeMode === 'browse' && (
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const isMastered = !!state.thingsToKnowMastery[item.id]?.mastered;

            return (
              <div
                key={item.id}
                className={`bg-[#141414] border rounded-2xl p-4 md:p-5 transition-all shadow-xs ${
                  isMastered ? 'border-emerald-500/30 bg-emerald-950/10' : 'border-white/5'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-white/5 text-slate-300 text-xs font-bold flex items-center justify-center mt-0.5">
                      #{item.id}
                    </span>
                    <div className="space-y-1.5">
                      <h4 className="font-medium text-white text-base">{item.question}</h4>
                      <p className="font-serif text-slate-300 text-base leading-relaxed pl-2 border-l-2 border-emerald-500">
                        {item.answer}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => recordThingToKnowResult(item.id, !isMastered)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border flex items-center space-x-1.5 transition-colors flex-shrink-0 ${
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
            );
          })}
        </div>
      )}
    </div>
  );
};
