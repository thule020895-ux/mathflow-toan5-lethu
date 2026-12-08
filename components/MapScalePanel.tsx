import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  Map as MapIcon,
  MapPin,
  Compass,
  Ruler,
  Navigation,
  Maximize2,
  ArrowRight,
  RotateCcw,
  Check,
  Sparkles,
  Calculator,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Layers,
  School,
  Shuffle,
  X,
  Move,
  Search,
  Trash2,
  Plane,
  ArrowLeftRight,
  Target,
  MousePointerClick,
} from 'lucide-react';
import MascotCompanion from './MascotCompanion';
import confetti from 'canvas-confetti';
import { InlineCanvasZoom } from './InteractiveBoardZoom';
import {
  SVG_MAP_WIDTH,
  SVG_MAP_HEIGHT,
  VIETNAM_LOCATIONS,
  VietnamLocation,
  findLocationByName,
  findNearestLocation,
  svgToLatLon,
  haversineKm,
  normalizeVietnamese,
  formatVnNumber,
} from './vietnamGeoData';

// Ảnh Bản đồ Hành chính thật Việt Nam có Hoàng Sa & Trường Sa
const VIETNAM_REAL_MAP_URL = "https://i.ibb.co/gFH16FkC/508492193-705086259146747-8303790510885120251-n.jpg";

// Ảnh Bản vẽ Mặt bằng Thiết kế Trường học thực tế
const SCHOOL_GROUND_PLAN_URL = "https://i.ibb.co/QFghcSjG/fc39f148-7d7b-4b20-911e-f144566fa347.jpg";

type ScaleTab = 'visual' | 'theory_types' | 'practice';

const PRESET_SCALES = [
  { label: '1 : 1 000', value: 1000, desc: 'Bản đồ quy hoạch trường học, sân vận động' },
  { label: '1 : 10 000', value: 10000, desc: 'Bản đồ một phường, xã, thị trấn' },
  { label: '1 : 100 000', value: 100000, desc: 'Bản đồ quận, huyện hoặc thành phố' },
  { label: '1 : 1 000 000', value: 1000000, desc: 'Bản đồ giao thông liên tỉnh (1cm = 10km)' },
  { label: '1 : 2 000 000', value: 2000000, desc: 'Bản đồ toàn cảnh Việt Nam (1cm = 20km)' }
];

interface PracticeQuestion {
  id: number;
  type: 'real' | 'map' | 'ratio' | 'area';
  title: string;
  question: string;
  expectedNum: number;
  unit: string;
  hint: string;
  explanation: string;
}

const PRACTICE_POOL: PracticeQuestion[] = [
  {
    id: 1,
    type: 'real',
    title: 'Khoảng cách giữa hai thành phố',
    question: 'Trên bản đồ tỉ lệ 1 : 1 000 000, quãng đường từ Hà Nội đến Hải Phòng đo được là 10,2 cm. Hỏi trên thực tế quãng đường đó dài bao nhiêu ki-lô-mét?',
    expectedNum: 102,
    unit: 'km',
    hint: 'Khoảng cách thực tế = Khoảng cách bản đồ × Mẫu số tỉ lệ. Nhớ đổi từ cm sang km (1 km = 100 000 cm).',
    explanation: 'Khoảng cách thực tế là: 10,2 × 1 000 000 = 10 200 000 (cm). Đổi 10 200 000 cm = 102 km.'
  },
  {
    id: 2,
    type: 'map',
    title: 'Độ dài đoạn thẳng trên bản đồ',
    question: 'Một con đường dài 25 km. Trên bản đồ tỉ lệ 1 : 500 000, con đường đó được vẽ dài bao nhiêu xăng-ti-mét?',
    expectedNum: 5,
    unit: 'cm',
    hint: 'Trước khi tính, hãy đổi khoảng cách thực tế ra đơn vị xăng-ti-mét: 25 km = 2 500 000 cm. Sau đó lấy số đó chia cho 500 000.',
    explanation: 'Đổi 25 km = 2 500 000 cm. Độ dài trên bản đồ là: 2 500 000 : 500 000 = 5 (cm).'
  },
  {
    id: 3,
    type: 'ratio',
    title: 'Xác định tỉ lệ bản đồ',
    question: 'Chiều dài sân vận động trường học trên thực tế là 100 m. Trên bản vẽ mặt bằng, người ta vẽ chiều dài đó là 10 cm. Hãy tìm mẫu số tỉ lệ của bản vẽ (Bản vẽ có tỉ lệ 1 : ?)',
    expectedNum: 1000,
    unit: '',
    hint: 'Đổi 100 m sang cm: 100 m = 10 000 cm. Mẫu số tỉ lệ = Khoảng cách thực tế : Khoảng cách trên bản vẽ.',
    explanation: 'Đổi 100 m = 10 000 cm. Tỉ lệ bản vẽ là: 10 : 10 000 = 1 : 1 000. Mẫu số tỉ lệ là 1000.'
  },
  {
    id: 4,
    type: 'real',
    title: 'Chiều dài cây cầu vĩ đại',
    question: 'Trên bản đồ tỉ lệ 1 : 20 000, chiều dài một cây cầu bắc qua sông là 12 cm. Hỏi chiều dài thật của cây cầu đó là bao nhiêu mét?',
    expectedNum: 2400,
    unit: 'm',
    hint: 'Tính ra cm: 12 × 20 000 = 240 000 cm. Sau đó đổi từ cm ra mét (1 m = 100 cm).',
    explanation: 'Chiều dài thực tế là: 12 × 20 000 = 240 000 (cm). Đổi 240 000 cm = 2 400 m.'
  },
  {
    id: 5,
    type: 'area',
    title: 'Diện tích sân trường trên bản đồ',
    question: 'Một sân trường hình chữ nhật có chiều dài 80 m, chiều rộng 60 m. Trên bản đồ tỉ lệ 1 : 1 000, diện tích của sân trường đó là bao nhiêu xăng-ti-mét vuông?',
    expectedNum: 48,
    unit: 'cm²',
    hint: 'Đổi 80 m = 8000 cm -> dài trên bản đồ = 8 cm. Đổi 60 m = 6000 cm -> rộng trên bản đồ = 6 cm. Diện tích = dài × rộng.',
    explanation: 'Đổi: 80 m = 8000 cm; 60 m = 6000 cm. Chiều dài trên bản đồ: 8000 : 1000 = 8 cm. Chiều rộng: 6000 : 1000 = 6 cm. Diện tích trên bản đồ: 8 × 6 = 48 (cm²).'
  }
];

interface SelectedEndpoint {
  name: string;
  lat: number;
  lon: number;
  x: number;
  y: number;
  region?: string;
  isCustom?: boolean;
}

function locationToEndpoint(loc: VietnamLocation): SelectedEndpoint {
  return {
    name: loc.name,
    lat: loc.lat,
    lon: loc.lon,
    x: loc.x,
    y: loc.y,
    region: loc.region,
    isCustom: false,
  };
}

interface ProvinceSearchDropdownProps {
  label: string;
  badgeText: string;
  badgeColorClass: string;
  selected: SelectedEndpoint | null;
  onSelect: (loc: VietnamLocation) => void;
}

