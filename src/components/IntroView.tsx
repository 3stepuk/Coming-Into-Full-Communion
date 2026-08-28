import React, { useState } from 'react';
import {
  BookOpen,
  User,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  HeartHandshake,
  CheckCircle2,
  Calendar,
  Layers,
} from 'lucide-react';
import { CONVERSATIONS_DATA } from '../data/conversations';
import { useProgress } from '../context/ProgressContext';
import { NOTIFY_URL } from '../config';

interface Props {
  onStartConversation: (convNum: number) => void;
  onOpenProfile: () => void;
  onOpenDrill: () => void;
}

export const IntroView: React.FC<Props> = ({
  onStartConversation,
  onOpenProfile,
  onOpenDrill,
}) => {
  const { state } = useProgress();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notice, setNotice] = useState<string | null>(null);

  const handleBegin = () => {
    if (NOTIFY_URL && (name.trim() || email.trim())) {
      // Optional opt-in notification — only fires if they entered details.
      fetch(NOTIFY_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: 'Started the Coming Into Full Communion course',
          startedAt: new Date().toISOString(),
        }),
      }).catch(() => {
        /* notification is best-effort — never blocks starting */
      });
      setNotice('Thank you — Father John will be notified.');
    }
    onStartConversation(1);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-12">
      {/* Hero Cover Card */}
      <div className="bg-[#161616] text-slate-200 rounded-3xl p-7 md:p-10 border border-white/5 shadow-2xl relative overflow-hidden">
        <div className="space-y-5 max-w-2xl relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold tracking-wider uppercase border border-emerald-500/20">
            <span>Parish Preparation Edition • 2026</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-serif font-bold text-white tracking-tight leading-tight">
            Coming Into Full Communion
          </h1>

          <p className="text-emerald-400/90 font-serif italic text-lg md:text-xl">
            A Catholic preparation book for baptised Christians
          </p>

          <p className="text-slate-300 text-sm md:text-base font-serif italic border-l-2 border-emerald-500 pl-3">
            “One Lord, one faith, one baptism.” (Ephesians 4:5)
          </p>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleBegin}
              className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-bold text-sm rounded-xl transition-all shadow-md flex items-center space-x-2"
            >
              <span>Begin Conversation 1</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenDrill}
              className="px-5 py-3 bg-white/5 hover:bg-white/10 text-slate-200 font-semibold text-sm rounded-xl transition-all border border-white/10 flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>24 Things to Know Drills</span>
            </button>
          </div>

          {/* Optional sign-in so Father John can know who has begun (opt-in only) */}
          <div className="mt-5 space-y-3 max-w-md">
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Optional — tell Father John you've started
            </label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name (optional)"
                className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
              />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email (optional)"
                className="flex-1 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
              />
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              If you'd like Father John to know you're taking the course, enter your
              name and email and he'll be notified when you begin. This is optional —
              if you'd rather not, leave it blank and everything stays private on your
              device.
            </p>
            {notice && <p className="text-xs text-emerald-400 font-medium">{notice}</p>}
          </div>
        </div>
      </div>

      {/* Candidate Registration Summary Box */}
      <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 shadow-xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold">
            Candidate Details
          </div>
          <div className="font-serif text-lg font-bold text-white">
            {state.profile.name || 'Your Name'}
          </div>
          <div className="text-xs text-slate-400">
            <strong className="text-slate-300">Baptism Tradition:</strong> {state.profile.baptismTradition || 'Not set'} • <strong className="text-slate-300">Sponsor / Mentor:</strong> {state.profile.sponsor || 'Not set'}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenProfile}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold rounded-xl transition-colors flex items-center space-x-1.5 self-start sm:self-center"
        >
          <User className="w-3.5 h-3.5 text-emerald-400" />
          <span>{state.profile.isSet ? 'Edit Profile' : 'Set Up Candidate Info'}</span>
        </button>
      </div>

      {/* A NOTE FOR CANDIDATES, SPONSORS AND PARISH MENTORS */}
      <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-6 shadow-xs">
        <div className="space-y-2 border-b border-white/5 pb-4">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            A Note for Candidates, Sponsors and Parish Mentors
          </div>
          <h2 className="text-2xl font-serif font-bold text-white">
            Your Baptism is already real
          </h2>
        </div>

        <div className="space-y-4 text-slate-300 font-serif text-lg leading-relaxed">
          <p>
            This book is for a Christian who has already been validly baptised outside the Catholic Church and now freely seeks reception into its full communion. You are a <strong className="text-white">candidate for reception</strong>, not a catechumen awaiting Baptism. A valid Baptism is never repeated.
          </p>
          <p>
            The Church receives with gratitude the Christian faith, Scripture, prayer, moral formation and witness that you may already have received. Coming into full communion does not mean pretending that God was absent from your earlier Christian life. It means embracing the fullness of Catholic faith and visible communion to which you now believe Christ is calling you.
          </p>
        </div>

        <div className="p-4 bg-amber-950/20 border border-amber-500/30 rounded-xl space-y-1.5 text-xs text-amber-200">
          <div className="font-bold flex items-center space-x-1.5 text-amber-400">
            <ShieldAlert className="w-4 h-4" />
            <span>IMPORTANT PASTORAL NOTE</span>
          </div>
          <p className="leading-relaxed text-amber-200/90">
            If you were baptised in an Orthodox or other Eastern Church, were previously Catholic, are unsure whether your Baptism was valid, or have a previous marriage, tell the priest at the very beginning. These facts can change the proper canonical and sacramental route.
          </p>
        </div>
      </div>

      {/* HOW TO USE THIS BOOK & SIMPLE RULE */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 space-y-4 shadow-xs">
          <h3 className="text-lg font-serif font-bold text-white">
            How to use this book
          </h3>
          <p className="text-slate-300 text-sm font-serif leading-relaxed">
            There are twelve short conversations. Each contains one central truth, concise teaching, one question for honest discussion, five essential questions and answers, a prayer and one practical step. A normal conversation should take about 20-30 minutes.
          </p>
          <p className="text-slate-300 text-sm font-serif leading-relaxed">
            This is a doctrinal spine, not a stopwatch. Readiness matters more than a calendar date. Repeat, combine or expand conversations as needed.
          </p>
        </div>

        <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-6 space-y-4 shadow-xs flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
              SIMPLE RULE
            </span>
            <p className="text-slate-200 font-serif text-base leading-relaxed font-medium">
              Come to Mass. Read the next conversation. Talk honestly. Ask the question you actually have. Pray. Take one concrete step. Let the priest judge readiness and deal with canonical questions.
            </p>
          </div>
          <div className="text-xs text-emerald-400/90 font-medium italic">
            “Bring questions rather than hiding them. Difficulty understanding a teaching is not the same as rejecting it.”
          </div>
        </div>
      </div>

      {/* 12 CONVERSATIONS TABLE OF CONTENTS */}
      <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <h3 className="text-lg font-serif font-bold text-white">
            The Twelve Conversations
          </h3>
          <span className="text-xs text-slate-500 font-medium">
            Tap any chapter to study
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {CONVERSATIONS_DATA.map((c) => {
            const isCompleted = !!state.conversations[c.number]?.isRead;

            return (
              <div
                key={c.number}
                onClick={() => onStartConversation(c.number)}
                className="p-4 rounded-xl border border-white/5 bg-[#161616] hover:border-emerald-500/40 hover:bg-emerald-500/5 cursor-pointer transition-all flex items-start space-x-3 group"
              >
                <span
                  className={`w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5 ${
                    isCompleted
                      ? 'bg-emerald-500 text-black'
                      : 'bg-white/5 text-slate-400 group-hover:bg-emerald-500 group-hover:text-black'
                  }`}
                >
                  {isCompleted ? '✓' : c.number}
                </span>

                <div className="space-y-1 min-w-0 flex-1">
                  <h4 className="font-semibold text-slate-200 text-sm group-hover:text-emerald-300">
                    {c.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-snug line-clamp-2">
                    {c.purpose}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
