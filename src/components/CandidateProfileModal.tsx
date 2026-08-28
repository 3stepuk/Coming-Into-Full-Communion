import React, { useState } from 'react';
import { User, X, Check, Church, Calendar, Award } from 'lucide-react';
import { useProgress } from '../context/ProgressContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const CandidateProfileModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const { state, updateProfile } = useProgress();
  const [formData, setFormData] = useState({
    name: state.profile.name || '',
    baptismTradition: state.profile.baptismTradition || '',
    sponsor: state.profile.sponsor || '',
    receptionDate: state.profile.receptionDate || '',
    parishName: state.profile.parishName || "St Mary's | St John Bosco | St Edward's Parish",
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#141414] border border-white/10 rounded-2xl max-w-lg w-full p-6 md:p-8 space-y-6 shadow-2xl relative animate-in fade-in zoom-in duration-150">
        <div className="flex items-center justify-between border-b border-white/5 pb-3">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-serif font-bold text-white">
              Candidate Preparation Profile
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Candidate Full Name:
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. John Christian"
              className="w-full bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Christian Tradition of Baptism:
            </label>
            <input
              type="text"
              value={formData.baptismTradition}
              onChange={(e) => setFormData({ ...formData, baptismTradition: e.target.value })}
              placeholder="e.g. Anglican / Church of England, Methodist, Baptist, Lutheran..."
              className="w-full bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Catholic Sponsor / Mentor:
              </label>
              <input
                type="text"
                value={formData.sponsor}
                onChange={(e) => setFormData({ ...formData, sponsor: e.target.value })}
                placeholder="e.g. Maria Gonzalez"
                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                Target Reception Date:
              </label>
              <input
                type="text"
                value={formData.receptionDate}
                onChange={(e) => setFormData({ ...formData, receptionDate: e.target.value })}
                placeholder="e.g. Easter Vigil 2026"
                className="w-full bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
              Parish:
            </label>
            <input
              type="text"
              value={formData.parishName}
              onChange={(e) => setFormData({ ...formData, parishName: e.target.value })}
              placeholder="e.g. St Mary's | St John Bosco | St Edward's Parish"
              className="w-full bg-[#181818] border border-white/10 rounded-xl px-3.5 py-2.5 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div className="pt-3 border-t border-white/5 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-xl flex items-center space-x-1.5 shadow-xs transition-colors"
            >
              <Check className="w-4 h-4" />
              <span>Save Profile</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
