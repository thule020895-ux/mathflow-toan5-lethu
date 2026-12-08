export const SVG_MAP_WIDTH = 453;
export const SVG_MAP_HEIGHT = 640;

// Hệ số biến đổi Affine được hiệu chuẩn khớp tuyệt đối với 5 điểm mốc trên ảnh Bản đồ Việt Nam 453 x 640
const AFFINE_FX = [41.30369118197589, -0.3586493921575147, -4219.721820725182] as const;
const AFFINE_FY = [3.4091197049612063, -40.55778346229799, 594.4643028665969] as const;

export function latLonToSvg(lat: number, lon: number): { x: number; y: number } {
  return {
    x: AFFINE_FX[0] * lon + AFFINE_FX[1] * lat + AFFINE_FX[2],
    y: AFFINE_FY[0] * lon + AFFINE_FY[1] * lat + AFFINE_FY[2],
  };
}

export function svgToLatLon(x: number, y: number): { lat: number; lon: number } {
  // Giải hệ phương trình tuyến tính 2x2:
  // x - c1 = a1 * lon + b1 * lat
  // y - c2 = a2 * lon + b2 * lat
  const [a1, b1, c1] = AFFINE_FX;
  const [a2, b2, c2] = AFFINE_FY;
  const det = a1 * b2 - a2 * b1;
  const rx = x - c1;
  const ry = y - c2;
  const lon = (rx * b2 - ry * b1) / det;
  const lat = (a1 * ry - a2 * rx) / det;
  return { lat, lon };
}

export function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Bán kính trung bình Trái Đất (km)
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const sinLat = Math.sin(dLat / 2);
  const sinLon = Math.sin(dLon / 2);
  const a =
    sinLat * sinLat +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * sinLon * sinLon;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function normalizeVietnamese(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function formatVnNumber(num: number, maxDecimals = 2): string {
  if (!Number.isFinite(num)) return '0';
  return num.toLocaleString('vi-VN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: maxDecimals,
  });
}

export interface VietnamLocation {
  id: string;
  name: string;
  region: 'Miền Bắc' | 'Miền Trung' | 'Tây Nguyên' | 'Miền Nam';
  lat: number;
  lon: number;
  x: number; // Tọa độ SVG chuẩn (453 x 640)
  y: number;
  isCoreCity?: boolean;
  showMarkerByDefault?: boolean;
  labelAlign?: 'left' | 'right';
  badgeOffsetX?: number;
  badgeOffsetY?: number;
  aliases?: string[];
}

interface RawLocationDef {
  id: string;
  name: string;
  region: 'Miền Bắc' | 'Miền Trung' | 'Tây Nguyên' | 'Miền Nam';
  lat: number;
  lon: number;
  overrideSvg?: { x: number; y: number };
  isCoreCity?: boolean;
  showMarkerByDefault?: boolean;
  labelAlign?: 'left' | 'right';
  badgeOffsetX?: number;
  badgeOffsetY?: number;
  aliases?: string[];
}

