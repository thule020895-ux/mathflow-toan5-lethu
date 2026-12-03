export type InteractiveGameId =
  | 'decimal_squad'
  | 'fraction_maze'
  | 'average_detective'
  | 'math_explorer'
  | 'architect_talent'
  | 'pattern_hunter'
  | 'unit_expert'
  | 'math_supermarket';

export type CognitiveLevel = 'Nhận biết' | 'Thông hiểu' | 'Vận dụng';

export type InteractiveQuestionFormat = 'mcq' | 'fill' | 'choice';

export interface InteractiveGameQuestion {
  id: string;
  level: CognitiveLevel;
  format: InteractiveQuestionFormat;
  prompt: string;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  unitLabel?: string;
  inputPlaceholder?: string;
  hint: string;
  solution: string;
}

export interface InteractiveGameDefinition {
  id: InteractiveGameId;
  title: string;
  shortDesc: string;
  learningGoal: string;
  howToPlay: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  questions: InteractiveGameQuestion[];
}

export interface InteractiveGameResultRecord {
  gameId: InteractiveGameId;
  bestScore: number;
  lastScore: number;
  playsCount: number;
  lastPlayedAt: string;
}

export const INTERACTIVE_GAME_TOTAL_SECONDS = 180; // 3 phút
export const INTERACTIVE_GAME_MAX_SCORE = 50; // 5 câu x 10 điểm
export const INTERACTIVE_GAME_MAX_ATTEMPTS = 2;

const STORAGE_KEY = 'mathflow_interactive_games_history_v1';

/**
 * Chuẩn hóa câu trả lời điền vào ô trống (hỗ trợ dấu phẩy hoặc dấu chấm thập phân,
 * dấu cách/chấm phân cách hàng nghìn đối với số nguyên lớn, và phân số a/b).
 */
export function normalizeAnswerToken(raw: string, expected: string): string {
  const cleaned = raw.trim().toLowerCase().replace(/\s+/g, '');
  if (!cleaned) return '';

  // Nếu đáp án chuẩn là phân số dạng a/b
  if (expected.includes('/')) {
    return cleaned.replace(/:/g, '/');
  }

  // Nếu đáp án chuẩn là số nguyên >= 1000 (không có dấu phẩy/chấm thập phân)
  const expectedTrimmed = expected.trim().replace(/\s+/g, '');
  if (/^\d+$/.test(expectedTrimmed) && Number(expectedTrimmed) >= 1000) {
    // Cho phép học sinh nhập 22.500 hoặc 22,500 hoặc 22 500
    if (/^\d{1,3}([.,]\d{3})+$/.test(cleaned)) {
      return cleaned.replace(/[.,]/g, '');
    }
    return cleaned;
  }

  // Số thập phân hoặc số tự nhiên nhỏ: quy dấu chấm thành dấu phẩy để so sánh hoặc parse float
  return cleaned.replace(/\./g, ',');
}

export function checkInteractiveAnswer(
  question: InteractiveGameQuestion,
  rawAnswer: string
): boolean {
  if (!rawAnswer || !rawAnswer.trim()) return false;

  if (question.format === 'mcq' || question.format === 'choice') {
    return rawAnswer.trim() === question.correctAnswer.trim();
  }

  const normalizedUser = normalizeAnswerToken(rawAnswer, question.correctAnswer);
  const candidates = [question.correctAnswer, ...(question.acceptedAnswers ?? [])];

  for (const cand of candidates) {
    const normalizedCand = normalizeAnswerToken(cand, cand);
    if (normalizedUser === normalizedCand) {
      return true;
    }

    // So sánh giá trị số cho số thập phân (vd: 5,2 và 5,20)
    if (!cand.includes('/') && !normalizedUser.includes('/')) {
      const userNum = Number(normalizedUser.replace(',', '.'));
      const candNum = Number(normalizedCand.replace(',', '.'));
      if (!Number.isNaN(userNum) && !Number.isNaN(candNum) && Math.abs(userNum - candNum) < 1e-6) {
        return true;
      }
    }
  }

  return false;
}

export function getScoreTierFeedback(score: number): {
  title: string;
  message: string;
  toneClass: string;
} {
  if (score >= 40) {
    return {
      title: 'Siêu sao Toán học!',
      message: 'Xuất sắc! Em nắm rất chắc kiến thức và giải quyết chính xác ngay từ lần đầu tiên.',
      toneClass: 'text-emerald-700 bg-emerald-50 border-emerald-200',
    };
  }
  if (score >= 30) {
    return {
      title: 'Chiến binh Toán học!',
      message: 'Rất đáng khen! Em có tư duy tốt, chỉ cần rà soát kỹ thêm một chút ở câu vận dụng.',
      toneClass: 'text-sky-700 bg-sky-50 border-sky-200',
    };
  }
  if (score >= 20) {
    return {
      title: 'Bạn đang tiến bộ!',
      message: 'Cố gắng lên nhé! Hãy xem lại lời giải từng câu để ghi nhớ mẹo tính nhanh hơn.',
      toneClass: 'text-amber-800 bg-amber-50 border-amber-200',
    };
  }
  return {
    title: 'Hãy luyện tập thêm nhé!',
    message: 'Đừng nản lòng! Em hãy đọc kỹ gợi ý ở mỗi câu và chơi lại để nâng cao điểm số.',
    toneClass: 'text-rose-700 bg-rose-50 border-rose-200',
  };
}

