import React from 'react';
import { InteractiveGameId } from './interactiveGamesBank';

interface InteractiveGameVisualProps {
  gameId: InteractiveGameId;
  compact?: boolean;
}

export const InteractiveGameIcon: React.FC<{ gameId: InteractiveGameId; size?: number }> = ({
  gameId,
  size = 28,
}) => {
  switch (gameId) {
    case 'decimal_squad':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="30" height="26" rx="7" fill="currentColor" fillOpacity="0.18" />
          <text x="6" y="23" fontSize="14" fontWeight="900" fill="currentColor" fontFamily="monospace">
            1,25
          </text>
        </svg>
      );
    case 'fraction_maze':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="28" height="28" rx="6" stroke="currentColor" strokeWidth="2.5" />
          <path d="M12 4V20H24M24 12V32M4 16H12M16 26H32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="24" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );
    case 'average_detective':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="15.5" cy="15.5" r="8.5" stroke="currentColor" strokeWidth="2.6" />
          <path d="M22 22L30 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 18V14M15.5 18V12M19 18V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'math_explorer':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="18" cy="18" r="13" stroke="currentColor" strokeWidth="2.5" />
          <polygon points="18,9 22,18 18,27 14,18" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.2" />
          <circle cx="18" cy="18" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'architect_talent':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M5 29L29 5V29H5Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M13 24H24V13L13 24Z" fill="currentColor" fillOpacity="0.2" />
          <path d="M25 14H29M25 19H29M25 24H29" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'pattern_hunter':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <circle cx="8" cy="24" r="3.5" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="18" cy="15" r="3.5" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="28" cy="9" r="3.5" fill="currentColor" />
          <path d="M10.5 21.5L15.5 17.5M20.8 13.3L25.2 10.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'unit_expert':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <rect x="4" y="12" width="28" height="12" rx="3" stroke="currentColor" strokeWidth="2.4" />
          <path d="M10 12V17M15 12V16M21 12V17M26 12V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'math_supermarket':
      return (
        <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
          <path d="M5 8H9L12.5 23H26.5L30 12H10.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="14.5" cy="28.5" r="2.2" fill="currentColor" />
          <circle cx="24.5" cy="28.5" r="2.2" fill="currentColor" />
        </svg>
      );
  }
};

