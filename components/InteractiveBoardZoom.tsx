import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Maximize2, Minimize2 } from 'lucide-react';

export const ZOOM_LEVELS = [0.85, 1, 1.15, 1.3, 1.45, 1.6] as const;

interface BoardZoomContextValue {
  zoom: number;
  setZoom: React.Dispatch<React.SetStateAction<number>>;
  zoomIn: () => void;
  zoomOut: () => void;
  resetZoom: () => void;
  isExpanded: boolean;
  toggleExpanded: () => void;
  setExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}

const BoardZoomContext = createContext<BoardZoomContextValue>({
  zoom: 1,
  setZoom: () => {},
  zoomIn: () => {},
  zoomOut: () => {},
  resetZoom: () => {},
  isExpanded: false,
  toggleExpanded: () => {},
  setExpanded: () => {},
});

export const useBoardZoom = () => useContext(BoardZoomContext);

export const BoardZoomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [zoom, setZoom] = useState<number>(1);
  const [isExpanded, setExpanded] = useState<boolean>(false);

  const zoomIn = useCallback(() => {
    setZoom((prev) => {
      const next = ZOOM_LEVELS.find((lvl) => lvl > prev + 0.01);
      return next ?? ZOOM_LEVELS[ZOOM_LEVELS.length - 1];
    });
  }, []);

  const zoomOut = useCallback(() => {
    setZoom((prev) => {
      const reversed = [...ZOOM_LEVELS].reverse();
      const next = reversed.find((lvl) => lvl < prev - 0.01);
      return next ?? ZOOM_LEVELS[0];
    });
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(1);
  }, []);

  const toggleExpanded = useCallback(() => {
    setExpanded((prev) => !prev);
  }, []);

  useEffect(() => {
    if (!isExpanded) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded]);

  return (
    <BoardZoomContext.Provider
      value={{
        zoom,
        setZoom,
        zoomIn,
        zoomOut,
        resetZoom,
        isExpanded,
        toggleExpanded,
        setExpanded,
      }}
    >
      {children}
    </BoardZoomContext.Provider>
  );
};

interface BoardZoomControlsProps {
  variant?: 'header' | 'light';
  showExpand?: boolean;
  className?: string;
}

export const BoardZoomControls: React.FC<BoardZoomControlsProps> = ({
  variant = 'header',
  showExpand = true,
  className = '',
}) => {
  const { zoom, zoomIn, zoomOut, resetZoom, isExpanded, toggleExpanded } = useBoardZoom();
  const minZoom = ZOOM_LEVELS[0];
  const maxZoom = ZOOM_LEVELS[ZOOM_LEVELS.length - 1];
  const pct = Math.round(zoom * 100);

  const isHeader = variant === 'header';

  return (
    <div
      className={`no-tv-scale inline-flex items-center gap-1 rounded-xl p-1 shrink-0 ${
        isHeader
          ? 'bg-black/25 border border-white/25 text-white backdrop-blur-md'
          : 'bg-white border border-slate-200 text-slate-800 shadow-sm'
      } ${className}`}
    >
      <button
        type="button"
        onClick={zoomOut}
        disabled={zoom <= minZoom + 0.01}
        title="Thu nhỏ chữ và bảng tương tác"
        aria-label="Thu nhỏ"
        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
          isHeader ? 'hover:bg-white/15 text-white' : 'hover:bg-slate-100 text-slate-700'
        }`}
      >
        <ZoomOut size={16} />
      </button>

      <button
        type="button"
        onClick={resetZoom}
        title="Khôi phục cỡ mặc định (100%)"
        className={`px-2 h-8 rounded-lg text-xs font-black tabular-nums flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
          zoom !== 1
            ? isHeader
              ? 'bg-amber-400 text-slate-950'
              : 'bg-amber-100 text-amber-900 border border-amber-300'
            : isHeader
              ? 'text-white/95 hover:bg-white/15'
              : 'text-slate-800 hover:bg-slate-100'
        }`}
      >
        <span>{pct}%</span>
        {zoom !== 1 && <RotateCcw size={12} />}
      </button>

      <button
        type="button"
        onClick={zoomIn}
        disabled={zoom >= maxZoom - 0.01}
        title="Phóng to chữ và bảng tương tác (Chiếu Tivi)"
        aria-label="Phóng to"
        className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
          isHeader ? 'hover:bg-white/15 text-white' : 'hover:bg-slate-100 text-slate-700'
        }`}
      >
        <ZoomIn size={16} />
      </button>

      {showExpand && (
        <>
          <div className={`w-px h-5 mx-0.5 ${isHeader ? 'bg-white/25' : 'bg-slate-200'}`} />
          <button
            type="button"
            onClick={toggleExpanded}
            title={isExpanded ? 'Thu gọn bảng (Esc)' : 'Phóng to bảng toàn màn hình'}
            className={`px-2.5 h-8 rounded-lg text-xs font-extrabold flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap shrink-0 ${
              isExpanded
                ? 'bg-rose-500 hover:bg-rose-600 text-white'
                : isHeader
                  ? 'bg-white/15 hover:bg-white/25 text-white'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            <span className="hidden sm:inline">{isExpanded ? 'Thu gọn' : 'Phóng to bảng'}</span>
          </button>
        </>
      )}
    </div>
  );
};

interface InteractiveBoardShellProps {
  title: string;
  headerGradientClass?: string;
  children: React.ReactNode;
  className?: string;
}

export const InteractiveBoardShell: React.FC<InteractiveBoardShellProps> = ({
  title,
  headerGradientClass = 'bg-gradient-to-r from-emerald-800 via-teal-800 to-cyan-900',
  children,
  className = '',
}) => {
  const { zoom, isExpanded } = useBoardZoom();

  if (isExpanded) {
    return (
      <div className="fixed inset-0 z-50 bg-white flex flex-col overflow-hidden">
        <div
          className={`${headerGradientClass} text-white px-4 py-2.5 shadow-md shrink-0 flex items-center justify-between gap-3 no-tv-scale`}
        >
          <span className="text-sm sm:text-base font-black uppercase tracking-tight truncate">
            {title}
          </span>
          <BoardZoomControls variant="header" showExpand={true} />
        </div>
        <div
          className={`flex-1 overflow-y-auto tv-board-readable ${className}`}
          style={{ '--tv-zoom': zoom } as React.CSSProperties}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex-1 overflow-y-auto tv-board-readable ${className}`}
      style={{ '--tv-zoom': zoom } as React.CSSProperties}
    >
      {children}
    </div>
  );
};

