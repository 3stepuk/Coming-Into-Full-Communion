import React from 'react';
import { Printer, X, CheckCircle2, Download, BookOpen, User, Church } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';
import { CONVERSATIONS_DATA } from '../data/conversations';
import { APPENDIX_A_CHECKS, APPENDIX_F_AREAS } from '../data/appendices';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const PrintSummaryModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { state, calculateOverallProgress, exportData } = useProgress();

  if (!isOpen) return null;

  const stats = calculateOverallProgress();

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(exportData());
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `full_communion_progress_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#141414] border border-white/10 rounded-2xl max-w-3xl w-full p-6 md:p-8 space-y-6 shadow-2xl my-8 max-h-[90vh] overflow-y-auto print:bg-white print:border-none print:max-w-none print:p-0 print:m-0 print:text-black">
        <div className="flex items-center justify-between border-b border-white/5 pb-4 print:hidden">
          <div className="flex items-center space-x-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-serif font-bold text-white">
              Candidate Formation & Readiness Report
            </h3>
          </div>
          <div className="flex items-center space-x-2">
            <button
              type="button"
              onClick={handleDownloadJSON}
              className="p-2 text-slate-300 hover:text-white hover:bg-white/5 rounded-xl text-xs font-semibold flex items-center space-x-1 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl text-xs flex items-center space-x-1.5 shadow-xs transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PRINTABLE REPORT CONTENT */}
        <div className="space-y-6 text-slate-200 print:text-black">
          {/* Header */}
          <div className="text-center border-b border-white/10 print:border-black pb-4 space-y-1">
            <h1 className="text-2xl font-serif font-bold tracking-wide uppercase text-white print:text-black">
              Coming Into Full Communion
            </h1>
            <p className="text-xs italic text-slate-400 print:text-neutral-600">
              A Catholic preparation book for baptised Christians — Candidate Report
            </p>
            <p className="text-xs text-emerald-400 print:text-black font-medium">
              {state.profile.parishName || "St Mary's | St John Bosco | St Edward's Parish"}
            </p>
          </div>

          {/* Candidate Info Grid */}
          <div className="grid grid-cols-2 gap-4 bg-[#181818] print:bg-neutral-50 p-4 rounded-xl border border-white/5 print:border-neutral-200 text-xs">
            <div>
              <span className="font-semibold text-slate-500 print:text-neutral-500 block">Candidate Name:</span>
              <span className="font-bold text-sm text-white print:text-black">
                {state.profile.name || 'Not specified'}
              </span>
            </div>
            <div>
              <span className="font-semibold text-slate-500 print:text-neutral-500 block">Christian Tradition of Baptism:</span>
              <span className="font-medium text-slate-200 print:text-neutral-800">
                {state.profile.baptismTradition || 'Not specified'}
              </span>
            </div>
            <div>
              <span className="font-semibold text-slate-500 print:text-neutral-500 block">Catholic Sponsor:</span>
              <span className="font-medium text-slate-200 print:text-neutral-800">
                {state.profile.sponsor || 'Not specified'}
              </span>
            </div>
            <div>
              <span className="font-semibold text-slate-500 print:text-neutral-500 block">Target Reception Date:</span>
              <span className="font-medium text-slate-200 print:text-neutral-800">
                {state.profile.receptionDate || 'Not specified'}
              </span>
            </div>
          </div>

          {/* Formation Progress Summary */}
          <div className="space-y-2 border-b border-white/5 print:border-neutral-200 pb-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-neutral-700">
              Overall Formation Progress: <span className="text-emerald-400 print:text-black">{stats.overallPercent}%</span>
            </h3>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 bg-[#181818] print:bg-neutral-100 rounded-xl border border-white/5 print:border-none">
                <div className="font-bold text-sm text-white print:text-black">
                  {stats.conversationsReadCount} / 12
                </div>
                <div className="text-slate-400 print:text-neutral-600 text-[11px]">Conversations Completed</div>
              </div>
              <div className="p-2.5 bg-[#181818] print:bg-neutral-100 rounded-xl border border-white/5 print:border-none">
                <div className="font-bold text-sm text-white print:text-black">
                  {stats.thingsToKnowMasteredCount} / 24
                </div>
                <div className="text-slate-400 print:text-neutral-600 text-[11px]">Core Truths Mastered</div>
              </div>
              <div className="p-2.5 bg-[#181818] print:bg-neutral-100 rounded-xl border border-white/5 print:border-none">
                <div className="font-bold text-sm text-white print:text-black">
                  {stats.weeklyTasksCount} / 12
                </div>
                <div className="text-slate-400 print:text-neutral-600 text-[11px]">Weekly Action Steps</div>
              </div>
            </div>
          </div>

          {/* Conversations Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-neutral-700">
              Conversations Reflection & Task Log
            </h3>
            <div className="space-y-3">
              {CONVERSATIONS_DATA.map((c) => {
                const p = state.conversations[c.number] || {
                  isRead: false,
                  reflectionNotes: '',
                  weeklyTaskDone: false,
                  weeklyTaskNotes: '',
                  prayerDone: false,
                  memoryGapsMastered: [],
                  qaMastered: [],
                };

                return (
                  <div
                    key={c.number}
                    className="border border-white/5 print:border-neutral-200 bg-[#181818] print:bg-transparent rounded-xl p-3 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white print:text-black">
                        {c.number}. {c.title}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          p.isRead
                            ? 'bg-emerald-500/20 text-emerald-300 print:bg-emerald-100 print:text-emerald-800'
                            : 'bg-white/5 text-slate-400 print:bg-neutral-100 print:text-neutral-600'
                        }`}
                      >
                        {p.isRead ? 'Completed' : 'In Progress'}
                      </span>
                    </div>

                    {p.reflectionNotes && (
                      <div className="text-slate-300 print:text-neutral-800 bg-[#121212] print:bg-neutral-50 p-2 rounded-lg border border-white/5 print:border-neutral-100 italic">
                        <strong className="text-slate-200 print:text-black">Candidate Reflection:</strong> {p.reflectionNotes}
                      </div>
                    )}

                    {p.weeklyTaskNotes && (
                      <div className="text-slate-400 print:text-neutral-700">
                        <strong className="text-slate-300 print:text-black">Weekly Step Note:</strong> {p.weeklyTaskNotes}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Appendix A & F Notes for Priest */}
          <div className="space-y-3 pt-3 border-t border-white/5 print:border-neutral-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 print:text-neutral-700">
              Questions & Readiness Notes for Meeting with Priest
            </h3>
            <div className="space-y-2">
              {APPENDIX_F_AREAS.filter((f) => state.readinessSelfChecks[f.id]?.questionsToAsk).map((f) => (
                <div key={f.id} className="p-2.5 bg-emerald-950/20 print:bg-amber-50 rounded-lg border border-emerald-500/20 print:border-amber-200 text-xs">
                  <span className="font-bold text-emerald-300 print:text-amber-900">{f.area}:</span>{' '}
                  <span className="text-slate-200 print:text-neutral-800">{state.readinessSelfChecks[f.id]?.questionsToAsk}</span>
                </div>
              ))}
              {Object.keys(state.readinessSelfChecks).length === 0 && (
                <p className="text-xs text-slate-500 print:text-neutral-400 italic">
                  No specific questions noted yet. You can add them in Appendix F or the reflection boxes.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
