import React, { useState, useEffect } from 'react';
import { Sparkles, AlertTriangle } from 'lucide-react';

interface MascotCompanionProps {
  message?: string;
  customMessage?: string;
  subMessage?: string;
  isHappy?: boolean;
  isWarning?: boolean;
  compact?: boolean;
  mood?: string;
  fullWidth?: boolean;
  className?: string;
}

export const MascotCompanion: React.FC<MascotCompanionProps> = ({
  message,
  customMessage,
  subMessage,
  isHappy = false,
  isWarning = false,
  compact = false,
  mood,
  fullWidth = false,
  className = ""
}) => {
  const effectiveMessage = customMessage || message || "Cùng khám phá hình học nào!";
  const effectiveHappy = isHappy || mood === 'happy';
  const [isHovered, setIsHovered] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  useEffect(() => {
    setClickCount(0);
  }, [effectiveMessage, isWarning]);

  const funQuotes = [
    "MathFlow: Học chủ động – Vững tư duy!",
    "Cùng khám phá toán học và hình học nào!",
    "Kéo thả các mảnh để thấy điều kỳ diệu!",
    "Chinh phục các bài toán nâng cao để đạt điểm 10!",
    "Tam giác, hình thang, hình tròn đều có công thức tuyệt vời!"
  ];

  const currentMessage = !isWarning && clickCount > 0 ? funQuotes[clickCount % funQuotes.length] : effectiveMessage;

  return (
    <div 
      className={`flex ${fullWidth ? 'w-full items-center justify-between gap-3 sm:gap-4' : `items-end gap-2 ${compact ? '' : 'md:gap-3'}`} select-none transition-transform duration-300 ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => { if (!isWarning) setClickCount(prev => prev + 1); }}
      title={isWarning ? "Chú ý kiểm tra lại đơn vị đo!" : "Bấm vào bạn nhỏ để nhận lời động viên học tập!"}
    >
      {/* Speech Bubble */}
      <div className={`relative backdrop-blur-sm border-2 rounded-2xl shadow-lg transition-all hover:scale-[1.01] cursor-pointer ${
        fullWidth
          ? 'flex-1 min-w-0 px-4 py-3'
          : compact
            ? 'px-2.5 py-1.5 max-w-[220px] md:max-w-[260px]'
            : 'px-3.5 py-2 max-w-[200px] md:max-w-[230px]'
      } ${
        isWarning
          ? 'bg-amber-50/95 border-rose-400 shadow-rose-200/50'
          : 'bg-white/95 border-sky-300'
      }`}>
        <div className="flex items-start gap-2">
          {isWarning ? (
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5 animate-bounce" />
          ) : (
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          )}
          <div>
            <p className={`${compact ? 'text-[11px] md:text-xs' : fullWidth ? 'text-xs sm:text-sm' : 'text-xs md:text-sm'} font-bold leading-snug ${
              isWarning ? 'text-rose-800' : 'text-sky-900'
            }`}>
              {currentMessage}
            </p>
            {subMessage && (
              <p className={`text-[10px] font-medium mt-0.5 leading-tight ${
                isWarning ? 'text-amber-800' : 'text-slate-500'
              }`}>
                {subMessage}
              </p>
            )}
          </div>
        </div>
        {/* Bubble arrow pointing towards mascot */}
        {fullWidth ? (
          <div className={`absolute top-1/2 -translate-y-1/2 -right-[7px] w-3 h-3 -rotate-45 border-r-2 border-b-2 ${
            isWarning ? 'bg-amber-50 border-rose-400' : 'bg-white border-sky-300'
          }`}></div>
        ) : (
          <div className={`absolute -bottom-2 right-5 w-3 h-3 rotate-45 border-r-2 border-b-2 ${
            isWarning ? 'bg-amber-50 border-rose-400' : 'bg-white border-sky-300'
          }`}></div>
        )}
      </div>

      {/* Student Mascot Image */}
      <div className={`relative shrink-0 cursor-pointer animate-mascot-float transition-transform duration-300 ${
        effectiveHappy || isHovered ? 'scale-105' : ''
      } ${
        compact
          ? 'w-14 h-16 md:w-16 md:h-20'
          : fullWidth
            ? 'w-16 h-20 md:w-20 md:h-24 self-end'
            : 'w-20 h-24 md:w-24 md:h-28'
      }`}>
        <img
          src="/mascot_avatar.png"
          alt="Bạn nhỏ đồng hành Toán 5"
          draggable={false}
          referrerPolicy="no-referrer"
          onError={(e) => {
            const img = e.currentTarget;
            if (!img.dataset.fallbackApplied) {
              img.dataset.fallbackApplied = 'true';
              img.src = 'https://i.ibb.co/bpSXkq2/Gemini-Generated-Image-cwe7zkcwe7zkcwe7.png';
            }
          }}
          className="w-full h-full object-contain drop-shadow-md select-none"
        />
      </div>
    </div>
  );
};

export default MascotCompanion;