const RAW_VIETNAM_LOCATIONS: RawLocationDef[] = [
  // 5 Thành phố trọng điểm ban đầu (giữ nguyên tọa độ hiển thị chuẩn ban đầu)
  { id: 'ha-noi', name: 'Hà Nội', region: 'Miền Bắc', lat: 21.0285, lon: 105.8542, overrideSvg: { x: 147, y: 104 }, isCoreCity: true, showMarkerByDefault: true, labelAlign: 'left', badgeOffsetX: -52, badgeOffsetY: -4, aliases: ['Thu do', 'Thang Long'] },
  { id: 'hai-phong', name: 'Hải Phòng', region: 'Miền Bắc', lat: 20.8449, lon: 106.6881, overrideSvg: { x: 177, y: 110 }, isCoreCity: true, showMarkerByDefault: true, labelAlign: 'right', badgeOffsetX: 12, badgeOffsetY: -2, aliases: ['Cang Hai Phong', 'Cat Ba'] },
  { id: 'da-nang', name: 'Đà Nẵng', region: 'Miền Trung', lat: 16.0544, lon: 108.2022, overrideSvg: { x: 244, y: 315 }, isCoreCity: true, showMarkerByDefault: true, labelAlign: 'right', badgeOffsetX: 12, badgeOffsetY: -4, aliases: ['Hoi An', 'Quang Nam'] },
  { id: 'tp-hcm', name: 'TP. Hồ Chí Minh', region: 'Miền Nam', lat: 10.8231, lon: 106.6297, overrideSvg: { x: 182, y: 514 }, isCoreCity: true, showMarkerByDefault: true, labelAlign: 'right', badgeOffsetX: 12, badgeOffsetY: 0, aliases: ['Sai Gon', 'Ho Chi Minh', 'TPHCM', 'HCM'] },
  { id: 'can-tho', name: 'Cần Thơ', region: 'Miền Nam', lat: 10.0452, lon: 105.7469, overrideSvg: { x: 143, y: 551 }, isCoreCity: true, showMarkerByDefault: true, labelAlign: 'left', badgeOffsetX: -54, badgeOffsetY: 4, aliases: ['Tay Do'] },

  // Miền Bắc (đầy đủ các tỉnh)
  { id: 'ha-giang', name: 'Hà Giang', region: 'Miền Bắc', lat: 22.8233, lon: 104.9836, showMarkerByDefault: true, aliases: ['Lung Cu', 'Dong Van'] },
  { id: 'cao-bang', name: 'Cao Bằng', region: 'Miền Bắc', lat: 22.6657, lon: 106.2579, showMarkerByDefault: true },
  { id: 'bac-kan', name: 'Bắc Kạn', region: 'Miền Bắc', lat: 22.1470, lon: 105.8348 },
  { id: 'tuyen-quang', name: 'Tuyên Quang', region: 'Miền Bắc', lat: 21.8236, lon: 105.2142, showMarkerByDefault: true },
  { id: 'lao-cai', name: 'Lào Cai', region: 'Miền Bắc', lat: 22.4809, lon: 103.9755, showMarkerByDefault: true, aliases: ['Sa Pa', 'Sapa'] },
  { id: 'dien-bien', name: 'Điện Biên', region: 'Miền Bắc', lat: 21.3860, lon: 103.0230, showMarkerByDefault: true, aliases: ['Dien Bien Phu'] },
  { id: 'lai-chau', name: 'Lai Châu', region: 'Miền Bắc', lat: 22.3862, lon: 103.4703, showMarkerByDefault: true },
  { id: 'son-la', name: 'Sơn La', region: 'Miền Bắc', lat: 21.3256, lon: 103.9188, showMarkerByDefault: true, aliases: ['Moc Chau'] },
  { id: 'yen-bai', name: 'Yên Bái', region: 'Miền Bắc', lat: 21.7168, lon: 104.8986 },
  { id: 'hoa-binh', name: 'Hòa Bình', region: 'Miền Bắc', lat: 20.8133, lon: 105.3383 },
  { id: 'thai-nguyen', name: 'Thái Nguyên', region: 'Miền Bắc', lat: 21.5942, lon: 105.8482, showMarkerByDefault: true },
  { id: 'lang-son', name: 'Lạng Sơn', region: 'Miền Bắc', lat: 21.8537, lon: 106.7615, showMarkerByDefault: true, aliases: ['Dong Dang'] },
  { id: 'quang-ninh', name: 'Quảng Ninh', region: 'Miền Bắc', lat: 20.9599, lon: 107.0425, showMarkerByDefault: true, aliases: ['Ha Long', 'Mong Cai'] },
  { id: 'bac-giang', name: 'Bắc Giang', region: 'Miền Bắc', lat: 21.2731, lon: 106.1946 },
  { id: 'phu-tho', name: 'Phú Thọ', region: 'Miền Bắc', lat: 21.3227, lon: 105.4020, showMarkerByDefault: true, aliases: ['Viet Tri'] },
  { id: 'vinh-phuc', name: 'Vĩnh Phúc', region: 'Miền Bắc', lat: 21.3089, lon: 105.6049, aliases: ['Vinh Yen'] },
  { id: 'bac-ninh', name: 'Bắc Ninh', region: 'Miền Bắc', lat: 21.1861, lon: 106.0763, showMarkerByDefault: true },
  { id: 'hai-duong', name: 'Hải Dương', region: 'Miền Bắc', lat: 20.9373, lon: 106.3146 },
  { id: 'hung-yen', name: 'Hưng Yên', region: 'Miền Bắc', lat: 20.6464, lon: 106.0511, showMarkerByDefault: true },
  { id: 'thai-binh', name: 'Thái Bình', region: 'Miền Bắc', lat: 20.4463, lon: 106.3366 },
  { id: 'ha-nam', name: 'Hà Nam', region: 'Miền Bắc', lat: 20.5411, lon: 105.9229, aliases: ['Phu Ly'] },
  { id: 'nam-dinh', name: 'Nam Định', region: 'Miền Bắc', lat: 20.4388, lon: 106.1621 },
  { id: 'ninh-binh', name: 'Ninh Bình', region: 'Miền Bắc', lat: 20.2506, lon: 105.9745, showMarkerByDefault: true, aliases: ['Trang An'] },

  // Miền Trung (Bắc Trung Bộ & Duyên hải Nam Trung Bộ)
  { id: 'thanh-hoa', name: 'Thanh Hóa', region: 'Miền Trung', lat: 19.8067, lon: 105.7852, showMarkerByDefault: true, aliases: ['Sam Son'] },
  { id: 'nghe-an', name: 'Nghệ An', region: 'Miền Trung', lat: 18.6796, lon: 105.6813, showMarkerByDefault: true, aliases: ['Vinh', 'Quy Chau', 'Hoi Nga'] },
  { id: 'ha-tinh', name: 'Hà Tĩnh', region: 'Miền Trung', lat: 18.3428, lon: 105.9057, showMarkerByDefault: true },
  { id: 'quang-binh', name: 'Quảng Bình', region: 'Miền Trung', lat: 17.4689, lon: 106.6223, aliases: ['Dong Hoi', 'Phong Nha'] },
  { id: 'quang-tri', name: 'Quảng Trị', region: 'Miền Trung', lat: 16.8163, lon: 107.1003, showMarkerByDefault: true, aliases: ['Dong Ha'] },
  { id: 'hue', name: 'Huế', region: 'Miền Trung', lat: 16.4637, lon: 107.5909, showMarkerByDefault: true, aliases: ['Thua Thien Hue', 'Co do Hue'] },
  { id: 'quang-nam', name: 'Quảng Nam', region: 'Miền Trung', lat: 15.5736, lon: 108.4740, aliases: ['Tam Ky', 'Hoi An'] },
  { id: 'quang-ngai', name: 'Quảng Ngãi', region: 'Miền Trung', lat: 15.1214, lon: 108.8044, showMarkerByDefault: true },
  { id: 'binh-dinh', name: 'Bình Định', region: 'Miền Trung', lat: 13.7829, lon: 109.2197, aliases: ['Quy Nhon'] },
  { id: 'phu-yen', name: 'Phú Yên', region: 'Miền Trung', lat: 13.0955, lon: 109.2950, aliases: ['Tuy Hoa'] },
  { id: 'khanh-hoa', name: 'Khánh Hòa', region: 'Miền Trung', lat: 12.2388, lon: 109.1967, showMarkerByDefault: true, aliases: ['Nha Trang', 'Cam Ranh'] },
  { id: 'ninh-thuan', name: 'Ninh Thuận', region: 'Miền Trung', lat: 11.5643, lon: 108.9886, aliases: ['Phan Rang', 'Thap Cham'] },
  { id: 'binh-thuan', name: 'Bình Thuận', region: 'Miền Trung', lat: 10.9289, lon: 108.1021, aliases: ['Phan Thiet', 'Mui Ne'] },

  // Tây Nguyên
  { id: 'kon-tum', name: 'Kon Tum', region: 'Tây Nguyên', lat: 14.3498, lon: 108.0005, showMarkerByDefault: true },
  { id: 'gia-lai', name: 'Gia Lai', region: 'Tây Nguyên', lat: 13.9833, lon: 108.0000, showMarkerByDefault: true, aliases: ['Pleiku'] },
  { id: 'dak-lak', name: 'Đắk Lắk', region: 'Tây Nguyên', lat: 12.6667, lon: 108.0500, showMarkerByDefault: true, aliases: ['Buon Ma Thuot'] },
  { id: 'dak-nong', name: 'Đắk Nông', region: 'Tây Nguyên', lat: 12.0042, lon: 107.6907, aliases: ['Gia Nghia'] },
  { id: 'lam-dong', name: 'Lâm Đồng', region: 'Tây Nguyên', lat: 11.9404, lon: 108.4583, showMarkerByDefault: true, aliases: ['Da Lat'] },

  // Miền Nam (Đông Nam Bộ & Đồng bằng sông Cửu Long)
  { id: 'binh-phuoc', name: 'Bình Phước', region: 'Miền Nam', lat: 11.5350, lon: 106.8832, aliases: ['Dong Xoai'] },
  { id: 'tay-ninh', name: 'Tây Ninh', region: 'Miền Nam', lat: 11.3100, lon: 106.0983, showMarkerByDefault: true },
  { id: 'binh-duong', name: 'Bình Dương', region: 'Miền Nam', lat: 10.9804, lon: 106.6519, aliases: ['Thu Dau Mot'] },
  { id: 'dong-nai', name: 'Đồng Nai', region: 'Miền Nam', lat: 10.9574, lon: 106.8427, showMarkerByDefault: true, aliases: ['Bien Hoa'] },
  { id: 'ba-ria-vung-tau', name: 'Bà Rịa - Vũng Tàu', region: 'Miền Nam', lat: 10.3460, lon: 107.0843, showMarkerByDefault: true, aliases: ['Vung Tau'] },
  { id: 'long-an', name: 'Long An', region: 'Miền Nam', lat: 10.5359, lon: 106.4137, aliases: ['Tan An'] },
  { id: 'tien-giang', name: 'Tiền Giang', region: 'Miền Nam', lat: 10.3600, lon: 106.3600, aliases: ['My Tho'] },
  { id: 'ben-tre', name: 'Bến Tre', region: 'Miền Nam', lat: 10.2434, lon: 106.3756 },
  { id: 'tra-vinh', name: 'Trà Vinh', region: 'Miền Nam', lat: 9.9347, lon: 106.3453 },
  { id: 'vinh-long', name: 'Vĩnh Long', region: 'Miền Nam', lat: 10.2537, lon: 105.9722, showMarkerByDefault: true },
  { id: 'dong-thap', name: 'Đồng Tháp', region: 'Miền Nam', lat: 10.4600, lon: 105.6300, showMarkerByDefault: true, aliases: ['Cao Lanh'] },
  { id: 'an-giang', name: 'An Giang', region: 'Miền Nam', lat: 10.3864, lon: 105.4352, showMarkerByDefault: true, aliases: ['Long Xuyen', 'Chau Doc'] },
  { id: 'kien-giang', name: 'Kiên Giang', region: 'Miền Nam', lat: 10.0125, lon: 105.0809, showMarkerByDefault: true, aliases: ['Rach Gia', 'Phu Quoc'] },
  { id: 'hau-giang', name: 'Hậu Giang', region: 'Miền Nam', lat: 9.7845, lon: 105.4701, aliases: ['Vi Thanh'] },
  { id: 'soc-trang', name: 'Sóc Trăng', region: 'Miền Nam', lat: 9.6025, lon: 105.9739 },
  { id: 'bac-lieu', name: 'Bạc Liêu', region: 'Miền Nam', lat: 9.2940, lon: 105.7216 },
  { id: 'ca-mau', name: 'Cà Mau', region: 'Miền Nam', lat: 9.1768, lon: 105.1524, showMarkerByDefault: true, aliases: ['Dat Mui', 'Mui Ca Mau'] },
];