export const InteractiveGameBannerVisual: React.FC<InteractiveGameVisualProps> = ({ gameId }) => {
  switch (gameId) {
    case 'decimal_squad':
      return (
        <svg viewBox="0 0 220 90" className="w-full max-w-[220px] h-auto" aria-hidden="true">
          <rect x="6" y="10" width="208" height="70" rx="14" fill="#F0FDFA" stroke="#99F6E4" strokeWidth="2" />
          <rect x="20" y="24" width="48" height="42" rx="10" fill="#0D9488" />
          <text x="44" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">12</text>
          <circle cx="80" cy="58" r="5" fill="#F59E0B" />
          <rect x="92" y="24" width="48" height="42" rx="10" fill="#14B8A6" />
          <text x="116" y="51" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="900">45</text>
          <text x="174" y="42" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="800">Số thập</text>
          <text x="174" y="57" textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="800">phân</text>
        </svg>
      );
    case 'fraction_maze':
      return (
        <svg viewBox="0 0 220 90" className="w-full max-w-[220px] h-auto" aria-hidden="true">
          <rect x="6" y="10" width="208" height="70" rx="14" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="2" />
          <rect x="24" y="26" width="90" height="38" rx="8" fill="#FFFFFF" stroke="#6366F1" strokeWidth="2" />
          <rect x="24" y="26" width="60" height="38" rx="6" fill="#4F46E5" fillOpacity="0.85" />
          <line x1="54" y1="26" x2="54" y2="64" stroke="#EEF2FF" strokeWidth="2" />
          <line x1="84" y1="26" x2="84" y2="64" stroke="#C7D2FE" strokeWidth="2" />
          <text x="164" y="42" textAnchor="middle" fill="#3730A3" fontSize="16" fontWeight="900">2/3</text>
          <text x="164" y="59" textAnchor="middle" fill="#4F46E5" fontSize="11" fontWeight="700">Mê cung</text>
        </svg>
      );
    case 'average_detective':
      return (
        <svg viewBox="0 0 220 90" className="w-full max-w-[220px] h-auto" aria-hidden="true">
          <rect x="6" y="10" width="208" height="70" rx="14" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2" />
          <rect x="26" y="46" width="22" height="22" rx="4" fill="#38BDF8" />
          <rect x="56" y="34" width="22" height="34" rx="4" fill="#0284C7" />
          <rect x="86" y="24" width="22" height="44" rx="4" fill="#0369A1" />
          <line x1="20" y1="36" x2="116" y2="36" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 3" />
          <text x="162" y="43" textAnchor="middle" fill="#0C4A6E" fontSize="12" fontWeight="800">Trung bình</text>
          <text x="162" y="59" textAnchor="middle" fill="#0284C7" fontSize="12" fontWeight="800">cộng</text>
        </svg>
      );
    case 'math_explorer':
      return (
        <svg viewBox="0 0 220 90" className="w-full max-w-[220px] h-auto" aria-hidden="true">
          <rect x="6" y="10" width="208" height="70" rx="14" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="2" />
          <path d="M26 62 Q64 26 98 46 T166 28" fill="none" stroke="#059669" strokeWidth="3" strokeDasharray="5 4" />
          <circle cx="26" cy="62" r="5" fill="#10B981" />
          <circle cx="98" cy="46" r="5" fill="#F59E0B" />
          <circle cx="166" cy="28" r="6" fill="#EF4444" />
          <text x="176" y="64" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="800">Hành trình</text>
        </svg>
      );
    case 'architect_talent':
      return (
        <svg viewBox="0 0 220 90" className="w-full max-w-[220px] h-auto" aria-hidden="true">
          <rect x="6" y="10" width="208" height="70" rx="14" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2" />
          <rect x="26" y="24" width="84" height="44" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
          <text x="68" y="51" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="900">S = a × b</text>
          <text x="164" y="42" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="800">Bản vẽ</text>
          <text x="164" y="57" textAnchor="middle" fill="#D97706" fontSize="11" fontWeight="800">hình học</text>
        </svg>
      );
    case 'pattern_hunter':
      return (
        <svg viewBox="0 0 220 90" className="w-full max-w-[220px] h-auto" aria-hidden="true">
          <rect x="6" y="10" width="208" height="70" rx="14" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="2" />
          <rect x="20" y="28" width="34" height="34" rx="8" fill="#7C3AED" />
          <text x="37" y="50" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="900">2</text>
          <rect x="64" y="28" width="34" height="34" rx="8" fill="#8B5CF6" />
          <text x="81" y="50" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="900">5</text>
          <rect x="108" y="28" width="34" height="34" rx="8" fill="#A78BFA" />
          <text x="125" y="50" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="900">8</text>
          <rect x="152" y="28" width="42" height="34" rx="8" fill="#F59E0B" />
          <text x="173" y="50" textAnchor="middle" fill="#FFF" fontSize="15" fontWeight="900">?</text>
        </svg>
      );
    case 'unit_expert':
      return (
        <svg viewBox="0 0 220 90" className="w-full max-w-[220px] h-auto" aria-hidden="true">
          <rect x="6" y="10" width="208" height="70" rx="14" fill="#ECFEFF" stroke="#A5F3FC" strokeWidth="2" />
          <rect x="20" y="31" width="180" height="28" rx="6" fill="#FFFFFF" stroke="#0891B2" strokeWidth="2" />
          <path d="M44 31V42M68 31V39M92 31V42M116 31V39M140 31V42M164 31V39" stroke="#0891B2" strokeWidth="2" />
          <text x="110" y="53" textAnchor="middle" fill="#155E75" fontSize="10" fontWeight="800">km · m · kg · ha · m³</text>
        </svg>
      );
    case 'math_supermarket':
      return (
        <svg viewBox="0 0 220 90" className="w-full max-w-[220px] h-auto" aria-hidden="true">
          <rect x="6" y="10" width="208" height="70" rx="14" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="2" />
          <rect x="22" y="24" width="66" height="42" rx="8" fill="#EA580C" />
          <text x="55" y="50" textAnchor="middle" fill="#FFF" fontSize="14" fontWeight="900">-20%</text>
          <text x="150" y="42" textAnchor="middle" fill="#9A3412" fontSize="12" fontWeight="800">Tính tiền</text>
          <text x="150" y="57" textAnchor="middle" fill="#EA580C" fontSize="11" fontWeight="800">Siêu thị</text>
        </svg>
      );
  }
};
