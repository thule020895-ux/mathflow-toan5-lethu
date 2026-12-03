import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Compass,
  Sparkles,
  Trophy,
  Bell,
  BookOpen,
  ArrowRight,
  ChevronRight,
  Search
} from 'lucide-react';
import { ExploreTopicId } from './ExplorePanel';
import { ConquerSubTab } from './ConquerHubPanel';

interface HomeLandingPanelProps {
  onNavigateTab: (tab: 'explore' | 'fun' | 'conquer') => void;
  onNavigateExploreTopic?: (topicId: ExploreTopicId) => void;
  onNavigateConquerSubTab?: (subTab: ConquerSubTab) => void;
  onOpenSearch?: () => void;
}

const SLIDE_ITEMS = [
  { id: 0, label: '1. Giới thiệu' },
  { id: 1, label: '2. Không gian học tập' },
  { id: 2, label: '3. Chuyên đề Toán 5' },
  { id: 3, label: '4. Hướng dẫn & Tác giả' },
];

export const HomeLandingPanel: React.FC<HomeLandingPanelProps> = ({
  onNavigateTab,
  onNavigateExploreTopic,
  onNavigateConquerSubTab,
  onOpenSearch,
}) => {
  // Ảnh chân dung cố định của tác giả Cô giáo Lê Thị Thu (ĐÃ KHÓA CỐ ĐỊNH)
  const teacherPhoto = 'https://i.ibb.co/zHLQGR6Y/1.png';

  const [activeSlide, setActiveSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastGestureTimeRef = useRef<number>(0);
  const pointerCleanupRef = useRef<(() => void) | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const touchLastRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const updateMatch = () => setIsDesktop(mq.matches);
    updateMatch();
    mq.addEventListener('change', updateMatch);
    return () => mq.removeEventListener('change', updateMatch);
  }, []);

  useEffect(() => {
    return () => {
      pointerCleanupRef.current?.();
    };
  }, []);

  const goToSlide = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(SLIDE_ITEMS.length - 1, index));
    setActiveSlide(clamped);
  }, []);

  const goNext = useCallback(() => {
    setActiveSlide((prev) => (prev + 1) % SLIDE_ITEMS.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveSlide((prev) => (prev - 1 + SLIDE_ITEMS.length) % SLIDE_ITEMS.length);
  }, []);

  // Hỗ trợ điều hướng bàn phím mũi tên trái/phải/lên/xuống trên máy tính (capture phase ở window)
  useEffect(() => {
    if (!isDesktop) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) {
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isDesktop, goNext, goPrev]);

  // Chặn thao tác kéo làm mới trang (pull-to-refresh) / cuộn mặc định khi vuốt lên/xuống trên màn hình cảm ứng lớn
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !isDesktop) return;
    const preventNativeTouchScroll = (e: TouchEvent) => {
      if (e.touches.length !== 1 || !touchStartRef.current) return;
      const touch = e.touches[0];
      const moved = Math.hypot(
        touch.clientX - touchStartRef.current.x,
        touch.clientY - touchStartRef.current.y
      );
      if (moved > 6 && e.cancelable) {
        e.preventDefault();
      }
    };
    el.addEventListener('touchmove', preventNativeTouchScroll, { passive: false });
    return () => el.removeEventListener('touchmove', preventNativeTouchScroll);
  }, [isDesktop]);

  // Hỗ trợ cuộn / vuốt ngang hoặc dọc trên trackpad và chuột để chuyển màn mượt mà
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!isDesktop) return;
    const now = Date.now();
    if (now - lastGestureTimeRef.current < 420) return;

    const unitScale = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? window.innerHeight : 1;
    const dx = e.deltaX * unitScale;
    const dy = e.deltaY * unitScale;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (absX > absY && absX > 12) {
      lastGestureTimeRef.current = now;
      if (dx > 0) goNext();
      else goPrev();
      return;
    }

    if (absY > 12) {
      lastGestureTimeRef.current = now;
      if (dy > 0) goNext();
      else goPrev();
    }
  };

  // Hỗ trợ nhấp chuột hoặc kéo vuốt ngang/dọc bằng chuột (kể cả khi thả chuột ngoài khung)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDesktop || e.button !== 0 || e.pointerType === 'touch') return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, textarea, select, [role="button"]')) return;

    pointerCleanupRef.current?.();
    const startX = e.clientX;
    const startY = e.clientY;

    const finishPointer = (endEvent: PointerEvent) => {
      cleanup();
      const dx = endEvent.clientX - startX;
      const dy = endEvent.clientY - startY;
      const absX = Math.abs(dx);
      const absY = Math.abs(dy);
      const dist = Math.hypot(dx, dy);

      if (absX > 28 && absX >= absY) {
        lastGestureTimeRef.current = Date.now();
        if (dx < 0) goNext();
        else goPrev();
        return;
      }

      if (absY > 28 && absY > absX) {
        lastGestureTimeRef.current = Date.now();
        if (dy < 0) goNext();
        else goPrev();
        return;
      }

      const endTarget = endEvent.target as HTMLElement | null;
      if (endTarget?.closest('button, a, input, textarea, select, [role="button"]')) return;

      if (dist < 8 && !window.getSelection()?.toString()) {
        goNext();
      }
    };

    const cleanup = () => {
      window.removeEventListener('pointerup', finishPointer);
      window.removeEventListener('pointercancel', finishPointer);
      pointerCleanupRef.current = null;
    };

    window.addEventListener('pointerup', finishPointer);
    window.addEventListener('pointercancel', finishPointer);
    pointerCleanupRef.current = cleanup;
  };

  // Hỗ trợ vuốt cảm ứng ngang hoặc dọc (lên/xuống) trên màn hình cảm ứng máy tính / bảng tương tác / ti vi
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDesktop || e.touches.length !== 1) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('button, a, input, textarea, select, [role="button"]')) return;
    const touch = e.touches[0];
    const point = { x: touch.clientX, y: touch.clientY };
    touchStartRef.current = point;
    touchLastRef.current = point;
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!isDesktop || !touchStartRef.current || e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchLastRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const finishTouch = (endPoint?: { x: number; y: number }, targetEl?: HTMLElement | null) => {
    if (!isDesktop || !touchStartRef.current) return;
    const start = touchStartRef.current;
    const end = endPoint || touchLastRef.current || start;
    touchStartRef.current = null;
    touchLastRef.current = null;

    const now = Date.now();
    if (now - lastGestureTimeRef.current < 320) return;

    if (targetEl?.closest('button, a, input, textarea, select, [role="button"]')) return;

    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);
    const dist = Math.hypot(dx, dy);

    if (absX > 28 && absX >= absY) {
      lastGestureTimeRef.current = now;
      if (dx < 0) goNext();
      else goPrev();
      return;
    }

    if (absY > 28 && absY > absX) {
      lastGestureTimeRef.current = now;
      if (dy < 0) goNext();
      else goPrev();
      return;
    }

    if (dist < 10) {
      lastGestureTimeRef.current = now;
      goNext();
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    const endPoint = touch ? { x: touch.clientX, y: touch.clientY } : undefined;
    finishTouch(endPoint, e.target as HTMLElement | null);
  };

  const handleTouchCancel = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.changedTouches[0];
    const endPoint = touch ? { x: touch.clientX, y: touch.clientY } : undefined;
    finishTouch(endPoint, e.target as HTMLElement | null);
  };

  const exploreTopicsList: { id: ExploreTopicId; title: string; subtitle: string; icon: string }[] = [
    {
      id: 'geom_measure',
      title: 'Hình Học & Đo Lường',
      subtitle: 'Hình phẳng, Khai triển 3D, Thể tích & Bảng đổi đơn vị',
      icon: '📐',
    },
    {
      id: 'map_scale',
      title: 'Tỉ Lệ Bản Đồ & Ứng Dụng',
      subtitle: 'Mô phỏng bản đồ tương tác, thước đo, tính khoảng cách thực tế và bản vẽ mặt bằng',
      icon: '🗺️',
    },
    {
      id: 'motion',
      title: 'Toán Chuyển Động Đều',
      subtitle: 'Mô phỏng 2 xe chạy cùng chiều, ngược chiều, s = v × t',
      icon: '🚗',
    },
    {
      id: 'two_numbers',
      title: 'Bài Toán Tìm Hai Số',
      subtitle: 'Tổng – Hiệu, Tổng – Tỉ, Hiệu – Tỉ & Tìm phân số của một số',
      icon: '⚖️',
    },
    {
      id: 'percentage',
      title: 'Tỉ Số Phần Trăm',
      subtitle: 'Mô phỏng 100 ô, 3 bài toán cơ bản, bài toán lãi suất thực tế',
      icon: '📊',
    },
    {
      id: 'prob_stats',
      title: 'Xác Suất & Thống Kê',
      subtitle: 'Vòng quay may mắn, tung xúc xắc, biểu đồ quạt tròn và cột',
      icon: '🎲',
    },
  ];

  const handleTopicClick = (topicId: ExploreTopicId) => {
    if (onNavigateExploreTopic) {
      onNavigateExploreTopic(topicId);
    } else {
      onNavigateTab('explore');
    }
  };

  const handleConquerSubClick = (subTab: ConquerSubTab) => {
    if (onNavigateConquerSubTab) {
      onNavigateConquerSubTab(subTab);
    } else {
      onNavigateTab('conquer');
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-white lg:flex-1 lg:min-h-0 lg:flex lg:flex-col lg:overflow-hidden lg:touch-none lg:overscroll-none select-none sm:select-auto lg:select-none lg:cursor-pointer"
      onWheel={handleWheel}
      onPointerDown={handlePointerDown}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchCancel}
      title={isDesktop ? 'Nhấp chuột hoặc vuốt ngang/dọc để chuyển phần' : undefined}
    >
      {/* Khung trượt: Điện thoại xếp dọc kéo trượt xuống, Máy tính xếp ngang lướt sang trái */}
      <div className="w-full lg:flex-1 lg:min-h-0 lg:overflow-hidden">
        <div
          className="flex flex-col lg:flex-row w-full lg:h-full lg:transition-transform lg:duration-500 lg:ease-out"
          style={isDesktop ? { transform: `translateX(-${activeSlide * 100}%)` } : undefined}
        >
          {/* ================= MÀN 1: HERO BANNER TOÀN MÀN HÌNH ================= */}
          <section className="relative w-full shrink-0 lg:h-full lg:overflow-hidden lg:touch-none lg:overscroll-none flex flex-col bg-gradient-to-br from-emerald-900 via-teal-900 to-slate-900 text-white py-12 sm:py-14 lg:py-5 xl:py-8 px-4 sm:px-8 lg:px-12 xl:px-16 border-b lg:border-b-0 border-emerald-500/30">
            {/* Họa tiết ô ly toán học nền */}
            <div className="absolute inset-0 pointer-events-none opacity-10">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="mathGrid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                    <circle cx="20" cy="20" r="1.5" fill="currentColor" opacity="0.3" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#mathGrid)" />
              </svg>
            </div>

            {/* Hiệu ứng ánh sáng dịu */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 w-full max-w-[1400px] mx-auto my-auto flex flex-col items-center text-center gap-6 lg:gap-5 xl:gap-8">
              {/* Tiêu đề & mô tả chính giữa */}
              <div className="space-y-3 xl:space-y-4 max-w-4xl mx-auto">
                <h1 className="text-3xl sm:text-5xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-[1.16] text-white text-balance">
                  Khám Phá Toán Học Cùng{' '}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-emerald-300 to-teal-200">
                    MathFlow 5
                  </span>
                </h1>

                <p className="text-base sm:text-lg lg:text-lg xl:text-2xl text-emerald-100/95 font-medium max-w-3xl mx-auto leading-relaxed">
                  Ứng dụng giúp các em khám phá Toán học qua mô phỏng trực quan, trò chơi tương tác và trải nghiệm học tập thú vị.
                </p>
              </div>

              {/* Nút tìm kiếm nhanh nổi bật ở giữa */}
              {onOpenSearch && (
                <div className="flex justify-center w-full">
                  <button
                    onClick={onOpenSearch}
                    className="inline-flex items-center justify-center gap-3 bg-gradient-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-sm sm:text-base xl:text-lg px-6 sm:px-9 py-3.5 xl:py-4 rounded-2xl shadow-lg shadow-amber-500/25 transition-all hover:scale-[1.02] active:scale-95 border-2 border-amber-200 cursor-pointer max-w-full"
                    title="Bấm để mở công cụ tìm kiếm nhanh tất cả nội dung trong MathFlow"
                  >
                    <Search size={22} className="stroke-[2.5] shrink-0" />
                    <span className="truncate">Tìm Kiếm Nhanh Chuyên Đề &amp; Bài Học Trong App</span>
                    <span className="hidden sm:inline text-xs md:text-sm bg-slate-900/15 px-3 py-1 rounded-lg font-mono whitespace-nowrap shrink-0">
                      Ctrl + K
                    </span>
                  </button>
                </div>
              )}

              {/* 3 Khung điểm nhấn cân đối chính giữa */}
              <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 xl:gap-7 pt-1">
                <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-2xl sm:rounded-3xl py-6 lg:py-6 xl:py-9 px-6 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl sm:text-3xl xl:text-4xl font-black text-white leading-tight">
                    6 Chuyên đề
                  </span>
                  <span className="text-sm sm:text-base xl:text-lg text-emerald-200 mt-2 font-semibold">
                    Trọng tâm Toán 5
                  </span>
                </div>

                <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-2xl sm:rounded-3xl py-6 lg:py-6 xl:py-9 px-6 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl sm:text-3xl xl:text-4xl font-black text-white leading-tight">
                    100% Trực quan
                  </span>
                  <span className="text-sm sm:text-base xl:text-lg text-emerald-200 mt-2 font-semibold">
                    Mô phỏng 3D sinh động
                  </span>
                </div>

                <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-2xl sm:rounded-3xl py-6 lg:py-6 xl:py-9 px-6 flex flex-col items-center justify-center text-center">
                  <span className="text-2xl sm:text-3xl xl:text-4xl font-black text-white leading-tight">
                    Tự sửa lỗi
                  </span>
                  <span className="text-sm sm:text-base xl:text-lg text-emerald-200 mt-2 font-semibold">
                    Bảng tính tự chấm điểm
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* ================= MÀN 2: BA KHÔNG GIAN HỌC TẬP SÁNG TẠO ================= */}
          <section className="w-full shrink-0 lg:h-full lg:overflow-hidden lg:touch-none lg:overscroll-none flex flex-col bg-white py-12 sm:py-14 lg:py-5 xl:py-8 px-4 sm:px-8 lg:px-12 xl:px-16 border-b lg:border-b-0 border-slate-100">
            <div className="w-full max-w-[1400px] mx-auto my-auto">
              <div className="text-center space-y-2.5 xl:space-y-3 mb-6 xl:mb-10">
                <div className="inline-flex items-center gap-2 text-emerald-700 text-xs sm:text-sm lg:text-base font-black uppercase tracking-[0.18em]">
                  <Sparkles size={16} className="text-emerald-600" />
                  <span>Lộ trình học tập toàn diện</span>
                </div>
                <h2 className="text-3xl sm:text-4xl xl:text-5xl font-black text-slate-900 tracking-tight">
                  Ba Không gian học tập sáng tạo
                </h2>
                <p className="text-base sm:text-lg xl:text-xl text-slate-600 max-w-4xl mx-auto font-medium leading-relaxed">
                  Đáp ứng được những mục tiêu và nhu cầu học tập đa dạng của học sinh.
                </p>
              </div>

              {/* Lưới 3 thẻ cân đối chính giữa */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 xl:gap-8 w-full">
                {/* KHÔNG GIAN 1: KHÁM PHÁ TRI THỨC */}
                <div className="group bg-white rounded-3xl p-6 xl:p-8 border-2 border-emerald-100 hover:border-emerald-500 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-5 xl:gap-7">
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-15 h-15 xl:w-16 xl:h-16 shrink-0 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center shadow-md shadow-emerald-600/25 group-hover:scale-105 transition-transform">
                        <Compass className="w-8 h-8" />
                      </div>
                      <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-emerald-700 leading-snug">
                        Không gian 1 · Kiến thức nền tảng
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-2xl xl:text-[1.75rem] font-black text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                        Khám Phá Tri Thức
                      </h3>
                      <p className="text-sm sm:text-base xl:text-[17px] text-slate-600 leading-relaxed">
                        Hiểu sâu bản chất công thức qua mô phỏng 3D, thanh trượt tương tác và bảng thực hành tự sửa lỗi.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigateTab('explore')}
                    className="w-full py-3.5 xl:py-4 px-5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-black text-sm sm:text-base xl:text-lg rounded-2xl transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    <span>Vào Khám Phá Ngay</span>
                    <ArrowRight size={18} />
                  </button>
                </div>

                {/* KHÔNG GIAN 2: TRẢI NGHIỆM VUI HỌC */}
                <div className="group bg-white rounded-3xl p-6 xl:p-8 border-2 border-violet-100 hover:border-violet-500 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-5 xl:gap-7">
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-15 h-15 xl:w-16 xl:h-16 shrink-0 rounded-2xl bg-gradient-to-tr from-violet-600 to-purple-500 text-white flex items-center justify-center shadow-md shadow-violet-600/25 group-hover:scale-105 transition-transform">
                        <Sparkles className="w-8 h-8" />
                      </div>
                      <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-violet-700 leading-snug">
                        Không gian 2 · Chơi mà học
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-2xl xl:text-[1.75rem] font-black text-slate-900 group-hover:text-violet-700 transition-colors leading-snug">
                        Trải Nghiệm Vui Học
                      </h3>
                      <p className="text-sm sm:text-base xl:text-[17px] text-slate-600 leading-relaxed">
                        Củng cố kỹ năng giải toán qua hệ thống trắc nghiệm theo chuyên đề và các mini-game toán học hào hứng.
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => onNavigateTab('fun')}
                    className="w-full py-3.5 xl:py-4 px-5 bg-violet-600 hover:bg-violet-700 active:scale-95 text-white font-black text-sm sm:text-base xl:text-lg rounded-2xl transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
                  >
                    <span>Vào Vui Học Ngay</span>
                    <ArrowRight size={18} />
                  </button>
                </div>

                {/* KHÔNG GIAN 3: CHINH PHỤC ĐỈNH CAO */}
                <div className="group bg-white rounded-3xl p-6 xl:p-8 border-2 border-rose-100 hover:border-rose-500 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between gap-5 xl:gap-7">
                  <div className="space-y-5">
                    <div className="flex items-center gap-4">
                      <div className="w-15 h-15 xl:w-16 xl:h-16 shrink-0 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 text-white flex items-center justify-center shadow-md shadow-rose-600/25 group-hover:scale-105 transition-transform">
                        <Trophy className="w-8 h-8" />
                      </div>
                      <span className="text-xs sm:text-sm font-black uppercase tracking-wider text-rose-700 leading-snug">
                        Không gian 3 · Khẳng định tài năng
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      <h3 className="text-2xl xl:text-[1.75rem] font-black text-slate-900 group-hover:text-rose-700 transition-colors leading-snug">
                        Chinh Phục Đỉnh Cao
                      </h3>
                      <p className="text-sm sm:text-base xl:text-[17px] text-slate-600 leading-relaxed">
                        Thi đấu đấu trường Rung Chuông Vàng kịch tính và chinh phục 20 bộ đề thi học sinh giỏi toán nâng cao.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => handleConquerSubClick('challenge')}
                      className="py-3.5 xl:py-4 px-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 active:scale-95 text-white font-black text-sm sm:text-base rounded-2xl transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
                    >
                      <Trophy size={17} />
                      <span>Thử Thách</span>
                    </button>
                    <button
                      onClick={() => handleConquerSubClick('bell')}
                      className="py-3.5 xl:py-4 px-3 bg-rose-600 hover:bg-rose-700 active:scale-95 text-white font-black text-sm sm:text-base rounded-2xl transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer whitespace-nowrap"
                    >
                      <Bell size={17} />
                      <span>Chuông Vàng</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================= MÀN 3: CÁC DẠNG TOÁN TRỌNG TÂM TOÁN 5 ================= */}
          <section className="w-full shrink-0 lg:h-full lg:overflow-hidden lg:touch-none lg:overscroll-none flex flex-col bg-gradient-to-br from-emerald-900 via-emerald-950 to-teal-950 text-white py-12 sm:py-14 lg:py-5 xl:py-8 px-4 sm:px-8 lg:px-12 xl:px-16">
            <div className="w-full max-w-[1400px] mx-auto my-auto">
              <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-b border-emerald-700/60 pb-4 xl:pb-6 mb-5 xl:mb-8">
                <div className="space-y-1.5">
                  <span className="text-amber-300 text-xs sm:text-sm lg:text-base font-black uppercase tracking-[0.16em] block">
                    Chọn nhanh chuyên đề
                  </span>
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-white">
                    Các Dạng Toán Trọng Tâm Toán 5
                  </h3>
                  <p className="text-sm sm:text-base xl:text-lg text-emerald-100/90 font-medium pt-0.5">
                    • Học Toán dễ dàng hơn qua mô hình trực quan và các bài toán thực tiễn gần gũi.
                  </p>
                </div>
                <button
                  onClick={() => onNavigateTab('explore')}
                  className="px-5 py-3 bg-emerald-700 hover:bg-emerald-600 text-white text-sm sm:text-base font-bold rounded-xl transition-all flex items-center gap-2 shrink-0 cursor-pointer whitespace-nowrap"
                >
                  <span>Xem toàn bộ chuyên đề</span>
                  <ChevronRight size={18} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 xl:gap-6 w-full">
                {exploreTopicsList.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleTopicClick(item.id)}
                    className="text-left bg-white/10 hover:bg-white/20 border border-white/15 hover:border-amber-300/60 rounded-2xl sm:rounded-3xl p-5 xl:p-7 transition-all duration-200 cursor-pointer group flex items-start gap-4 lg:gap-5"
                  >
                    <span className="text-3xl sm:text-4xl p-3 rounded-2xl bg-white/10 group-hover:scale-110 transition-transform shrink-0">
                      {item.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-base sm:text-lg xl:text-xl text-white group-hover:text-amber-300 transition-colors leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm xl:text-base text-emerald-100/85 line-clamp-2 mt-1.5 leading-relaxed">
                        {item.subtitle}
                      </p>
                    </div>
                    <ChevronRight
                      size={20}
                      className="text-emerald-300 group-hover:translate-x-1 transition-transform shrink-0 self-center"
                    />
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ================= MÀN 4: HƯỚNG DẪN HỌC TẬP CÙNG MATHFLOW & TÁC GIẢ ================= */}
          <section
            id="huong-dan-hoc-tap"
            className="w-full shrink-0 lg:h-full lg:overflow-hidden lg:touch-none lg:overscroll-none flex flex-col bg-slate-50 py-10 sm:py-12 lg:py-4 xl:py-5 px-4 sm:px-8 lg:px-12 xl:px-16"
          >
            <div className="w-full max-w-[1400px] mx-auto my-auto space-y-5 xl:space-y-8">
              <div>
                {/* Tiêu đề mục Hướng dẫn học tập */}
                <div className="text-center space-y-1.5 mb-4 xl:mb-6">
                  <div className="inline-flex items-center gap-2 text-blue-700 text-xs sm:text-sm font-black uppercase tracking-[0.16em]">
                    <BookOpen size={15} className="text-blue-600" />
                    <span>Phương pháp học tập tự chủ &amp; hiệu quả</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl xl:text-4xl font-black text-slate-900 tracking-tight">
                    Hướng Dẫn Học Tập Cùng MathFlow
                  </h2>
                  <p className="text-xs sm:text-sm xl:text-base text-slate-600 max-w-4xl mx-auto font-medium">
                    Các tính năng thông minh giúp các em học sinh và Quý Thầy Cô khai thác hiệu quả nhất trong học tập và giảng dạy.
                  </p>
                </div>

                {/* 4 Hướng dẫn cốt lõi gọn gàng trên 1 hàng */}
                <div className="w-full bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 text-white rounded-2xl sm:rounded-3xl p-4 sm:p-5 xl:p-6 shadow-xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 xl:gap-5">
                    <div className="bg-white/10 rounded-2xl p-4 xl:p-5 border border-white/10 space-y-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 shrink-0 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-black text-base">
                          ⛶
                        </div>
                        <h5 className="font-bold text-sm sm:text-base text-white leading-snug">
                          Chế độ Toàn màn hình
                        </h5>
                      </div>
                      <p className="text-xs sm:text-[13px] xl:text-sm text-slate-200/90 leading-relaxed">
                        Bấm nút phóng to góc trên bên phải để học tập tập trung tối đa, không bị ảnh hưởng bởi thông báo khác.
                      </p>
                    </div>

                    <div className="bg-white/10 rounded-2xl p-4 xl:p-5 border border-white/10 space-y-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 shrink-0 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-black text-base">
                          🔄
                        </div>
                        <h5 className="font-bold text-sm sm:text-base text-white leading-snug">
                          Bảng Tương Tác &amp; Giải Mẫu
                        </h5>
                      </div>
                      <p className="text-xs sm:text-[13px] xl:text-sm text-slate-200/90 leading-relaxed">
                        Xem bài giải mẫu ở số liệu đầu tiên. Khi đổi số đo, tự điền kết quả vào bảng tính để hệ thống tự chấm điểm.
                      </p>
                    </div>

                    <div className="bg-white/10 rounded-2xl p-4 xl:p-5 border border-white/10 space-y-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 shrink-0 rounded-xl bg-blue-500/20 text-blue-300 flex items-center justify-center font-black text-base">
                          💡
                        </div>
                        <h5 className="font-bold text-sm sm:text-base text-white leading-snug">
                          Tận dụng Nút Gợi ý
                        </h5>
                      </div>
                      <p className="text-xs sm:text-[13px] xl:text-sm text-slate-200/90 leading-relaxed">
                        Khi gặp bài toán khó, đừng vội nản lòng. Hãy bấm &quot;Xem gợi ý&quot; để mở khóa nút thắt của bài toán.
                      </p>
                    </div>

                    <div className="bg-white/10 rounded-2xl p-4 xl:p-5 border border-white/10 space-y-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 shrink-0 rounded-xl bg-rose-500/20 text-rose-300 flex items-center justify-center font-black text-base">
                          📺
                        </div>
                        <h5 className="font-bold text-sm sm:text-base text-white leading-snug">
                          Dành cho Thầy Cô &amp; Lớp học
                        </h5>
                      </div>
                      <p className="text-xs sm:text-[13px] xl:text-sm text-slate-200/90 leading-relaxed">
                        Giao diện được tối ưu hóa cho màn hình cảm ứng, bảng thông minh và máy chiếu giảng dạy trực quan tại lớp.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Thông điệp tác giả với khoảng cách cân đối hài hòa trong Màn 4 */}
              <div className="w-full bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 xl:p-7 border-2 border-emerald-500 shadow-md shadow-emerald-900/5 hover:shadow-lg hover:border-emerald-600 transition-all flex flex-col md:flex-row items-center gap-5 lg:gap-7 text-center md:text-left">
                {/* Khung ảnh chân dung Cô giáo Lê Thị Thu (ĐÃ KHÓA CỐ ĐỊNH) */}
                <div className="relative shrink-0 select-none">
                  <div className="w-24 h-24 sm:w-26 sm:h-26 xl:w-28 xl:h-28 rounded-2xl overflow-hidden border-2 border-emerald-500 shadow-md shadow-emerald-700/20 bg-emerald-50 flex items-center justify-center">
                    <img
                      src={teacherPhoto}
                      alt="Cô giáo Lê Thị Thu"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                      loading="eager"
                    />
                  </div>
                </div>

                <div className="space-y-2 flex-1">
                  <h4 className="text-lg sm:text-xl xl:text-2xl font-black text-red-600 tracking-wide select-none">
                    MathFlow – Khơi Nguồn Đam Mê Toán Học Số
                  </h4>

                  <p className="text-xs sm:text-sm xl:text-[15px] text-slate-700 leading-relaxed italic font-medium">
                    &quot;Với tâm huyết mang công nghệ số và phương pháp học tập trực quan sinh động đến với các em học sinh lớp 5, MathFlow được xây dựng với mong muốn biến những con số, hình khối khô khan thành những trải nghiệm đầy hứng khởi và niềm vui khám phá.&quot;
                  </p>

                  <p className="text-xs sm:text-sm xl:text-[15px] font-bold text-emerald-800 pt-1.5 border-t border-emerald-100">
                    Tác giả phần mềm: Cô giáo Lê Thị Thu – Trường PTDT Bán trú Tiểu học Hội Nga, xã Quỳ Châu, tỉnh Nghệ An.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Thanh chuyển màn hình ngang ở cạnh dưới (chỉ hiển thị trên máy tính) */}
      <div className="hidden lg:flex items-center justify-center gap-2 sm:gap-3 px-6 py-2.5 bg-white border-t border-slate-200 shrink-0 z-20 cursor-default">
        {SLIDE_ITEMS.map((slide) => {
          const isActive = activeSlide === slide.id;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => goToSlide(slide.id)}
              className={`px-4 py-1.5 rounded-xl text-xs xl:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {slide.label}
            </button>
          );
        })}
        <span className="ml-2 text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
          Nhấp hoặc vuốt ngang / dọc · {activeSlide + 1} / {SLIDE_ITEMS.length}
        </span>
      </div>
    </div>
  );
};

export default HomeLandingPanel;
