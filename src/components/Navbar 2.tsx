import React, { useState } from 'react';
import {
  BookOpen,
  User,
  Printer,
  Sparkles,
  Search,
  Menu,
  X,
  RotateCcw,
  CheckCircle2,
} from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

interface Props {
  onOpenProfile: () => void;
  onOpenPrint: () => void;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
  onSelectView: (view: string, id?: number) => void;
}

export const Navbar: React.FC<Props> = ({
  onOpenProfile,
  onOpenPrint,
  onToggleSidebar,
  isSidebarOpen,
  onSelectView,
}) => {
  const { state, calculateOverallProgress, resetAllProgress } = useProgress();
  const stats = calculateOverallProgress();
  const [showConfirmReset, setShowConfirmReset] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[#161616] text-slate-200 border-b border-white/5 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Mobile Toggle & Brand */}
        <div className="flex items-center space-x-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => onSelectView('intro')}
            className="flex items-center space-x-3 text-left focus:outline-none group"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-black font-bold shadow-xs">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <div className="font-serif font-bold text-sm sm:text-base text-white tracking-wide">
                Coming Into Full Communion
              </div>
              <div className="text-[10px] text-emerald-400/80 font-medium hidden sm:block">
                Catholic Preparation for Baptised Christians
              </div>
            </div>
          </button>
        </div>

        {/* Center/Right: Progress & Actions */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Progress Indicator */}
          <div
            onClick={() => onSelectView('recall')}
            className="hidden md:flex items-center space-x-3 bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-1.5 rounded-xl cursor-pointer transition-colors"
          >
            <div className="text-right">
              <div className="text-[11px] font-bold text-slate-200">
                {stats.overallPercent}% Readiness
              </div>
              <div className="text-[10px] text-slate-400">
                {stats.conversationsReadCount}/12 Chapters
              </div>
            </div>
            <div className="w-20 bg-white/10 h-1.5 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-300"
                style={{ width: `${stats.overallPercent}%` }}
              />
            </div>
          </div>

          {/* Quick Memory Gap Button */}
          <button
            type="button"
            onClick={() => onSelectView('recall')}
            className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 text-emerald-400 text-xs font-semibold transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>24 Truths Drill</span>
          </button>

          {/* Print / Report Button */}
          <button
            type="button"
            onClick={onOpenPrint}
            title="View & Print Candidate Study Report"
            className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg text-xs font-medium flex items-center space-x-1 transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span className="hidden xl:inline">Summary Report</span>
          </button>

          {/* Candidate Profile Button */}
          <button
            type="button"
            onClick={onOpenProfile}
            className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 px-3 py-1.5 rounded-xl text-xs font-medium text-slate-200 transition-colors"
          >
            <User className="w-3.5 h-3.5 text-emerald-400" />
            <span className="max-w-[110px] truncate">
              {state.profile.name || 'Set Candidate'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
