import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  HelpCircle,
  Lightbulb,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  INTERACTIVE_GAMES,
  INTERACTIVE_GAME_MAX_ATTEMPTS,
  INTERACTIVE_GAME_MAX_SCORE,
  INTERACTIVE_GAME_TOTAL_SECONDS,
  InteractiveGameDefinition,
  InteractiveGameId,
  InteractiveGameResultRecord,
  checkInteractiveAnswer,
  getScoreTierFeedback,
  loadInteractiveGameHistory,
  saveInteractiveGameResult,
} from './interactiveGamesBank';
import { InteractiveGameBannerVisual, InteractiveGameIcon } from './InteractiveGameVisuals';
import { playCorrectSound, playWrongSound } from './gameSoundEffects';

type HubScreen = 'list' | 'intro' | 'playing' | 'summary';
type QuestionStatus = 'unanswered' | 'first_try' | 'second_try' | 'wrong';

interface QuestionOutcome {
  status: QuestionStatus;
  attempts: number;
  lastAnswer: string;
  triedOptions: string[];
  points: number;
  usedHint: boolean;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

function createInitialOutcomes(count: number): QuestionOutcome[] {
  return Array.from({ length: count }, () => ({
    status: 'unanswered',
    attempts: 0,
    lastAnswer: '',
    triedOptions: [],
    points: 0,
    usedHint: false,
  }));
}

function formatClock(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function formatDurationVietnamese(totalSeconds: number): string {
  const safe = Math.max(0, Math.min(INTERACTIVE_GAME_TOTAL_SECONDS, Math.floor(totalSeconds)));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  if (mins === 0) return `${secs} giây`;
  if (secs === 0) return `${mins} phút`;
  return `${mins} phút ${secs} giây`;
}

interface InteractiveGamesHubProps {
  initialGameId?: InteractiveGameId | null;
  onBackToArena?: () => void;
}

export const InteractiveGamesHub: React.FC<InteractiveGamesHubProps> = ({
  initialGameId = null,
  onBackToArena,
}) => {
  const [screen, setScreen] = useState<HubScreen>(initialGameId ? 'intro' : 'list');
  const [selectedGameId, setSelectedGameId] = useState<InteractiveGameId>(
    initialGameId ?? 'decimal_squad'
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [history, setHistory] = useState<Partial<Record<InteractiveGameId, InteractiveGameResultRecord>>>(() =>
    loadInteractiveGameHistory()
  );

  useEffect(() => {
    if (initialGameId) {
      setSelectedGameId(initialGameId);
      setScreen('intro');
    }
  }, [initialGameId]);

  // Active gameplay state
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(INTERACTIVE_GAME_TOTAL_SECONDS);
  const [outcomes, setOutcomes] = useState<QuestionOutcome[]>(() => createInitialOutcomes(5));
  const [fillInput, setFillInput] = useState<string>('');
  const [showHint, setShowHint] = useState<boolean>(false);
  const [feedbackState, setFeedbackState] = useState<{
    type: 'first_correct' | 'first_wrong' | 'second_correct' | 'second_wrong';
    message: string;
  } | null>(null);

  // Summary state
  const [completionSeconds, setCompletionSeconds] = useState<number>(0);
  const [timedOutFinish, setTimedOutFinish] = useState<boolean>(false);
  const [showSolutionsReview, setShowSolutionsReview] = useState<boolean>(false);

  const hasFinishedRef = useRef<boolean>(false);
  const outcomesRef = useRef<QuestionOutcome[]>(outcomes);
  outcomesRef.current = outcomes;

  const fillInputRef = useRef<HTMLInputElement>(null);

  const selectedGame: InteractiveGameDefinition =
    INTERACTIVE_GAMES.find((g) => g.id === selectedGameId) ?? INTERACTIVE_GAMES[0];

  const currentQuestion = selectedGame.questions[currentIdx];
  const currentOutcome = outcomes[currentIdx];
  const currentScore = outcomes.reduce((sum, item) => sum + item.points, 0);

  const finalizeGame = useCallback(
    (isTimeout: boolean, remainingSeconds: number) => {
      if (hasFinishedRef.current) return;
      hasFinishedRef.current = true;

      const finalOutcomes = outcomesRef.current;
      const totalScore = finalOutcomes.reduce((sum, item) => sum + item.points, 0);
      const elapsed = isTimeout
        ? INTERACTIVE_GAME_TOTAL_SECONDS
        : Math.max(1, INTERACTIVE_GAME_TOTAL_SECONDS - remainingSeconds);

      setCompletionSeconds(elapsed);
      setTimedOutFinish(isTimeout);
      setShowSolutionsReview(false);
      setHistory(saveInteractiveGameResult(selectedGame.id, totalScore));
      setScreen('summary');

      if (totalScore >= 40) {
        confetti({ particleCount: 70, spread: 75, origin: { y: 0.65 } });
      }
    },
    [selectedGame.id]
  );

  // Countdown timer strictly active only during 'playing' screen
  useEffect(() => {
    if (screen !== 'playing') return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          finalizeGame(true, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [screen, finalizeGame]);

  // Auto-focus fill input when moving to a fill-in question
  useEffect(() => {
    if (screen === 'playing' && currentQuestion?.format === 'fill' && currentOutcome?.status === 'unanswered') {
      const id = window.setTimeout(() => fillInputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [screen, currentIdx, currentQuestion?.format, currentOutcome?.status]);

  const openGameIntro = (gameId: InteractiveGameId) => {
    setSelectedGameId(gameId);
    setScreen('intro');
  };

  const startGameSession = () => {
    hasFinishedRef.current = false;
    setOutcomes(createInitialOutcomes(selectedGame.questions.length));
    setCurrentIdx(0);
    setTimeLeft(INTERACTIVE_GAME_TOTAL_SECONDS);
    setFillInput('');
    setShowHint(false);
    setFeedbackState(null);
    setTimedOutFinish(false);
    setShowSolutionsReview(false);
    setScreen('playing');
  };

  const handleSubmitAnswer = (rawAnswer: string) => {
    if (screen !== 'playing' || !currentQuestion || !currentOutcome) return;
    if (currentOutcome.status !== 'unanswered') return;
    if (currentOutcome.attempts >= INTERACTIVE_GAME_MAX_ATTEMPTS) return;

    const trimmed = rawAnswer.trim();
    if (!trimmed) return;

    // Tránh bấm lại phương án vừa chọn sai ở lần 1
    if (
      (currentQuestion.format === 'mcq' || currentQuestion.format === 'choice') &&
      currentOutcome.triedOptions.includes(trimmed)
    ) {
      return;
    }

    const isCorrect = checkInteractiveAnswer(currentQuestion, trimmed);
    const attemptNumber = currentOutcome.attempts + 1;

    setOutcomes((prev) =>
      prev.map((item, idx) => {
        if (idx !== currentIdx) return item;

        if (attemptNumber === 1) {
          if (isCorrect) {
            return {
              ...item,
              status: 'first_try',
              attempts: 1,
              lastAnswer: trimmed,
              points: 10,
            };
          }
          return {
            ...item,
            status: 'unanswered',
            attempts: 1,
            lastAnswer: trimmed,
            triedOptions: [...item.triedOptions, trimmed],
            points: 0,
          };
        }

        // Lần trả lời thứ hai
        if (isCorrect) {
          return {
            ...item,
            status: 'second_try',
            attempts: 2,
            lastAnswer: trimmed,
            points: 0, // Quy tắc bắt buộc: đúng lần 2 được 0 điểm
          };
        }

        return {
          ...item,
          status: 'wrong',
          attempts: 2,
          lastAnswer: trimmed,
          triedOptions: [...item.triedOptions, trimmed],
          points: 0,
        };
      })
    );

    if (attemptNumber === 1) {
      if (isCorrect) {
        playCorrectSound(soundEnabled);
        confetti({ particleCount: 42, spread: 58, origin: { y: 0.72 } });
        setFeedbackState({
          type: 'first_correct',
          message: 'Chính xác! Bạn thật tuyệt vời!',
        });
      } else {
        playWrongSound(soundEnabled);
        setFeedbackState({
          type: 'first_wrong',
          message: 'Chưa chính xác, hãy thử lại nhé!',
        });
        if (currentQuestion.format === 'fill') {
          fillInputRef.current?.focus();
          fillInputRef.current?.select();
        }
      }
    } else {
      if (isCorrect) {
        playCorrectSound(soundEnabled);
        setFeedbackState({
          type: 'second_correct',
          message: 'Chính xác rồi! Hãy cố gắng hơn ở câu tiếp theo nhé!',
        });
      } else {
        playWrongSound(soundEnabled);
        setFeedbackState({
          type: 'second_wrong',
          message: 'Rất tiếc, em đã hết lượt trả lời cho câu này.',
        });
      }
    }
  };

  const handleToggleHint = () => {
    setShowHint((prev) => !prev);
    setOutcomes((prev) =>
      prev.map((item, idx) => (idx === currentIdx ? { ...item, usedHint: true } : item))
    );
  };

  const handleGoNextQuestion = () => {
    if (currentIdx + 1 < selectedGame.questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setFillInput('');
      setShowHint(false);
      setFeedbackState(null);
    } else {
      finalizeGame(false, timeLeft);
    }
  };

  // Summary metrics
  const firstTryCount = outcomes.filter((o) => o.status === 'first_try').length;
  const secondTryCount = outcomes.filter((o) => o.status === 'second_try').length;
  const wrongCount = outcomes.filter((o) => o.status === 'wrong').length;
  const uncompletedCount = outcomes.filter((o) => o.status === 'unanswered').length;
  const summaryScore = outcomes.reduce((sum, o) => sum + o.points, 0);
  const tierFeedback = getScoreTierFeedback(summaryScore);

  const playedGamesCount = INTERACTIVE_GAMES.filter((g) => Boolean(history[g.id])).length;
  const totalBestScore = INTERACTIVE_GAMES.reduce(
    (sum, g) => sum + (history[g.id]?.bestScore ?? 0),
    0
  );

  const isQuestionResolved = currentOutcome ? currentOutcome.status !== 'unanswered' : false;
  const timeRatio = Math.max(0, Math.min(100, (timeLeft / INTERACTIVE_GAME_TOTAL_SECONDS) * 100));

  return (
    <div className="h-full overflow-y-auto bg-slate-50/80 p-3 sm:p-5 lg:p-6">
      <div className="max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {/* ===================== 1. DANH SÁCH 8 TRÒ CHƠI ===================== */}
          {screen === 'list' && (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="space-y-5"
            >
              {/* Header */}
              <div className="bg-white border border-slate-200 rounded-3xl p-4 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                      <Sparkles size={20} />
                    </div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      Trò Chơi Tương Tác Toán 5
                    </h2>
                  </div>
                  <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                    8 trò chơi rèn luyện kỹ năng giải toán lớp 5 theo 3 mức độ Nhận biết, Thông hiểu và Vận dụng.
                  </p>
                  {playedGamesCount > 0 && (
                    <p className="text-xs sm:text-sm font-bold text-teal-700 pt-0.5 tabular-nums">
                      Đã chinh phục {playedGamesCount}/8 trò chơi · Tổng điểm cao nhất: {totalBestScore}/
                      {INTERACTIVE_GAMES.length * INTERACTIVE_GAME_MAX_SCORE} điểm
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2.5 self-start md:self-center shrink-0">
                  <button
                    type="button"
                    onClick={() => setSoundEnabled((v) => !v)}
                    className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold transition-colors cursor-pointer ${
                      soundEnabled
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                        : 'bg-slate-100 border-slate-200 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                    <span>{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
                  </button>
                </div>
              </div>

              {/* 8 Game Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {INTERACTIVE_GAMES.map((game, index) => {
                  const record = history[game.id];
                  return (
                    <button
                      key={game.id}
                      type="button"
                      onClick={() => openGameIntro(game.id)}
                      className={`group text-left bg-white rounded-3xl border-2 ${game.accentBorder} p-4 sm:p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer min-h-[210px]`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div
                            className={`w-12 h-12 rounded-2xl ${game.accentBg} text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform`}
                          >
                            <InteractiveGameIcon gameId={game.id} size={28} />
                          </div>
                          <span className="text-xs font-extrabold text-slate-400 tabular-nums pt-1">
                            #{index + 1}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <h3 className="text-base sm:text-lg font-black text-slate-900 group-hover:text-teal-700 transition-colors leading-snug">
                            {game.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                            {game.shortDesc}
                          </p>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 space-y-2 w-full">
                        <div className="text-xs font-semibold text-slate-500 flex items-center justify-between gap-2 tabular-nums">
                          <span>5 câu · 3 phút</span>
                          {record ? (
                            <span className={`font-black ${game.accentText}`}>
                              Cao nhất: {record.bestScore}/50
                            </span>
                          ) : (
                            <span>Tối đa 50 điểm</span>
                          )}
                        </div>
                        <div
                          className={`flex items-center justify-between text-xs sm:text-sm font-black ${game.accentText}`}
                        >
                          <span>{record ? 'Chơi lại ngay' : 'Mở hướng dẫn chơi'}</span>
                          <ArrowRight
                            size={16}
                            className="group-hover:translate-x-1 transition-transform"
                          />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ===================== 2. BẢNG HƯỚNG DẪN TRƯỚC KHI CHƠI ===================== */}
          {screen === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto space-y-4"
            >
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => (onBackToArena ? onBackToArena() : setScreen('list'))}
                  className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 text-sm font-bold transition-colors cursor-pointer"
                >
                  <ArrowLeft size={18} />
                  <span>Quay lại danh sách</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSoundEnabled((v) => !v)}
                  className={`min-h-[44px] inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-bold transition-colors cursor-pointer ${
                    soundEnabled
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                  <span>{soundEnabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt'}</span>
                </button>
              </div>

              <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
                {/* Title + Visual */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 pb-5 border-b border-slate-100">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl ${selectedGame.accentBg} text-white flex items-center justify-center shrink-0 shadow-sm`}
                    >
                      <InteractiveGameIcon gameId={selectedGame.id} size={34} />
                    </div>
                    <div className="space-y-1">
                      <p className={`text-xs font-black uppercase tracking-wider ${selectedGame.accentText}`}>
                        Hướng dẫn trước khi chơi
                      </p>
                      <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                        {selectedGame.title}
                      </h2>
                      <p className="text-sm sm:text-base text-slate-600">
                        {selectedGame.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 flex justify-center">
                    <InteractiveGameBannerVisual gameId={selectedGame.id} />
                  </div>
                </div>

                {/* Thông tin tổng quan */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Số lượng câu hỏi
                    </div>
                    <div className="text-xl font-black text-slate-900 tabular-nums">5 câu</div>
                    <div className="text-xs font-medium text-slate-600">
                      2 Nhận biết · 2 Thông hiểu · 1 Vận dụng
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Thời gian làm bài
                    </div>
                    <div className="text-xl font-black text-slate-900 tabular-nums">3 phút</div>
                    <div className="text-xs font-medium text-slate-600">
                      Đếm ngược tự động (180 giây)
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-1">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                      Điểm tối đa
                    </div>
                    <div className="text-xl font-black text-emerald-700 tabular-nums">50 điểm</div>
                    <div className="text-xs font-medium text-slate-600">
                      Tối đa 2 lần trả lời mỗi câu
                    </div>
                  </div>
                </div>

                {/* Mục tiêu kiến thức & Cách chơi */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-4 sm:p-5 space-y-2">
                    <h3 className="text-sm sm:text-base font-black text-sky-950 flex items-center gap-2">
                      <BookOpen size={18} className="text-sky-700 shrink-0" />
                      <span>Mục tiêu kiến thức</span>
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {selectedGame.learningGoal}
                    </p>
                  </div>

                  <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 sm:p-5 space-y-2">
                    <h3 className="text-sm sm:text-base font-black text-emerald-950 flex items-center gap-2">
                      <HelpCircle size={18} className="text-emerald-700 shrink-0" />
                      <span>Cách chơi</span>
                    </h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      {selectedGame.howToPlay}
                    </p>
                  </div>
                </div>

                {/* Quy tắc tính điểm và sử dụng gợi ý */}
                <div className="bg-amber-50/75 border border-amber-200 rounded-2xl p-4 sm:p-5 space-y-2.5">
                  <h3 className="text-sm sm:text-base font-black text-amber-950 flex items-center gap-2">
                    <Lightbulb size={18} className="text-amber-600 shrink-0" />
                    <span>Quy tắc tính điểm và sử dụng gợi ý</span>
                  </h3>
                  <ul className="text-sm text-slate-700 space-y-1.5 list-disc pl-5 leading-relaxed">
                    <li>
                      Trả lời <strong>đúng ngay lần thứ nhất</strong>: nhận ngay{' '}
                      <strong className="text-emerald-700">10 điểm</strong>.
                    </li>
                    <li>
                      Nếu trả lời sai lần đầu, hệ thống mở nút <strong>“GỢI Ý”</strong> hướng dẫn từng bước và cho phép em thử lại lần thứ hai.
                    </li>
                    <li>
                      Trả lời đúng ở lần thứ hai, sai cả hai lần hoặc chưa hoàn thành khi hết giờ:{' '}
                      <strong>0 điểm</strong>. Khi sai cả 2 lần, hệ thống sẽ hiện đáp án đúng và lời giải ngắn gọn.
                    </li>
                  </ul>
                </div>

                {/* Nút BẮT ĐẦU CHƠI */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={startGameSession}
                    className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white text-base sm:text-lg font-black shadow-md transition-all cursor-pointer"
                  >
                    <Play size={20} fill="currentColor" />
                    <span>BẮT ĐẦU CHƠI</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* ===================== 3. GIAO DIỆN CHƠI TRÒ CHƠI ===================== */}
          {screen === 'playing' && currentQuestion && currentOutcome && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto space-y-4"
            >
              {/* Top HUD */}
              <div className="bg-white border border-slate-200 rounded-3xl p-4 shadow-xs space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <button
                      type="button"
                      onClick={() => setScreen('intro')}
                      className="min-h-[42px] px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
                    >
                      <ArrowLeft size={16} />
                      <span>Thoát</span>
                    </button>
                    <div className="min-w-0">
                      <h2 className="text-sm sm:text-base font-black text-slate-900 truncate">
                        {selectedGame.title}
                      </h2>
                      <p className="text-xs font-bold text-slate-500 tabular-nums">
                        Câu {currentIdx + 1}/{selectedGame.questions.length} · Mức độ: {currentQuestion.level}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <button
                      type="button"
                      onClick={() => setSoundEnabled((v) => !v)}
                      aria-label={soundEnabled ? 'Tắt âm thanh' : 'Bật âm thanh'}
                      className="min-h-[42px] min-w-[42px] p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors cursor-pointer"
                      title={soundEnabled ? 'Đang bật âm thanh' : 'Đang tắt âm thanh'}
                    >
                      {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
                    </button>

                    <div
                      className={`min-h-[42px] px-3.5 py-2 rounded-xl border flex items-center gap-1.5 font-black text-sm sm:text-base tabular-nums ${
                        timeLeft <= 20
                          ? 'bg-rose-50 border-rose-300 text-rose-700'
                          : timeLeft <= 45
                            ? 'bg-amber-50 border-amber-300 text-amber-800'
                            : 'bg-slate-100 border-slate-200 text-slate-900'
                      }`}
                    >
                      <Clock size={17} />
                      <span>{formatClock(timeLeft)}</span>
                    </div>

                    <div className="min-h-[42px] px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-black text-sm sm:text-base tabular-nums">
                      {currentScore}/{INTERACTIVE_GAME_MAX_SCORE} đ
                    </div>
                  </div>
                </div>

                {/* Progress & Remaining Time Bar */}
                <div className="space-y-2">
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        timeLeft <= 20
                          ? 'bg-rose-500'
                          : timeLeft <= 45
                            ? 'bg-amber-500'
                            : 'bg-emerald-500'
                      }`}
                      style={{ width: `${timeRatio}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {selectedGame.questions.map((q, idx) => {
                        const out = outcomes[idx];
                        let cls = 'bg-slate-100 text-slate-500 border-slate-200';
                        if (out.status === 'first_try') {
                          cls = 'bg-emerald-600 text-white border-emerald-600';
                        } else if (out.status === 'second_try') {
                          cls = 'bg-sky-600 text-white border-sky-600';
                        } else if (out.status === 'wrong') {
                          cls = 'bg-rose-500 text-white border-rose-500';
                        } else if (idx === currentIdx) {
                          cls = 'bg-amber-400 text-slate-950 border-amber-500';
                        }

                        return (
                          <div
                            key={q.id}
                            className={`w-8 h-8 rounded-lg border text-xs font-black flex items-center justify-center tabular-nums ${cls}`}
                          >
                            {idx + 1}
                          </div>
                        );
                      })}
                    </div>

                    <span className="text-xs font-bold text-slate-500 tabular-nums">
                      Lượt trả lời: {currentOutcome.attempts}/{INTERACTIVE_GAME_MAX_ATTEMPTS}
                    </span>
                  </div>
                </div>
              </div>

              {/* Main Question Card */}
              <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-7 shadow-sm space-y-6">
                <div className="space-y-2">
                  <div className="text-xs sm:text-sm font-black uppercase tracking-wider text-teal-700">
                    Câu hỏi {currentIdx + 1} · {currentQuestion.level}
                  </div>
                  <h3 className="text-lg sm:text-2xl font-black text-slate-900 leading-snug">
                    {currentQuestion.prompt}
                  </h3>
                </div>

                {/* Answer Controls */}
                {(currentQuestion.format === 'mcq' || currentQuestion.format === 'choice') &&
                  currentQuestion.options && (
                    <div
                      className={`grid gap-3 ${
                        currentQuestion.options.length === 2
                          ? 'grid-cols-1 sm:grid-cols-2'
                          : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      {currentQuestion.options.map((opt, idx) => {
                        const isCorrectOpt = opt.trim() === currentQuestion.correctAnswer.trim();
                        const wasTriedWrong = currentOutcome.triedOptions.includes(opt);
                        const isLastSelected = currentOutcome.lastAnswer === opt;

                        let buttonStyle =
                          'bg-slate-50 hover:bg-teal-50/80 border-slate-200 hover:border-teal-500 text-slate-900';

                        if (isQuestionResolved) {
                          if (isCorrectOpt) {
                            buttonStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                          } else if (isLastSelected || wasTriedWrong) {
                            buttonStyle = 'bg-rose-50 border-rose-300 text-rose-800 opacity-80';
                          } else {
                            buttonStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-65';
                          }
                        } else if (wasTriedWrong) {
                          buttonStyle = 'bg-rose-50 border-rose-300 text-rose-700 opacity-75 cursor-not-allowed';
                        }

                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={isQuestionResolved || wasTriedWrong}
                            onClick={() => handleSubmitAnswer(opt)}
                            className={`min-h-[58px] p-4 rounded-2xl border-2 text-left transition-all flex items-center justify-between gap-3 ${
                              isQuestionResolved || wasTriedWrong ? 'cursor-default' : 'cursor-pointer active:scale-[0.99]'
                            } ${buttonStyle}`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-8 h-8 rounded-xl bg-white border border-slate-300 text-slate-800 font-black text-sm flex items-center justify-center shrink-0">
                                {OPTION_LETTERS[idx] ?? idx + 1}
                              </span>
                              <span className="text-base sm:text-lg font-extrabold leading-snug break-words">
                                {opt}
                              </span>
                            </div>

                            {isQuestionResolved && isCorrectOpt && (
                              <CheckCircle2 size={22} className="text-emerald-600 shrink-0" />
                            )}
                            {wasTriedWrong && !isCorrectOpt && (
                              <XCircle size={20} className="text-rose-500 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}

                {currentQuestion.format === 'fill' && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSubmitAnswer(fillInput);
                    }}
                    className="space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <div className="flex-1 flex items-center gap-2.5 bg-slate-50 border-2 border-slate-300 focus-within:border-teal-600 rounded-2xl px-4 py-2">
                        <input
                          ref={fillInputRef}
                          type="text"
                          value={fillInput}
                          disabled={isQuestionResolved}
                          onChange={(e) => setFillInput(e.target.value)}
                          placeholder={currentQuestion.inputPlaceholder ?? 'Nhập đáp án của em...'}
                          inputMode={currentQuestion.correctAnswer.includes('/') ? 'text' : 'decimal'}
                          className="w-full min-h-[44px] bg-transparent text-lg sm:text-xl font-black text-slate-900 placeholder:text-slate-400 outline-none"
                        />
                        {currentQuestion.unitLabel && (
                          <span className="text-sm sm:text-base font-extrabold text-slate-600 whitespace-nowrap shrink-0">
                            {currentQuestion.unitLabel}
                          </span>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={isQuestionResolved || !fillInput.trim()}
                        className="min-h-[56px] px-6 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 disabled:bg-slate-300 disabled:text-slate-500 text-white text-base font-black transition-colors cursor-pointer disabled:cursor-not-allowed shrink-0"
                      >
                        Kiểm tra đáp án
                      </button>
                    </div>

                    {currentOutcome.attempts === 1 && !isQuestionResolved && currentOutcome.lastAnswer && (
                      <p className="text-xs sm:text-sm font-semibold text-slate-500">
                        Đáp án em vừa thử: <span className="font-bold text-rose-700">{currentOutcome.lastAnswer}</span>. Hãy nhập lại đáp án mới nhé!
                      </p>
                    )}
                  </form>
                )}

                {/* Feedback, Hint Toggle, and Solution */}
                {feedbackState && (
                  <div
                    className={`rounded-2xl border-2 p-4 sm:p-5 space-y-3 ${
                      feedbackState.type === 'first_correct'
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                        : feedbackState.type === 'second_correct'
                          ? 'bg-sky-50 border-sky-300 text-sky-950'
                          : feedbackState.type === 'first_wrong'
                            ? 'bg-amber-50 border-amber-300 text-amber-950'
                            : 'bg-rose-50 border-rose-300 text-rose-950'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        {feedbackState.type === 'first_correct' || feedbackState.type === 'second_correct' ? (
                          <CheckCircle2
                            size={22}
                            className={`shrink-0 mt-0.5 ${
                              feedbackState.type === 'first_correct' ? 'text-emerald-600' : 'text-sky-600'
                            }`}
                          />
                        ) : (
                          <XCircle
                            size={22}
                            className={`shrink-0 mt-0.5 ${
                              feedbackState.type === 'first_wrong' ? 'text-amber-600' : 'text-rose-600'
                            }`}
                          />
                        )}
                        <div className="space-y-0.5">
                          <p className="text-base sm:text-lg font-black">{feedbackState.message}</p>
                          {feedbackState.type === 'first_correct' && (
                            <p className="text-sm font-bold text-emerald-700">+10 điểm cho câu hỏi này.</p>
                          )}
                          {feedbackState.type === 'second_correct' && (
                            <p className="text-sm font-bold text-sky-700">
                              Đúng ở lần thứ hai (0 điểm theo quy tắc tính điểm).
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Nút GỢI Ý chỉ xuất hiện khi trả lời sai lần đầu */}
                      {feedbackState.type === 'first_wrong' && !isQuestionResolved && (
                        <button
                          type="button"
                          onClick={handleToggleHint}
                          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 text-sm font-black shadow-xs transition-colors cursor-pointer shrink-0"
                        >
                          <Lightbulb size={18} />
                          <span>{showHint ? 'ẨN GỢI Ý' : 'GỢI Ý'}</span>
                        </button>
                      )}
                    </div>

                    {/* Nội dung gợi ý từng bước */}
                    {showHint && feedbackState.type === 'first_wrong' && !isQuestionResolved && (
                      <div className="bg-white/90 border border-amber-200 rounded-xl p-3.5 text-sm sm:text-base text-slate-800 leading-relaxed">
                        <span className="font-black text-amber-800">Gợi ý từng bước: </span>
                        {currentQuestion.hint}
                      </div>
                    )}

                    {/* Đáp án đúng và lời giải khi sai cả 2 lần */}
                    {feedbackState.type === 'second_wrong' && (
                      <div className="bg-white/95 border border-rose-200 rounded-xl p-4 space-y-2 text-sm sm:text-base text-slate-800">
                        <div>
                          <span className="font-black text-emerald-700">Đáp án đúng: </span>
                          <span className="font-black text-slate-900">
                            {currentQuestion.correctAnswer}
                            {currentQuestion.unitLabel ? ` ${currentQuestion.unitLabel}` : ''}
                          </span>
                        </div>
                        <p className="leading-relaxed">
                          <span className="font-black text-slate-900">Lời giải ngắn gọn: </span>
                          {currentQuestion.solution}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Nút chuyển câu tiếp theo / xem kết quả */}
                {isQuestionResolved && (
                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={handleGoNextQuestion}
                      className="min-h-[50px] inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-base font-black shadow-sm transition-colors cursor-pointer"
                    >
                      <span>
                        {currentIdx + 1 < selectedGame.questions.length
                          ? 'Câu tiếp theo'
                          : 'Hoàn thành & Xem tổng kết'}
                      </span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* ===================== 4. MÀN HÌNH TỔNG KẾT KẾT QUẢ ===================== */}
          {screen === 'summary' && (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="max-w-4xl mx-auto space-y-5"
            >
              <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
                {/* Header kết quả */}
                <div className="text-center space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center mx-auto shadow-sm">
                    <Trophy size={32} />
                  </div>
                  <p className="text-xs sm:text-sm font-black uppercase tracking-wider text-teal-700">
                    Kết quả · {selectedGame.title}
                  </p>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tabular-nums">
                    {summaryScore} / {INTERACTIVE_GAME_MAX_SCORE} điểm
                  </h2>
                  <p className="text-sm font-bold text-slate-500 tabular-nums">
                    Thời gian hoàn thành:{' '}
                    {timedOutFinish
                      ? 'Hết giờ (3 phút)'
                      : formatDurationVietnamese(completionSeconds)}
                  </p>
                </div>

                {/* Thông điệp phản hồi theo mức điểm */}
                <div className={`rounded-2xl border-2 p-4 sm:p-5 text-center space-y-1 ${tierFeedback.toneClass}`}>
                  <h3 className="text-xl sm:text-2xl font-black">{tierFeedback.title}</h3>
                  <p className="text-sm sm:text-base font-medium leading-relaxed">
                    {tierFeedback.message}
                  </p>
                </div>

                {/* Thống kê chi tiết 4 chỉ số bắt buộc */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center space-y-1">
                    <div className="text-2xl sm:text-3xl font-black text-emerald-700 tabular-nums">
                      {firstTryCount}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-emerald-950">
                      Đúng lần thứ nhất
                    </div>
                  </div>

                  <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4 text-center space-y-1">
                    <div className="text-2xl sm:text-3xl font-black text-sky-700 tabular-nums">
                      {secondTryCount}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-sky-950">
                      Đúng lần thứ hai
                    </div>
                  </div>

                  <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-center space-y-1">
                    <div className="text-2xl sm:text-3xl font-black text-rose-700 tabular-nums">
                      {wrongCount}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-rose-950">
                      Trả lời sai
                    </div>
                  </div>

                  <div className="bg-slate-100 border border-slate-200 rounded-2xl p-4 text-center space-y-1">
                    <div className="text-2xl sm:text-3xl font-black text-slate-700 tabular-nums">
                      {uncompletedCount}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-slate-900">
                      Chưa hoàn thành
                    </div>
                  </div>
                </div>

                {/* 3 nút chức năng bắt buộc */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={startGameSession}
                    className="min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm sm:text-base font-black shadow-sm transition-colors cursor-pointer"
                  >
                    <RotateCcw size={18} />
                    <span>CHƠI LẠI</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowSolutionsReview((prev) => !prev)}
                    className="min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-sm sm:text-base font-black shadow-sm transition-colors cursor-pointer"
                  >
                    <Eye size={18} />
                    <span>{showSolutionsReview ? 'ẨN LỜI GIẢI' : 'XEM LỜI GIẢI'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => (onBackToArena ? onBackToArena() : setScreen('list'))}
                    className="min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-sm sm:text-base font-black transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={18} />
                    <span>QUAY VỀ DANH SÁCH TRÒ CHƠI</span>
                  </button>
                </div>
              </div>

              {/* Khu vực xem lại đáp án & lời giải chi tiết cả 5 câu */}
              {showSolutionsReview && (
                <div className="bg-white border-2 border-slate-200 rounded-3xl p-5 sm:p-7 shadow-sm space-y-4">
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    Lời giải chi tiết 5 câu hỏi · {selectedGame.title}
                  </h3>

                  <div className="space-y-3.5">
                    {selectedGame.questions.map((q, idx) => {
                      const out = outcomes[idx];
                      const statusLabel =
                        out?.status === 'first_try'
                          ? 'Đúng lần 1 (+10 điểm)'
                          : out?.status === 'second_try'
                            ? 'Đúng lần 2 (0 điểm)'
                            : out?.status === 'wrong'
                              ? 'Trả lời sai (0 điểm)'
                              : 'Chưa hoàn thành (0 điểm)';

                      const statusColor =
                        out?.status === 'first_try'
                          ? 'text-emerald-700'
                          : out?.status === 'second_try'
                            ? 'text-sky-700'
                            : out?.status === 'wrong'
                              ? 'text-rose-700'
                              : 'text-slate-500';

                      return (
                        <div
                          key={q.id}
                          className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-black">
                            <span className="text-slate-700">
                              Câu {idx + 1}/5 · {q.level}
                            </span>
                            <span className={statusColor}>{statusLabel}</span>
                          </div>

                          <p className="text-sm sm:text-base font-extrabold text-slate-900">
                            {q.prompt}
                          </p>

                          <div className="text-xs sm:text-sm space-y-1 text-slate-700">
                            {out?.lastAnswer && (
                              <p>
                                <span className="font-bold">Câu trả lời của em:</span>{' '}
                                {out.lastAnswer}
                                {q.unitLabel && q.format === 'fill' ? ` ${q.unitLabel}` : ''}
                              </p>
                            )}
                            <p>
                              <span className="font-bold text-emerald-700">Đáp án đúng:</span>{' '}
                              <span className="font-black text-slate-900">
                                {q.correctAnswer}
                                {q.unitLabel ? ` ${q.unitLabel}` : ''}
                              </span>
                            </p>
                            <p className="leading-relaxed">
                              <span className="font-bold text-slate-900">Lời giải:</span>{' '}
                              {q.solution}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default InteractiveGamesHub;
