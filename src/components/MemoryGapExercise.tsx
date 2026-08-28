import React, { useState, useEffect } from 'react';
import { CheckCircle2, RotateCcw, HelpCircle, Sparkles, AlertCircle } from 'lucide-react';
import { MemoryGapItem } from '../types';

interface Props {
  gapItem: MemoryGapItem;
  onMastered?: () => void;
  isAlreadyMastered?: boolean;
}

export const MemoryGapExercise: React.FC<Props> = ({
  gapItem,
  onMastered,
  isAlreadyMastered = false,
}) => {
  // Store user selections for each gap index
  const [selectedWords, setSelectedWords] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(isAlreadyMastered);
  const [showHintIndex, setShowHintIndex] = useState<number | null>(null);
  const [isAllCorrect, setIsAllCorrect] = useState(isAlreadyMastered);

  useEffect(() => {
    if (isAlreadyMastered) {
      const initial: Record<number, string> = {};
      gapItem.gaps.forEach((g) => {
        initial[g.index] = g.word;
      });
      setSelectedWords(initial);
      setShowResults(true);
      setIsAllCorrect(true);
    }
  }, [isAlreadyMastered, gapItem]);

  const handleSelectOption = (gapIndex: number, option: string) => {
    setSelectedWords((prev) => ({
      ...prev,
      [gapIndex]: option,
    }));
    setShowResults(false);
  };

  const handleCheckAnswers = () => {
    setShowResults(true);
    const allCorrect = gapItem.gaps.every(
      (g) => selectedWords[g.index]?.trim().toLowerCase() === g.word.toLowerCase()
    );
    setIsAllCorrect(allCorrect);
    if (allCorrect && onMastered) {
      onMastered();
    }
  };

  const handleReset = () => {
    setSelectedWords({});
    setShowResults(false);
    setIsAllCorrect(false);
    setShowHintIndex(null);
  };

  // Parse sentence to render gaps
  // The format contains [word] which represents gap 0, 1, etc.
  const renderSentenceWithGaps = () => {
    const parts = gapItem.sentenceWithBlanks.split(/(\[[^\]]+\])/g);
    let gapCounter = 0;

    return (
      <p className="font-serif text-lg leading-relaxed text-slate-200">
        {parts.map((part, i) => {
          if (part.startsWith('[') && part.endsWith(']')) {
            const currentGapIndex = gapCounter++;
            const gapDef = gapItem.gaps.find((g) => g.index === currentGapIndex) || {
              index: currentGapIndex,
              word: part.slice(1, -1),
              options: [part.slice(1, -1)],
            };
            const currentVal = selectedWords[currentGapIndex];
            const isCorrect =
              showResults &&
              currentVal?.trim().toLowerCase() === gapDef.word.toLowerCase();
            const isWrong = showResults && currentVal && !isCorrect;

            return (
              <span key={i} className="inline-block mx-1.5 align-baseline">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-md text-base font-sans font-medium border transition-all duration-200 ${
                    !currentVal
                      ? 'bg-white/5 border-dashed border-white/20 text-slate-400'
                      : isCorrect
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 ring-2 ring-emerald-500/30'
                      : isWrong
                      ? 'bg-rose-500/20 border-rose-500 text-rose-300 ring-2 ring-rose-500/30'
                      : 'bg-white/10 border-white/20 text-white shadow-xs'
                  }`}
                >
                  {currentVal ? (
                    <span>{currentVal}</span>
                  ) : (
                    <span className="text-slate-500 italic text-sm">
                      [ Select gap #{currentGapIndex + 1} ]
                    </span>
                  )}
                  {showResults && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 ml-1.5 text-emerald-400 inline" />
                  )}
                  {showResults && isWrong && (
                    <AlertCircle className="w-4 h-4 ml-1.5 text-rose-400 inline" />
                  )}
                </span>
              </span>
            );
          }
          return <span key={i}>{part}</span>;
        })}
      </p>
    );
  };

  return (
    <div className="bg-[#141414] border border-white/5 rounded-2xl p-5 md:p-6 space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5 mr-1" />
            Memory Gap Exercise
          </span>
          <span className="text-xs text-slate-400">Test your doctrinal recall</span>
        </div>
        {isAllCorrect && (
          <span className="inline-flex items-center text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
            Recalled Accurately
          </span>
        )}
      </div>

      {/* The Sentence with interactive blanks */}
      <div className="p-5 bg-[#181818] rounded-xl border border-white/5 shadow-xs">
        {renderSentenceWithGaps()}
      </div>

      {/* Word Options per Gap */}
      <div className="space-y-3 pt-2">
        <div className="text-[10px] uppercase tracking-[0.2em] font-semibold text-slate-500">
          Choose the exact terms to complete the doctrine:
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {gapItem.gaps.map((gap, gIdx) => (
            <div
              key={gap.index}
              className="bg-[#181818] border border-white/5 rounded-xl p-3.5 space-y-2.5"
            >
              <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                <span className="font-semibold text-slate-300">Gap #{gIdx + 1}</span>
                {gap.hint && (
                  <button
                    type="button"
                    onClick={() =>
                      setShowHintIndex(showHintIndex === gap.index ? null : gap.index)
                    }
                    className="text-emerald-400 hover:text-emerald-300 flex items-center space-x-1 underline decoration-dotted"
                  >
                    <HelpCircle className="w-3 h-3" />
                    <span>{showHintIndex === gap.index ? 'Hide hint' : 'Hint'}</span>
                  </button>
                )}
              </div>

              {showHintIndex === gap.index && gap.hint && (
                <div className="text-xs bg-emerald-950/30 border border-emerald-500/20 text-emerald-300 rounded-lg p-2.5 italic">
                  Hint: {gap.hint}
                </div>
              )}

              <div className="flex flex-wrap gap-1.5">
                {gap.options.map((opt) => {
                  const isSelected = selectedWords[gap.index] === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleSelectOption(gap.index, opt)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg border font-medium transition-all ${
                        isSelected
                          ? 'bg-emerald-500 border-emerald-400 text-black font-bold shadow-xs'
                          : 'bg-white/5 hover:bg-white/10 border-white/10 text-slate-300'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Actions and Feedback */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5">
        <div className="flex items-center space-x-2">
          <button
            type="button"
            onClick={handleCheckAnswers}
            disabled={Object.keys(selectedWords).length < gapItem.gaps.length}
            className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed text-black text-xs font-bold rounded-lg transition-colors shadow-xs flex items-center space-x-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Verify Doctrine</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-2 text-slate-400 hover:text-white hover:bg-white/5 text-xs font-medium rounded-lg transition-colors flex items-center space-x-1"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>

        {showResults && (
          <div
            className={`text-xs font-medium px-3 py-2 rounded-lg flex items-center space-x-2 ${
              isAllCorrect
                ? 'bg-emerald-950/40 text-emerald-300 border border-emerald-500/30'
                : 'bg-rose-950/40 text-rose-300 border border-rose-500/30'
            }`}
          >
            {isAllCorrect ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Well done! You accurately completed this core truth.</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                <span>Some words do not match the Church’s teaching. Review and try again.</span>
              </>
            )}
          </div>
        )}
      </div>

      {gapItem.explanation && showResults && isAllCorrect && (
        <div className="text-xs text-slate-400 bg-[#101010] p-3 rounded-lg border border-white/5 italic">
          <strong className="text-slate-300">Catechetical Note:</strong> {gapItem.explanation}
        </div>
      )}
    </div>
  );
};