const ProvinceSearchDropdown: React.FC<ProvinceSearchDropdownProps> = ({
  label,
  badgeText,
  badgeColorClass,
  selected,
  onSelect,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filtered = useMemo(() => {
    const norm = normalizeVietnamese(query);
    if (!norm) return VIETNAM_LOCATIONS;
    return VIETNAM_LOCATIONS.filter((loc) => {
      if (normalizeVietnamese(loc.name).includes(norm)) return true;
      if (normalizeVietnamese(loc.region).includes(norm)) return true;
      return (loc.aliases ?? []).some((al) => normalizeVietnamese(al).includes(norm));
    });
  }, [query]);

  return (
    <div ref={containerRef} className="relative flex-1 min-w-0">
      <div className="flex items-center gap-1.5 mb-1">
        <span className={`px-1.5 py-0.5 rounded-md text-[10px] font-black ${badgeColorClass}`}>
          {badgeText}
        </span>
        <span className="text-[11px] font-black text-slate-700">{label}</span>
      </div>

      <div className="relative">
        <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          type="text"
          value={isOpen ? query : (selected?.name ?? '')}
          placeholder="Tìm 63 tỉnh/thành phố..."
          onFocus={() => {
            setQuery('');
            setIsOpen(true);
          }}
          onChange={(e) => {
            setQuery(e.target.value);
            if (!isOpen) setIsOpen(true);
          }}
          className="w-full pl-8 pr-7 py-2 rounded-xl border border-amber-300 bg-white text-xs font-bold text-slate-900 focus:outline-hidden focus:border-amber-500 shadow-2xs"
        />
        {isOpen && query && (
          <button
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X size={13} />
          </button>
        )}
      </div>

      {isOpen && (
        <div className="absolute z-40 mt-1 w-full max-h-56 overflow-y-auto rounded-xl bg-white border-2 border-amber-300 shadow-xl py-1">
          {filtered.length === 0 ? (
            <div className="px-3 py-2 text-xs text-slate-500">Không tìm thấy tỉnh/thành phù hợp</div>
          ) : (
            filtered.map((loc) => {
              const active = selected?.name === loc.name;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => {
                    onSelect(loc);
                    setIsOpen(false);
                    setQuery('');
                  }}
                  className={`w-full px-3 py-1.5 text-left text-xs flex items-center justify-between hover:bg-amber-50 transition-colors cursor-pointer ${
                    active ? 'bg-amber-100/70 font-black text-amber-900' : 'text-slate-800 font-semibold'
                  }`}
                >
                  <span>{loc.name}</span>
                  <span className="text-[10px] text-slate-500 font-medium">{loc.region}</span>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};

export const MapScalePanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ScaleTab>('visual');

  // --- Visual Tab State ---
  const [scaleDenominator, setScaleDenominator] = useState<number>(1000000);
  const [visualMode, setVisualMode] = useState<'vietnam' | 'school'>('vietnam');
  const [isMapModalOpen, setIsMapModalOpen] = useState<boolean>(false);
  const [isSchoolModalOpen, setIsSchoolModalOpen] = useState<boolean>(false);
  const [mapZoom, setMapZoom] = useState<number>(1);
  const [schoolZoom, setSchoolZoom] = useState<number>(1);
  const [isPanningMap, setIsPanningMap] = useState<boolean>(false);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const [cursorMapPos, setCursorMapPos] = useState<{ x: number; y: number } | null>(null);

  // --- Upgraded Interactive Location & Ruler State ---
  const defaultA = locationToEndpoint(findLocationByName('Hà Nội')!);
  const defaultB = locationToEndpoint(findLocationByName('Hải Phòng')!);

  const [pointA, setPointA] = useState<SelectedEndpoint | null>(defaultA);
  const [pointB, setPointB] = useState<SelectedEndpoint | null>(defaultB);
  const [rulerStart, setRulerStart] = useState<{ x: number; y: number } | null>({ x: defaultA.x, y: defaultA.y });
  const [rulerEnd, setRulerEnd] = useState<{ x: number; y: number } | null>({ x: defaultB.x, y: defaultB.y });
  const [hasMeasurement, setHasMeasurement] = useState<boolean>(true);
  const [mapPickTarget, setMapPickTarget] = useState<'A' | 'B' | null>(null);
  const [activeRulerDrag, setActiveRulerDrag] = useState<'endA' | 'endB' | 'move' | 'rotate' | null>(null);

  // --- Prediction Mode ("DỰ ĐOÁN KẾT QUẢ") ---
  const [showPredictionBox, setShowPredictionBox] = useState<boolean>(false);
  const [predictedKmInput, setPredictedKmInput] = useState<string>('');
  const [submittedPredictionKm, setSubmittedPredictionKm] = useState<number | null>(null);

  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const svgMapRef = useRef<SVGSVGElement | null>(null);
  const panStartRef = useRef<{
    x: number;
    y: number;
    scrollLeft: number;
    scrollTop: number;
    moved: boolean;
  } | null>(null);
  const rulerDragRef = useRef<{
    mode: 'endA' | 'endB' | 'move' | 'rotate';
    startSvg: { x: number; y: number };
    initStart: { x: number; y: number };
    initEnd: { x: number; y: number };
    center: { x: number; y: number };
    initAngle: number;
  } | null>(null);
  const rulerLatestRef = useRef<{ start: { x: number; y: number }; end: { x: number; y: number } } | null>(null);

  // Trường học State
  const [schoolRealLength, setSchoolRealLength] = useState<number>(80); // 80 mét
  const [schoolRealWidth, setSchoolRealWidth] = useState<number>(50); // 50 mét
  const [schoolScale, setSchoolScale] = useState<number>(1000); // 1 : 1000

  // --- Theory Tab State ---
  const [selectedType, setSelectedType] = useState<1 | 2 | 3 | 4>(1);

  // --- Practice Tab State ---
  const [practiceIndex, setPracticeIndex] = useState<number>(0);
  const [userAnswer, setUserAnswer] = useState<string>('');
  const [checked, setChecked] = useState<boolean>(false);
  const [isCorrect, setIsCorrect] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  const currentPracticeQ = PRACTICE_POOL[practiceIndex];

  // --- Exact Geographic & Scale Calculations (No premature rounding!) ---
  const effectiveGeoA = useMemo(() => {
    if (!hasMeasurement || !rulerStart) return null;
    if (pointA && Math.hypot(rulerStart.x - pointA.x, rulerStart.y - pointA.y) < 0.75) {
      return { lat: pointA.lat, lon: pointA.lon };
    }
    return svgToLatLon(rulerStart.x, rulerStart.y);
  }, [hasMeasurement, rulerStart, pointA]);

  const effectiveGeoB = useMemo(() => {
    if (!hasMeasurement || !rulerEnd) return null;
    if (pointB && Math.hypot(rulerEnd.x - pointB.x, rulerEnd.y - pointB.y) < 0.75) {
      return { lat: pointB.lat, lon: pointB.lon };
    }
    return svgToLatLon(rulerEnd.x, rulerEnd.y);
  }, [hasMeasurement, rulerEnd, pointB]);

  const airDistanceKmExact = useMemo(() => {
    if (!effectiveGeoA || !effectiveGeoB) return 0;
    return haversineKm(effectiveGeoA.lat, effectiveGeoA.lon, effectiveGeoB.lat, effectiveGeoB.lon);
  }, [effectiveGeoA, effectiveGeoB]);

  // Độ dài đoạn thẳng trên bản đồ (cm) tính chuẩn từ hệ tọa độ địa lý & mẫu số tỉ lệ (không dùng pixel màn hình!)
  const mapDistanceCmExact = useMemo(() => {
    if (!hasMeasurement || airDistanceKmExact <= 0) return 0;
    return (airDistanceKmExact * 100000) / scaleDenominator;
  }, [hasMeasurement, airDistanceKmExact, scaleDenominator]);

  // Công thức chuẩn Toán 5: Khoảng cách thực tế = Khoảng cách trên bản đồ × Mẫu số tỉ lệ (giữ 2 chữ số thập phân để phép nhân khớp tuyệt đối cho HS lớp 5)
  const mapDistanceCmRounded = Math.round(mapDistanceCmExact * 100) / 100;
  const actualCmFromFormulaExact = mapDistanceCmRounded * scaleDenominator;
  const actualKmFromFormulaExact = actualCmFromFormulaExact / 100000;

  const applyMapZoom = (updater: number | ((prev: number) => number)) => {
    setMapZoom((prev) => {
      const rawNext = typeof updater === 'function' ? updater(prev) : updater;
      const next = Math.min(2.5, Math.max(0.85, Number(rawNext.toFixed(2))));
      const container = mapContainerRef.current;
      if (container && prev !== next) {
        const ratio = next / prev;
        const centerX = container.scrollLeft + container.clientWidth / 2;
        const centerY = container.scrollTop + container.clientHeight / 2;
        requestAnimationFrame(() => {
          const el = mapContainerRef.current;
          if (!el) return;
          el.scrollLeft = Math.max(0, centerX * ratio - el.clientWidth / 2);
          el.scrollTop = Math.max(0, centerY * ratio - el.clientHeight / 2);
        });
      }
      return next;
    });
  };

  useEffect(() => {
    if (visualMode !== 'vietnam' || mapZoom <= 1.05 || !mapContainerRef.current || !pointA || !pointB) return;
    const container = mapContainerRef.current;
    const midRatioX = (pointA.x + pointB.x) / 2 / SVG_MAP_WIDTH;
    const midRatioY = (pointA.y + pointB.y) / 2 / SVG_MAP_HEIGHT;
    const targetLeft = container.scrollWidth * midRatioX - container.clientWidth / 2;
    const targetTop = container.scrollHeight * midRatioY - container.clientHeight / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      top: Math.max(0, targetTop),
      behavior: 'smooth',
    });
  }, [visualMode]);

  // Chuyển đổi tọa độ chuột màn hình -> tọa độ chuẩn SVG (453 x 640), bất biến ở mọi mức zoom!
  const clientToSvgCoords = (clientX: number, clientY: number): { x: number; y: number } | null => {
    const svgEl = svgMapRef.current;
    if (!svgEl) return null;
    const ctm = svgEl.getScreenCTM();
    if (ctm) {
      const pt = svgEl.createSVGPoint();
      pt.x = clientX;
      pt.y = clientY;
      const transformed = pt.matrixTransform(ctm.inverse());
      return {
        x: Math.max(6, Math.min(SVG_MAP_WIDTH - 6, transformed.x)),
        y: Math.max(6, Math.min(SVG_MAP_HEIGHT - 6, transformed.y)),
      };
    }
    const rect = svgEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return {
      x: Math.max(6, Math.min(SVG_MAP_WIDTH - 6, ((clientX - rect.left) / rect.width) * SVG_MAP_WIDTH)),
      y: Math.max(6, Math.min(SVG_MAP_HEIGHT - 6, ((clientY - rect.top) / rect.height) * SVG_MAP_HEIGHT)),
    };
  };

  const applyEndpointsAndRuler = (nextA: SelectedEndpoint | null, nextB: SelectedEndpoint | null) => {
    setPointA(nextA);
    setPointB(nextB);
    setSubmittedPredictionKm(null);
    if (nextA && nextB) {
      setRulerStart({ x: nextA.x, y: nextA.y });
      setRulerEnd({ x: nextB.x, y: nextB.y });
      setHasMeasurement(true);
    } else {
      setRulerStart(nextA ? { x: nextA.x, y: nextA.y } : null);
      setRulerEnd(nextB ? { x: nextB.x, y: nextB.y } : null);
      setHasMeasurement(false);
    }
  };

  const handleSelectProvinceA = (loc: VietnamLocation) => {
    const nextA = locationToEndpoint(loc);
    const nextB = pointB ?? defaultB;
    setMapPickTarget(null);
    applyEndpointsAndRuler(nextA, nextB);
  };

  const handleSelectProvinceB = (loc: VietnamLocation) => {
    const nextA = pointA ?? defaultA;
    const nextB = locationToEndpoint(loc);
    setMapPickTarget(null);
    applyEndpointsAndRuler(nextA, nextB);
  };

  const handleSwapEndpoints = () => {
    if (!pointA || !pointB) return;
    applyEndpointsAndRuler(pointB, pointA);
  };

  const handleResetRuler = () => {
    if (pointA && pointB) {
      setRulerStart({ x: pointA.x, y: pointA.y });
      setRulerEnd({ x: pointB.x, y: pointB.y });
      setHasMeasurement(true);
      setMapPickTarget(null);
    } else {
      applyEndpointsAndRuler(defaultA, defaultB);
    }
  };

  const handleClearMeasurement = () => {
    setHasMeasurement(false);
    setRulerStart(null);
    setRulerEnd(null);
    setPointA(null);
    setPointB(null);
    setMapPickTarget(null);
    setSubmittedPredictionKm(null);
  };

  const handleStartNewMeasurement = () => {
    setHasMeasurement(false);
    setRulerStart(null);
    setRulerEnd(null);
    setPointA(null);
    setPointB(null);
    setMapPickTarget('A');
    setSubmittedPredictionKm(null);
  };

  const buildCustomEndpointFromSvg = (x: number, y: number, fallbackPrefix: string): SelectedEndpoint => {
    const nearest = findNearestLocation(x, y, 8.5);
    if (nearest) return locationToEndpoint(nearest);
    const geo = svgToLatLon(x, y);
    return {
      name: `${fallbackPrefix} (${geo.lat.toFixed(2)}°B, ${geo.lon.toFixed(2)}°Đ)`,
      lat: geo.lat,
      lon: geo.lon,
      x: Number(x.toFixed(1)),
      y: Number(y.toFixed(1)),
      isCustom: true,
    };
  };

  const handleMapPointSelect = (svgX: number, svgY: number, explicitLoc?: VietnamLocation) => {
    const chosen: SelectedEndpoint = explicitLoc
      ? locationToEndpoint(explicitLoc)
      : buildCustomEndpointFromSvg(svgX, svgY, mapPickTarget === 'B' ? 'Điểm đến' : 'Điểm xuất phát');

    if (mapPickTarget === 'A' || (!pointA && mapPickTarget !== 'B')) {
      setPointA(chosen);
      setRulerStart({ x: chosen.x, y: chosen.y });
      if (pointB) {
        setRulerEnd({ x: pointB.x, y: pointB.y });
        setHasMeasurement(true);
        setMapPickTarget(null);
      } else {
        setHasMeasurement(false);
        setMapPickTarget('B');
      }
      return;
    }

    if (mapPickTarget === 'B' || !pointB) {
      const startPt = pointA ?? defaultA;
      setPointA(startPt);
      setPointB(chosen);
      setRulerStart({ x: startPt.x, y: startPt.y });
      setRulerEnd({ x: chosen.x, y: chosen.y });
      setHasMeasurement(true);
      setMapPickTarget(null);
      setSubmittedPredictionKm(null);
      return;
    }

    // Khi đang có sẵn tuyến và nhấn trực tiếp vào một tỉnh khác trên bản đồ (không ở chế độ chọn A/B cụ thể):
    // Tự động luân phiên cập nhật Điểm B (hoặc nếu bấm trùng Điểm A thì giữ nguyên)
    if (explicitLoc) {
      if (pointA && explicitLoc.name === pointA.name) return;
      const startPt = pointA ?? defaultA;
      applyEndpointsAndRuler(startPt, chosen);
    }
  };

  const startRulerDrag = (
    mode: 'endA' | 'endB' | 'move' | 'rotate',
    e: React.PointerEvent<SVGElement>
  ) => {
    e.stopPropagation();
    e.preventDefault();
    if (!rulerStart || !rulerEnd) return;
    const svgPt = clientToSvgCoords(e.clientX, e.clientY);
    if (!svgPt) return;

    const cx = (rulerStart.x + rulerEnd.x) / 2;
    const cy = (rulerStart.y + rulerEnd.y) / 2;
    rulerDragRef.current = {
      mode,
      startSvg: svgPt,
      initStart: { ...rulerStart },
      initEnd: { ...rulerEnd },
      center: { x: cx, y: cy },
      initAngle: Math.atan2(svgPt.y - cy, svgPt.x - cx),
    };
    rulerLatestRef.current = { start: { ...rulerStart }, end: { ...rulerEnd } };
    setActiveRulerDrag(mode);
  };

  useEffect(() => {
    if (!activeRulerDrag) return;

    const handleWindowPointerMove = (e: PointerEvent) => {
      const drag = rulerDragRef.current;
      if (!drag) return;
      const curSvg = clientToSvgCoords(e.clientX, e.clientY);
      if (!curSvg) return;

      let nextStart = { ...drag.initStart };
      let nextEnd = { ...drag.initEnd };

      if (drag.mode === 'endA') {
        nextStart = curSvg;
      } else if (drag.mode === 'endB') {
        nextEnd = curSvg;
      } else if (drag.mode === 'move') {
        const dx = curSvg.x - drag.startSvg.x;
        const dy = curSvg.y - drag.startSvg.y;
        const minX = Math.min(drag.initStart.x, drag.initEnd.x);
        const maxX = Math.max(drag.initStart.x, drag.initEnd.x);
        const minY = Math.min(drag.initStart.y, drag.initEnd.y);
        const maxY = Math.max(drag.initStart.y, drag.initEnd.y);
        const clampedDx = Math.max(6 - minX, Math.min(SVG_MAP_WIDTH - 6 - maxX, dx));
        const clampedDy = Math.max(6 - minY, Math.min(SVG_MAP_HEIGHT - 6 - maxY, dy));
        nextStart = { x: drag.initStart.x + clampedDx, y: drag.initStart.y + clampedDy };
        nextEnd = { x: drag.initEnd.x + clampedDx, y: drag.initEnd.y + clampedDy };
      } else if (drag.mode === 'rotate') {
        const curAngle = Math.atan2(curSvg.y - drag.center.y, curSvg.x - drag.center.x);
        const delta = curAngle - drag.initAngle;
        const cosA = Math.cos(delta);
        const sinA = Math.sin(delta);
        const rotatePt = (p: { x: number; y: number }) => {
          const vx = p.x - drag.center.x;
          const vy = p.y - drag.center.y;
          return {
            x: Math.max(6, Math.min(SVG_MAP_WIDTH - 6, drag.center.x + vx * cosA - vy * sinA)),
            y: Math.max(6, Math.min(SVG_MAP_HEIGHT - 6, drag.center.y + vx * sinA + vy * cosA)),
          };
        };
        nextStart = rotatePt(drag.initStart);
        nextEnd = rotatePt(drag.initEnd);
      }

      rulerLatestRef.current = { start: nextStart, end: nextEnd };
      setRulerStart(nextStart);
      setRulerEnd(nextEnd);
    };

    const handleWindowPointerUp = () => {
      const latest = rulerLatestRef.current;
      const drag = rulerDragRef.current;
      rulerDragRef.current = null;
      setActiveRulerDrag(null);

      if (latest && drag) {
        const nextA = buildCustomEndpointFromSvg(latest.start.x, latest.start.y, 'Điểm đầu');
        const nextB = buildCustomEndpointFromSvg(latest.end.x, latest.end.y, 'Điểm cuối');
        setPointA(nextA);
        setPointB(nextB);
        // Nếu hít đúng vào tỉnh thành thì đồng bộ tâm thước về đúng chấm tỉnh
        setRulerStart({ x: nextA.x, y: nextA.y });
        setRulerEnd({ x: nextB.x, y: nextB.y });
      }
    };

    window.addEventListener('pointermove', handleWindowPointerMove);
    window.addEventListener('pointerup', handleWindowPointerUp);
    return () => {
      window.removeEventListener('pointermove', handleWindowPointerMove);
      window.removeEventListener('pointerup', handleWindowPointerUp);
    };
  }, [activeRulerDrag]);

  const handleMapMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0 || !mapContainerRef.current || activeRulerDrag) return;
    panStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      scrollLeft: mapContainerRef.current.scrollLeft,
      scrollTop: mapContainerRef.current.scrollTop,
      moved: false,
    };
    setIsPanningMap(true);
  };

  const handleMapMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!panStartRef.current || !mapContainerRef.current || activeRulerDrag) return;
    const dx = e.clientX - panStartRef.current.x;
    const dy = e.clientY - panStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      panStartRef.current.moved = true;
    }
    mapContainerRef.current.scrollLeft = panStartRef.current.scrollLeft - dx;
    mapContainerRef.current.scrollTop = panStartRef.current.scrollTop - dy;
  };

  const handleMapMouseUpOrLeave = () => {
    setIsPanningMap(false);
    setCursorMapPos(null);
    setTimeout(() => {
      if (panStartRef.current) panStartRef.current.moved = false;
      panStartRef.current = null;
    }, 0);
  };

  const handleSvgBackgroundClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (panStartRef.current?.moved || activeRulerDrag) return;
    const svgPt = clientToSvgCoords(e.clientX, e.clientY);
    if (!svgPt) return;
    if (mapPickTarget || !hasMeasurement) {
      handleMapPointSelect(svgPt.x, svgPt.y);
    }
  };

  const handleSubmitPrediction = () => {
    const parsed = parseFloat(predictedKmInput.replace(',', '.').replace(/\s+/g, ''));
    if (!Number.isFinite(parsed) || parsed <= 0) return;
    setSubmittedPredictionKm(parsed);
  };

  const handleCheckAnswer = () => {
    if (!userAnswer.trim()) return;
    const parsed = parseFloat(userAnswer.replace(',', '.'));
    const correct = Math.abs(parsed - currentPracticeQ.expectedNum) < 0.05;
    setIsCorrect(correct);
    setChecked(true);

    if (correct) {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.7 }
      });
    }
  };

  const handleNextPractice = () => {
    setPracticeIndex((prev) => (prev + 1) % PRACTICE_POOL.length);
    setUserAnswer('');
    setChecked(false);
    setIsCorrect(false);
    setShowHint(false);
  };

  // Điểm hiển thị trên bản đồ: các mốc mặc định + 2 đầu đang chọn (nếu là tỉnh ngoài danh sách mặc định)
  const visibleMapLocations = useMemo(() => {
    const map = new Map<string, VietnamLocation>();
    for (const loc of VIETNAM_LOCATIONS) {
      if (loc.showMarkerByDefault || loc.isCoreCity) {
        map.set(loc.id, loc);
      }
    }
    if (pointA && !pointA.isCustom) {
      const found = findLocationByName(pointA.name);
      if (found) map.set(found.id, found);
    }
    if (pointB && !pointB.isCustom) {
      const found = findLocationByName(pointB.name);
      if (found) map.set(found.id, found);
    }
    return Array.from(map.values());
  }, [pointA, pointB]);

  // Ghi chú tóm tắt về phép đo đường chim bay theo tỉ lệ bản đồ
  const airDistanceSummary = useMemo(() => {
    if (!hasMeasurement || airDistanceKmExact <= 0) return '';
    return `Khoảng cách thu nhỏ trên bản đồ được đo theo đường thẳng (đường chim bay) nối trực tiếp hai địa điểm (${formatVnNumber(airDistanceKmExact, 1)} km). Ở tỉ lệ 1 : ${scaleDenominator.toLocaleString('vi-VN')}, cứ 1 cm trên bản đồ ứng với ${formatVnNumber(scaleDenominator / 100000, 1)} km thực tế.`;
  }, [hasMeasurement, airDistanceKmExact, scaleDenominator]);

  return (
    <div className="h-full flex flex-col bg-[#fcfdfa] math-grid-light overflow-y-auto">
      {/* Top Banner Tinh Gọn - Kéo rộng cân bằng hai lề */}
      <div className="bg-white border-b-2 border-amber-400 px-4 sm:px-6 lg:px-8 py-3 shadow-xs shrink-0">
        <div className="max-w-[1640px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border-2 border-amber-400 flex items-center justify-center text-amber-700 shadow-xs shrink-0">
              <MapIcon size={22} className="stroke-[2.5]" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-500">
                Mô phỏng tương tác &amp; Ứng dụng thực tế
              </div>
              <h1 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight">
                Tỉ Lệ Bản Đồ &amp; Ứng Dụng Thực Tế
              </h1>
            </div>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 flex-wrap justify-center">
            <button
              onClick={() => setActiveTab('visual')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'visual'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Compass size={14} />
              <span>1. Bản Đồ Trực Quan</span>
            </button>
            <button
              onClick={() => setActiveTab('theory_types')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'theory_types'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Lightbulb size={14} />
              <span>2. Ba Dạng Toán Trọng Tâm</span>
            </button>
            <button
              onClick={() => setActiveTab('practice')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                activeTab === 'practice'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Calculator size={14} />
              <span>3. Luyện Tập &amp; Tự Sửa Lỗi</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area - Mở rộng cân bằng hai bên lề */}
      <div className="max-w-[1640px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4 flex-1">
        
        {/* ================= TAB 1: BẢN ĐỒ TRỰC QUAN & THƯỚC ĐO ================= */}
        {activeTab === 'visual' && (
          <div className="space-y-4">
            
            {/* Thanh chọn mô hình mô phỏng */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white px-4 py-2.5 rounded-2xl border-2 border-amber-300 shadow-xs">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="text-xs font-black uppercase text-amber-800">
                  Chọn mô hình mô phỏng:
                </span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <button
                    onClick={() => setVisualMode('vietnam')}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                      visualMode === 'vietnam'
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Navigation size={13} />
                    <span>Khoảng cách địa lý liên tỉnh (km)</span>
                  </button>
                  <button
                    onClick={() => setVisualMode('school')}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-black transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                      visualMode === 'school'
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <School size={13} />
                    <span>Mặt bằng sân trường &amp; khu đất (m)</span>
                  </button>
                </div>
              </div>

              {visualMode === 'vietnam' && (
                <div className="flex items-center gap-2.5 text-xs text-slate-600 font-semibold tabular-nums">
                  <span className="inline-flex items-center gap-1 text-rose-700 font-bold">
                    <Plane size={13} />
                    Đo theo đường chim bay
                  </span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span>
                    Tỉ lệ: <strong className="text-amber-700">1 : {scaleDenominator.toLocaleString('vi-VN')}</strong>
                  </span>
                </div>
              )}
            </div>

            {/* Chế độ 1: Địa lý Việt Nam - Bố cục 2 cột rộng cân đối, không dàn dài */}
            {visualMode === 'vietnam' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                
                {/* CỘT TRÁI (LỚN): Bản đồ Hành chính Việt Nam & Thước đo điện tử */}
                <div className="lg:col-span-6 xl:col-span-7 bg-white rounded-3xl p-4 sm:p-5 border-2 border-amber-400 shadow-sm flex flex-col gap-3">
                  {/* Thanh tiêu đề + công cụ thước đo gọn trong 1 dải */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <MapPin className="w-5 h-5 text-rose-500 shrink-0" />
                      <div className="min-w-0">
                        <h3 className="font-black text-slate-900 text-sm sm:text-base leading-tight">
                          Bản Đồ Hành Chính Việt Nam
                        </h3>
                        <p className="text-[11px] text-slate-500 font-semibold truncate">
                          {pointA && pointB
                            ? `Tuyến đang đo: ${pointA.name} ➔ ${pointB.name} · Kéo đầu A/B, thân thước hoặc ↻ để xoay`
                            : 'Chọn 2 tỉnh/thành phố hoặc nhấn trực tiếp lên bản đồ để đo'}
                        </p>
                      </div>
                    </div>

                    {/* Nút thao tác nhanh trên thước */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleResetRuler}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-amber-50 border border-slate-300 text-slate-800 text-[11px] font-bold flex items-center gap-1 transition-all whitespace-nowrap cursor-pointer"
                      >
                        <RotateCcw size={12} className="text-amber-600" />
                        <span>Đặt lại thước</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleClearMeasurement}
                        className="px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-rose-50 border border-slate-300 text-slate-800 hover:text-rose-700 text-[11px] font-bold flex items-center gap-1 transition-all whitespace-nowrap cursor-pointer"
                      >
                        <Trash2 size={12} className="text-rose-500" />
                        <span>Xóa phép đo</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleStartNewMeasurement}
                        className="px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-[11px] font-black flex items-center gap-1 transition-all shadow-2xs whitespace-nowrap cursor-pointer"
                      >
                        <Ruler size={12} />
                        <span>Đo tuyến mới</span>
                      </button>
                    </div>
                  </div>

                  {/* Khung Bản đồ Hành chính Thật Việt Nam - Mở rộng lớn & dễ quan sát toàn cảnh */}
                  <div className="flex-1 w-full rounded-2xl bg-[#edf0f2] border-2 border-amber-400 overflow-hidden shadow-inner flex flex-col">
                    {/* Thanh zoom & mở bản đồ gốc */}
                    <div className="no-tv-scale bg-white/95 border-b border-amber-200 px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
                      <div className="text-[11px] font-bold text-amber-800 flex items-center gap-1.5">
                        <Plane size={12} className="text-rose-600 shrink-0" />
                        <span>Đo mặc định theo đường chim bay</span>
                        <span className="text-slate-300 hidden sm:inline" aria-hidden="true">·</span>
                        <span className="text-slate-600 font-semibold hidden sm:inline">Bất biến theo hệ tọa độ chuẩn</span>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 ml-auto">
                        <InlineCanvasZoom
                          scale={mapZoom}
                          onZoomIn={() => applyMapZoom((z) => z + 0.25)}
                          onZoomOut={() => applyMapZoom((z) => z - 0.25)}
                          onReset={() => applyMapZoom(1)}
                          min={0.85}
                          max={2.5}
                          className="!p-0.5 !shadow-xs origin-right scale-90"
                        />
                        <button
                          type="button"
                          onClick={() => setIsMapModalOpen(true)}
                          className="bg-slate-50 hover:bg-amber-50 text-slate-700 hover:text-amber-800 text-[11px] font-bold px-2.5 py-1.5 rounded-lg border border-slate-300 shadow-2xs flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap"
                          title="Xem toàn cảnh bản đồ hành chính thật phóng to"
                        >
                          <Maximize2 size={12} className="text-amber-600 shrink-0" />
                          <span>Bản đồ gốc</span>
                        </button>
                      </div>
                    </div>

                    {/* Vùng hiển thị bản đồ kích thước lớn */}
                    <div
                      ref={mapContainerRef}
                      onMouseDown={handleMapMouseDown}
                      onMouseMove={handleMapMouseMove}
                      onMouseUp={handleMapMouseUpOrLeave}
                      onMouseLeave={handleMapMouseUpOrLeave}
                      className={`relative w-full h-[560px] sm:h-[640px] lg:h-[700px] xl:h-[740px] flex-1 overflow-auto select-none bg-[#edf0f2] ${
                        activeRulerDrag
                          ? 'cursor-grabbing'
                          : isPanningMap
                            ? 'cursor-grabbing'
                            : mapPickTarget
                              ? 'cursor-crosshair'
                              : mapZoom > 1
                                ? 'cursor-grab'
                                : 'cursor-crosshair'
                      }`}
                    >
                      <div className="min-w-full min-h-full flex items-center justify-center p-2 sm:p-3">
                        <div
                          className="relative aspect-[453/640] shrink-0 transition-[width,height] duration-150 ease-out"
                          style={{
                            height: `${Math.round(670 * mapZoom)}px`,
                            width: `${Math.round(670 * (SVG_MAP_WIDTH / SVG_MAP_HEIGHT) * mapZoom)}px`,
                          }}
                        >
                          {/* Ảnh Bản Đồ Thật Nước Cộng hòa Xã hội Chủ nghĩa Việt Nam */}
                          <img
                            src={VIETNAM_REAL_MAP_URL}
                            alt="Bản đồ hành chính thật Việt Nam"
                            draggable={false}
                            className="w-full h-full object-contain select-none rounded-xl pointer-events-none"
                            onError={(e) => {
                              (e.currentTarget as HTMLImageElement).src = '/vietnam_real_map.jpg';
                            }}
                          />

                          {/* Lớp phủ tương tác SVG khớp tuyệt đối tọa độ 453 x 640 của ảnh thật */}
                          <svg
                            ref={svgMapRef}
                            className="absolute inset-0 w-full h-full touch-none"
                            viewBox={`0 0 ${SVG_MAP_WIDTH} ${SVG_MAP_HEIGHT}`}
                            preserveAspectRatio="xMidYMid meet"
                            onClick={handleSvgBackgroundClick}
                            onMouseMove={(e) => {
                              const svgPt = clientToSvgCoords(e.clientX, e.clientY);
                              if (svgPt) setCursorMapPos(svgPt);
                            }}
                            onMouseLeave={() => setCursorMapPos(null)}
                          >
                            {/* Thước đo điện tử tương tác (kéo thả, xoay, điều chỉnh 2 đầu - đường chim bay) */}
                            {hasMeasurement && rulerStart && rulerEnd && (() => {
                              const dx = rulerEnd.x - rulerStart.x;
                              const dy = rulerEnd.y - rulerStart.y;
                              const len = Math.hypot(dx, dy) || 1;
                              const ux = dx / len;
                              const uy = dy / len;
                              const nx = -uy;
                              const ny = ux;
                              const angleDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

                              const tickCount = Math.max(4, Math.floor(len / 10));
                              const ticks = Array.from({ length: tickCount + 1 }, (_, i) => {
                                const t = i / tickCount;
                                const px = rulerStart.x + dx * t;
                                const py = rulerStart.y + dy * t;
                                const isMajor = i === 0 || i === tickCount || i % 5 === 0;
                                const tickLen = isMajor ? 6 : 3.2;
                                return {
                                  x1: px,
                                  y1: py,
                                  x2: px + nx * tickLen,
                                  y2: py + ny * tickLen,
                                  isMajor,
                                };
                              });

                              const midX = (rulerStart.x + rulerEnd.x) / 2;
                              const midY = (rulerStart.y + rulerEnd.y) / 2;
                              const rotateKnobX = Math.max(12, Math.min(SVG_MAP_WIDTH - 12, midX - nx * 24));
                              const rotateKnobY = Math.max(12, Math.min(SVG_MAP_HEIGHT - 12, midY - ny * 24));

                              // Đặt hộp kết quả đo nằm hẳn ra ngoài vùng đất liền (vùng biển thoáng bên phải)
                              const boxW = 140;
                              const boxH = 26;
                              let by = Math.max(82, Math.min(SVG_MAP_HEIGHT - boxH - 14, midY - boxH / 2));
                              // Tránh vùng Quần đảo Hoàng Sa (y ~ 274..336)
                              if (by >= 266 && by <= 338) {
                                by = midY < 304 ? 242 : 344;
                              }
                              // Giới hạn mép phải đất liền Việt Nam theo tung độ y để hộp đo luôn nằm hẳn ngoài đất liền
                              const getMainlandEastEdge = (yPos: number) => {
                                if (yPos <= 140) return 230;
                                if (yPos <= 220) return 198;
                                if (yPos <= 275) return 226;
                                if (yPos <= 345) return 276;
                                if (yPos <= 395) return 292;
                                if (yPos <= 495) return 296;
                                if (yPos <= 540) return 232;
                                return 196;
                              };
                              const minSeaX = getMainlandEastEdge(by) + 14;
                              const bx = Math.min(SVG_MAP_WIDTH - boxW - 6, Math.max(minSeaX, midX + 36));
                              const pointerTargetX = bx;
                              const pointerTargetY = by + boxH / 2;

                              return (
                                <g>
                                  {/* Thân thước nhựa trong suốt có thể kéo di chuyển cả cây thước */}
                                  <g
                                    transform={`translate(${rulerStart.x}, ${rulerStart.y}) rotate(${angleDeg})`}
                                    className="cursor-move"
                                    onPointerDown={(e) => startRulerDrag('move', e)}
                                  >
                                    <rect
                                      x={0}
                                      y={-2}
                                      width={len}
                                      height={14}
                                      rx={3}
                                      fill="#fde047"
                                      fillOpacity="0.34"
                                      stroke="#d97706"
                                      strokeWidth="1"
                                    />
                                  </g>

                                  {/* Vệt phát sáng thước đo */}
                                  <line
                                    x1={rulerStart.x}
                                    y1={rulerStart.y}
                                    x2={rulerEnd.x}
                                    y2={rulerEnd.y}
                                    stroke="#f43f5e"
                                    strokeWidth="6"
                                    strokeLinecap="round"
                                    opacity="0.18"
                                    className="pointer-events-none"
                                  />

                                  {/* Trục thước đo chính (đường chim bay) */}
                                  <line
                                    x1={rulerStart.x}
                                    y1={rulerStart.y}
                                    x2={rulerEnd.x}
                                    y2={rulerEnd.y}
                                    stroke="#e11d48"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    className="cursor-move"
                                    onPointerDown={(e) => startRulerDrag('move', e)}
                                  />

                                  {/* Các vạch chia trên thước đo */}
                                  {ticks.map((tk, i) => (
                                    <line
                                      key={i}
                                      x1={tk.x1}
                                      y1={tk.y1}
                                      x2={tk.x2}
                                      y2={tk.y2}
                                      stroke={tk.isMajor ? '#881337' : '#e11d48'}
                                      strokeWidth={tk.isMajor ? '1.5' : '0.9'}
                                      strokeLinecap="round"
                                      className="pointer-events-none"
                                    />
                                  ))}

                                  {/* Tay nắm xoay thước ↻ */}
                                  <line
                                    x1={midX}
                                    y1={midY}
                                    x2={rotateKnobX}
                                    y2={rotateKnobY}
                                    stroke="#7c3aed"
                                    strokeWidth="1.2"
                                    strokeDasharray="2 2"
                                    className="pointer-events-none"
                                  />
                                  <g
                                    transform={`translate(${rotateKnobX}, ${rotateKnobY})`}
                                    className="cursor-grab active:cursor-grabbing"
                                    onPointerDown={(e) => startRulerDrag('rotate', e)}
                                  >
                                    <circle r="8.5" fill="#7c3aed" stroke="#ffffff" strokeWidth="1.6" />
                                    <text
                                      x="0"
                                      y="3.5"
                                      textAnchor="middle"
                                      fontSize="10"
                                      fontWeight="900"
                                      fill="#ffffff"
                                    >
                                      ↻
                                    </text>
                                  </g>

                                  {/* Đường dẫn mảnh từ thước ra hộp kết quả ngoài vùng đất liền */}
                                  <line
                                    x1={midX}
                                    y1={midY}
                                    x2={pointerTargetX}
                                    y2={pointerTargetY}
                                    stroke="#0284c7"
                                    strokeWidth="1.2"
                                    strokeDasharray="3 2.5"
                                    opacity="0.8"
                                    className="pointer-events-none"
                                  />
                                  <circle
                                    cx={midX}
                                    cy={midY}
                                    r="2.4"
                                    fill="#0284c7"
                                    className="pointer-events-none"
                                  />

                                  {/* Hộp thẻ hiển thị số đo thước điện tử - nằm hẳn ngoài đất liền, chỉ hiện khoảng cách thu nhỏ */}
                                  <g transform={`translate(${bx}, ${by})`} className="pointer-events-none">
                                    <rect
                                      x="0"
                                      y="0"
                                      width={boxW}
                                      height={boxH}
                                      rx="7"
                                      fill="#0f172a"
                                      fillOpacity="0.94"
                                      stroke="#38bdf8"
                                      strokeWidth="1.5"
                                      filter="drop-shadow(0 2px 6px rgba(0,0,0,0.28))"
                                    />
                                    <text x={boxW / 2} y="16.5" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#38bdf8">
                                      📏 Bản đồ: {formatVnNumber(mapDistanceCmExact, 2)} cm
                                    </text>
                                  </g>

                                  {/* Tay nắm kéo đầu A của thước */}
                                  <g
                                    transform={`translate(${rulerStart.x}, ${rulerStart.y})`}
                                    className="cursor-grab active:cursor-grabbing"
                                    onPointerDown={(e) => startRulerDrag('endA', e)}
                                  >
                                    <circle r="11" fill="#e11d48" opacity="0.22" />
                                    <circle r="7" fill="#e11d48" stroke="#ffffff" strokeWidth="2" />
                                    <text x="0" y="3" textAnchor="middle" fontSize="8" fontWeight="900" fill="#ffffff">
                                      A
                                    </text>
                                  </g>

                                  {/* Tay nắm kéo đầu B của thước */}
                                  <g
                                    transform={`translate(${rulerEnd.x}, ${rulerEnd.y})`}
                                    className="cursor-grab active:cursor-grabbing"
                                    onPointerDown={(e) => startRulerDrag('endB', e)}
                                  >
                                    <circle r="11" fill="#0284c7" opacity="0.22" />
                                    <circle r="7" fill="#0284c7" stroke="#ffffff" strokeWidth="2" />
                                    <text x="0" y="3" textAnchor="middle" fontSize="8" fontWeight="900" fill="#ffffff">
                                      B
                                    </text>
                                  </g>
                                </g>
                              );
                            })()}

                            {/* Điểm mốc các tỉnh/thành phố trên bản đồ */}
                            {visibleMapLocations.map((city) => {
                              const isStart = pointA?.name === city.name;
                              const isEnd = pointB?.name === city.name;
                              const isEndpoint = isStart || isEnd;
                              const isHovered = hoveredCity === city.name;
                              const showLabel = isEndpoint || isHovered || city.isCoreCity;
                              const badgeWidth = city.name.length * 5.8 + 14;
                              const offsetX = city.badgeOffsetX ?? 8;
                              const offsetY = city.badgeOffsetY ?? -8;
                              const badgeX = Math.max(4, Math.min(SVG_MAP_WIDTH - badgeWidth - 4, city.x + offsetX));
                              const badgeY = Math.max(4, Math.min(SVG_MAP_HEIGHT - 20, city.y + offsetY));

                              return (
                                <g
                                  key={city.id}
                                  className="cursor-pointer"
                                  onMouseEnter={() => setHoveredCity(city.name)}
                                  onMouseLeave={() => setHoveredCity((curr) => (curr === city.name ? null : curr))}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    if (panStartRef.current?.moved || activeRulerDrag) return;
                                    handleMapPointSelect(city.x, city.y, city);
                                  }}
                                >
                                  {isEndpoint ? (
                                    <>
                                      <circle cx={city.x} cy={city.y} r="9" fill={isStart ? '#e11d48' : '#0284c7'} opacity="0.25" />
                                      <circle cx={city.x} cy={city.y} r="4.5" fill={isStart ? '#e11d48' : '#0284c7'} stroke="#ffffff" strokeWidth="1.5" />
                                    </>
                                  ) : (
                                    <circle
                                      cx={city.x}
                                      cy={city.y}
                                      r={isHovered ? 5.2 : city.isCoreCity ? 3.8 : 2.6}
                                      fill={isHovered ? '#f59e0b' : city.isCoreCity ? '#0284c7' : '#475569'}
                                      stroke="#ffffff"
                                      strokeWidth="1.2"
                                    />
                                  )}

                                  {showLabel && (
                                    <g className="pointer-events-none">
                                      <rect
                                        x={badgeX}
                                        y={badgeY}
                                        width={badgeWidth}
                                        height="16"
                                        rx="4"
                                        fill={isStart ? '#881337' : isEnd ? '#075985' : isHovered ? '#0f172a' : '#ffffff'}
                                        fillOpacity={isEndpoint || isHovered ? '0.94' : '0.88'}
                                        stroke={isEndpoint ? '#ffffff' : isHovered ? '#f59e0b' : '#0284c7'}
                                        strokeWidth="1"
                                      />
                                      <text
                                        x={badgeX + 7}
                                        y={badgeY + 11}
                                        fontSize="8.3"
                                        fontWeight="800"
                                        fill={isEndpoint ? '#ffffff' : isHovered ? '#fde047' : '#0c4a6e'}
                                      >
                                        {city.name}
                                      </text>
                                    </g>
                                  )}
                                </g>
                              );
                            })}

                            {/* Hiển thị ghim nếu là điểm tự do không trùng tên tỉnh */}
                            {pointA?.isCustom && (
                              <g className="pointer-events-none">
                                <circle cx={pointA.x} cy={pointA.y} r="5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.5" />
                              </g>
                            )}
                            {pointB?.isCustom && (
                              <g className="pointer-events-none">
                                <circle cx={pointB.x} cy={pointB.y} r="5" fill="#0284c7" stroke="#ffffff" strokeWidth="1.5" />
                              </g>
                            )}

                            {/* Vòng định vị theo con trỏ chuột khi rà qua bản đồ */}
                            {cursorMapPos && !isPanningMap && !activeRulerDrag && (
                              <g className="pointer-events-none" opacity="0.65">
                                <circle
                                  cx={cursorMapPos.x}
                                  cy={cursorMapPos.y}
                                  r="8"
                                  fill="none"
                                  stroke={mapPickTarget ? '#e11d48' : '#0284c7'}
                                  strokeWidth="1.2"
                                  strokeDasharray="2 2"
                                />
                                <line
                                  x1={cursorMapPos.x - 11}
                                  y1={cursorMapPos.y}
                                  x2={cursorMapPos.x + 11}
                                  y2={cursorMapPos.y}
                                  stroke={mapPickTarget ? '#e11d48' : '#0284c7'}
                                  strokeWidth="0.9"
                                />
                                <line
                                  x1={cursorMapPos.x}
                                  y1={cursorMapPos.y - 11}
                                  x2={cursorMapPos.x}
                                  y2={cursorMapPos.y + 11}
                                  stroke={mapPickTarget ? '#e11d48' : '#0284c7'}
                                  strokeWidth="0.9"
                                />
                              </g>
                            )}

                            {/* La bàn chỉ hướng Bắc tại góc biển */}
                            <g transform="translate(405, 40)" className="pointer-events-none">
                              <circle cx="15" cy="15" r="14" fill="#ffffff" fillOpacity="0.9" stroke="#94a3b8" strokeWidth="1" />
                              <polygon points="15,4 19,15 15,13 11,15" fill="#ef4444" />
                              <polygon points="15,26 19,15 15,17 11,15" fill="#94a3b8" />
                              <text x="12" y="2" fontSize="9" fontWeight="black" fill="#ef4444">N</text>
                            </g>
                          </svg>
                        </div>
                      </div>
                    </div>

                    {/* Thanh thông tin thước đo & Thước tỉ lệ đặt gọn cuối bản đồ (không che hình) */}
                    <div className="no-tv-scale bg-white/95 border-t border-amber-200 px-3 py-2 flex flex-wrap items-center justify-between gap-3 text-[11px] shrink-0 tabular-nums">
                      <div className="flex items-center gap-1.5 font-bold text-slate-700 flex-wrap">
                        <Ruler size={14} className="text-rose-600 shrink-0" />
                        {hasMeasurement && pointA && pointB ? (
                          <>
                            <span>
                              {pointA.name} ➔ {pointB.name} · Độ dài trên bản đồ:
                            </span>
                            <span className="font-black text-rose-600">
                              {formatVnNumber(mapDistanceCmExact, 2)} cm
                            </span>
                          </>
                        ) : (
                          <span className="text-slate-500">
                            Chưa có phép đo. Hãy chọn 2 tỉnh thành hoặc nhấn lên bản đồ để bắt đầu đo!
                          </span>
                        )}
                        {hoveredCity && (
                          <span className="text-amber-700 font-semibold">· Tỉnh/TP: {hoveredCity}</span>
                        )}
                      </div>

                      {/* Thước tỉ lệ đặt gọn ở cuối bản đồ */}
                      <div className="flex items-center gap-2.5 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200 ml-auto shrink-0">
                        <span className="text-[11px] font-black text-slate-800 whitespace-nowrap">
                          Tỉ lệ 1 : {scaleDenominator.toLocaleString('vi-VN')}
                        </span>
                        <div className="flex flex-col items-stretch w-28">
                          <div className="flex h-1.5 w-full border border-slate-800 overflow-hidden">
                            <div className="w-1/2 bg-slate-900" />
                            <div className="w-1/2 bg-white" />
                          </div>
                          <div className="flex justify-between text-[9px] font-bold text-slate-600 leading-none mt-0.5">
                            <span>0</span>
                            <span>{formatVnNumber(scaleDenominator / 100000, 0)} km</span>
                            <span>{formatVnNumber((scaleDenominator * 2) / 100000, 0)} km</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CỘT PHẢI: Điều khiển Tỉ lệ - Địa điểm + Quy trình Tính toán + Kết quả Khám phá */}
                <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-4">
                  
                  {/* Khối 1: Tỉ lệ bản đồ (trên), Chọn tuyến đường & Chọn 2 tỉnh bất kỳ */}
                  <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-amber-400 shadow-sm space-y-4">
                    {/* 1. Đổi tỉ lệ bản đồ (đặt phía trên chọn tuyến đường) */}
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <label className="text-xs font-black text-slate-800 uppercase tracking-wide">
                          1. Đổi tỉ lệ bản đồ (tự động tính lại ngay)
                        </label>
                        <span className="text-[11px] font-bold text-amber-700 tabular-nums">
                          1 cm = {formatVnNumber(scaleDenominator / 100000, 1)} km
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {PRESET_SCALES.slice(2).map((scale) => (
                          <button
                            key={scale.value}
                            onClick={() => setScaleDenominator(scale.value)}
                            className={`px-3 py-2 rounded-xl text-xs font-black transition-all border cursor-pointer text-center tabular-nums whitespace-nowrap ${
                              scaleDenominator === scale.value
                                ? 'bg-amber-500 border-amber-500 text-white shadow-xs'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-amber-50'
                            }`}
                          >
                            {scale.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* 2. Tự chọn 2 điểm bất kỳ trên bản đồ Việt Nam + Dự đoán */}
                    <div className="pt-3 border-t border-slate-100 space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-black uppercase text-slate-800 flex items-center gap-1.5">
                          <Compass size={14} className="text-amber-600" />
                          <span>2. Tự chọn 2 điểm bất kỳ</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowPredictionBox((prev) => !prev)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-black border transition-all flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                            showPredictionBox
                              ? 'bg-indigo-600 text-white border-indigo-600 shadow-2xs'
                              : 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                          }`}
                        >
                          <Target size={12} />
                          <span>DỰ ĐOÁN KẾT QUẢ</span>
                        </button>
                      </div>

                      <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-2">
                        <ProvinceSearchDropdown
                          label="Điểm xuất phát"
                          badgeText="A"
                          badgeColorClass="bg-rose-600 text-white"
                          selected={pointA}
                          onSelect={handleSelectProvinceA}
                        />

                        <button
                          type="button"
                          onClick={handleSwapEndpoints}
                          disabled={!pointA || !pointB}
                          className="self-center sm:mb-1 p-2 rounded-xl bg-slate-50 border border-amber-300 text-amber-700 hover:bg-amber-100 disabled:opacity-40 transition-colors cursor-pointer shrink-0"
                          title="Đổi chiều Điểm A và Điểm B"
                        >
                          <ArrowLeftRight size={14} />
                        </button>

                        <ProvinceSearchDropdown
                          label="Điểm đến"
                          badgeText="B"
                          badgeColorClass="bg-sky-600 text-white"
                          selected={pointB}
                          onSelect={handleSelectProvinceB}
                        />
                      </div>

                      {mapPickTarget && (
                        <div className="px-3 py-2 rounded-xl bg-rose-600 text-white text-xs font-bold flex items-center justify-between gap-2">
                          <span className="flex items-center gap-1.5">
                            <MousePointerClick size={14} className="shrink-0" />
                            <span>
                              Nhấn trực tiếp vào bản đồ bên trái để đặt{' '}
                              <strong>{mapPickTarget === 'A' ? 'Điểm đầu (A)' : 'Điểm cuối (B)'}</strong>
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => setMapPickTarget(null)}
                            className="px-2 py-0.5 rounded-md bg-white/20 hover:bg-white/30 text-[11px] font-black cursor-pointer shrink-0"
                          >
                            Hủy
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Hộp Dự Đoán Kết Quả (mở gọn ngay tại cột phải khi bấm DỰ ĐOÁN KẾT QUẢ) */}
                  {showPredictionBox && (
                    <div className="bg-indigo-50/90 rounded-3xl p-4 border-2 border-indigo-400 shadow-sm space-y-2.5">
                      <div className="flex items-center justify-between gap-2 border-b border-indigo-200 pb-2">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-indigo-600" />
                          <h4 className="font-black text-indigo-950 text-xs sm:text-sm">
                            Hoạt Động: Dự Đoán Kết Quả
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => setShowPredictionBox(false)}
                          className="text-indigo-500 hover:text-indigo-800 cursor-pointer"
                        >
                          <X size={15} />
                        </button>
                      </div>

                      <p className="text-xs text-indigo-900 font-semibold leading-relaxed">
                        Nhìn đoạn thẳng trên bản đồ và ước lượng khoảng cách thực tế (đường chim bay) theo đơn vị km:
                      </p>

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={predictedKmInput}
                          onChange={(e) => setPredictedKmInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSubmitPrediction();
                          }}
                          placeholder="Nhập dự đoán (vd: 90)"
                          className="flex-1 px-3 py-1.5 rounded-xl border-2 border-indigo-300 focus:border-indigo-600 focus:outline-hidden bg-white text-sm font-black text-slate-900"
                        />
                        <span className="text-xs font-black text-indigo-900">km</span>
                        <button
                          type="button"
                          onClick={handleSubmitPrediction}
                          disabled={!predictedKmInput.trim() || !hasMeasurement}
                          className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-black transition-all cursor-pointer"
                        >
                          So sánh
                        </button>
                      </div>

                      {submittedPredictionKm !== null && hasMeasurement && (
                        <div className="p-2.5 rounded-2xl bg-white border border-indigo-200 space-y-1.5 text-xs tabular-nums">
                          {(() => {
                            const diff = Math.abs(submittedPredictionKm - airDistanceKmExact);
                            const pctErr = airDistanceKmExact > 0 ? (diff / airDistanceKmExact) * 100 : 0;
                            return (
                              <>
                                <div className="flex items-center justify-between font-black">
                                  <span className="text-indigo-800">
                                    Em dự đoán: {formatVnNumber(submittedPredictionKm, 1)} km
                                  </span>
                                  <span className="text-emerald-700">
                                    Theo tỉ lệ: {formatVnNumber(airDistanceKmExact, 1)} km
                                  </span>
                                </div>
                                <div className={`px-2.5 py-1.5 rounded-xl font-bold ${
                                  pctErr <= 12
                                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                    : pctErr <= 30
                                      ? 'bg-amber-50 text-amber-900 border border-amber-200'
                                      : 'bg-sky-50 text-sky-900 border border-sky-200'
                                }`}>
                                  {pctErr <= 12
                                    ? `Xuất sắc! Em ước lượng rất chuẩn (chỉ lệch ${formatVnNumber(diff, 1)} km).`
                                    : pctErr <= 30
                                      ? `Khá gần rồi! Kết quả chỉ chênh ${formatVnNumber(diff, 1)} km.`
                                      : `Chênh lệch ${formatVnNumber(diff, 1)} km. Hãy xem phép tính quy đổi ngay bên dưới nhé!`}
                                </div>
                              </>
                            );
                          })()}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Khối 2: Kết quả khám phá & Quy trình tính toán trực quan (gọn, đồng bộ cạnh bản đồ) */}
                  <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-amber-400 shadow-sm space-y-3.5 flex-1 flex flex-col justify-between">
                    <div className="space-y-3.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 pb-2.5">
                        <div className="flex items-center gap-2">
                          <Calculator className="w-5 h-5 text-amber-600 shrink-0" />
                          <h4 className="font-black text-slate-900 text-sm sm:text-base">
                            Kết Quả Khám Phá &amp; Quy Trình Tính
                          </h4>
                        </div>
                        {hasMeasurement && pointA && pointB && (
                          <span className="text-xs font-black text-amber-800">
                            {pointA.name} ➔ {pointB.name}
                          </span>
                        )}
                      </div>

                      {hasMeasurement && pointA && pointB ? (
                        <>
                          {/* Quy trình tính toán 3 bước đặt ngang, tiêu đề 1 dòng gọn gàng */}
                          <div className="grid grid-cols-1 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.18fr)_minmax(0,0.92fr)] gap-2 tabular-nums">
                            <div className="p-2.5 rounded-2xl bg-amber-50/70 border border-amber-200">
                              <div className="text-[10px] font-black uppercase text-amber-800 whitespace-nowrap tracking-tight">
                                Bước 1 · Đo bản đồ
                              </div>
                              <div className="text-base font-black text-rose-600 mt-1">
                                {formatVnNumber(mapDistanceCmExact, 2)} cm
                              </div>
                              <div className="text-[10px] text-slate-600 mt-0.5 leading-snug">
                                Đoạn thẳng nối 2 điểm trên tỉ lệ 1 : {scaleDenominator.toLocaleString('vi-VN')}
                              </div>
                            </div>

                            <div className="p-2.5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                              <div className="text-[10px] font-black uppercase text-emerald-800 whitespace-nowrap tracking-tight">
                                Bước 2 · Nhân mẫu số
                              </div>
                              <div className="text-[11px] font-bold text-slate-700 mt-1">
                                {formatVnNumber(mapDistanceCmExact, 2)} × {scaleDenominator.toLocaleString('vi-VN')}
                              </div>
                              <div className="text-sm font-black text-emerald-700 mt-0.5 break-all">
                                = {formatVnNumber(Math.round(actualCmFromFormulaExact), 0)} cm
                              </div>
                            </div>

                            <div className="p-2.5 rounded-2xl bg-sky-50/70 border border-sky-200">
                              <div className="text-[10px] font-black uppercase text-sky-800 whitespace-nowrap tracking-tight">
                                Bước 3 · Đổi ra km
                              </div>
                              <div className="text-[11px] text-slate-600 mt-1">
                                Chia 100 000 (1 km = 100 000 cm)
                              </div>
                              <div className="text-base font-black text-sky-700 mt-0.5">
                                = {formatVnNumber(actualKmFromFormulaExact, 1)} km
                              </div>
                            </div>
                          </div>

                          {/* Phép tính tổng hợp & Ghi nhớ */}
                          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                            <div className="text-[11px] font-black uppercase text-slate-800">
                              Phép tính quy đổi theo tỉ lệ bản đồ
                            </div>
                            <div className="font-mono text-xs font-black text-slate-900 bg-white px-3 py-2 rounded-xl border border-amber-200 tabular-nums">
                              {formatVnNumber(mapDistanceCmExact, 2)} cm × {scaleDenominator.toLocaleString('vi-VN')} = {formatVnNumber(Math.round(actualCmFromFormulaExact), 0)} cm = {formatVnNumber(actualKmFromFormulaExact, 1)} km
                            </div>
                            <p className="text-[11px] text-slate-600 leading-relaxed font-medium">
                              {airDistanceSummary}
                            </p>
                          </div>
                        </>
                      ) : (
                        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-600 font-semibold text-center">
                          Phép đo đang trống. Em hãy chọn 2 tỉnh thành ở trên hoặc nhấn <strong>"Đo tuyến mới"</strong> rồi chấm 2 điểm trên bản đồ Việt Nam!
                        </div>
                      )}
                    </div>

                    {/* Quy tắc vàng & Trợ lý */}
                    <div className="space-y-3 pt-1">
                      <div className="p-3 rounded-2xl bg-amber-100/60 border border-amber-300 flex items-start gap-2">
                        <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div className="text-xs text-amber-950 leading-relaxed">
                          <strong className="font-black text-amber-900">Quy tắc vàng:</strong>{' '}
                          Khoảng cách thực tế và khoảng cách bản đồ <span className="underline font-bold">luôn phải cùng đơn vị đo</span> trước khi nhân hoặc chia!
                        </div>
                      </div>

                      <MascotCompanion
                        mood="talking"
                        fullWidth
                        customMessage={`Trên bản đồ 1 : ${scaleDenominator.toLocaleString('vi-VN')}, cứ 1 cm trên giấy tương ứng với đúng ${formatVnNumber(scaleDenominator / 100000, 1)} km khoảng cách thực tế đấy!`}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Chế độ 2: Mặt bằng sân trường */}
            {visualMode === 'school' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Cột trái: Sơ đồ bản vẽ sân trường */}
                <div className="lg:col-span-7 bg-white rounded-3xl p-5 border-2 border-amber-400 shadow-sm space-y-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <School className="w-5 h-5 text-emerald-600" />
                        <h3 className="font-black text-slate-800 text-sm sm:text-base">
                          Bản Vẽ Mặt Bằng Khuôn Viên Trường Học
                        </h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                          Tỉ lệ: 1 : {schoolScale.toLocaleString('vi-VN')}
                        </span>
                        <button
                          onClick={() => setIsSchoolModalOpen(true)}
                          className="bg-white hover:bg-slate-50 text-slate-700 hover:text-amber-800 text-xs font-bold px-2.5 py-1 rounded-lg border border-slate-300 shadow-xs flex items-center gap-1.5 transition-all cursor-pointer"
                          title="Xem bản vẽ gốc phóng to"
                        >
                          <Maximize2 size={13} className="text-amber-600" />
                          <span className="hidden sm:inline">Xem bản vẽ gốc</span>
                        </button>
                      </div>
                    </div>

                    {/* Khung mô phỏng bản vẽ thiết kế sân trường thực tế */}
                    <div className="relative w-full rounded-2xl bg-amber-50/40 border-2 border-amber-400 overflow-auto flex flex-col items-center justify-center p-3 shadow-inner">
                      {/* Tiêu đề & Tỉ lệ quy đổi */}
                      <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2 px-1">
                        <span className="text-xs font-black text-slate-800">
                          Bản thiết kế - Trường PTDTBT Tiểu học Hội Nga
                        </span>
                        <div className="flex items-center gap-2">
                          <InlineCanvasZoom
                            scale={schoolZoom}
                            onZoomIn={() => setSchoolZoom((z) => Math.min(1.6, Number((z + 0.15).toFixed(2))))}
                            onZoomOut={() => setSchoolZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
                            onReset={() => setSchoolZoom(1)}
                            min={0.85}
                          />
                          <div className="text-[11px] font-bold text-amber-800 bg-white px-2 py-1 rounded-md border border-amber-200 shadow-2xs">
                            1 cm trên bản vẽ = {(schoolScale / 100).toFixed(0)} m thực tế
                          </div>
                        </div>
                      </div>

                      {/* Vùng ảnh bản vẽ kèm thước đo tương tác */}
                      <div
                        className="relative w-full aspect-[640/478] rounded-xl overflow-hidden border border-slate-300 bg-white shadow-sm flex items-center justify-center transition-all duration-200"
                        style={{
                          maxWidth: `${Math.round(680 * schoolZoom)}px`,
                          width: schoolZoom > 1 ? `${Math.round(schoolZoom * 100)}%` : '100%',
                        }}
                      >
                        <img
                          src={SCHOOL_GROUND_PLAN_URL}
                          alt="Bản thiết kế mặt bằng trường học"
                          className="w-full h-full object-contain select-none"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = '/school_ground_plan.jpg';
                          }}
                        />

                        {/* Thước đo chiều dài (trên ảnh) */}
                        <div className="absolute top-2 left-3 right-3 bg-white/95 backdrop-blur-xs px-2.5 py-1.5 rounded-lg border border-amber-300 shadow-md flex items-center justify-between pointer-events-none">
                          <div className="flex items-center gap-1.5">
                            <span className="text-amber-700 font-black text-[11px]">↔ Chiều dài thực tế:</span>
                            <span className="font-extrabold text-slate-900 text-xs">{schoolRealLength} m</span>
                          </div>
                          <div className="text-[11px] font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
                            📏 Trên bản vẽ: {(schoolRealLength * 100 / schoolScale).toFixed(1)} cm
                          </div>
                        </div>

                        {/* Thước đo chiều rộng (dưới ảnh) */}
                        <div className="absolute bottom-2 left-3 right-3 bg-white/95 backdrop-blur-xs px-2.5 py-1.5 rounded-lg border border-amber-300 shadow-md flex items-center justify-between pointer-events-none">
                          <div className="flex items-center gap-1.5">
                            <span className="text-emerald-700 font-black text-[11px]">↕ Chiều rộng thực tế:</span>
                            <span className="font-extrabold text-slate-900 text-xs">{schoolRealWidth} m</span>
                          </div>
                          <div className="text-[11px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                            📏 Trên bản vẽ: {(schoolRealWidth * 100 / schoolScale).toFixed(1)} cm
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Thanh trượt điều chỉnh kích thước thực tế */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                      <div>
                        <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                          <span>Chiều dài thực tế:</span>
                          <span className="text-emerald-700 font-black">{schoolRealLength} mét</span>
                        </div>
                        <input
                          type="range"
                          min="40"
                          max="120"
                          step="10"
                          value={schoolRealLength}
                          onChange={(e) => setSchoolRealLength(Number(e.target.value))}
                          className="w-full accent-amber-500 cursor-pointer"
                        />
                      </div>
                      <div>
                        <div className="flex justify-between text-xs font-bold text-slate-700 mb-1">
                          <span>Chiều rộng thực tế:</span>
                          <span className="text-emerald-700 font-black">{schoolRealWidth} mét</span>
                        </div>
                        <input
                          type="range"
                          min="20"
                          max="80"
                          step="5"
                          value={schoolRealWidth}
                          onChange={(e) => setSchoolRealWidth(Number(e.target.value))}
                          className="w-full accent-amber-500 cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Chọn tỉ lệ bản vẽ sân trường */}
                    <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                      <span className="text-xs font-bold text-slate-600">Chọn tỉ lệ bản vẽ:</span>
                      {[500, 1000, 2000].map((sc) => (
                        <button
                          key={sc}
                          onClick={() => setSchoolScale(sc)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all ${
                            schoolScale === sc
                              ? 'bg-amber-500 border-amber-500 text-white shadow-xs'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          1 : {sc.toLocaleString('vi-VN')}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Cột phải: Tính diện tích thực tế và diện tích bản vẽ */}
                <div className="lg:col-span-5 bg-white rounded-3xl p-5 border-2 border-amber-400 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 border-b border-amber-100 pb-2.5">
                    <Layers className="w-5 h-5 text-amber-600" />
                    <h4 className="font-black text-slate-800 text-sm sm:text-base">
                      Phân Tích Tỉ Lệ Độ Dài & Diện Tích
                    </h4>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
                      <span className="text-[11px] font-black uppercase text-amber-800">
                        1. Kích thước trên bản vẽ
                      </span>
                      <div className="text-xs text-slate-700 mt-1 space-y-0.5">
                        <div>Chiều dài: {schoolRealLength} m = {schoolRealLength * 100} cm ➔ <strong className="text-slate-900">{schoolRealLength * 100 / schoolScale} cm</strong></div>
                        <div>Chiều rộng: {schoolRealWidth} m = {schoolRealWidth * 100} cm ➔ <strong className="text-slate-900">{schoolRealWidth * 100 / schoolScale} cm</strong></div>
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                      <span className="text-[11px] font-black uppercase text-emerald-800">
                        2. Diện tích thực tế
                      </span>
                      <div className="text-base font-black text-emerald-700 mt-1">
                        S = {schoolRealLength} × {schoolRealWidth} = {(schoolRealLength * schoolRealWidth).toLocaleString('vi-VN')} m²
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-purple-50 border border-purple-200">
                      <span className="text-[11px] font-black uppercase text-purple-800">
                        3. Diện tích trên bản vẽ (cm²)
                      </span>
                      <div className="text-base font-black text-purple-700 mt-1">
                        S(bản vẽ) = {(schoolRealLength * 100 / schoolScale).toFixed(1)} × {(schoolRealWidth * 100 / schoolScale).toFixed(1)} = {((schoolRealLength * 100 / schoolScale) * (schoolRealWidth * 100 / schoolScale)).toFixed(2)} cm²
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900 leading-relaxed">
                      <strong>Khắc sâu kiến thức:</strong> Khi độ dài giảm đi <span className="font-bold">{schoolScale} lần</span> thì diện tích trên bản vẽ giảm đi tới <span className="font-bold">{schoolScale} × {schoolScale} = {(schoolScale * schoolScale).toLocaleString('vi-VN')} lần</span>!
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

        {/* ================= TAB 2: BA DẠNG TOÁN TRỌNG TÂM ================= */}
        {activeTab === 'theory_types' && (
          <div className="space-y-6">
            
            {/* Bộ chọn 4 dạng toán */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { id: 1, title: 'Dạng 1: Tìm khoảng cách thực tế', desc: 'Biết độ dài bản đồ và tỉ lệ' },
                { id: 2, title: 'Dạng 2: Tìm khoảng cách bản đồ', desc: 'Biết khoảng cách thật và tỉ lệ' },
                { id: 3, title: 'Dạng 3: Xác định tỉ lệ bản đồ', desc: 'Biết khoảng cách thật và bản đồ' },
                { id: 4, title: 'Dạng 4: Tỉ lệ diện tích', desc: 'Ứng dụng đo đạc mặt bằng đất' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedType(item.id as 1 | 2 | 3 | 4)}
                  className={`p-3.5 rounded-2xl text-left border-2 transition-all ${
                    selectedType === item.id
                      ? 'bg-amber-50 border-amber-400 shadow-xs'
                      : 'bg-white border-slate-200 hover:border-amber-200'
                  }`}
                >
                  <span className={`text-[11px] font-black uppercase px-2 py-0.5 rounded-md ${
                    selectedType === item.id ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-600'
                  }`}>
                    Dạng {item.id}
                  </span>
                  <div className="font-black text-xs sm:text-sm text-slate-800 mt-1.5 leading-snug">
                    {item.title}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{item.desc}</div>
                </button>
              ))}
            </div>

            {/* Chi tiết dạng toán đang chọn */}
            <div className="bg-white rounded-3xl p-6 border-2 border-amber-400 shadow-sm space-y-6">
              
              {selectedType === 1 && (
                <div className="space-y-5">
                  <div className="flex items-center gap-3 border-b border-amber-100 pb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black">
                      1
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900">
                        Dạng 1: Tìm khoảng cách trên thực tế
                      </h3>
                      <p className="text-xs text-slate-500">Bài toán xuôi phổ biến nhất trong đề thi và cuộc sống</p>
                    </div>
                  </div>

                  {/* Khung công thức vàng */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div>
                      <div className="text-xs uppercase font-extrabold text-amber-100">Công thức ghi nhớ</div>
                      <div className="text-lg sm:text-xl font-black mt-0.5">
                        Khoảng cách thực tế = Khoảng cách bản đồ × Mẫu số tỉ lệ
                      </div>
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-white/20 backdrop-blur-md text-xs font-bold">
                      Đơn vị ra: cm ➔ Đổi ra m hoặc km
                    </div>
                  </div>

                  {/* Ví dụ mẫu & Lời giải */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
                    <div className="text-xs font-black uppercase text-amber-800">Ví dụ minh họa chuẩn SGK:</div>
                    <div className="text-sm font-bold text-slate-800 leading-relaxed">
                      Trên bản đồ tỉ lệ 1 : 1 000 000, quãng đường từ thành phố A đến thành phố B đo được là 15 cm. Hỏi khoảng cách thực tế giữa hai thành phố là bao nhiêu ki-lô-mét?
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-amber-200 space-y-1.5 text-xs text-slate-700">
                      <div className="font-bold text-amber-900">Bài giải:</div>
                      <div>Khoảng cách thực tế giữa hai thành phố là:</div>
                      <div className="font-mono font-bold text-slate-900 pl-4">
                        15 × 1 000 000 = 15 000 000 (cm)
                      </div>
                      <div>Đổi: 15 000 000 cm = 150 km.</div>
                      <div className="font-bold text-emerald-700 pl-4">Đáp số: 150 km.</div>
                    </div>
                  </div>
                </div>
              )}

              {selectedType === 2 && (
                <div className="space-y-5">
                  <div className="flex items-center gap-3 border-b border-amber-100 pb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black">
                      2
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900">
                        Dạng 2: Tìm khoảng cách trên bản đồ
                      </h3>
                      <p className="text-xs text-slate-500">Bài toán vẽ thu nhỏ đồ vật, công trình, quãng đường lên bản vẽ</p>
                    </div>
                  </div>

                  {/* Khung công thức vàng */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div>
                      <div className="text-xs uppercase font-extrabold text-teal-100">Công thức ghi nhớ</div>
                      <div className="text-lg sm:text-xl font-black mt-0.5">
                        Khoảng cách bản đồ = Khoảng cách thực tế (cùng đơn vị) : Mẫu số tỉ lệ
                      </div>
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-white/20 backdrop-blur-md text-xs font-bold">
                      Bước 1 luôn là: Đổi đơn vị ra cm!
                    </div>
                  </div>

                  {/* Ví dụ mẫu */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
                    <div className="text-xs font-black uppercase text-teal-800">Ví dụ minh họa chuẩn SGK:</div>
                    <div className="text-sm font-bold text-slate-800 leading-relaxed">
                      Khoảng cách giữa hai tỉnh là 72 km. Trên bản đồ tỉ lệ 1 : 2 000 000, khoảng cách đó dài bao nhiêu xăng-ti-mét?
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-teal-200 space-y-1.5 text-xs text-slate-700">
                      <div className="font-bold text-teal-900">Bài giải:</div>
                      <div>Đổi khoảng cách thực tế ra xăng-ti-mét:</div>
                      <div className="font-mono font-bold text-slate-900 pl-4">
                        72 km = 7 200 000 cm
                      </div>
                      <div>Khoảng cách giữa hai tỉnh trên bản đồ là:</div>
                      <div className="font-mono font-bold text-slate-900 pl-4">
                        7 200 000 : 2 000 000 = 3,6 (cm)
                      </div>
                      <div className="font-bold text-emerald-700 pl-4">Đáp số: 3,6 cm.</div>
                    </div>
                  </div>
                </div>
              )}

              {selectedType === 3 && (
                <div className="space-y-5">
                  <div className="flex items-center gap-3 border-b border-amber-100 pb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black">
                      3
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900">
                        Dạng 3: Xác định tỉ lệ của bản đồ
                      </h3>
                      <p className="text-xs text-slate-500">Bài toán tìm phân số tỉ lệ 1 : N khi đã biết kích thước vẽ và kích thước thật</p>
                    </div>
                  </div>

                  {/* Khung công thức vàng */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm flex flex-col sm:flex-row items-center justify-between gap-3">
                    <div>
                      <div className="text-xs uppercase font-extrabold text-purple-100">Công thức ghi nhớ</div>
                      <div className="text-lg sm:text-xl font-black mt-0.5">
                        Mẫu số tỉ lệ = Khoảng cách thực tế : Khoảng cách bản đồ (cùng đơn vị đo)
                      </div>
                    </div>
                    <div className="px-3 py-1.5 rounded-xl bg-white/20 backdrop-blur-md text-xs font-bold">
                      Tỉ lệ = 1 : (Khoảng cách thật : Bản đồ)
                    </div>
                  </div>

                  {/* Ví dụ mẫu */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
                    <div className="text-xs font-black uppercase text-purple-800">Ví dụ minh họa chuẩn SGK:</div>
                    <div className="text-sm font-bold text-slate-800 leading-relaxed">
                      Trên một bản đồ, khoảng cách giữa hai điểm A và B là 2 cm, trong khi trên thực tế khoảng cách đó là 20 km. Hỏi bản đồ đó được vẽ theo tỉ lệ nào?
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-purple-200 space-y-1.5 text-xs text-slate-700">
                      <div className="font-bold text-purple-900">Bài giải:</div>
                      <div>Đổi khoảng cách thực tế ra xăng-ti-mét:</div>
                      <div className="font-mono font-bold text-slate-900 pl-4">
                        20 km = 2 000 000 cm
                      </div>
                      <div>Mẫu số tỉ lệ của bản đồ là:</div>
                      <div className="font-mono font-bold text-slate-900 pl-4">
                        2 000 000 : 2 = 1 000 000
                      </div>
                      <div>Do đó bản đồ được vẽ theo tỉ lệ là: <strong className="text-purple-700">1 : 1 000 000</strong>.</div>
                      <div className="font-bold text-emerald-700 pl-4">Đáp số: 1 : 1 000 000.</div>
                    </div>
                  </div>
                </div>
              )}

              {selectedType === 4 && (
                <div className="space-y-5">
                  <div className="flex items-center gap-3 border-b border-amber-100 pb-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-black">
                      4
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-black text-slate-900">
                        Dạng 4: Tỉ lệ diện tích trên bản đồ (Nâng cao)
                      </h3>
                      <p className="text-xs text-slate-500">Tuyệt chiêu thi học sinh giỏi về diện tích thửa ruộng, mảnh đất</p>
                    </div>
                  </div>

                  {/* Khung công thức vàng */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-sm space-y-1">
                    <div className="text-xs uppercase font-extrabold text-rose-100">Quy tắc vàng diện tích</div>
                    <div className="text-base sm:text-lg font-black">
                      Nếu tỉ lệ độ dài là 1 : k thì tỉ lệ diện tích là 1 : (k × k)
                    </div>
                    <div className="text-xs text-rose-100 pt-1">
                      Diện tích thực tế = Diện tích bản đồ × (k × k)
                    </div>
                  </div>

                  {/* Ví dụ mẫu */}
                  <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 space-y-3">
                    <div className="text-xs font-black uppercase text-rose-800">Ví dụ học sinh giỏi:</div>
                    <div className="text-sm font-bold text-slate-800 leading-relaxed">
                      Trên bản đồ tỉ lệ 1 : 1 000, một mảnh đất hình chữ nhật có chiều dài 5 cm, chiều rộng 3 cm. Hỏi diện tích thực tế của mảnh đất đó là bao nhiêu mét vuông?
                    </div>

                    <div className="p-3 bg-white rounded-xl border border-rose-200 space-y-1.5 text-xs text-slate-700">
                      <div className="font-bold text-rose-900">Cách 1 (Tính kích thước thật trước):</div>
                      <div>Chiều dài thực tế: 5 × 1 000 = 5 000 cm = 50 m.</div>
                      <div>Chiều rộng thực tế: 3 × 1 000 = 3 000 cm = 30 m.</div>
                      <div>Diện tích thực tế: 50 × 30 = <strong className="text-emerald-700 font-bold">1 500 m²</strong>.</div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* ================= TAB 3: PHÒNG THỰC HÀNH TƯƠNG TÁC ================= */}
        {activeTab === 'practice' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Cột trái: Bài tập tương tác */}
            <div className="lg:col-span-8 bg-white rounded-3xl p-6 border-2 border-amber-400 shadow-sm space-y-5">
              
              <div className="flex items-center justify-between border-b border-amber-100 pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-lg bg-amber-500 text-white font-black text-xs flex items-center justify-center">
                    #{currentPracticeQ.id}
                  </span>
                  <h3 className="font-black text-slate-900 text-sm sm:text-base">
                    {currentPracticeQ.title}
                  </h3>
                </div>

                <button
                  onClick={handleNextPractice}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-1 cursor-pointer"
                >
                  <Shuffle size={13} />
                  <span>Đổi bài tập khác</span>
                </button>
              </div>

              {/* Đề bài */}
              <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                {currentPracticeQ.question}
              </div>

              {/* Ô nhập câu trả lời của học sinh */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <label className="text-xs font-black uppercase text-slate-700 block">
                  Nhập kết quả của em:
                </label>

                <div className="flex items-center gap-2 max-w-sm">
                  <input
                    type="text"
                    value={userAnswer}
                    onChange={(e) => {
                      setUserAnswer(e.target.value);
                      setChecked(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleCheckAnswer();
                    }}
                    placeholder="Ví dụ: 102"
                    className="flex-1 px-4 py-2.5 rounded-xl border-2 border-amber-300 focus:border-amber-500 focus:outline-hidden font-black text-slate-900 text-base bg-white"
                  />
                  {currentPracticeQ.unit && (
                    <span className="px-3 py-2.5 rounded-xl bg-slate-200 font-black text-slate-700 text-sm">
                      {currentPracticeQ.unit}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={handleCheckAnswer}
                    disabled={!userAnswer.trim()}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 disabled:opacity-40 text-white font-black text-xs sm:text-sm shadow-md shadow-amber-500/20 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Check size={16} />
                    <span>Kiểm tra kết quả</span>
                  </button>

                  <button
                    onClick={() => setShowHint(!showHint)}
                    className="px-4 py-2.5 rounded-xl bg-white border border-amber-300 text-amber-800 hover:bg-amber-50 font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Lightbulb size={15} className="text-amber-600" />
                    <span>{showHint ? 'Ẩn gợi ý' : 'Gợi ý tư duy'}</span>
                  </button>
                </div>
              </div>

              {/* Gợi ý */}
              {showHint && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-xs text-amber-900 leading-relaxed flex items-start gap-2 animate-fadeIn">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>{currentPracticeQ.hint}</div>
                </div>
              )}

              {/* Kết quả kiểm tra */}
              {checked && (
                <div className={`p-4 rounded-2xl border-2 transition-all animate-fadeIn ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-400 text-emerald-900'
                    : 'bg-rose-50 border-rose-400 text-rose-900'
                }`}>
                  <div className="flex items-center gap-2 font-black text-sm">
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                        <span>Chính xác tuyệt vời! Em đã nắm vững tỉ lệ bản đồ.</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-5 h-5 text-rose-600" />
                        <span>Chưa chính xác rồi. Em hãy xem lời giải chi tiết dưới đây nhé!</span>
                      </>
                    )}
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-200/60 text-xs space-y-1">
                    <strong className="block text-slate-800 font-bold">Lời giải chi tiết:</strong>
                    <p className="text-slate-700 leading-relaxed">{currentPracticeQ.explanation}</p>
                  </div>
                </div>
              )}

            </div>

            {/* Cột phải: Bảng tra đổi đơn vị đo nhanh */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white rounded-3xl p-5 border-2 border-amber-400 shadow-sm space-y-3">
                <div className="flex items-center gap-2 border-b border-amber-100 pb-2">
                  <Ruler className="w-5 h-5 text-amber-600" />
                  <h4 className="font-black text-slate-800 text-sm">
                    Bảng Đổi Đơn Vị Đo Nhanh
                  </h4>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between p-2 rounded-xl bg-slate-50 font-bold">
                    <span className="text-slate-600">1 km =</span>
                    <span className="text-emerald-700 font-black">1 000 m</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-slate-50 font-bold">
                    <span className="text-slate-600">1 km =</span>
                    <span className="text-emerald-700 font-black">100 000 cm</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-slate-50 font-bold">
                    <span className="text-slate-600">1 m =</span>
                    <span className="text-emerald-700 font-black">100 cm</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-slate-50 font-bold">
                    <span className="text-slate-600">1 m =</span>
                    <span className="text-emerald-700 font-black">1 000 mm</span>
                  </div>
                  <div className="flex justify-between p-2 rounded-xl bg-slate-50 font-bold">
                    <span className="text-slate-600">1 dm =</span>
                    <span className="text-emerald-700 font-black">10 cm</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 leading-relaxed">
                  <strong>Mẹo nhẩm nhanh:</strong> Từ <strong>km</strong> đổi sang <strong>cm</strong> chỉ cần viết thêm <strong>5 chữ số 0</strong> vào bên phải!
                </div>
              </div>

              <MascotCompanion
                mood={checked ? (isCorrect ? 'celebrating' : 'thinking') : 'normal'}
                customMessage={
                  checked
                    ? isCorrect
                      ? 'Tuyệt vời lắm! Tiếp tục giải các bài toán bản đồ tiếp theo nhé!'
                      : 'Đừng nản lòng nhé! Hãy chú ý đổi đúng số chữ số 0 khi đổi từ km sang cm.'
                    : 'Hãy nháp cẩn thận bước đổi đơn vị đo trước khi nhân hoặc chia tỉ lệ nha!'
                }
              />
            </div>

          </div>
        )}

      </div>

      {/* Modal phóng to toàn cảnh Bản đồ Hành chính Thật Việt Nam */}
      {isMapModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[92vh] flex flex-col shadow-2xl border-2 border-amber-400 overflow-hidden">
            {/* Header modal */}
            <div className="px-5 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">🇻🇳</span>
                <div>
                  <h3 className="font-black text-sm sm:text-base text-slate-950 leading-tight">
                    Bản Đồ Hành Chính Nước Cộng Hòa Xã Hội Chủ Nghĩa Việt Nam
                  </h3>
                  <p className="text-[11px] font-bold text-amber-950">
                    Bản đồ thật chi tiết các tỉnh thành & 2 Quần đảo Hoàng Sa, Trường Sa
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsMapModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-950/10 hover:bg-slate-950/20 text-slate-950 transition-colors cursor-pointer"
                title="Đóng xem bản đồ"
              >
                <X size={20} />
              </button>
            </div>

            {/* Thân modal chứa ảnh bản đồ thật độ nét cao */}
            <div className="flex-1 overflow-auto p-4 bg-[#f1f4f6] flex items-center justify-center">
              <img
                src={VIETNAM_REAL_MAP_URL}
                alt="Bản đồ hành chính thật Nước Cộng hòa Xã hội Chủ nghĩa Việt Nam"
                className="max-h-[75vh] w-auto object-contain rounded-2xl shadow-lg border border-slate-300 select-none"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/vietnam_real_map.jpg';
                }}
              />
            </div>

            {/* Footer modal */}
            <div className="px-5 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-slate-600 font-medium">
                Hình ảnh bản đồ thật dùng để trực quan hóa bài toán <span className="font-bold text-amber-700">Tỉ lệ bản đồ</span> lớp 5.
              </div>
              <button
                onClick={() => setIsMapModalOpen(false)}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-black transition-colors cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal phóng to toàn cảnh Bản Thiết Kế Mặt Bằng Trường Học */}
      {isSchoolModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] flex flex-col shadow-2xl border-2 border-amber-400 overflow-hidden">
            {/* Header modal */}
            <div className="px-5 py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <School className="w-5 h-5 text-slate-950" />
                <div>
                  <h3 className="font-black text-sm sm:text-base text-slate-950 leading-tight">
                    Bản Thiết Kế - Trường PTDTBT Tiểu Học Hội Nga (Phân Hiệu 1)
                  </h3>
                  <p className="text-[11px] font-bold text-amber-950">
                    Bản vẽ mặt bằng phân khu trường học tỉ lệ thực tế
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsSchoolModalOpen(false)}
                className="p-1.5 rounded-xl bg-slate-950/10 hover:bg-slate-950/20 text-slate-950 transition-colors cursor-pointer"
                title="Đóng xem bản vẽ"
              >
                <X size={20} />
              </button>
            </div>

            {/* Thân modal */}
            <div className="flex-1 overflow-auto p-4 bg-[#f8fafc] flex items-center justify-center">
              <img
                src={SCHOOL_GROUND_PLAN_URL}
                alt="Bản thiết kế mặt bằng trường học phóng to"
                className="max-h-[75vh] w-auto object-contain rounded-2xl shadow-lg border border-slate-300 select-none"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/school_ground_plan.jpg';
                }}
              />
            </div>

            {/* Footer modal */}
            <div className="px-5 py-3 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-slate-600 font-medium">
                Bản vẽ mặt bằng thiết kế gồm dãy nhà tầng, vườn rau, sân bóng, khu bán trú, văn phòng, nhà ăn...
              </div>
              <button
                onClick={() => setIsSchoolModalOpen(false)}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-xl text-xs font-black transition-colors cursor-pointer"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MapScalePanel;