export const VIETNAM_LOCATIONS: VietnamLocation[] = RAW_VIETNAM_LOCATIONS.map((item) => {
  const projected = item.overrideSvg ?? latLonToSvg(item.lat, item.lon);
  return {
    id: item.id,
    name: item.name,
    region: item.region,
    lat: item.lat,
    lon: item.lon,
    x: Number(projected.x.toFixed(1)),
    y: Number(projected.y.toFixed(1)),
    isCoreCity: item.isCoreCity,
    showMarkerByDefault: item.showMarkerByDefault,
    labelAlign: item.labelAlign,
    badgeOffsetX: item.badgeOffsetX,
    badgeOffsetY: item.badgeOffsetY,
    aliases: item.aliases,
  };
});

export const VIETNAM_LOCATIONS_BY_NAME: Record<string, VietnamLocation> = Object.fromEntries(
  VIETNAM_LOCATIONS.map((loc) => [loc.name, loc])
);

export function findLocationByName(name: string): VietnamLocation | undefined {
  return VIETNAM_LOCATIONS_BY_NAME[name];
}

export function findNearestLocation(
  svgX: number,
  svgY: number,
  maxSvgDist = 8.5
): VietnamLocation | null {
  let best: VietnamLocation | null = null;
  let bestDist = maxSvgDist;
  for (const loc of VIETNAM_LOCATIONS) {
    const d = Math.hypot(loc.x - svgX, loc.y - svgY);
    if (d <= bestDist) {
      bestDist = d;
      best = loc;
    }
  }
  return best;
}

