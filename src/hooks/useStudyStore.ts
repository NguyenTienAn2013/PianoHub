import { useCallback, useEffect, useState } from 'react';
import type { OptionKey, PersistedProgress, QuestionAnswer, StudyMode } from '../types';
import { DEFAULT_EXAM_DURATION_SEC } from '../utils/quizLogic';

const STORAGE_KEY = 'lsdl8_ontap_hki_2026_v1';

function createInitialProgress(): PersistedProgress {
  return {
    answers: {},
    starredIds: [],
    studyMode: 'learn',
    examSubmitted: false,
    examDurationSec: DEFAULT_EXAM_DURATION_SEC,
    examRemainingSec: DEFAULT_EXAM_DURATION_SEC,
    shuffleEnabled: false,
    lastUpdated: Date.now(),
  };
}

function loadProgress(): PersistedProgress {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      starredIds: Array.isArray(parsed.starredIds) ? parsed.starredIds.filter((id): id is string => typeof id === 'string') : [],
      studyMode: parsed.studyMode === 'exam' ? 'exam' : 'learn',
      examSubmitted: Boolean(parsed.examSubmitted),
      examDurationSec:
        typeof parsed.examDurationSec === 'number' && parsed.examDurationSec > 0
          ? parsed.examDurationSec
          : DEFAULT_EXAM_DURATION_SEC,
      examRemainingSec:
        typeof parsed.examRemainingSec === 'number' && parsed.examRemainingSec >= 0
          ? parsed.examRemainingSec
          : DEFAULT_EXAM_DURATION_SEC,
      shuffleEnabled: Boolean(parsed.shuffleEnabled),
      lastUpdated: typeof parsed.lastUpdated === 'number' ? parsed.lastUpdated : Date.now(),
    };
  } catch {
    return createInitialProgress();
  }
}

