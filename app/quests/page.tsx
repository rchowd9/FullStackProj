'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import QuestFeedback from '../components/QuestFeedback';

type Quest = {
  id: string;
  title: string;
  difficulty: string;
  xp: number;
  category: string;
  concept: string;
  prompt: string;
  code?: string;
  hint?: string;
  choices: string[];
  correctAnswer: string;
  explanation: string;
  choiceExplanations?: Record<string, string>;
};

type StudySession = {
  id: string;
  minutes: number;
  seconds: number;
  completedQuests: number;
  endedAt: string;
};

const categoryIllustrations: Record<string, string> = {
  HTML: '🌐',
  CSS: '🎨',
  PHP: '🐘',
  'Mobile Development': '📱',
  'System Design': '🏙️',
  Cybersecurity: '🛡️',
  'Distributed Systems': '🕸️',
  'Machine Learning': '🧠',
  AI: '✨',
  'Data Mining': '⛏️',
  'Data Structures': '🧱',
  DBMS: '🗄️',
  SQL: '🧮',
  'Operating Systems': '⚙️',
  Cryptography: '🔐',
  'Computer Architecture': '💻',
  'Software Engineering': '🛠️',
  'Computer Networking': '🌐',
  OOP: '🧩',
  'Frontend Development': '🖥️',
  TypeScript: '🔷',
  'Cloud Computing': '☁️',
  DevOps: '🚀',
  'Platform Engineering': '🧰',
  'Product Strategy': '📈',
  'Security Operations': '🛰️',
};

function getLocalDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getDailyQuestIds(quests: Quest[]) {
  const dayKey = new Date().toISOString().slice(0, 10);
  const seeded = quests
    .map((quest) => ({
      id: quest.id,
      score: Array.from(`${dayKey}:${quest.id}`).reduce((total, character) => total + character.charCodeAt(0), 0),
    }))
    .sort((left, right) => left.score - right.score);

  return seeded.slice(0, 3).map((quest) => quest.id);
}

function getRecommendedDifficulty(results: boolean[]) {
  const recent = results.slice(-10);
  if (recent.length < 3) return 'Intermediate';
  const accuracy = recent.filter(Boolean).length / recent.length;
  if (accuracy >= 0.8) return 'Advanced';
  if (accuracy <= 0.4) return 'Beginner';
  return 'Intermediate';
}

export default function QuestsPage() {
  return (
    <Suspense fallback={<main className="page-shell quest-page"><p>Loading quests...</p></main>}>
      <QuestsContent />
    </Suspense>
  );
}