// Danh sách các ga đường sắt thực tế thuộc mạng lưới Đường sắt Việt Nam (tọa độ chuẩn OSM)
export interface RailStation {
  id: string;
  name: string;
  lat: number;
  lon: number;
  corridor: 'north-south' | 'hai-phong' | 'lao-cai' | 'lang-son' | 'thai-nguyen';
}

export const VIETNAM_RAIL_STATIONS: RailStation[] = [
  { id: 'ga-ha-noi', name: 'Ga Hà Nội', lat: 21.0243, lon: 105.8412, corridor: 'north-south' },
  { id: 'ga-phu-ly', name: 'Ga Phủ Lý', lat: 20.5416, lon: 105.9154, corridor: 'north-south' },
  { id: 'ga-nam-dinh', name: 'Ga Nam Định', lat: 20.4316, lon: 106.1657, corridor: 'north-south' },
  { id: 'ga-ninh-binh', name: 'Ga Ninh Bình', lat: 20.2477, lon: 105.9830, corridor: 'north-south' },
  { id: 'ga-thanh-hoa', name: 'Ga Thanh Hóa', lat: 19.8005, lon: 105.7689, corridor: 'north-south' },
  { id: 'ga-vinh', name: 'Ga Vinh', lat: 18.6852, lon: 105.6694, corridor: 'north-south' },
  { id: 'ga-yen-trung', name: 'Ga Yên Trung (Hà Tĩnh)', lat: 18.5453, lon: 105.6039, corridor: 'north-south' },
  { id: 'ga-dong-hoi', name: 'Ga Đồng Hới', lat: 17.4820, lon: 106.5973, corridor: 'north-south' },
  { id: 'ga-dong-ha', name: 'Ga Đông Hà', lat: 16.8147, lon: 107.1003, corridor: 'north-south' },
  { id: 'ga-hue', name: 'Ga Huế', lat: 16.4586, lon: 107.5754, corridor: 'north-south' },
  { id: 'ga-da-nang', name: 'Ga Đà Nẵng', lat: 16.0715, lon: 108.2131, corridor: 'north-south' },
  { id: 'ga-tam-ky', name: 'Ga Tam Kỳ', lat: 15.5681, lon: 108.4728, corridor: 'north-south' },
  { id: 'ga-quang-ngai', name: 'Ga Quảng Ngãi', lat: 15.1180, lon: 108.7867, corridor: 'north-south' },
  { id: 'ga-dieu-tri', name: 'Ga Diêu Trì (Bình Định)', lat: 13.8091, lon: 109.1449, corridor: 'north-south' },
  { id: 'ga-tuy-hoa', name: 'Ga Tuy Hòa', lat: 13.0913, lon: 109.2930, corridor: 'north-south' },
  { id: 'ga-nha-trang', name: 'Ga Nha Trang', lat: 12.2484, lon: 109.1820, corridor: 'north-south' },
  { id: 'ga-thap-cham', name: 'Ga Tháp Chàm', lat: 11.5733, lon: 108.9693, corridor: 'north-south' },
  { id: 'ga-binh-thuan', name: 'Ga Bình Thuận', lat: 10.9708, lon: 108.0056, corridor: 'north-south' },
  { id: 'ga-long-khanh', name: 'Ga Long Khánh', lat: 10.9355, lon: 107.2435, corridor: 'north-south' },
  { id: 'ga-bien-hoa', name: 'Ga Biên Hòa', lat: 10.9465, lon: 106.8342, corridor: 'north-south' },
  { id: 'ga-sai-gon', name: 'Ga Sài Gòn', lat: 10.7825, lon: 106.6776, corridor: 'north-south' },
  { id: 'ga-hai-duong', name: 'Ga Hải Dương', lat: 20.9410, lon: 106.3324, corridor: 'hai-phong' },
  { id: 'ga-hai-phong', name: 'Ga Hải Phòng', lat: 20.8551, lon: 106.6836, corridor: 'hai-phong' },
  { id: 'ga-vinh-yen', name: 'Ga Vĩnh Yên', lat: 21.3095, lon: 105.5988, corridor: 'lao-cai' },
  { id: 'ga-viet-tri', name: 'Ga Việt Trì', lat: 21.3088, lon: 105.4148, corridor: 'lao-cai' },
  { id: 'ga-yen-bai', name: 'Ga Yên Bái', lat: 21.7016, lon: 104.8726, corridor: 'lao-cai' },
  { id: 'ga-lao-cai', name: 'Ga Lào Cai', lat: 22.4959, lon: 103.9813, corridor: 'lao-cai' },
  { id: 'ga-bac-ninh', name: 'Ga Bắc Ninh', lat: 21.1819, lon: 106.0772, corridor: 'lang-son' },
  { id: 'ga-bac-giang', name: 'Ga Bắc Giang', lat: 21.2690, lon: 106.1920, corridor: 'lang-son' },
  { id: 'ga-lang-son', name: 'Ga Lạng Sơn', lat: 21.8481, lon: 106.7575, corridor: 'lang-son' },
  { id: 'ga-thai-nguyen', name: 'Ga Thái Nguyên', lat: 21.5882, lon: 105.8404, corridor: 'thai-nguyen' },
];