export function loadInteractiveGameHistory(): Partial<Record<InteractiveGameId, InteractiveGameResultRecord>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveInteractiveGameResult(
  gameId: InteractiveGameId,
  score: number
): Partial<Record<InteractiveGameId, InteractiveGameResultRecord>> {
  const current = loadInteractiveGameHistory();
  const prev = current[gameId];
  const updated: Partial<Record<InteractiveGameId, InteractiveGameResultRecord>> = {
    ...current,
    [gameId]: {
      gameId,
      bestScore: prev ? Math.max(prev.bestScore, score) : score,
      lastScore: score,
      playsCount: (prev?.playsCount ?? 0) + 1,
      lastPlayedAt: new Date().toISOString(),
    },
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated;
}

export const INTERACTIVE_GAMES: InteractiveGameDefinition[] = [
  {
    id: 'decimal_squad',
    title: 'Biệt đội Số thập phân',
    shortDesc: 'Cộng, trừ, nhân, chia số thập phân qua các nhiệm vụ tính toán chính xác.',
    learningGoal:
      'Củng cố kỹ năng đặt tính và thực hiện thành thạo bốn phép tính cộng, trừ, nhân, chia số thập phân.',
    howToPlay:
      'Thực hiện lần lượt 5 nhiệm vụ tính toán (trắc nghiệm và điền số). Chú ý đặt thẳng dấu phẩy và xác định đúng vị trí dấu phẩy ở kết quả.',
    accentBg: 'bg-teal-600',
    accentText: 'text-teal-700',
    accentBorder: 'border-teal-200 hover:border-teal-500',
    questions: [
      {
        id: 'dec-1',
        level: 'Nhận biết',
        format: 'mcq',
        prompt: 'Tính giá trị của phép cộng: 12,45 + 3,28 = ?',
        options: ['15,73', '15,63', '15,72', '16,73'],
        correctAnswer: '15,73',
        hint: 'Đặt tính sao cho các chữ số ở cùng hàng và dấu phẩy thẳng cột với nhau, rồi cộng từ phải sang trái.',
        solution: 'Ta cộng phần trăm: 5 + 8 = 13 (viết 3 nhớ 1); phần mười: 4 + 2 + 1 = 7; phần nguyên: 12 + 3 = 15. Kết quả là 15,73.',
      },
      {
        id: 'dec-2',
        level: 'Nhận biết',
        format: 'fill',
        prompt: 'Tính nhẩm nhanh: 4,38 × 10 = ?',
        correctAnswer: '43,8',
        inputPlaceholder: 'Nhập số thập phân (vd: 43,8)',
        hint: 'Khi nhân một số thập phân với 10, ta chỉ việc chuyển dấu phẩy của số đó sang bên phải một chữ số.',
        solution: 'Chuyển dấu phẩy của 4,38 sang bên phải 1 chữ số ta được 43,8.',
      },
      {
        id: 'dec-3',
        level: 'Thông hiểu',
        format: 'mcq',
        prompt: 'Tìm x biết: x − 6,75 = 8,45',
        options: ['15,2', '1,7', '15,1', '14,2'],
        correctAnswer: '15,2',
        hint: 'x đóng vai trò là số bị trừ. Muốn tìm số bị trừ, ta lấy hiệu cộng với số trừ.',
        solution: 'x = 8,45 + 6,75 = 15,20 = 15,2.',
      },
      {
        id: 'dec-4',
        level: 'Thông hiểu',
        format: 'fill',
        prompt: 'Thực hiện phép chia: 18,72 : 3,6 = ?',
        correctAnswer: '5,2',
        inputPlaceholder: 'Nhập kết quả (vd: 5,2)',
        hint: 'Đếm xem số chia 3,6 có mấy chữ số ở phần thập phân (1 chữ số), rồi chuyển dấu phẩy của cả số bị chia và số chia sang phải 1 chữ số thành 187,2 : 36.',
        solution: 'Chuyển dấu phẩy sang phải 1 chữ số, ta tính 187,2 : 36 = 5,2.',
      },
      {
        id: 'dec-5',
        level: 'Vận dụng',
        format: 'mcq',
        prompt:
          'Một can chứa 12,5 lít nước mắm. Người ta rót đều vào các chai, mỗi chai 0,75 lít. Hỏi rót được nhiều nhất bao nhiêu chai và còn thừa bao nhiêu lít nước mắm?',
        options: [
          '16 chai và thừa 0,5 lít',
          '16 chai và thừa 5 lít',
          '15 chai và thừa 1,25 lít',
          '17 chai và không thừa',
        ],
        correctAnswer: '16 chai và thừa 0,5 lít',
        hint: 'Thực hiện phép chia 12,5 : 0,75 lấy thương là số tự nhiên, sau đó lấy 12,5 trừ đi lượng nước đã rót vào các chai để tìm phần thừa chính xác.',
        solution:
          'Ta có 12,5 : 0,75 = 16 (dư). Số nước mắm trong 16 chai là: 16 × 0,75 = 12 (lít). Số nước mắm còn thừa là: 12,5 − 12 = 0,5 (lít).',
      },
    ],
  },
  {
    id: 'fraction_maze',
    title: 'Mê cung Phân số',
    shortDesc: 'So sánh, rút gọn và thực hiện các phép tính phân số để mở lối thoát mê cung.',
    learningGoal:
      'Vận dụng thành thạo quy tắc rút gọn, quy đồng, so sánh và tính giá trị biểu thức phân số.',
    howToPlay:
      'Vượt qua 5 cánh cửa mê cung bằng cách rút gọn, chọn dấu so sánh hoặc tính toán chính xác. Với câu điền phân số, hãy nhập dạng a/b tối giản.',
    accentBg: 'bg-indigo-600',
    accentText: 'text-indigo-700',
    accentBorder: 'border-indigo-200 hover:border-indigo-500',
    questions: [
      {
        id: 'frac-1',
        level: 'Nhận biết',
        format: 'mcq',
        prompt: 'Rút gọn phân số 18/24 đến phân số tối giản ta được phân số nào?',
        options: ['3/4', '9/12', '6/8', '2/3'],
        correctAnswer: '3/4',
        hint: 'Tìm số lớn nhất mà cả tử số 18 và mẫu số 24 đều chia hết (số 6), rồi chia cả tử và mẫu cho số đó.',
        solution: 'Chia cả tử số và mẫu số của 18/24 cho 6 ta được (18 : 6)/(24 : 6) = 3/4.',
      },
      {
        id: 'frac-2',
        level: 'Nhận biết',
        format: 'choice',
        prompt: 'Chọn dấu thích hợp điền vào chỗ chấm: 5/6 ... 7/9',
        options: ['>', '<', '='],
        correctAnswer: '>',
        hint: 'Quy đồng mẫu số hai phân số với mẫu số chung là 18 rồi so sánh hai tử số.',
        solution: 'Quy đồng với mẫu số chung 18: 5/6 = 15/18; 7/9 = 14/18. Vì 15/18 > 14/18 nên 5/6 > 7/9.',
      },
      {
        id: 'frac-3',
        level: 'Thông hiểu',
        format: 'fill',
        prompt: 'Tính: 3/4 + 2/5 = ? (Nhập kết quả dưới dạng phân số tối giản a/b)',
        correctAnswer: '23/20',
        inputPlaceholder: 'Ví dụ: 23/20',
        hint: 'Quy đồng hai phân số với mẫu số chung là 20 rồi cộng hai tử số lại với nhau.',
        solution: '3/4 + 2/5 = 15/20 + 8/20 = 23/20.',
      },
      {
        id: 'frac-4',
        level: 'Thông hiểu',
        format: 'mcq',
        prompt: 'Tính giá trị biểu thức: (7/8 − 1/4) × 2/5',
        options: ['1/4', '1/2', '5/16', '3/20'],
        correctAnswer: '1/4',
        hint: 'Thực hiện phép trừ trong ngoặc trước (quy đồng 1/4 thành 2/8), sau đó nhân với 2/5 và rút gọn.',
        solution: 'Trong ngoặc: 7/8 − 1/4 = 7/8 − 2/8 = 5/8. Sau đó: 5/8 × 2/5 = 10/40 = 1/4.',
      },
      {
        id: 'frac-5',
        level: 'Vận dụng',
        format: 'mcq',
        prompt:
          'Để ra khỏi mê cung, An đi qua 3 chặng đường. Chặng 1 dài 2/5 km, chặng 2 dài hơn chặng 1 là 1/10 km, chặng 3 dài bằng 1/2 tổng độ dài hai chặng đầu. Hỏi cả 3 chặng đường dài bao nhiêu ki-lô-mét?',
        options: ['27/20 km', '18/20 km', '23/20 km', '9/10 km'],
        correctAnswer: '27/20 km',
        hint: 'Bước 1: Tìm độ dài chặng 2. Bước 2: Tính tổng độ dài 2 chặng đầu. Bước 3: Tính chặng 3 rồi cộng tất cả lại.',
        solution:
          'Chặng 2 dài: 2/5 + 1/10 = 5/10 = 1/2 (km). Tổng hai chặng đầu: 2/5 + 1/2 = 9/10 (km). Chặng 3 dài: 9/10 × 1/2 = 9/20 (km). Cả 3 chặng dài: 9/10 + 9/20 = 27/20 (km).',
      },
    ],
  },
  {
    id: 'average_detective',
    title: 'Thám tử Trung bình cộng',
    shortDesc: 'Tìm số trung bình cộng, suy luận tìm số còn thiếu qua các hồ sơ thực tế.',
    learningGoal:
      'Hiểu bản chất công thức tìm số trung bình cộng và vận dụng linh hoạt để tìm tổng hoặc số chưa biết.',
    howToPlay:
      'Đọc kỹ từng hồ sơ số liệu. Khi biết trung bình cộng và số lượng các số, hãy nhớ tìm tổng trước nhé!',
    accentBg: 'bg-sky-600',
    accentText: 'text-sky-700',
    accentBorder: 'border-sky-200 hover:border-sky-500',
    questions: [
      {
        id: 'avg-1',
        level: 'Nhận biết',
        format: 'mcq',
        prompt: 'Tìm trung bình cộng của ba số: 18; 24 và 30.',
        options: ['24', '22', '26', '36'],
        correctAnswer: '24',
        hint: 'Tính tổng của cả 3 số rồi chia đều cho 3.',
        solution: 'Trung bình cộng của ba số là: (18 + 24 + 30) : 3 = 72 : 3 = 24.',
      },
      {
        id: 'avg-2',
        level: 'Nhận biết',
        format: 'fill',
        prompt: 'Điểm 4 bài kiểm tra Toán của Minh lần lượt là: 8; 9; 7; 10. Hỏi điểm trung bình cộng của Minh là bao nhiêu?',
        correctAnswer: '8,5',
        unitLabel: 'điểm',
        inputPlaceholder: 'Nhập số thập phân (vd: 8,5)',
        hint: 'Cộng 4 điểm kiểm tra lại rồi chia cho 4.',
        solution: 'Tổng điểm 4 bài là: 8 + 9 + 7 + 10 = 34 (điểm). Điểm trung bình cộng là: 34 : 4 = 8,5 (điểm).',
      },
      {
        id: 'avg-3',
        level: 'Thông hiểu',
        format: 'mcq',
        prompt: 'Trung bình cộng của hai số là 45. Biết một trong hai số là 38. Tìm số kia.',
        options: ['52', '42', '7', '83'],
        correctAnswer: '52',
        hint: 'Trước hết hãy tìm tổng của hai số bằng cách lấy trung bình cộng nhân với 2.',
        solution: 'Tổng của hai số là: 45 × 2 = 90. Số kia là: 90 − 38 = 52.',
      },
      {
        id: 'avg-4',
        level: 'Thông hiểu',
        format: 'fill',
        prompt:
          'Một đội xe gồm 2 xe tải nhỏ và 3 xe tải lớn chở hàng. Mỗi xe nhỏ chở 3,5 tấn, mỗi xe lớn chở 6 tấn. Hỏi trung bình mỗi xe chở bao nhiêu tấn hàng?',
        correctAnswer: '5',
        unitLabel: 'tấn',
        inputPlaceholder: 'Nhập số (vd: 5)',
        hint: 'Tính tổng số tấn hàng của cả 5 xe (2 xe nhỏ + 3 xe lớn), sau đó chia cho tổng số xe là 5.',
        solution:
          'Tổng số tấn hàng cả đội chở là: 2 × 3,5 + 3 × 6 = 7 + 18 = 25 (tấn). Tổng số xe là 2 + 3 = 5 (xe). Trung bình mỗi xe chở: 25 : 5 = 5 (tấn).',
      },
      {
        id: 'avg-5',
        level: 'Vận dụng',
        format: 'mcq',
        prompt:
          'Thám tử cần tìm khối lượng gói hàng thứ tư. Biết trung bình cộng khối lượng 3 gói hàng đầu là 12,4 kg. Khi thêm gói hàng thứ tư thì trung bình cộng của cả 4 gói là 13,1 kg. Khối lượng gói hàng thứ tư là:',
        options: ['15,2 kg', '14,5 kg', '15,8 kg', '13,8 kg'],
        correctAnswer: '15,2 kg',
        hint: 'Tìm tổng khối lượng của 3 gói đầu, rồi tìm tổng khối lượng của cả 4 gói. Hiệu hai tổng chính là gói thứ tư.',
        solution:
          'Tổng khối lượng 3 gói đầu là: 12,4 × 3 = 37,2 (kg). Tổng khối lượng cả 4 gói là: 13,1 × 4 = 52,4 (kg). Gói hàng thứ tư nặng: 52,4 − 37,2 = 15,2 (kg).',
      },
    ],
  },
  {
    id: 'math_explorer',
    title: 'Nhà thám hiểm Toán học',
    shortDesc: 'Giải các bài toán có lời văn một bước và nhiều bước tính đầy thử thách.',
    learningGoal:
      'Phân tích đề bài toán có lời văn lớp 5: tìm phân số của một số, toán chuyển động, tỉ số và tỉ lệ thuận nghịch.',
    howToPlay:
      'Đọc kỹ các dữ kiện trong hành trình thám hiểm, tóm tắt ra giấy nháp các bước tính rồi chọn hoặc điền kết quả đúng.',
    accentBg: 'bg-emerald-600',
    accentText: 'text-emerald-700',
    accentBorder: 'border-emerald-200 hover:border-emerald-500',
    questions: [
      {
        id: 'exp-1',
        level: 'Nhận biết',
        format: 'mcq',
        prompt: 'Một cửa hàng có 120 quyển vở, đã bán 3/5 số vở đó. Hỏi cửa hàng đã bán bao nhiêu quyển vở?',
        options: ['72 quyển', '48 quyển', '60 quyển', '80 quyển'],
        correctAnswer: '72 quyển',
        hint: 'Muốn tìm 3/5 của 120, ta lấy 120 nhân với 3/5 (hoặc chia cho 5 rồi nhân với 3).',
        solution: 'Số quyển vở cửa hàng đã bán là: 120 × 3 : 5 = 72 (quyển).',
      },
      {
        id: 'exp-2',
        level: 'Nhận biết',
        format: 'fill',
        prompt: 'Một người đi xe đạp trong 2,5 giờ với vận tốc 14 km/giờ. Hỏi người đó đi được quãng đường dài bao nhiêu ki-lô-mét?',
        correctAnswer: '35',
        unitLabel: 'km',
        inputPlaceholder: 'Nhập số (vd: 35)',
        hint: 'Áp dụng công thức tính quãng đường: s = v × t (vận tốc nhân với thời gian).',
        solution: 'Quãng đường người đó đi được là: 14 × 2,5 = 35 (km).',
      },
      {
        id: 'exp-3',
        level: 'Thông hiểu',
        format: 'mcq',
        prompt: 'Tổng số tuổi của hai chị em là 24 tuổi. Biết tuổi em bằng 3/5 tuổi chị. Hỏi năm nay chị bao nhiêu tuổi?',
        options: ['15 tuổi', '9 tuổi', '12 tuổi', '16 tuổi'],
        correctAnswer: '15 tuổi',
        hint: 'Đây là bài toán Tổng - Tỉ: Tổng số phần bằng nhau là 3 + 5 = 8 phần. Tìm giá trị 1 phần rồi nhân với số phần của chị.',
        solution: 'Tổng số phần bằng nhau là: 3 + 5 = 8 (phần). Giá trị 1 phần là: 24 : 8 = 3 (tuổi). Tuổi chị là: 3 × 5 = 15 (tuổi).',
      },
      {
        id: 'exp-4',
        level: 'Thông hiểu',
        format: 'fill',
        prompt:
          'Thùng thứ nhất có nhiều hơn thùng thứ hai 18 lít dầu. Nếu rót thêm 4 lít vào thùng thứ nhất thì lúc này thùng thứ nhất gấp 3 lần thùng thứ hai. Hỏi lúc đầu thùng thứ hai có bao nhiêu lít dầu?',
        correctAnswer: '11',
        unitLabel: 'lít',
        inputPlaceholder: 'Nhập số (vd: 11)',
        hint: 'Khi rót thêm 4 lít vào thùng thứ nhất, hiệu mới giữa hai thùng là 18 + 4 = 22 lít. Dùng bài toán Hiệu - Tỉ với tỉ số 3 : 1 để tìm số dầu thùng thứ hai.',
        solution:
          'Khi rót thêm 4 lít vào thùng thứ nhất, thùng thứ nhất hơn thùng thứ hai: 18 + 4 = 22 (lít). Hiệu số phần bằng nhau là: 3 − 1 = 2 (phần). Số dầu thùng thứ hai (không đổi) là: 22 : 2 = 11 (lít).',
      },
      {
        id: 'exp-5',
        level: 'Vận dụng',
        format: 'mcq',
        prompt:
          'Một đoàn thám hiểm dự trữ đủ gạo cho 30 người ăn trong 12 ngày. Sau khi ăn được 4 ngày thì có thêm 10 người nữa đến cùng tham gia. Hỏi số gạo còn lại đủ dùng cho tất cả mọi người trong bao nhiêu ngày nữa (mức ăn mỗi người như nhau)?',
        options: ['6 ngày', '8 ngày', '5 ngày', '9 ngày'],
        correctAnswer: '6 ngày',
        hint: 'Sau 4 ngày, số gạo còn lại đủ cho 30 người ăn trong 12 − 4 = 8 ngày. Nay tổng số người là 40 người, số ngày ăn sẽ giảm đi theo tỉ lệ nghịch.',
        solution:
          'Sau 4 ngày, số gạo còn lại đủ cho 30 người ăn trong: 12 − 4 = 8 (ngày). Tổng số người lúc sau là: 30 + 10 = 40 (người). Số gạo còn lại đủ cho 40 người ăn trong: 30 × 8 : 40 = 6 (ngày).',
      },
    ],
  },
  {
    id: 'architect_talent',
    title: 'Kiến trúc sư Tài ba',
    shortDesc: 'Tính chu vi, diện tích hình vuông, hình chữ nhật qua các bản thiết kế thực tế.',
    learningGoal:
      'Nắm vững công thức chu vi, diện tích hình vuông và hình chữ nhật; giải quyết các bài toán lát gạch, mở lối đi.',
    howToPlay:
      'Quan sát kỹ đơn vị đo trên bản vẽ (m, cm). Nếu đơn vị chưa giống nhau, hãy đổi về cùng đơn vị trước khi tính!',
    accentBg: 'bg-amber-600',
    accentText: 'text-amber-700',
    accentBorder: 'border-amber-200 hover:border-amber-500',
    questions: [
      {
        id: 'arch-1',
        level: 'Nhận biết',
        format: 'mcq',
        prompt: 'Một khung cửa sổ hình vuông có cạnh dài 1,2 m. Chu vi của khung cửa sổ đó là:',
        options: ['4,8 m', '1,44 m', '2,4 m', '4,4 m'],
        correctAnswer: '4,8 m',
        hint: 'Chu vi hình vuông bằng độ dài một cạnh nhân với 4.',
        solution: 'Chu vi khung cửa sổ hình vuông là: 1,2 × 4 = 4,8 (m).',
      },
      {
        id: 'arch-2',
        level: 'Nhận biết',
        format: 'fill',
        prompt: 'Một tấm bảng hình chữ nhật có chiều dài 45 cm và chiều rộng 28 cm. Diện tích tấm bảng là bao nhiêu xăng-ti-mét vuông?',
        correctAnswer: '1260',
        unitLabel: 'cm²',
        inputPlaceholder: 'Nhập số (vd: 1260)',
        hint: 'Diện tích hình chữ nhật bằng chiều dài nhân với chiều rộng (cùng đơn vị đo).',
        solution: 'Diện tích tấm bảng là: 45 × 28 = 1260 (cm²).',
      },
      {
        id: 'arch-3',
        level: 'Thông hiểu',
        format: 'mcq',
        prompt: 'Một sân bóng mini hình chữ nhật có chu vi 76 m. Biết chiều dài hơn chiều rộng 8 m. Diện tích sân bóng đó là:',
        options: ['345 m²', '360 m²', '285 m²', '1440 m²'],
        correctAnswer: '345 m²',
        hint: 'Tìm nửa chu vi (tổng chiều dài và chiều rộng) bằng cách lấy chu vi chia cho 2. Sau đó áp dụng bài toán Tổng - Hiệu để tìm chiều dài, chiều rộng.',
        solution:
          'Nửa chu vi sân bóng là: 76 : 2 = 38 (m). Chiều dài là: (38 + 8) : 2 = 23 (m). Chiều rộng là: 38 − 23 = 15 (m). Diện tích sân bóng là: 23 × 15 = 345 (m²).',
      },
      {
        id: 'arch-4',
        level: 'Thông hiểu',
        format: 'fill',
        prompt:
          'Cần lát nền một căn phòng hình chữ nhật dài 8 m, rộng 6 m bằng các viên gạch vuông cạnh 40 cm. Hỏi cần ít nhất bao nhiêu viên gạch (mạch vữa không đáng kể)?',
        correctAnswer: '300',
        unitLabel: 'viên',
        inputPlaceholder: 'Nhập số viên gạch',
        hint: 'Đổi kích thước căn phòng ra cm (hoặc tính diện tích phòng theo cm²) rồi chia cho diện tích 1 viên gạch (40 × 40 cm²).',
        solution:
          'Đổi: 8 m = 800 cm; 6 m = 600 cm. Diện tích căn phòng là: 800 × 600 = 480 000 (cm²). Diện tích 1 viên gạch là: 40 × 40 = 1600 (cm²). Số viên gạch cần dùng là: 480 000 : 1600 = 300 (viên).',
      },
      {
        id: 'arch-5',
        level: 'Vận dụng',
        format: 'mcq',
        prompt:
          'Một khu vườn hình chữ nhật dài 24 m, rộng 16 m. Kiến trúc sư làm một lối đi hình chữ nhật rộng 2 m chạy dọc theo hết chiều dài khu vườn (dài 24 m, rộng 2 m). Diện tích phần đất còn lại để trồng hoa là:',
        options: ['336 m²', '384 m²', '352 m²', '320 m²'],
        correctAnswer: '336 m²',
        hint: 'Tính tổng diện tích khu vườn hình chữ nhật, tính diện tích lối đi, rồi lấy tổng diện tích trừ đi diện tích lối đi.',
        solution:
          'Diện tích khu vườn là: 24 × 16 = 384 (m²). Diện tích lối đi là: 24 × 2 = 48 (m²). Diện tích phần đất trồng hoa còn lại là: 384 − 48 = 336 (m²).',
      },
    ],
  },
  {
    id: 'pattern_hunter',
    title: 'Thợ săn Quy luật',
    shortDesc: 'Khám phá quy luật dãy số thông minh và vận dụng cấu tạo số tự nhiên, số thập phân.',
    learningGoal:
      'Rèn luyện tư duy logic nhận biết quy luật dãy số, giá trị theo hàng và cấu tạo số.',
    howToPlay:
      'So sánh hiệu hoặc tỉ số giữa các số liền kề nhau để tìm ra quy luật ẩn giấu phía sau mỗi dãy số.',
    accentBg: 'bg-violet-600',
    accentText: 'text-violet-700',
    accentBorder: 'border-violet-200 hover:border-violet-500',
    questions: [
      {
        id: 'pat-1',
        level: 'Nhận biết',
        format: 'mcq',
        prompt: 'Số thích hợp điền vào chỗ chấm trong dãy số: 2; 5; 8; 11; ...; 17 là:',
        options: ['14', '13', '15', '16'],
        correctAnswer: '14',
        hint: 'Quan sát xem hai số đứng liền nhau hơn kém nhau bao nhiêu đơn vị.',
        solution: 'Quy luật: mỗi số đứng sau bằng số đứng trước cộng thêm 3. Vậy số cần điền là: 11 + 3 = 14.',
      },
      {
        id: 'pat-2',
        level: 'Nhận biết',
        format: 'fill',
        prompt: 'Viết số thập phân gồm có: 5 chục, 4 đơn vị, 3 phần mười và 7 phần nghìn.',
        correctAnswer: '54,307',
        inputPlaceholder: 'Nhập số thập phân (vd: 54,307)',
        hint: 'Phần nguyên là 54. Phần thập phân có hàng phần mười là 3, hàng phần trăm không có (viết 0), hàng phần nghìn là 7.',
        solution: 'Số thập phân đó có phần nguyên là 54, phần thập phân là 307 phần nghìn, viết là 54,307.',
      },
      {
        id: 'pat-3',
        level: 'Thông hiểu',
        format: 'mcq',
        prompt: 'Tìm số tiếp theo của dãy số: 1; 2; 4; 7; 11; 16; ...',
        options: ['22', '20', '21', '23'],
        correctAnswer: '22',
        hint: 'Tính khoảng cách giữa các số liên tiếp: 2 − 1 = 1; 4 − 2 = 2; 7 − 4 = 3; ... khoảng cách đang tăng dần thêm 1!',
        solution: 'Khoảng cách giữa các số liên tiếp lần lượt là +1; +2; +3; +4; +5. Vậy số tiếp theo là: 16 + 6 = 22.',
      },
      {
        id: 'pat-4',
        level: 'Thông hiểu',
        format: 'fill',
        prompt:
          'Tìm một số tự nhiên có hai chữ số, biết rằng nếu viết thêm chữ số 3 vào bên trái số đó thì ta được số mới gấp 7 lần số ban đầu.',
        correctAnswer: '50',
        inputPlaceholder: 'Nhập số có 2 chữ số',
        hint: 'Khi viết thêm chữ số 3 vào bên trái một số có hai chữ số, số đó tăng thêm đúng 300 đơn vị. Số mới gấp 7 lần số cũ tức là hiệu giữa số mới và số cũ bằng 6 lần số cũ.',
        solution:
          'Viết thêm chữ số 3 vào bên trái số có 2 chữ số thì số đó tăng thêm 300 đơn vị. Hiệu số phần bằng nhau là: 7 − 1 = 6 (phần). Số ban đầu là: 300 : 6 = 50 (thử lại: 350 : 50 = 7).',
      },
      {
        id: 'pat-5',
        level: 'Vận dụng',
        format: 'mcq',
        prompt:
          'Trong dãy số mật mã: 1; 1; 2; 3; 5; 8; 13; ... (từ số thứ ba trở đi, mỗi số bằng tổng hai số liền trước). Hỏi tổng của HAI SỐ TIẾP THEO ngay sau số 13 là bao nhiêu?',
        options: ['55', '21', '34', '54'],
        correctAnswer: '55',
        hint: 'Tìm lần lượt số đứng ngay sau 13 (lấy 8 + 13), rồi tìm số tiếp theo nữa, cuối cùng cộng hai số vừa tìm được.',
        solution:
          'Số tiếp theo thứ nhất sau 13 là: 8 + 13 = 21. Số tiếp theo thứ hai là: 13 + 21 = 34. Tổng của hai số này là: 21 + 34 = 55.',
      },
    ],
  },
  {
    id: 'unit_expert',
    title: 'Chuyên gia Đổi số đo',
    shortDesc: 'Đổi thành thạo các đơn vị đo khối lượng, độ dài, diện tích, thể tích và thời gian.',
    learningGoal:
      'Ghi nhớ bảng đơn vị đo đại lượng Toán 5 (đặc biệt tỉ số 10, 100, 1000 giữa các hàng liên tiếp và viết số đo dưới dạng số thập phân).',
    howToPlay:
      'Xác định hai đơn vị cần đổi thuộc nhóm nào (độ dài, khối lượng, diện tích hay thể tích) để dịch chuyển dấu phẩy chính xác.',
    accentBg: 'bg-cyan-600',
    accentText: 'text-cyan-700',
    accentBorder: 'border-cyan-200 hover:border-cyan-500',
    questions: [
      {
        id: 'unit-1',
        level: 'Nhận biết',
        format: 'mcq',
        prompt: 'Điền số thích hợp vào chỗ chấm: 3 tấn 45 kg = ... kg',
        options: ['3045 kg', '345 kg', '3450 kg', '30 045 kg'],
        correctAnswer: '3045 kg',
        hint: 'Nhớ rằng 1 tấn = 1000 kg, rồi cộng thêm 45 kg.',
        solution: 'Vì 3 tấn = 3000 kg nên 3 tấn 45 kg = 3000 kg + 45 kg = 3045 kg.',
      },
      {
        id: 'unit-2',
        level: 'Nhận biết',
        format: 'fill',
        prompt: 'Đổi đơn vị diện tích: 2,5 ha = ... m²',
        correctAnswer: '25000',
        unitLabel: 'm²',
        inputPlaceholder: 'Nhập số (vd: 25000)',
        hint: '1 héc-ta (ha) bằng 10 000 m². Muốn đổi từ ha sang m² ta nhân với 10 000.',
        solution: 'Ta có 1 ha = 10 000 m², suy ra 2,5 ha = 2,5 × 10 000 = 25 000 (m²).',
      },
      {
        id: 'unit-3',
        level: 'Thông hiểu',
        format: 'choice',
        prompt: 'Trong các phép đổi đơn vị dưới đây, phép đổi nào ĐÚNG?',
        options: [
          '3 dm³ 50 cm³ = 3,05 dm³',
          '4 m² 8 dm² = 4,8 m²',
          '2 giờ 15 phút = 2,15 giờ',
          '5 km 60 m = 5,6 km',
        ],
        correctAnswer: '3 dm³ 50 cm³ = 3,05 dm³',
        hint: 'Kiểm tra kỹ mối liên hệ: 1 m² = 100 dm²; 1 giờ = 60 phút; 1 km = 1000 m; 1 dm³ = 1000 cm³.',
        solution:
          'Vì 1 dm³ = 1000 cm³ nên 50 cm³ = 50/1000 dm³ = 0,05 dm³. Do đó 3 dm³ 50 cm³ = 3,05 dm³ là phép đổi đúng.',
      },
      {
        id: 'unit-4',
        level: 'Thông hiểu',
        format: 'fill',
        prompt: 'Một bể nước có thể tích là 1,8 m³. Biết 1 dm³ = 1 lít. Hỏi bể đó chứa được nhiều nhất bao nhiêu lít nước?',
        correctAnswer: '1800',
        unitLabel: 'lít',
        inputPlaceholder: 'Nhập số lít (vd: 1800)',
        hint: 'Đổi 1,8 m³ ra đơn vị dm³ bằng cách nhân với 1000.',
        solution: 'Đổi 1,8 m³ = 1,8 × 1000 = 1800 dm³. Vì 1 dm³ = 1 lít nên bể chứa được 1800 lít nước.',
      },
      {
        id: 'unit-5',
        level: 'Vận dụng',
        format: 'mcq',
        prompt:
          'Một xe tải không chở hàng nặng 2 tấn 350 kg. Xe chở 45 bao gạo, mỗi bao nặng 50 kg. Hỏi khi qua cầu có biển báo giới hạn tải trọng 5 tấn, xe có được phép qua cầu không?',
        options: [
          'Được phép qua (nhẹ hơn giới hạn 400 kg)',
          'Không được phép qua (vượt quá 400 kg)',
          'Được phép qua (nhẹ hơn giới hạn 600 kg)',
          'Không được phép qua (vượt quá 150 kg)',
        ],
        correctAnswer: 'Được phép qua (nhẹ hơn giới hạn 400 kg)',
        hint: 'Đổi tất cả khối lượng ra đơn vị kg: tính khối lượng xe + khối lượng 45 bao gạo rồi so sánh với 5 tấn = 5000 kg.',
        solution:
          'Xe không tải nặng: 2350 kg. Gạo nặng: 45 × 50 = 2250 (kg). Tổng khối lượng xe và gạo là: 2350 + 2250 = 4600 (kg). Giới hạn cầu 5 tấn = 5000 kg. Vì 4600 kg < 5000 kg nên xe được phép qua và nhẹ hơn giới hạn: 5000 − 4600 = 400 (kg).',
      },
    ],
  },
  {
    id: 'math_supermarket',
    title: 'Siêu thị Toán học',
    shortDesc: 'Giải quyết tình huống mua sắm, tính tiền thừa và giảm giá bằng số thập phân, phân số, %.',
    learningGoal:
      'Vận dụng tổng hợp số thập phân, phân số và tỉ số phần trăm vào bài toán mua bán, hóa đơn siêu thị thực tế.',
    howToPlay:
      'Tính cẩn thận giá từng mặt hàng, tiền giảm giá (nếu có) và tiền thối lại khi đi mua sắm tại Siêu thị Toán học.',
    accentBg: 'bg-orange-500',
    accentText: 'text-orange-700',
    accentBorder: 'border-orange-200 hover:border-orange-500',
    questions: [
      {
        id: 'sup-1',
        level: 'Nhận biết',
        format: 'mcq',
        prompt: 'Tại quầy ăn nhẹ, 1 hộp sữa giá 8 500 đồng và 1 gói bánh giá 14 500 đồng. Mua 1 hộp sữa và 1 gói bánh hết bao nhiêu tiền?',
        options: ['23 000 đồng', '22 000 đồng', '24 000 đồng', '21 500 đồng'],
        correctAnswer: '23 000 đồng',
        hint: 'Cộng giá tiền của 1 hộp sữa và 1 gói bánh lại với nhau.',
        solution: 'Tổng số tiền là: 8 500 + 14 500 = 23 000 (đồng).',
      },
      {
        id: 'sup-2',
        level: 'Nhận biết',
        format: 'fill',
        prompt: 'Minh mua 3 quyển vở cùng loại với giá 7 500 đồng một quyển. Tổng số tiền Minh phải trả là bao nhiêu đồng?',
        correctAnswer: '22500',
        unitLabel: 'đồng',
        inputPlaceholder: 'Nhập số tiền (vd: 22500)',
        hint: 'Lấy giá tiền một quyển vở nhân với số quyển vở đã mua.',
        solution: 'Số tiền Minh phải trả là: 7 500 × 3 = 22 500 (đồng).',
      },
      {
        id: 'sup-3',
        level: 'Thông hiểu',
        format: 'mcq',
        prompt: 'Một chiếc áo có giá niêm yết 200 000 đồng, siêu thị đang giảm giá 20%. Hỏi sau khi giảm giá, giá chiếc áo là bao nhiêu?',
        options: ['160 000 đồng', '40 000 đồng', '180 000 đồng', '150 000 đồng'],
        correctAnswer: '160 000 đồng',
        hint: 'Tính số tiền được giảm (200 000 × 20 : 100), sau đó lấy giá niêm yết trừ đi số tiền được giảm.',
        solution:
          'Số tiền được giảm là: 200 000 × 20 : 100 = 40 000 (đồng). Giá chiếc áo sau khi giảm là: 200 000 − 40 000 = 160 000 (đồng).',
      },
      {
        id: 'sup-4',
        level: 'Thông hiểu',
        format: 'fill',
        prompt: 'Mẹ mua 2,4 kg táo với giá 45 000 đồng/kg. Mẹ đưa cô thu ngân 150 000 đồng. Hỏi cô thu ngân cần trả lại mẹ bao nhiêu tiền?',
        correctAnswer: '42000',
        unitLabel: 'đồng',
        inputPlaceholder: 'Nhập số tiền trả lại (vd: 42000)',
        hint: 'Tính số tiền mua 2,4 kg táo trước (45 000 × 2,4), rồi lấy 150 000 trừ đi số tiền đó.',
        solution:
          'Số tiền mua 2,4 kg táo là: 45 000 × 2,4 = 108 000 (đồng). Cô thu ngân trả lại mẹ: 150 000 − 108 000 = 42 000 (đồng).',
      },
      {
        id: 'sup-5',
        level: 'Vận dụng',
        format: 'mcq',
        prompt:
          'An mua 2 kg cam giá 30 000 đồng/kg và 1 hộp bút giá 80 000 đồng. Siêu thị khuyến mãi: hộp bút được giảm 1/4 giá bán; sau đó tổng hóa đơn tiếp tục được giảm thêm 10%. Hỏi An phải trả tất cả bao nhiêu tiền?',
        options: ['108 000 đồng', '120 000 đồng', '102 000 đồng', '112 000 đồng'],
        correctAnswer: '108 000 đồng',
        hint: 'Tính tiền 2 kg cam và tiền hộp bút sau khi giảm 1/4 (còn 3/4 giá). Cộng lại thành tổng hóa đơn rồi trừ tiếp 10% của tổng hóa đơn đó.',
        solution:
          'Tiền cam: 2 × 30 000 = 60 000 (đồng). Tiền hộp bút sau giảm 1/4: 80 000 − (80 000 : 4) = 60 000 (đồng). Tổng hóa đơn trước khi giảm 10%: 60 000 + 60 000 = 120 000 (đồng). Số tiền giảm thêm 10%: 120 000 × 10 : 100 = 12 000 (đồng). An phải trả: 120 000 − 12 000 = 108 000 (đồng).',
      },
    ],
  },
];