function QuestsContent() {
  const searchParams = useSearchParams();
  const [quests, setQuests] = useState<Quest[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({});
  const [completedIds, setCompletedIds] = useState<string[]>([]);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [dailyActivity, setDailyActivity] = useState<Record<string, string[]>>({});
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('All levels');
  const [adaptiveMode, setAdaptiveMode] = useState(true);
  const [recentResults, setRecentResults] = useState<boolean[]>([]);
  const [reviewMisses, setReviewMisses] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [sessionRunning, setSessionRunning] = useState(true);
  const [studySessions, setStudySessions] = useState<StudySession[]>([]);
  const [revealedHints, setRevealedHints] = useState<string[]>([]);
  const [attemptCounts, setAttemptCounts] = useState<Record<string, number>>({});
  const [confidenceByQuest, setConfidenceByQuest] = useState<Record<string, 'Low' | 'Medium' | 'High'>>({});

  useEffect(() => {
    if (!sessionRunning) return;
    const interval = window.setInterval(() => {
      setSessionSeconds((current) => current + 1);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [sessionRunning]);

  useEffect(() => {
    try {
      const savedSessions = window.localStorage.getItem('code-quest:study-sessions');
      if (savedSessions) {
        const parsed = JSON.parse(savedSessions) as unknown;
        if (Array.isArray(parsed)) {
          setStudySessions(parsed.filter((session): session is StudySession =>
            typeof session === 'object'
            && session !== null
            && typeof (session as StudySession).id === 'string'
            && typeof (session as StudySession).minutes === 'number'
            && typeof (session as StudySession).seconds === 'number'
            && typeof (session as StudySession).completedQuests === 'number'
            && typeof (session as StudySession).endedAt === 'string'
          ).slice(0, 5));
        }
      }
    } catch {
      window.localStorage.removeItem('code-quest:study-sessions');
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('code-quest:study-sessions', JSON.stringify(studySessions));
  }, [studySessions]);

  useEffect(() => {
    const savedProgress = window.localStorage.getItem('code-quest:progress');
    if (savedProgress) {
      try {
        const parsed = JSON.parse(savedProgress) as {
          completedIds?: unknown;
          missedIds?: unknown;
          dailyActivity?: unknown;
          bookmarkedIds?: unknown;
          recentResults?: unknown;
          revealedHints?: unknown;
          attemptCounts?: unknown;
          confidenceByQuest?: unknown;
        };
        if (Array.isArray(parsed.completedIds)) {
          setCompletedIds(parsed.completedIds.filter((id): id is string => typeof id === 'string'));
        }
        if (Array.isArray(parsed.missedIds)) {
          setMissedIds(parsed.missedIds.filter((id): id is string => typeof id === 'string'));
        }
        if (Array.isArray(parsed.bookmarkedIds)) {
          setBookmarkedIds(parsed.bookmarkedIds.filter((id): id is string => typeof id === 'string'));
        }
        if (Array.isArray(parsed.recentResults)) {
          setRecentResults(parsed.recentResults.filter((result): result is boolean => typeof result === 'boolean').slice(-10));
        }
        if (Array.isArray(parsed.revealedHints)) {
          setRevealedHints(parsed.revealedHints.filter((id): id is string => typeof id === 'string'));
        }
        if (parsed.attemptCounts && typeof parsed.attemptCounts === 'object' && !Array.isArray(parsed.attemptCounts)) {
          setAttemptCounts(Object.fromEntries(
            Object.entries(parsed.attemptCounts).filter((entry): entry is [string, number] =>
              typeof entry[1] === 'number'
            )
          ));
        }
        if (parsed.confidenceByQuest && typeof parsed.confidenceByQuest === 'object' && !Array.isArray(parsed.confidenceByQuest)) {
          setConfidenceByQuest(Object.fromEntries(
            Object.entries(parsed.confidenceByQuest).filter((entry): entry is [string, 'Low' | 'Medium' | 'High'] =>
              entry[1] === 'Low' || entry[1] === 'Medium' || entry[1] === 'High'
            )
          ));
        }
        if (parsed.dailyActivity && typeof parsed.dailyActivity === 'object' && !Array.isArray(parsed.dailyActivity)) {
          setDailyActivity(Object.fromEntries(
            Object.entries(parsed.dailyActivity).filter((entry): entry is [string, string[]] =>
              /^\d{4}-\d{2}-\d{2}$/.test(entry[0])
              && Array.isArray(entry[1])
              && entry[1].every((id): id is string => typeof id === 'string')
            )
          ));
        }
      } catch {
        window.localStorage.removeItem('code-quest:progress');
      }
    }
    setProgressLoaded(true);

    fetch('/api/quests')
      .then((res) => res.json())
      .then((data) => setQuests(data.quests ?? []));
  }, []);

  useEffect(() => {
    if (progressLoaded) {
      window.localStorage.setItem('code-quest:progress', JSON.stringify({
        completedIds,
        missedIds,
        bookmarkedIds,
        dailyActivity,
        recentResults,
        revealedHints,
        attemptCounts,
        confidenceByQuest,
      }));
    }
  }, [completedIds, missedIds, bookmarkedIds, dailyActivity, recentResults, revealedHints, attemptCounts, confidenceByQuest, progressLoaded]);

  const selectedCategory = searchParams.get('category');
  const dailyMode = searchParams.get('mode') === 'daily';
  const reviewMode = searchParams.get('mode') === 'review';
  const dailyQuestIds = getDailyQuestIds(quests);
  const recommendedDifficulty = getRecommendedDifficulty(recentResults);
  const visibleQuests = quests.filter((quest) => {
    const matchesCategory = !selectedCategory || quest.category === selectedCategory;
    const matchesDailyRun = !dailyMode || dailyQuestIds.includes(quest.id);
    const matchesDifficulty = difficulty === 'All levels' || quest.difficulty === difficulty;
    const matchesReview = (!reviewMisses && !reviewMode) || missedIds.includes(quest.id);
    const matchesBookmark = !showBookmarks || bookmarkedIds.includes(quest.id);
    const searchTerm = search.trim().toLowerCase();
    const matchesSearch = !searchTerm || `${quest.title} ${quest.concept} ${quest.prompt}`.toLowerCase().includes(searchTerm);
    return matchesCategory && matchesDailyRun && matchesDifficulty && matchesReview && matchesBookmark && matchesSearch;
  }).sort((left, right) => {
    if (!adaptiveMode) return 0;
    return Number(right.difficulty === recommendedDifficulty) - Number(left.difficulty === recommendedDifficulty);
  });

  const groupedQuests = Array.from(
    new Set(visibleQuests.map((quest) => quest.category))
  ).map((category) => ({
    category,
    items: visibleQuests.filter((quest) => quest.category === category),
  }));

  const handleAnswer = async (questId: string, answer: string) => {
    const isNewAttempt = selectedAnswers[questId] !== answer;
    setAttemptCounts((previous) => ({ ...previous, [questId]: (previous[questId] ?? 0) + 1 }));
    setSelectedAnswers((prev) => ({ ...prev, [questId]: answer }));
    setSubmitted((prev) => ({ ...prev, [questId]: true }));

    const quest = quests.find((item) => item.id === questId);
    let isCorrect = quest?.correctAnswer === answer;

    try {
      const response = await fetch('/api/quests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questId, answer }),
      });
      if (response.ok) {
        const result = await response.json() as { isCorrect?: boolean };
        if (typeof result.isCorrect === 'boolean') {
          isCorrect = result.isCorrect;
        }
      }
    } catch {
      // Keep the existing local-first quiz behavior if the API is temporarily unavailable.
    }

    if (isNewAttempt) {
      setRecentResults((previous) => [...previous, isCorrect].slice(-10));
    }
    if (isCorrect) {
      setCompletedIds((previous) => previous.includes(questId) ? previous : [...previous, questId]);
      setMissedIds((previous) => previous.filter((id) => id !== questId));
      const today = getLocalDateKey(new Date());
      setDailyActivity((previous) => ({
        ...previous,
        [today]: previous[today]?.includes(questId) ? previous[today] : [...(previous[today] ?? []), questId],
      }));
    } else {
      setMissedIds((previous) => previous.includes(questId) ? previous : [...previous, questId]);
    }
  };

  const resetSession = () => {
    if (sessionSeconds >= 30) {
      const session: StudySession = {
        id: `session-${Date.now()}`,
        minutes: Math.max(1, Math.ceil(sessionSeconds / 60)),
        seconds: sessionSeconds,
        completedQuests: completedIds.length,
        endedAt: new Date().toISOString(),
      };
      setStudySessions((previous) => [session, ...previous].slice(0, 5));
    }
    setSelectedAnswers({});
    setSubmitted({});
    setSessionSeconds(0);
    setSessionRunning(true);
  };

  const explainChoice = (quest: Quest, choice: string) => {
    return quest.choiceExplanations?.[choice] ?? 'This option does not fit the concept being tested.';
  };

  const toggleBookmark = (questId: string) => {
    setBookmarkedIds((previous) =>
      previous.includes(questId)
        ? previous.filter((id) => id !== questId)
        : [...previous, questId]
    );
  };

  const toggleHint = (questId: string) => {
    setRevealedHints((previous) =>
      previous.includes(questId)
        ? previous.filter((id) => id !== questId)
        : [...previous, questId]
    );
  };

  const goToNextQuestion = () => {
    const next = visibleQuests.find((quest) => !submitted[quest.id]);
    if (!next) return;
    document.getElementById(`quest-${next.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const currentAccuracy = recentResults.length
    ? Math.round((recentResults.filter(Boolean).length / recentResults.length) * 100)
    : 0;
  const overallProgress = quests.length
    ? Math.round((completedIds.length / quests.length) * 100)
    : 0;
  const answerStreak = [...recentResults].reverse();
  let activeAnswerStreak = 0;
  for (const result of answerStreak) {
    if (!result) break;
    activeAnswerStreak += 1;
  }

  const lastSevenDays = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const dateKey = getLocalDateKey(date);
    return {
      date,
      dateKey,
      count: dailyActivity[dateKey]?.length ?? 0,
    };
  });
  const maxDailyAnswers = Math.max(1, ...lastSevenDays.map((day) => day.count));

  const categoryMastery = Array.from(new Set(quests.map((quest) => quest.category)))
    .map((category) => {
      const categoryQuests = quests.filter((quest) => quest.category === category);
      const cleared = categoryQuests.filter((quest) => completedIds.includes(quest.id)).length;
      return {
        category,
        cleared,
        total: categoryQuests.length,
        percent: categoryQuests.length ? Math.round((cleared / categoryQuests.length) * 100) : 0,
      };
    })
    .sort((left, right) => right.percent - left.percent)
    .slice(0, 4);

  return (
    <main className="page-shell quest-page">
      <section className="quest-header">
        <p className="eyebrow">MISSION CONTROL</p>
        <h1>{dailyMode ? 'Daily Run' : reviewMode ? 'Signal Review' : selectedCategory ? `${selectedCategory} Quest Board` : 'Quest Board'}</h1>
        <p className="subtitle">
          {dailyMode
            ? 'Three rotating challenges. Clear today\'s run before the UTC reset.'
            : selectedCategory
            ? `Focus on ${selectedCategory} challenges and earn XP.`
            : 'Answer challenges to earn XP and unlock new topics.'}
        </p>
        <div className="quest-feature-links">
          <Link href="/reviews" className="study-tool-link">Share code for peer feedback <span>→</span></Link>
          <Link href="/collaborate" className="study-tool-link">Open a shared coding room <span>→</span></Link>
        </div>
      </section>

      <section className="quest-toolbar" aria-label="Quest filters">
        <label className="search-field">
          <span aria-hidden="true">⌕</span>
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search concepts, missions..." />
        </label>
        <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)} aria-label="Filter by difficulty">
          <option>All levels</option>
          <option>Beginner</option>
          <option>Intermediate</option>
          <option>Advanced</option>
        </select>
        <button
          type="button"
          className={`review-toggle ${adaptiveMode ? 'active' : ''}`}
          onClick={() => setAdaptiveMode((current) => !current)}
          aria-pressed={adaptiveMode}
        >
          Adaptive path <strong>{adaptiveMode ? 'On' : 'Off'}</strong>
        </button>
        <button type="button" className={`review-toggle ${reviewMisses ? 'active' : ''}`} onClick={() => setReviewMisses((current) => !current)}>
          Review misses <strong>{missedIds.length}</strong>
        </button>
        <button type="button" className={`review-toggle ${showBookmarks ? 'active' : ''}`} onClick={() => setShowBookmarks((current) => !current)}>
          Bookmarks <strong>{bookmarkedIds.length}</strong>
        </button>
        <button type="button" className="next-question-button" onClick={goToNextQuestion}>
          Next unanswered <span>↓</span>
        </button>
        <div className="quest-summary">
          <strong>{dailyMode ? visibleQuests.filter((quest) => completedIds.includes(quest.id)).length : completedIds.length}</strong> cleared <span>•</span>
          <strong>{visibleQuests.filter((quest) => !completedIds.includes(quest.id)).length}</strong> remaining
        </div>
      </section>

      <p className="adaptive-guidance" role="status">
        {adaptiveMode
          ? `Adaptive path is prioritizing ${recommendedDifficulty.toLowerCase()} challenges based on your last ${recentResults.length} ${recentResults.length === 1 ? 'answer' : 'answers'}.`
          : 'Adaptive ordering is paused. Your difficulty filter still works as usual.'}
      </p>

      <section className="question-visualizations" aria-label="Question progress visualizations">
        <article className="accuracy-visual">
          <div
            className="accuracy-ring"
            style={{
              background: `conic-gradient(var(--lime) ${currentAccuracy * 3.6}deg, rgba(148, 163, 184, 0.12) 0deg)`,
            }}
            aria-label={`${currentAccuracy}% recent answer accuracy`}
          >
            <div>
              <strong>{currentAccuracy}%</strong>
              <span>Accuracy</span>
            </div>
          </div>
          <div className="accuracy-copy">
            <p className="eyebrow">RECENT SIGNAL</p>
            <strong>{activeAnswerStreak} answer streak</strong>
            <span>Last {recentResults.length} attempts</span>
          </div>
        </article>

        <article className="activity-visual">
          <div className="visual-heading">
            <div>
              <p className="eyebrow">7-DAY ACTIVITY</p>
              <strong>Questions cleared</strong>
            </div>
            <span>{lastSevenDays.reduce((total, day) => total + day.count, 0)} total</span>
          </div>
          <div className="activity-bars" aria-label="Questions cleared over the last seven days">
            {lastSevenDays.map((day) => (
              <div className="activity-day" key={day.dateKey}>
                <span
                  className="activity-bar"
                  style={{ height: `${Math.max(day.count ? 18 : 5, (day.count / maxDailyAnswers) * 72)}px` }}
                  title={`${day.count} questions cleared on ${day.date.toLocaleDateString()}`}
                  aria-label={`${day.count} questions cleared`}
                />
                <small>{day.date.toLocaleDateString(undefined, { weekday: 'narrow' })}</small>
              </div>
            ))}
          </div>
        </article>

        <article className="mastery-visual">
          <div className="visual-heading">
            <div>
              <p className="eyebrow">TOPIC MASTERY</p>
              <strong>{overallProgress}% overall</strong>
            </div>
            <span>{completedIds.length}/{quests.length} cleared</span>
          </div>
          <div className="mastery-list">
            {categoryMastery.map((category) => (
              <div className="mastery-row" key={category.category}>
                <div>
                  <span>{category.category}</span>
                  <strong>{category.percent}%</strong>
                </div>
                <div className="mastery-track" aria-label={`${category.category}: ${category.percent}% mastery`}>
                  <span style={{ width: `${category.percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="practice-summary" aria-label="Practice session summary">
        <div>
          <p className="eyebrow">STUDY SESSION</p>
          <strong>{Math.floor(sessionSeconds / 60)} min</strong>
        </div>
        <div>
          <p className="eyebrow">TARGET</p>
          <strong>{Math.max(0, 3 - completedIds.length)} quests to next checkpoint</strong>
        </div>
        <div>
          <p className="eyebrow">XP GAINED</p>
          <strong>{completedIds.length * 120} XP</strong>
        </div>
        <div className="session-actions">
          <button type="button" className="session-reset" onClick={() => setSessionRunning((current) => !current)}>
            {sessionRunning ? 'Pause timer' : 'Resume timer'}
          </button>
          <button type="button" className="session-reset" onClick={resetSession}>Finish session</button>
        </div>
      </section>

      {studySessions.length > 0 && (
        <section className="session-history" aria-label="Recent study sessions">
          <div className="session-history-heading">
            <div>
              <p className="eyebrow">RECENT SESSIONS</p>
              <h2>Study history</h2>
            </div>
            <span>{studySessions.length} saved</span>
          </div>
          <div className="session-history-list">
            {studySessions.map((session) => (
              <article key={session.id}>
                <strong>{session.minutes} min</strong>
                <span>{session.completedQuests} quests cleared</span>
                <time dateTime={session.endedAt}>{new Date(session.endedAt).toLocaleDateString()}</time>
              </article>
            ))}
          </div>
        </section>
      )}

      <div className="quest-list">
        {groupedQuests.map((group) => (
          <div key={group.category} className="category-group">
            <div className="category-header">
              <div>
                <p className="eyebrow">CATEGORY</p>
                <h2>{group.category}</h2>
              </div>
              <span className="category-count">{group.items.length} {group.items.length === 1 ? 'question' : 'questions'}</span>
            </div>

            {group.items.map((quest, index) => {
              const selected = selectedAnswers[quest.id];
              const isCorrect = selected === quest.correctAnswer;
              const hintVisible = revealedHints.includes(quest.id);
              const attemptCount = attemptCounts[quest.id] ?? 0;
              const estimatedMinutes = quest.difficulty === 'Advanced' ? 3 : quest.difficulty === 'Intermediate' ? 2 : 1;

              return (
                <article key={quest.id} id={`quest-${quest.id}`} className="quest-card">
                  <div className="mission-topline">
                    <span className="question-count">QUESTION {String(index + 1).padStart(2, '0')}</span>
                    <span className="difficulty">{quest.difficulty}</span>
                    <span className="question-meta">{estimatedMinutes} min</span>
                    {attemptCount > 0 && <span className="question-meta">{attemptCount} {attemptCount === 1 ? 'attempt' : 'attempts'}</span>}
                    <button
                      type="button"
                      className={`quest-bookmark ${bookmarkedIds.includes(quest.id) ? 'active' : ''}`}
                      aria-label={bookmarkedIds.includes(quest.id) ? `Remove bookmark from ${quest.title}` : `Bookmark ${quest.title}`}
                      aria-pressed={bookmarkedIds.includes(quest.id)}
                      onClick={() => toggleBookmark(quest.id)}
                    >
                      {bookmarkedIds.includes(quest.id) ? '★ Saved' : '☆ Save'}
                    </button>
                    <span className={completedIds.includes(quest.id) ? 'completed-label' : 'xp'}>{completedIds.includes(quest.id) ? '✓ CLEARED' : `+${quest.xp} XP`}</span>
                  </div>

                  <div className="mission-heading">
                    <div className="mission-heading-copy">
                      <p className="concept-tag">{quest.concept}</p>
                      <h2>{quest.title}</h2>
                    </div>
                    <div className="mission-art" aria-hidden="true">
                      <span className="mission-art-orbit mission-art-orbit-outer" />
                      <span className="mission-art-orbit mission-art-orbit-inner" />
                      <span className="mission-art-icon">{categoryIllustrations[quest.category] ?? '🧩'}</span>
                      <span className="mission-art-label">CONCEPT SIGNAL</span>
                    </div>
                  </div>
                  <p className="prompt">{quest.prompt}</p>
                  {quest.code && (
                    <pre className="quest-code"><code>{quest.code}</code></pre>
                  )}

                  <div className="question-tools">
                    <button
                      type="button"
                      className={`hint-button ${hintVisible ? 'active' : ''}`}
                      aria-expanded={hintVisible}
                      onClick={() => toggleHint(quest.id)}
                    >
                      {hintVisible ? 'Hide hint' : 'Need a hint?'}
                    </button>
                    {!submitted[quest.id] && (
                      <div className="confidence-picker" aria-label={`Confidence for ${quest.title}`}>
                        <span>Confidence</span>
                        {(['Low', 'Medium', 'High'] as const).map((confidence) => (
                          <button
                            type="button"
                            key={confidence}
                            className={confidenceByQuest[quest.id] === confidence ? 'active' : ''}
                            aria-pressed={confidenceByQuest[quest.id] === confidence}
                            onClick={() => setConfidenceByQuest((previous) => ({ ...previous, [quest.id]: confidence }))}
                          >
                            {confidence}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {hintVisible && (
                    <aside className="quest-hint" aria-label="Question hint">
                      <strong>HINT</strong>
                      <span>{quest.hint ?? `Connect the answer to ${quest.concept} and eliminate choices that do not match that concept.`}</span>
                    </aside>
                  )}

                  <div className="choices" role="group" aria-label={`Answer choices for ${quest.title}`}>
                    {quest.choices.map((choice, choiceIndex) => {
                      const active = selected === choice;
                      const right = choice === quest.correctAnswer;

                      let className = 'choice';
                      if (submitted[quest.id]) {
                        if (right) className += ' correct';
                        if (active && !right) className += ' wrong';
                      } else if (active) {
                        className += ' selected';
                      }

                      return (
                        <button
                          type="button"
                          key={choice}
                          className={className}
                          aria-pressed={active}
                          onClick={() => handleAnswer(quest.id, choice)}
                        >
                          <span className="choice-marker" aria-hidden="true">{String.fromCharCode(65 + choiceIndex)}</span>
                          <span>{choice}</span>
                        </button>
                      );
                    })}
                  </div>

                  {submitted[quest.id] && selected !== undefined && (
                    <QuestFeedback
                      isCorrect={isCorrect}
                      selectedAnswer={selected}
                      correctAnswer={quest.correctAnswer}
                      explanation={quest.explanation}
                      choices={quest.choices.map((choice) => ({
                        text: choice,
                        explanation: explainChoice(quest, choice),
                      }))}
                    />
                  )}
                </article>
              );
            })}
          </div>
        ))}
        {groupedQuests.length === 0 && (
          <div className="quest-empty-state">
            <strong>No questions match these filters.</strong>
            <p>Try a different search, difficulty, or review setting.</p>
          </div>
        )}
      </div>
    </main>
  );
}