export interface SvgPoint {
  x: number;
  y: number;
}

export type RoadRouteResult =
  | {
      status: 'ok';
      distanceKm: number;
      durationMin: number;
      svgPoints: SvgPoint[];
    }
  | {
      status: 'unavailable' | 'error';
      message: string;
    };

export type RailRouteResult =
  | {
      status: 'ok';
      distanceKm: number;
      stationA: RailStation;
      stationB: RailStation;
      svgPoints: SvgPoint[];
    }
  | {
      status: 'unavailable' | 'error';
      message: string;
      stationA?: RailStation | null;
      stationB?: RailStation | null;
    };

function downsampleCoordsToSvg(coords: Array<[number, number]>, maxPoints = 220): SvgPoint[] {
  if (coords.length <= maxPoints) {
    return coords.map(([lon, lat]) => latLonToSvg(lat, lon));
  }
  const result: SvgPoint[] = [];
  const step = (coords.length - 1) / (maxPoints - 1);
  for (let i = 0; i < maxPoints - 1; i++) {
    const [lon, lat] = coords[Math.round(i * step)];
    result.push(latLonToSvg(lat, lon));
  }
  const [lastLon, lastLat] = coords[coords.length - 1];
  result.push(latLonToSvg(lastLat, lastLon));
  return result;
}