export function useStudyStore() {
  const [progress, setProgress] = useState<PersistedProgress>(loadProgress);
  const [shuffleSeed, setShuffleSeed] = useState<number>(() => Date.now() % 100000);

  // Persist to localStorage whenever progress changes
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota/privacy mode errors silently
    }
  }, [progress]);

  // Countdown timer when in active exam mode
  useEffect(() => {
    if (progress.studyMode !== 'exam' || progress.examSubmitted) return;
    if (progress.examRemainingSec <= 0) return;

    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.studyMode !== 'exam' || prev.examSubmitted) return prev;
        if (prev.examRemainingSec <= 1) {
          return {
            ...prev,
            examRemainingSec: 0,
            examSubmitted: true,
            lastUpdated: Date.now(),
          };
        }
        return {
          ...prev,
          examRemainingSec: prev.examRemainingSec - 1,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [progress.studyMode, progress.examSubmitted, progress.examRemainingSec]);

  const updateAnswer = useCallback((questionId: string, updater: (prev: QuestionAnswer) => QuestionAnswer) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: updater(prev.answers[questionId] ?? {}),
      },
      lastUpdated: Date.now(),
    }));
  }, []);

  const setMcqChoice = useCallback(
    (questionId: string, choice: OptionKey) => {
      updateAnswer(questionId, (prev) => ({ ...prev, mcqChoice: choice }));
    },
    [updateAnswer]
  );

  const setTfChoice = useCallback(
    (questionId: string, statementKey: string, value: boolean) => {
      updateAnswer(questionId, (prev) => ({
        ...prev,
        tfChoices: { ...(prev.tfChoices ?? {}), [statementKey]: value },
      }));
    },
    [updateAnswer]
  );

  const setShortInput = useCallback(
    (questionId: string, subKey: string, value: string) => {
      updateAnswer(questionId, (prev) => ({
        ...prev,
        shortInputs: { ...(prev.shortInputs ?? {}), [subKey]: value },
      }));
    },
    [updateAnswer]
  );

  const toggleShortRevealed = useCallback(
    (questionId: string, force?: boolean) => {
      updateAnswer(questionId, (prev) => ({
        ...prev,
        shortRevealed: typeof force === 'boolean' ? force : !prev.shortRevealed,
      }));
    },
    [updateAnswer]
  );

  const toggleEssayRevealed = useCallback(
    (questionId: string, force?: boolean) => {
      updateAnswer(questionId, (prev) => ({
        ...prev,
        essayRevealed: typeof force === 'boolean' ? force : !prev.essayRevealed,
      }));
    },
    [updateAnswer]
  );

  const toggleEssayReviewed = useCallback(
    (questionId: string) => {
      updateAnswer(questionId, (prev) => ({
        ...prev,
        essayReviewed: !prev.essayReviewed,
      }));
    },
    [updateAnswer]
  );

  const toggleStar = useCallback((questionId: string) => {
    setProgress((prev) => {
      const exists = prev.starredIds.includes(questionId);
      const nextStars = exists
        ? prev.starredIds.filter((id) => id !== questionId)
        : [...prev.starredIds, questionId];
      return {
        ...prev,
        starredIds: nextStars,
        lastUpdated: Date.now(),
      };
    });
  }, []);

  const setStudyMode = useCallback((mode: StudyMode) => {
    setProgress((prev) => {
      if (mode === prev.studyMode) return prev;
      if (mode === 'exam') {
        return {
          ...prev,
          studyMode: 'exam',
          examSubmitted: false,
          examRemainingSec: prev.examDurationSec,
          lastUpdated: Date.now(),
        };
      }
      return {
        ...prev,
        studyMode: 'learn',
        examSubmitted: false,
        lastUpdated: Date.now(),
      };
    });
  }, []);

  const setExamDurationMinutes = useCallback((minutes: number) => {
    const secs = Math.max(5, Math.min(120, minutes)) * 60;
    setProgress((prev) => ({
      ...prev,
      examDurationSec: secs,
      examRemainingSec: secs,
      examSubmitted: false,
      lastUpdated: Date.now(),
    }));
  }, []);

  const submitExam = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      examSubmitted: true,
      lastUpdated: Date.now(),
    }));
  }, []);

  const toggleShuffle = useCallback(() => {
    setShuffleSeed((s) => s + 137);
    setProgress((prev) => ({
      ...prev,
      shuffleEnabled: !prev.shuffleEnabled,
      lastUpdated: Date.now(),
    }));
  }, []);

  const reshuffle = useCallback(() => {
    setShuffleSeed(Date.now() % 100000);
    setProgress((prev) => ({
      ...prev,
      shuffleEnabled: true,
      lastUpdated: Date.now(),
    }));
  }, []);

  const resetAllAnswers = useCallback((keepStars = true) => {
    setProgress((prev) => ({
      ...prev,
      answers: {},
      starredIds: keepStars ? prev.starredIds : [],
      examSubmitted: false,
      examRemainingSec: prev.examDurationSec,
      lastUpdated: Date.now(),
    }));
  }, []);

  const resetSpecificAnswers = useCallback((questionIds: readonly string[]) => {
    setProgress((prev) => {
      const nextAnswers = { ...prev.answers };
      for (const id of questionIds) {
        delete nextAnswers[id];
      }
      return {
        ...prev,
        answers: nextAnswers,
        examSubmitted: false,
        examRemainingSec: prev.examDurationSec,
        lastUpdated: Date.now(),
      };
    });
  }, []);

  return {
    progress,
    shuffleSeed,
    setMcqChoice,
    setTfChoice,
    setShortInput,
    toggleShortRevealed,
    toggleEssayRevealed,
    toggleEssayReviewed,
    toggleStar,
    setStudyMode,
    setExamDurationMinutes,
    submitExam,
    toggleShuffle,
    reshuffle,
    resetAllAnswers,
    resetSpecificAnswers,
  };
}
