import React from 'react';
import {
  BookOpen,
  CheckCircle2,
  BrainCircuit,
  ShieldCheck,
  Heart,
  Scroll,
  HelpCircle,
  Compass,
  Flame,
  FileText,
  Sparkles,
  Award,
  ChevronRight,
} from 'lucide-react';
import { CONVERSATIONS_DATA } from '../data/conversations';
import { useProgress } from '../context/ProgressContext';

interface Props {
  activeView: string;
  activeConvId: number;
  onSelectView: (view: string, id?: number) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<Props> = ({
  activeView,
  activeConvId,
  onSelectView,
  isOpen,
  onCloseMobile,
}) => {
  const { state } = useProgress();

  const handleSelect = (view: string, id?: number) => {
    onSelectView(view, id);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-16 bottom-0 left-0 z-40 w-72 md:w-80 bg-[#121212] border-r border-white/5 flex flex-col transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          {/* Main Navigation Item */}
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => handleSelect('intro')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeView === 'intro'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-xs'
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <span>Overview & Pastoral Note</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            </button>

            <button
              type="button"
              onClick={() => handleSelect('recall')}
              className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                activeView === 'recall'
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-xs'
                  : 'bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <BrainCircuit className="w-4 h-4 text-emerald-400" />
                <span>24 Things to Know (Master Drill)</span>
              </div>
              <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            </button>
          </div>

          {/* 12 Conversations */}
          <div className="space-y-1.5">
            <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 px-3 flex items-center justify-between">
              <span>Twelve Conversations</span>
              <span className="text-[9px] text-slate-600 font-mono">12 CHAPTERS</span>
            </div>

            <div className="space-y-0.5">
              {CONVERSATIONS_DATA.map((conv) => {
                const isCurrent =
                  activeView === 'conversation' && activeConvId === conv.number;
                const isCompleted = !!state.conversations[conv.number]?.isRead;

                return (
                  <button
                    key={conv.number}
                    type="button"
                    onClick={() => handleSelect('conversation', conv.number)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-all group ${
                      isCurrent
                        ? 'bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20 shadow-xs'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 min-w-0 pr-2">
                      <span
                        className={`w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center flex-shrink-0 ${
                          isCurrent
                            ? 'bg-emerald-500 text-black'
                            : isCompleted
                            ? 'bg-emerald-500/20 text-emerald-400'
                            : 'bg-white/5 text-slate-400'
                        }`}
                      >
                        {conv.number}
                      </span>
                      <span className="truncate">{conv.title}</span>
                    </div>

                    {isCompleted ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    ) : (
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-700 group-hover:bg-emerald-400 flex-shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Appendices Navigation */}
          <div className="space-y-1.5 pt-3 border-t border-white/5">
            <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 px-3">
              Appendices & Practical Guides
            </div>

            <div className="space-y-0.5">
              {[
                { id: 'A', label: 'App A: Pastoral & Baptism Check', icon: ShieldCheck },
                { id: 'B', label: 'App B: First Confession Guide', icon: Heart },
                { id: 'C', label: 'App C: Rite of Reception Step by Step', icon: Scroll },
                { id: 'E', label: 'App E: Common Questions Explorer', icon: HelpCircle },
                { id: 'F', label: 'App F: Readiness Conversation Matrix', icon: Compass },
                { id: 'G', label: 'App G: Simple Rule of Catholic Life', icon: Flame },
                { id: 'H', label: 'App H: Sources & Parish Authority', icon: BookOpen },
              ].map((app) => {
                const IconComponent = app.icon;
                const isSelected = activeView === 'appendix' && activeConvId === app.id.charCodeAt(0);

                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => handleSelect('appendix', app.id.charCodeAt(0))}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center space-x-2.5 transition-colors ${
                      isSelected
                        ? 'bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    <IconComponent className="w-4 h-4 text-emerald-400/80 flex-shrink-0" />
                    <span className="truncate">{app.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Candidate Status Box */}
        <div className="p-4 border-t border-white/5 bg-[#0F0F0F] text-xs">
          <div className="p-3 bg-emerald-500/5 rounded-xl border border-emerald-500/10 space-y-1">
            <div className="text-[11px] font-semibold text-emerald-400/90 truncate">
              {state.profile.name ? state.profile.name : 'Candidate Formation'}
            </div>
            <div className="text-[10px] text-slate-500 truncate leading-relaxed">
              {state.profile.parishName || "St Mary's | St John Bosco | St Edward's"}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