const roadRouteCache = new Map<string, RoadRouteResult>();
const railRouteCache = new Map<string, RailRouteResult>();

export async function fetchRoadRoute(
  a: { lat: number; lon: number },
  b: { lat: number; lon: number },
  signal?: AbortSignal
): Promise<RoadRouteResult> {
  const key = `${a.lat.toFixed(4)},${a.lon.toFixed(4)}->${b.lat.toFixed(4)},${b.lon.toFixed(4)}`;
  const cached = roadRouteCache.get(key);
  if (cached) return cached;

  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${a.lon.toFixed(5)},${a.lat.toFixed(5)};${b.lon.toFixed(5)},${b.lat.toFixed(5)}?overview=full&geometries=geojson`;
    const res = await fetch(url, { signal });
    if (!res.ok) {
      return {
        status: 'error',
        message: `Dịch vụ định tuyến đường bộ OSRM phản hồi lỗi (HTTP ${res.status}).`,
      };
    }
    const data = await res.json();
    const route = data?.routes?.[0];
    if (!route || typeof route.distance !== 'number' || !Array.isArray(route.geometry?.coordinates)) {
      const noRouteRes: RoadRouteResult = {
        status: 'unavailable',
        message: 'Không tìm thấy tuyến đường bộ nối liền hai vị trí này trên dữ liệu OpenStreetMap.',
      };
      roadRouteCache.set(key, noRouteRes);
      return noRouteRes;
    }

    const result: RoadRouteResult = {
      status: 'ok',
      distanceKm: route.distance / 1000,
      durationMin: Math.round((route.duration ?? 0) / 60),
      svgPoints: downsampleCoordsToSvg(route.geometry.coordinates, 240),
    };
    roadRouteCache.set(key, result);
    return result;
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') throw err;
    return {
      status: 'error',
      message: 'Không thể kết nối tới dịch vụ định tuyến đường bộ OSRM. Vui lòng thử lại sau.',
    };
  }
}

function findNearestStation(lat: number, lon: number): { station: RailStation; distanceKm: number } {
  let best = VIETNAM_RAIL_STATIONS[0];
  let bestDist = Infinity;
  for (const st of VIETNAM_RAIL_STATIONS) {
    const d = haversineKm(lat, lon, st.lat, st.lon);
    if (d < bestDist) {
      bestDist = d;
      best = st;
    }
  }
  return { station: best, distanceKm: bestDist };
}

async function fetchBrouterRailSegment(
  from: RailStation,
  to: RailStation,
  signal?: AbortSignal
): Promise<{ distanceMeters: number; coordinates: Array<[number, number]> }> {
  const url = `https://brouter.de/brouter?lonlats=${from.lon},${from.lat}|${to.lon},${to.lat}&profile=rail&alternativeidx=0&format=geojson`;
  let res = await fetch(url, { signal });
  if (!res.ok) {
    const errText = await res.text();
    if (errText.toLowerCase().includes('retry later')) {
      await new Promise((r) => setTimeout(r, 700));
      res = await fetch(url, { signal });
    } else {
      throw new Error(errText || `HTTP ${res.status}`);
    }
  }
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `HTTP ${res.status}`);
  }
  const data = await res.json();
  const feature = data?.features?.[0];
  const trackLen = Number(feature?.properties?.['track-length']);
  const coords = feature?.geometry?.coordinates;
  if (!Number.isFinite(trackLen) || !Array.isArray(coords) || coords.length === 0) {
    throw new Error('Không đọc được dữ liệu đường ray từ BRouter/OpenStreetMap.');
  }
  return {
    distanceMeters: trackLen,
    coordinates: coords.map((c: number[]) => [c[0], c[1]] as [number, number]),
  };
}