interface InlineCanvasZoomProps {
  scale: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onReset: () => void;
  min?: number;
  max?: number;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  className?: string;
}

export const InlineCanvasZoom: React.FC<InlineCanvasZoomProps> = ({
  scale,
  onZoomIn,
  onZoomOut,
  onReset,
  min = 0.75,
  max = 1.6,
  isExpanded,
  onToggleExpand,
  className = '',
}) => {
  return (
    <div
      className={`no-tv-scale inline-flex items-center gap-1 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-xl p-1 shadow-md text-slate-800 ${className}`}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={onZoomOut}
        disabled={scale <= min + 0.01}
        title="Thu nhỏ hình mô phỏng"
        aria-label="Thu nhỏ bảng mô phỏng"
        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-100 text-slate-700 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ZoomOut size={15} />
      </button>
      <button
        type="button"
        onClick={onReset}
        title="Khôi phục kích thước 100%"
        className={`px-2 h-8 rounded-lg text-xs font-black tabular-nums transition-all cursor-pointer whitespace-nowrap ${
          Math.abs(scale - 1) > 0.01
            ? 'bg-amber-100 text-amber-900 border border-amber-300'
            : 'text-slate-700 hover:bg-slate-100'
        }`}
      >
        {Math.round(scale * 100)}%
      </button>
      <button
        type="button"
        onClick={onZoomIn}
        disabled={scale >= max - 0.01}
        title="Phóng to hình mô phỏng"
        aria-label="Phóng to bảng mô phỏng"
        className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-slate-100 text-slate-700 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <ZoomIn size={15} />
      </button>
      {onToggleExpand && (
        <>
          <div className="w-px h-5 bg-slate-200 mx-0.5" />
          <button
            type="button"
            onClick={onToggleExpand}
            title={isExpanded ? 'Thu gọn bảng mô phỏng' : 'Phóng to bảng mô phỏng'}
            aria-label={isExpanded ? 'Thu gọn bảng mô phỏng' : 'Phóng to bảng mô phỏng'}
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
              isExpanded
                ? 'bg-rose-500 text-white hover:bg-rose-600'
                : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
            }`}
          >
            {isExpanded ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
          </button>
        </>
      )}
    </div>
  );
};
