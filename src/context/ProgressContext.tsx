import React, { createContext, useContext, useEffect, useState } from 'react';
import { CandidateProfile, ConversationProgress, UserProgressState } from '../types';

const STORAGE_KEY = 'full_communion_progress_v1';

const defaultProfile: CandidateProfile = {
  name: '',
  baptismTradition: '',
  sponsor: '',
  receptionDate: '',
  parishName: "St Mary's | St John Bosco | St Edward's Parish",
  isSet: false,
};

const initialConversationsState: Record<number, ConversationProgress> = {};
for (let i = 1; i <= 12; i++) {
  initialConversationsState[i] = {
    isRead: false,
    reflectionNotes: '',
    weeklyTaskDone: false,
    weeklyTaskNotes: '',
    prayerDone: false,
    memoryGapsMastered: [],
    qaMastered: [],
  };
}

const defaultState: UserProgressState = {
  profile: defaultProfile,
  conversations: initialConversationsState,
  thingsToKnowMastery: {},
  appendixAChecks: {},
  examOfConscienceChecks: {},
  examOfConscienceNotes: {},
  readinessSelfChecks: {},
  ruleOfLifeHabits: {},
  savedBookmarkedQAs: [],
};

interface ProgressContextType {
  state: UserProgressState;
  updateProfile: (profile: Partial<CandidateProfile>) => void;
  markConversationRead: (convNum: number, isRead: boolean) => void;
  saveReflection: (convNum: number, notes: string) => void;
  toggleWeeklyTask: (convNum: number, notes?: string) => void;
  saveWeeklyTaskNotes: (convNum: number, notes: string) => void;
  togglePrayerDone: (convNum: number) => void;
  markMemoryGapMastered: (convNum: number, gapId: string) => void;
  toggleQAMastered: (convNum: number, qaId: number) => void;
  recordThingToKnowResult: (id: number, mastered: boolean) => void;
  updateAppendixACheck: (id: string, isDiscussed: boolean, notes?: string) => void;
  toggleExamCheck: (id: string) => void;
  updateExamNote: (id: string, note: string) => void;
  clearExamNotes: () => void;
  updateReadinessCheck: (id: string, confident: boolean, questionsToAsk: string) => void;
  updateRuleHabit: (id: string, committed: boolean, note?: string) => void;
  toggleBookmarkQA: (id: number) => void;
  calculateOverallProgress: () => {
    conversationsReadCount: number;
    totalConversations: number;
    gapsMasteredCount: number;
    essentialsMasteredCount: number;
    thingsToKnowMasteredCount: number;
    weeklyTasksCount: number;
    overallPercent: number;
  };
  exportData: () => string;
  importData: (jsonStr: string) => boolean;
  resetAllProgress: () => void;
}

const ProgressContext = createContext<ProgressContextType | undefined>(undefined);

