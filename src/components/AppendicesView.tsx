import React, { useState } from 'react';
import {
  FileText,
  ShieldCheck,
  Heart,
  CheckCircle2,
  HelpCircle,
  Compass,
  Scroll,
  BookOpen,
  Send,
  AlertTriangle,
  Flame,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Search,
  Filter,
} from 'lucide-react';
import {
  APPENDIX_A_CHECKS,
  APPENDIX_B_EXAM,
  APPENDIX_B_STEPS,
  APPENDIX_C_RITE,
  APPENDIX_E_QUESTIONS,
  APPENDIX_F_AREAS,
  APPENDIX_G_RULES,
} from '../data/appendices';
import { useProgress } from '../context/ProgressContext';

interface Props {
  initialTab?: string;
}

export const AppendicesView: React.FC<Props> = ({ initialTab = 'A' }) => {
  const [currentTab, setCurrentTab] = useState<string>(initialTab);
  const {
    state,
    updateAppendixACheck,
    toggleExamCheck,
    updateExamNote,
    clearExamNotes,
    updateReadinessCheck,
    updateRuleHabit,
  } = useProgress();

  // Search for Appendix E
  const [searchE, setSearchE] = useState('');
  const [categoryE, setCategoryE] = useState<string>('All');
  const [expandedQuestions, setExpandedQuestions] = useState<Record<number, boolean>>({});

  // Notes saved indicator
  const [savedToast, setSavedToast] = useState(false);

  const toggleQuestionExpanded = (id: number) => {
    setExpandedQuestions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredE = APPENDIX_E_QUESTIONS.filter((item) => {
    if (categoryE !== 'All' && item.category !== categoryE) return false;
    if (!searchE) return true;
    const term = searchE.toLowerCase();
    return (
      item.question.toLowerCase().includes(term) ||
      item.answer.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Tab Navigation */}
      <div className="bg-[#121212] border border-white/5 rounded-2xl p-1.5 shadow-xs flex flex-wrap gap-1.5">
        {[
          { id: 'A', label: 'App A: Pastoral Check' },
          { id: 'B', label: 'App B: First Confession' },
          { id: 'C', label: 'App C: Rite of Reception' },
          { id: 'E', label: 'App E: Common Questions' },
          { id: 'F', label: 'App F: Readiness Conversation' },
          { id: 'G', label: 'App G: Rule of Life' },
          { id: 'H', label: 'App H: Sources & Authority' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCurrentTab(tab.id)}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all ${
              currentTab === tab.id
                ? 'bg-emerald-500 text-black font-bold shadow-xs'
                : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* APPENDIX A: BAPTISM AND PASTORAL CHECK */}
      {currentTab === 'A' && (
        <div className="space-y-6">
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-4 shadow-xs">
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold tracking-wider uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>APPENDIX A</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
              Before You Begin: Baptism and Pastoral Check
            </h2>
            <p className="text-slate-400 text-sm">
              "Do this early. It prevents pastoral or canonical questions appearing only days before reception."
            </p>
            <div className="p-3.5 bg-emerald-950/20 border border-emerald-500/20 rounded-xl text-xs text-emerald-300 font-medium">
              <strong>NOT A TEST:</strong> These questions are not designed to catch you out. They help the priest identify the correct route and protect the sacraments from avoidable confusion.
            </div>
          </div>

          <div className="space-y-4">
            {APPENDIX_A_CHECKS.map((item) => {
              const checkData = state.appendixAChecks[item.id] || {
                id: item.id,
                area: item.id,
                isDiscussedWithPriest: false,
                notes: '',
              };

              return (
                <div
                  key={item.id}
                  className="bg-[#141414] border border-white/5 rounded-2xl p-5 space-y-3 shadow-xs"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/5 pb-2">
                    <h3 className="font-semibold text-white text-base">
                      {item.check}
                    </h3>
                    <label className="flex items-center space-x-2 text-xs font-medium text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checkData.isDiscussedWithPriest}
                        onChange={(e) =>
                          updateAppendixACheck(item.id, e.target.checked, checkData.notes)
                        }
                        className="rounded border-white/20 bg-white/5 text-emerald-500 focus:ring-emerald-500 w-4 h-4"
                      />
                      <span>Clarified with Priest / Sponsor</span>
                    </label>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed font-serif">
                    {item.whatToEstablish}
                  </p>

                  <div className="pt-2">
                    <input
                      type="text"
                      placeholder="Personal details or notes for priest (e.g. date, location, parish)..."
                      value={checkData.notes}
                      onChange={(e) =>
                        updateAppendixACheck(item.id, checkData.isDiscussedWithPriest, e.target.value)
                      }
                      className="w-full bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#141414] border border-emerald-500/20 rounded-2xl p-5 text-slate-300 text-xs leading-relaxed">
            <strong className="text-emerald-400">VALID BAPTISM:</strong> If Baptism is clearly valid, it must not be repeated. If there is a genuine doubt, the priest investigates it according to the Church’s law and liturgical books; the candidate should not try to solve the question alone.
          </div>
        </div>
      )}

      {/* APPENDIX B: FIRST CONFESSION PREPARATION */}
      {currentTab === 'B' && (
        <div className="space-y-6">
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-4 shadow-xs">
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold tracking-wider uppercase">
              <Heart className="w-4 h-4" />
              <span>APPENDIX B</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
              Preparing for Your First Confession as a Catholic Candidate
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Candidates for reception are normally prepared for the Sacrament of Penance before reception. This is possible precisely because you are already baptised. The aim is not to make you anxious about the past but to meet Christ’s mercy sacramentally and approach Confirmation and the Eucharist in a state of grace.
            </p>
          </div>

          {/* Peaceful Preparation Guidance */}
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 space-y-3 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
              A Peaceful Preparation
            </h3>
            <ul className="space-y-2 text-sm text-slate-300 list-disc list-inside font-serif">
              <li>Ask the Holy Spirit for honesty, light and trust in God’s mercy.</li>
              <li>Consider your life since Baptism. Pay particular attention to serious sins you freely chose with sufficient knowledge.</li>
              <li>Do not invent certainty where memory is unclear. Confess what you honestly remember.</li>
              <li>For mortal sins, confess their kind and approximate number as far as reasonably possible. Venial sins may and should also be confessed.</li>
              <li>Tell the priest at the beginning: <em className="text-emerald-300">“I am preparing to be received into full communion, and this is my first Catholic Confession.”</em> He will guide you.</li>
              <li>Make a sincere act of contrition and a real purpose of amendment. A purpose of amendment is a genuine intention to change with God’s help, not a prediction that you will never fail again.</li>
            </ul>
            <div className="p-3.5 bg-emerald-950/20 border border-emerald-500/20 rounded-xl text-xs text-emerald-300 mt-3 font-medium">
              <strong>BE AT PEACE:</strong> The sacrament is a meeting with the mercy of Christ, not an oral examination. The priest may ask a brief question to understand what you mean, but Confession is not counselling and you do not need to tell unnecessary details.
            </div>
          </div>

          {/* Examination of Conscience */}
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/5 pb-3">
              <div>
                <h3 className="text-lg font-serif font-bold text-white">
                  A Simple Examination of Conscience
                </h3>
                <p className="text-xs text-slate-400">
                  Reflect privately before Christ. You can check off items you have prayerfully reviewed.
                </p>
              </div>
              <button
                type="button"
                onClick={clearExamNotes}
                className="text-xs text-slate-400 hover:text-white underline"
              >
                Clear all reflections
              </button>
            </div>

            <div className="space-y-4">
              {APPENDIX_B_EXAM.map((exam) => {
                const isChecked = !!state.examOfConscienceChecks[exam.id];
                const note = state.examOfConscienceNotes[exam.id] || '';

                return (
                  <div
                    key={exam.id}
                    className={`border rounded-2xl p-4 md:p-5 transition-all ${
                      isChecked ? 'bg-emerald-950/10 border-emerald-500/30' : 'bg-[#181818] border-white/5'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleExamCheck(exam.id)}
                        className="rounded border-white/20 bg-white/5 text-emerald-500 focus:ring-emerald-500 w-4 h-4 mt-1 flex-shrink-0"
                      />
                      <div className="space-y-2 flex-1">
                        <div className="font-semibold text-white text-sm">
                          {exam.title}
                        </div>
                        <p className="font-serif text-slate-300 text-sm leading-relaxed">
                          {exam.question}
                        </p>
                        <input
                          type="text"
                          placeholder="Private reflection note for yourself (optional)..."
                          value={note}
                          onChange={(e) => updateExamNote(exam.id, e.target.value)}
                          className="w-full bg-[#121212] border border-white/10 rounded-xl px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* What Happens in Confession */}
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-5 shadow-xs">
            <h3 className="text-lg font-serif font-bold text-white">
              What Happens in Confession (Step by Step)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {APPENDIX_B_STEPS.map((step) => (
                <div
                  key={step.step}
                  className="bg-[#181818] border border-white/5 rounded-2xl p-4 space-y-2.5"
                >
                  <div className="flex items-center space-x-2">
                    <span className="w-6 h-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-xs flex items-center justify-center">
                      {step.step}
                    </span>
                    <span className="font-semibold text-white text-sm">
                      {step.title}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-serif">
                    {step.description}
                  </p>
                  {step.detailText && (
                    <div className="p-2.5 bg-[#121212] border border-white/5 rounded-xl text-xs font-serif text-emerald-300 italic mt-2">
                      {step.detailText}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="p-4 bg-[#181818] text-slate-200 rounded-xl border border-white/5 text-xs space-y-1">
              <strong className="text-emerald-400">THE SEAL:</strong> The sacramental seal is absolute. A priest may never disclose what you confess in the sacrament.
            </div>

            <div className="p-4 bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 rounded-xl text-xs leading-relaxed">
              <strong>AFTER CONFESSION:</strong> Do not keep reopening sins that were honestly confessed and absolved because you later remember an insignificant detail. If you later remember a mortal sin that you genuinely forgot, mention it at your next Confession without panic.
            </div>
          </div>
        </div>
      )}

      {/* APPENDIX C: THE RITE OF RECEPTION STEP BY STEP */}
      {currentTab === 'C' && (
        <div className="space-y-6">
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-4 shadow-xs">
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold tracking-wider uppercase">
              <Scroll className="w-4 h-4" />
              <span>APPENDIX C</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
              The Rite of Reception: Step by Step
            </h2>
            <p className="text-slate-400 text-sm">
              "This is a guide, not a script. The approved liturgical book and the priest govern the actual celebration."
            </p>
          </div>

          <div className="space-y-3">
            {APPENDIX_C_RITE.map((rite, idx) => {
              const isProfession = rite.part.includes('Profession');

              return (
                <div
                  key={idx}
                  className={`border rounded-2xl p-5 shadow-xs ${
                    isProfession
                      ? 'bg-emerald-950/10 border-emerald-500/40 ring-1 ring-emerald-500/30'
                      : 'bg-[#141414] border-white/5'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <span className="w-7 h-7 rounded-lg bg-emerald-500 text-black font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <div className="space-y-2 flex-1">
                      <h3 className="font-semibold text-white text-base">
                        {rite.part}
                      </h3>
                      <p className="font-serif text-slate-300 text-sm md:text-base leading-relaxed">
                        {rite.whatItMeans}
                      </p>

                      {isProfession && (
                        <div className="p-4 bg-[#181818] border border-emerald-500/30 rounded-xl font-serif text-lg text-emerald-300 font-semibold shadow-xs">
                          “I believe and profess all that the holy Catholic Church believes, teaches, and proclaims to be revealed by God.”
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="bg-[#141414] border border-white/5 rounded-2xl p-5 text-xs text-slate-400 leading-relaxed">
            <strong className="text-slate-300">EASTER OR ANOTHER SUITABLE TIME:</strong> Reception may be celebrated at the Easter Vigil when pastorally appropriate, but already baptised candidates are not to be treated as though they were catechumens. The form and timing should respect the person’s previous Christian life, readiness, family circumstances and local diocesan practice.
          </div>
        </div>
      )}

      {/* APPENDIX E: COMMON QUESTIONS FROM OTHER TRADITIONS */}
      {currentTab === 'E' && (
        <div className="space-y-6">
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-4 shadow-xs">
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold tracking-wider uppercase">
              <HelpCircle className="w-4 h-4" />
              <span>APPENDIX E</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
              Common Questions from Other Christian Traditions
            </h2>
            <p className="text-slate-400 text-sm">
              Explore 14 clear Catholic answers to common ecumenical questions about authority, scripture, sacraments, saints, and grace.
            </p>

            {/* Filter controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5">
              <div className="flex flex-wrap items-center gap-1.5">
                {['All', 'Ecumenism', 'Scripture & Authority', 'Sacraments & Mass', 'Saints & Prayer', 'Morality & Grace'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryE(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      categoryE === cat
                        ? 'bg-emerald-500 text-black font-bold'
                        : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search questions..."
                  value={searchE}
                  onChange={(e) => setSearchE(e.target.value)}
                  className="pl-8 pr-3 py-1.5 text-xs bg-[#181818] border border-white/10 text-slate-200 placeholder-slate-500 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-500 w-48"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {filteredE.map((item) => {
              const isExpanded = expandedQuestions[item.id] !== false;

              return (
                <div
                  key={item.id}
                  className="bg-[#141414] border border-white/5 rounded-2xl p-5 space-y-3 shadow-xs"
                >
                  <div
                    onClick={() => toggleQuestionExpanded(item.id)}
                    className="flex items-start justify-between gap-3 cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                        {item.category}
                      </span>
                      <h3 className="font-semibold text-white text-base">
                        {item.question}
                      </h3>
                    </div>
                    <button type="button" className="text-slate-500 hover:text-slate-300 p-1">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  {isExpanded && (
                    <p className="font-serif text-slate-300 text-base leading-relaxed pl-3 border-l-2 border-emerald-500 pt-1">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* APPENDIX F: READINESS CONVERSATION */}
      {currentTab === 'F' && (
        <div className="space-y-6">
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-4 shadow-xs">
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold tracking-wider uppercase">
              <Compass className="w-4 h-4" />
              <span>APPENDIX F</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
              Readiness Conversation
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              "This is not a pass/fail examination. It is a pastoral conversation about whether you can make the profession of faith freely, honestly and fruitfully."
            </p>
          </div>

          <div className="space-y-4">
            {APPENDIX_F_AREAS.map((fItem) => {
              const checkData = state.readinessSelfChecks[fItem.id] || {
                confident: false,
                questionsToAsk: '',
              };

              return (
                <div
                  key={fItem.id}
                  className="bg-[#141414] border border-white/5 rounded-2xl p-5 space-y-4 shadow-xs"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h3 className="font-bold text-white text-base">
                      {fItem.area}
                    </h3>
                    <label className="flex items-center space-x-2 text-xs font-medium text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checkData.confident}
                        onChange={(e) =>
                          updateReadinessCheck(fItem.id, e.target.checked, checkData.questionsToAsk)
                        }
                        className="rounded border-white/20 bg-white/5 text-emerald-500 focus:ring-emerald-500 w-4 h-4"
                      />
                      <span>I feel peaceful & ready</span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="bg-[#181818] border border-white/5 rounded-xl p-3.5 space-y-1.5">
                      <div className="font-semibold text-emerald-400 uppercase tracking-wider text-[10px]">
                        Readiness looks like:
                      </div>
                      <div className="text-slate-200 leading-relaxed font-serif text-sm">
                        {fItem.readinessLooksLike}
                      </div>
                    </div>

                    <div className="bg-[#181818] border border-white/5 rounded-xl p-3.5 space-y-1.5">
                      <div className="font-semibold text-slate-500 uppercase tracking-wider text-[10px]">
                        Do not require:
                      </div>
                      <div className="text-slate-400 leading-relaxed font-serif text-sm italic">
                        {fItem.doNotRequire}
                      </div>
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      placeholder="Any question or reservation to bring openly to the priest..."
                      value={checkData.questionsToAsk}
                      onChange={(e) =>
                        updateReadinessCheck(fItem.id, checkData.confident, e.target.value)
                      }
                      className="w-full bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-5 bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 rounded-2xl text-xs leading-relaxed">
            <strong>IF YOU CANNOT YET PROFESS SOMETHING:</strong> Do not conceal the difficulty and do not force a deadline. Name the teaching clearly, ask what the Church actually means, and continue the conversation. Honest delay is better than a profession made with a private reservation you know you cannot accept.
          </div>
        </div>
      )}

      {/* APPENDIX G: A SIMPLE RULE OF CATHOLIC LIFE */}
      {currentTab === 'G' && (
        <div className="space-y-6">
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-4 shadow-xs">
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold tracking-wider uppercase">
              <Flame className="w-4 h-4" />
              <span>APPENDIX G</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
              A Simple Rule of Catholic Life
            </h2>
            <p className="text-slate-400 text-sm">
              "Begin small. The purpose is steady discipleship, not a burdensome private programme."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {APPENDIX_G_RULES.map((rule) => {
              const isCommitted = !!state.ruleOfLifeHabits[rule.id]?.committed;

              return (
                <div
                  key={rule.id}
                  className={`border rounded-2xl p-4 md:p-5 transition-all shadow-xs flex flex-col justify-between ${
                    isCommitted ? 'bg-emerald-950/10 border-emerald-500/30' : 'bg-[#141414] border-white/5'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                        {rule.rhythm}
                      </span>
                    </div>
                    <p className="font-serif text-slate-300 text-sm leading-relaxed">
                      {rule.practice}
                    </p>
                  </div>

                  <div className="pt-3 mt-3 border-t border-white/5 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => updateRuleHabit(rule.id, !isCommitted)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition-colors flex items-center space-x-1.5 ${
                        isCommitted
                          ? 'bg-emerald-500 border-emerald-400 text-black font-bold'
                          : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isCommitted ? 'Committed Habit' : 'Adopt Habit'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* A Prayer After Reception */}
          <div className="bg-[#141414] border border-white/5 text-slate-200 rounded-2xl p-6 md:p-8 space-y-3 shadow-xs">
            <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
              A PRAYER AFTER RECEPTION
            </span>
            <p className="font-serif text-lg leading-relaxed text-slate-100 italic">
              "Lord Jesus Christ, thank you for leading me into the full communion of your Church. Keep me faithful in the Eucharist, humble in Confession, attentive to your Word, obedient in faith and generous in charity. Make my life a witness to the unity and holiness you desire for all your people. Amen."
            </p>
          </div>
        </div>
      )}

      {/* APPENDIX H: SOURCES AND PARISH AUTHORITY */}
      {currentTab === 'H' && (
        <div className="space-y-6">
          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-4 shadow-xs">
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold tracking-wider uppercase">
              <BookOpen className="w-4 h-4" />
              <span>APPENDIX H</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-white">
              Sources and Parish Authority
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              This parish booklet is a concise doctrinal and pastoral guide. It does not replace the approved liturgical books, canon law, diocesan norms or the pastoral judgement of the priest.
            </p>
          </div>

          <div className="bg-[#141414] border border-white/5 rounded-2xl p-6 md:p-8 space-y-4 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Primary Sources
            </h3>
            <ul className="space-y-3 text-sm text-slate-300 font-serif leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-white">Sacred Scripture:</strong> Matthew 16:13-20; Matthew 28:18-20; John 6; John 17; John 20:19-23; Acts 2:42; Romans 6; 1 Corinthians 10-11; Ephesians 4; 2 Thessalonians 2:15; 1 Timothy 3:15.
              </li>
              <li>
                <strong className="text-white">Catechism of the Catholic Church:</strong> nos. 74-141 (Revelation, Scripture and Tradition); 422-682 (Christ); 683-1065 (Holy Spirit, Church, Mary and last things); 1076-1690 (sacramental life); 1691-2557 (moral life and prayer).
              </li>
              <li>
                <strong className="text-white">Code of Canon Law:</strong> canons 204-205 (full communion); 842-845 (sacraments and Baptism); 879-896 (Confirmation); and other canons applicable to the individual candidate’s circumstances.
              </li>
              <li>
                <strong className="text-white">Rite of Christian Initiation of Adults / Rite of Reception:</strong> into the Full Communion of the Catholic Church, including the provisions for already baptised candidates and the approved texts in force in England and Wales.
              </li>
              <li>
                <strong className="text-white">Second Vatican Council:</strong> Lumen gentium, Unitatis redintegratio, Dei Verbum and Orientalium Ecclesiarum.
              </li>
              <li>
                <strong className="text-white">Historical Catechetical Reference:</strong> Rev. Joseph Deharbe, S.J., Full Catechism of the Catholic Religion (read in continuity with the Church’s living Magisterium).
              </li>
            </ul>
          </div>

          <div className="bg-[#141414] border border-white/5 rounded-2xl p-5 space-y-2 text-xs text-slate-300 leading-relaxed">
            <strong className="text-emerald-400 font-semibold uppercase tracking-wider">
              SPECIAL NOTE FOR EASTERN CHRISTIANS:
            </strong>
            <p>
              A baptised Christian from an Eastern Church must not simply be treated as a Western Protestant candidate. The Catholic Church respects valid Eastern sacraments and the person’s proper Eastern ecclesial heritage. The priest should establish the correct Church sui iuris and reception procedure with diocesan or competent Eastern Catholic guidance before the rite is arranged.
            </p>
          </div>

          <div className="bg-emerald-950/20 border border-emerald-500/20 rounded-2xl p-5 space-y-2 text-xs text-emerald-300 leading-relaxed">
            <strong className="font-semibold uppercase tracking-wider">
              PASTORAL STANDARD:
            </strong>
            <p>
              The candidate should be able to make the Catholic profession of faith freely and sincerely, approach the sacraments with proper disposition, and begin ordinary Catholic life. Readiness is not perfect memory, a polished testimony or the elimination of every future question.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