const MAX_STATION_PROXIMITY_KM = 48;

export async function fetchRailRoute(
  a: { lat: number; lon: number; label?: string },
  b: { lat: number; lon: number; label?: string },
  signal?: AbortSignal
): Promise<RailRouteResult> {
  const nearestA = findNearestStation(a.lat, a.lon);
  const nearestB = findNearestStation(b.lat, b.lon);

  if (nearestA.distanceKm > MAX_STATION_PROXIMITY_KM || nearestB.distanceKm > MAX_STATION_PROXIMITY_KM) {
    const missingParts: string[] = [];
    if (nearestA.distanceKm > MAX_STATION_PROXIMITY_KM) {
      missingParts.push(a.label || 'điểm xuất phát');
    }
    if (nearestB.distanceKm > MAX_STATION_PROXIMITY_KM) {
      missingParts.push(b.label || 'điểm đến');
    }
    return {
      status: 'unavailable',
      stationA: nearestA.distanceKm <= MAX_STATION_PROXIMITY_KM ? nearestA.station : null,
      stationB: nearestB.distanceKm <= MAX_STATION_PROXIMITY_KM ? nearestB.station : null,
      message: `Không có tuyến đường tàu kết nối trực tiếp vì khu vực ${missingParts.join(' và ')} chưa có tuyến đường sắt quốc gia đi qua (ga gần nhất cách trên ${MAX_STATION_PROXIMITY_KM} km).`,
    };
  }

  if (nearestA.station.id === nearestB.station.id) {
    return {
      status: 'unavailable',
      stationA: nearestA.station,
      stationB: nearestB.station,
      message: `Hai vị trí cùng nằm gần ${nearestA.station.name}, không tạo thành hành trình đường sắt liên ga.`,
    };
  }

  const key = `${nearestA.station.id}->${nearestB.station.id}`;
  const cached = railRouteCache.get(key);
  if (cached) return cached;

  try {
    const directAirKm = haversineKm(
      nearestA.station.lat,
      nearestA.station.lon,
      nearestB.station.lat,
      nearestB.station.lon
    );
    const daNangHub = VIETNAM_RAIL_STATIONS.find((s) => s.id === 'ga-da-nang')!;
    const crossesThroughDaNang =
      directAirKm > 780 &&
      ((nearestA.station.lat > 16.5 && nearestB.station.lat < 15.6) ||
        (nearestB.station.lat > 16.5 && nearestA.station.lat < 15.6));

    let totalMeters = 0;
    let combinedCoords: Array<[number, number]> = [];

    if (crossesThroughDaNang && nearestA.station.id !== daNangHub.id && nearestB.station.id !== daNangHub.id) {
      const seg1 = await fetchBrouterRailSegment(nearestA.station, daNangHub, signal);
      const seg2 = await fetchBrouterRailSegment(daNangHub, nearestB.station, signal);
      totalMeters = seg1.distanceMeters + seg2.distanceMeters;
      combinedCoords = [...seg1.coordinates, ...seg2.coordinates.slice(1)];
    } else {
      const seg = await fetchBrouterRailSegment(nearestA.station, nearestB.station, signal);
      totalMeters = seg.distanceMeters;
      combinedCoords = seg.coordinates;
    }

    const result: RailRouteResult = {
      status: 'ok',
      distanceKm: totalMeters / 1000,
      stationA: nearestA.station,
      stationB: nearestB.station,
      svgPoints: downsampleCoordsToSvg(combinedCoords, 240),
    };
    railRouteCache.set(key, result);
    return result;
  } catch (err) {
    if ((err as Error)?.name === 'AbortError') throw err;
    return {
      status: 'error',
      stationA: nearestA.station,
      stationB: nearestB.station,
      message: `Không truy xuất được tuyến đường tàu từ ${nearestA.station.name} đến ${nearestB.station.name} lúc này (dịch vụ định tuyến OpenStreetMap Rail tạm thời gián đoạn).`,
    };
  }
}