export const ProgressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<UserProgressState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...defaultState,
          ...parsed,
          profile: { ...defaultProfile, ...(parsed.profile || {}) },
          conversations: { ...initialConversationsState, ...(parsed.conversations || {}) },
        };
      }
    } catch (e) {
      console.error('Failed to load progress from localStorage', e);
    }
    return defaultState;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save progress to localStorage', e);
    }
  }, [state]);

  const updateProfile = (profileUpdate: Partial<CandidateProfile>) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        ...profileUpdate,
        isSet: true,
      },
    }));
  };

  const markConversationRead = (convNum: number, isRead: boolean) => {
    setState((prev) => {
      const current = prev.conversations[convNum] || {
        isRead: false,
        reflectionNotes: '',
        weeklyTaskDone: false,
        weeklyTaskNotes: '',
        prayerDone: false,
        memoryGapsMastered: [],
        qaMastered: [],
      };
      return {
        ...prev,
        conversations: {
          ...prev.conversations,
          [convNum]: {
            ...current,
            isRead,
            completedAt: isRead ? new Date().toISOString() : undefined,
          },
        },
      };
    });
  };

  const saveReflection = (convNum: number, notes: string) => {
    setState((prev) => {
      const current = prev.conversations[convNum] || {
        isRead: false,
        reflectionNotes: '',
        weeklyTaskDone: false,
        weeklyTaskNotes: '',
        prayerDone: false,
        memoryGapsMastered: [],
        qaMastered: [],
      };
      return {
        ...prev,
        conversations: {
          ...prev.conversations,
          [convNum]: {
            ...current,
            reflectionNotes: notes,
          },
        },
      };
    });
  };

  const toggleWeeklyTask = (convNum: number, notes?: string) => {
    setState((prev) => {
      const current = prev.conversations[convNum] || {
        isRead: false,
        reflectionNotes: '',
        weeklyTaskDone: false,
        weeklyTaskNotes: '',
        prayerDone: false,
        memoryGapsMastered: [],
        qaMastered: [],
      };
      return {
        ...prev,
        conversations: {
          ...prev.conversations,
          [convNum]: {
            ...current,
            weeklyTaskDone: !current.weeklyTaskDone,
            weeklyTaskNotes: notes !== undefined ? notes : current.weeklyTaskNotes,
          },
        },
      };
    });
  };

  const saveWeeklyTaskNotes = (convNum: number, notes: string) => {
    setState((prev) => {
      const current = prev.conversations[convNum] || {
        isRead: false,
        reflectionNotes: '',
        weeklyTaskDone: false,
        weeklyTaskNotes: '',
        prayerDone: false,
        memoryGapsMastered: [],
        qaMastered: [],
      };
      return {
        ...prev,
        conversations: {
          ...prev.conversations,
          [convNum]: {
            ...current,
            weeklyTaskNotes: notes,
          },
        },
      };
    });
  };

  const togglePrayerDone = (convNum: number) => {
    setState((prev) => {
      const current = prev.conversations[convNum] || {
        isRead: false,
        reflectionNotes: '',
        weeklyTaskDone: false,
        weeklyTaskNotes: '',
        prayerDone: false,
        memoryGapsMastered: [],
        qaMastered: [],
      };
      return {
        ...prev,
        conversations: {
          ...prev.conversations,
          [convNum]: {
            ...current,
            prayerDone: !current.prayerDone,
          },
        },
      };
    });
  };

  const markMemoryGapMastered = (convNum: number, gapId: string) => {
    setState((prev) => {
      const current = prev.conversations[convNum] || {
        isRead: false,
        reflectionNotes: '',
        weeklyTaskDone: false,
        weeklyTaskNotes: '',
        prayerDone: false,
        memoryGapsMastered: [],
        qaMastered: [],
      };
      const existing = current.memoryGapsMastered || [];
      if (existing.includes(gapId)) return prev;
      return {
        ...prev,
        conversations: {
          ...prev.conversations,
          [convNum]: {
            ...current,
            memoryGapsMastered: [...existing, gapId],
          },
        },
      };
    });
  };

  const toggleQAMastered = (convNum: number, qaId: number) => {
    setState((prev) => {
      const current = prev.conversations[convNum] || {
        isRead: false,
        reflectionNotes: '',
        weeklyTaskDone: false,
        weeklyTaskNotes: '',
        prayerDone: false,
        memoryGapsMastered: [],
        qaMastered: [],
      };
      const existing = current.qaMastered || [];
      const updated = existing.includes(qaId)
        ? existing.filter((id) => id !== qaId)
        : [...existing, qaId];

      return {
        ...prev,
        conversations: {
          ...prev.conversations,
          [convNum]: {
            ...current,
            qaMastered: updated,
          },
        },
      };
    });
  };

  const recordThingToKnowResult = (id: number, mastered: boolean) => {
    setState((prev) => {
      const prevEntry = prev.thingsToKnowMastery[id] || { mastered: false, attempts: 0 };
      return {
        ...prev,
        thingsToKnowMastery: {
          ...prev.thingsToKnowMastery,
          [id]: {
            mastered,
            attempts: prevEntry.attempts + 1,
            lastTested: new Date().toISOString(),
          },
        },
      };
    });
  };

  const updateAppendixACheck = (id: string, isDiscussed: boolean, notes?: string) => {
    setState((prev) => ({
      ...prev,
      appendixAChecks: {
        ...prev.appendixAChecks,
        [id]: {
          id,
          area: id,
          isDiscussedWithPriest: isDiscussed,
          notes: notes !== undefined ? notes : prev.appendixAChecks[id]?.notes || '',
        },
      },
    }));
  };

  const toggleExamCheck = (id: string) => {
    setState((prev) => ({
      ...prev,
      examOfConscienceChecks: {
        ...prev.examOfConscienceChecks,
        [id]: !prev.examOfConscienceChecks[id],
      },
    }));
  };

  const updateExamNote = (id: string, note: string) => {
    setState((prev) => ({
      ...prev,
      examOfConscienceNotes: {
        ...prev.examOfConscienceNotes,
        [id]: note,
      },
    }));
  };

  const clearExamNotes = () => {
    setState((prev) => ({
      ...prev,
      examOfConscienceChecks: {},
      examOfConscienceNotes: {},
    }));
  };

  const updateReadinessCheck = (id: string, confident: boolean, questionsToAsk: string) => {
    setState((prev) => ({
      ...prev,
      readinessSelfChecks: {
        ...prev.readinessSelfChecks,
        [id]: { confident, questionsToAsk },
      },
    }));
  };

  const updateRuleHabit = (id: string, committed: boolean, note?: string) => {
    setState((prev) => ({
      ...prev,
      ruleOfLifeHabits: {
        ...prev.ruleOfLifeHabits,
        [id]: {
          id,
          rhythm: prev.ruleOfLifeHabits[id]?.rhythm || '',
          practice: prev.ruleOfLifeHabits[id]?.practice || '',
          committed,
          userCommitmentNote: note !== undefined ? note : prev.ruleOfLifeHabits[id]?.userCommitmentNote || '',
        },
      },
    }));
  };

  const toggleBookmarkQA = (id: number) => {
    setState((prev) => {
      const current = prev.savedBookmarkedQAs || [];
      const updated = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      return { ...prev, savedBookmarkedQAs: updated };
    });
  };

  const calculateOverallProgress = () => {
    let readCount = 0;
    let gapsCount = 0;
    let qaCount = 0;
    let weeklyDoneCount = 0;

    Object.values(state.conversations).forEach((c: ConversationProgress) => {
      if (c.isRead) readCount++;
      if (c.weeklyTaskDone) weeklyDoneCount++;
      gapsCount += (c.memoryGapsMastered || []).length;
      qaCount += (c.qaMastered || []).length;
    });

    const thingsToKnowCount = Object.values(state.thingsToKnowMastery).filter(
      (t: { mastered: boolean; lastTested?: string; attempts: number }) => t.mastered
    ).length;

    // Weighting:
    // 12 conversations reading (30%)
    // 12 weekly tasks (20%)
    // 60 essentials Q&As (25%)
    // 24 Things to Know Clearly (25%)
    const readScore = (readCount / 12) * 30;
    const tasksScore = (weeklyDoneCount / 12) * 20;
    const qaScore = (Math.min(qaCount, 60) / 60) * 25;
    const thingsScore = (Math.min(thingsToKnowCount, 24) / 24) * 25;

    const overallPercent = Math.min(100, Math.round(readScore + tasksScore + qaScore + thingsScore));

    return {
      conversationsReadCount: readCount,
      totalConversations: 12,
      gapsMasteredCount: gapsCount,
      essentialsMasteredCount: qaCount,
      thingsToKnowMasteredCount: thingsToKnowCount,
      weeklyTasksCount: weeklyDoneCount,
      overallPercent,
    };
  };

  const exportData = () => {
    return JSON.stringify(state, null, 2);
  };

  const importData = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (parsed && typeof parsed === 'object') {
        setState({
          ...defaultState,
          ...parsed,
          profile: { ...defaultProfile, ...(parsed.profile || {}) },
          conversations: { ...initialConversationsState, ...(parsed.conversations || {}) },
        });
        return true;
      }
    } catch (e) {
      console.error('Import failed', e);
    }
    return false;
  };

  const resetAllProgress = () => {
    setState(defaultState);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <ProgressContext.Provider
      value={{
        state,
        updateProfile,
        markConversationRead,
        saveReflection,
        toggleWeeklyTask,
        saveWeeklyTaskNotes,
        togglePrayerDone,
        markMemoryGapMastered,
        toggleQAMastered,
        recordThingToKnowResult,
        updateAppendixACheck,
        toggleExamCheck,
        updateExamNote,
        clearExamNotes,
        updateReadinessCheck,
        updateRuleHabit,
        toggleBookmarkQA,
        calculateOverallProgress,
        exportData,
        importData,
        resetAllProgress,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
};

export const useProgress = () => {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return context;
};
