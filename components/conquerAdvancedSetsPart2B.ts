import type { QuestionSet } from './conquerAdvancedSets';

export const QUESTION_SETS_PART2B: QuestionSet[] = [
  // ==================== ĐỀ 16: NHÀ THÔNG THÁI PHƯƠNG PHÁP THẾ (10 CÂU) ====================
  {
    id: 'set-16',
    title: 'Đề 16: Nhà thông thái Phương pháp thế',
    badge: 'Phương pháp thế',
    description: 'Thay thế một đại lượng bằng biểu thức tương đương để đưa bài toán có nhiều đại lượng về một đại lượng đơn giản.',
    color: 'from-rose-500 to-pink-600',
    borderColor: 'border-rose-500',
    textColor: 'text-rose-700',
    questions: [
      {
        id: 151,
        level: 'Nhận biết',
        title: 'Thay thế giá bút mực và bút chì',
        question: 'Biết giá của 1 chiếc bút mực bằng giá của 3 chiếc bút chì. Bạn Mai mua 1 chiếc bút mực và 2 chiếc bút chì hết 25.000 đồng. Hỏi giá 1 chiếc bút chì là bao nhiêu?',
        options: ['4.000 đồng', '5.000 đồng', '6.000 đồng', '15.000 đồng'],
        correctIndex: 1,
        hint: 'Thế 1 chiếc bút mực bằng 3 chiếc bút chì để xem 25.000 đồng mua được tất cả bao nhiêu chiếc bút chì.',
        hints: [
          'Trong 25.000 đồng bạn Mai trả có cả bút mực và bút chì. Ta muốn quy đổi tất cả về cùng một loại là bút chì bằng phương pháp thế!',
          'Đề bài cho biết 1 chiếc bút mực có giá bằng 3 chiếc bút chì. Vậy khi thay 1 chiếc bút mực bằng 3 chiếc bút chì, bạn Mai coi như đã mua tổng cộng mấy chiếc bút chì?',
          'Lấy tổng số tiền 25.000 đồng chia cho tổng số chiếc bút chì vừa quy đổi để tìm giá của 1 chiếc bút chì!'
        ],
        solution: '1 bút mực + 2 bút chì = 3 + 2 = 5 bút chì, vậy 1 bút chì giá 25.000 : 5 = 5.000 đồng.',
        methodWhy: 'Khi một món đồ có giá bằng đúng một số lần món đồ kia, thay thế món đồ này bằng món đồ kia giúp đưa bài toán hai loại về một loại duy nhất.',
        steps: [
          'Phân tích đề: Mua 1 chiếc bút mực và 2 chiếc bút chì hết 25.000 đồng, biết giá 1 bút mực bằng giá 3 bút chì.',
          'Thay 1 chiếc bút mực bằng 3 chiếc bút chì, khi đó số tiền 25.000 đồng tương ứng với số bút chì là: 3 + 2 = 5 (chiếc).',
          'Giá tiền của 1 chiếc bút chì là: 25.000 : 5 = 5.000 (đồng).'
        ],
        finalAnswer: '5.000 đồng',
        rememberTip: 'Muốn dùng phương pháp thế, hãy thay đại lượng chưa biết thứ nhất bằng số lượng tương đương của đại lượng kia để chỉ còn lại một loại duy nhất.',
        svgType: 'substitution_scale',
        svgData: { val1: '1 bút mực = 3 bút chì', val2: '1 bút mực + 2 bút chì = 25.000 đ' }
      },
      {
        id: 152,
        level: 'Nhận biết',
        title: 'Thay thế khối lượng bao gạo và bao ngô',
        question: 'Một bao gạo và một bao ngô nặng tổng cộng 65 kg. Biết bao gạo nặng hơn bao ngô 15 kg. Hỏi bao ngô nặng bao nhiêu ki-lô-gam?',
        options: ['20 kg', '25 kg', '30 kg', '40 kg'],
        correctIndex: 1,
        hint: 'Thế "bao gạo" bằng "bao ngô cộng thêm 15 kg" vào tổng khối lượng 65 kg.',
        hints: [
          'Bao gạo nặng hơn bao ngô 15 kg, nghĩa là khối lượng bao gạo bằng khối lượng bao ngô cộng thêm 15 kg.',
          'Nếu thay thế "1 bao gạo" trên bàn cân bằng "1 bao ngô và quả cân 15 kg", thì trên cân lúc này có 2 bao ngô và thêm 15 kg nặng tất cả 65 kg.',
          'Lấy 65 kg trừ đi 15 kg để tìm khối lượng của 2 bao ngô, rồi chia cho 2 để tìm khối lượng 1 bao ngô!'
        ],
        solution: '2 lần bao ngô cộng thêm 15 kg bằng 65 kg, nên bao ngô nặng (65 - 15) : 2 = 25 kg.',
        methodWhy: 'Thay bao gạo bằng (bao ngô + 15 kg) giúp ta thấy ngay bản chất của công thức Tổng – Hiệu lớp 4–5 qua hình ảnh trực quan.',
        steps: [
          'Phân tích đề: Bao gạo và bao ngô nặng 65 kg; bao gạo nặng bằng bao ngô cộng thêm 15 kg.',
          'Thay thế bao gạo bằng (bao ngô + 15 kg), ta thấy 2 lần khối lượng bao ngô cộng thêm 15 kg bằng 65 kg.',
          'Hai lần khối lượng bao ngô là: 65 - 15 = 50 (kg).',
          'Khối lượng của bao ngô là: 50 : 2 = 25 (kg).'
        ],
        finalAnswer: '25 kg',
        rememberTip: 'Khi thay "số lớn = số bé + hiệu", ta bớt phần hiệu đi khỏi tổng sẽ còn lại đúng 2 lần số bé.',
        svgType: 'substitution_scale',
        svgData: { val1: 'Bao gạo = Bao ngô + 15 kg', val2: 'Bao gạo + Bao ngô = 65 kg' }
      },
      {
        id: 153,
        level: 'Nhận biết',
        title: 'Quy đổi bắc cầu ba loại quả',
        question: 'Một quả dưa hấu nặng bằng 2 quả xoài; 1 quả xoài nặng bằng 3 quả quýt. Hỏi 2 quả dưa hấu nặng bằng bao nhiêu quả quýt?',
        options: ['6 quả quýt', '8 quả quýt', '10 quả quýt', '12 quả quýt'],
        correctIndex: 3,
        hint: 'Thế "1 quả xoài = 3 quả quýt" để biết 1 quả dưa hấu bằng mấy quả quýt, rồi nhân đôi cho 2 quả dưa hấu.',
        hints: [
          'Đề cho cân nặng theo kiểu bắc cầu: dưa hấu → xoài → quýt. Hãy thế từng bước để đổi dưa hấu sang quýt!',
          'Bước 1: 1 quả dưa hấu nặng bằng 2 quả xoài, mà mỗi quả xoài nặng bằng 3 quả quýt. Vậy 1 quả dưa hấu nặng bằng mấy quả quýt?',
          'Bước 2: Biết 1 quả dưa hấu nặng bằng mấy quả quýt rồi, em nhân 2 lên để ra cân nặng của 2 quả dưa hấu!'
        ],
        solution: '1 quả dưa hấu = 2 × 3 = 6 quả quýt, nên 2 quả dưa hấu = 12 quả quýt.',
        methodWhy: 'Khi ba loại quả liên hệ bắc cầu qua loại ở giữa (quả xoài), phép thế bắc cầu chuyển đổi trực tiếp từ quả dưa hấu sang quả quýt.',
        steps: [
          'Phân tích đề: 1 quả dưa hấu nặng bằng 2 quả xoài, và 1 quả xoài nặng bằng 3 quả quýt.',
          'Thay thế mỗi quả xoài bằng 3 quả quýt, ta có 1 quả dưa hấu nặng bằng: 2 × 3 = 6 (quả quýt).',
          'Vậy 2 quả dưa hấu nặng bằng: 6 × 2 = 12 (quả quýt).'
        ],
        finalAnswer: '12 quả quýt',
        rememberTip: 'Với bài toán quy đổi bắc cầu A → B → C, luôn đổi 1 đơn vị A sang C trước rồi mới nhân lên số lượng đề bài hỏi.',
        svgType: 'substitution_scale',
        svgData: { val1: '1 dưa = 2 xoài | 1 xoài = 3 quýt', val2: '2 quả dưa hấu = ? quả quýt' }
      },
      {
        id: 154,
        level: 'Thông hiểu',
        title: 'Khối lượng bàn và ghế lớp học',
        question: 'Một chiếc bàn và 4 chiếc ghế cùng loại có tổng khối lượng là 36 kg. Biết một chiếc bàn nặng gấp 2 lần một chiếc ghế. Hỏi chiếc bàn nặng bao nhiêu ki-lô-gam?',
        options: ['6 kg', '10 kg', '12 kg', '18 kg'],
        correctIndex: 2,
        hint: 'Thế 1 chiếc bàn bằng 2 chiếc ghế để tìm khối lượng 1 chiếc ghế trước, sau đó nhân đôi để tìm khối lượng chiếc bàn.',
        hints: [
          'Một chiếc bàn nặng gấp 2 lần một chiếc ghế, tức là 1 chiếc bàn nặng bằng 2 chiếc ghế cộng lại.',
          'Thay 1 chiếc bàn bằng 2 chiếc ghế vào nhóm "1 bàn + 4 ghế", ta được tổng cộng bao nhiêu chiếc ghế cùng nặng 36 kg?',
          'Tìm cân nặng của 1 chiếc ghế bằng phép chia, rồi nhớ nhân đôi lên vì đề hỏi cân nặng của CHIẾC BÀN nhé!'
        ],
        solution: '2 + 4 = 6 chiếc ghế nặng 36 kg nên 1 ghế nặng 6 kg, suy ra chiếc bàn nặng 12 kg.',
        methodWhy: 'Thay thế 1 chiếc bàn bằng 2 chiếc ghế đưa tổng khối lượng 36 kg về toàn bộ là ghế, giải chỉ trong 2 phép tính đơn giản.',
        steps: [
          'Phân tích đề: 1 bàn và 4 ghế nặng 36 kg; 1 bàn nặng bằng 2 ghế.',
          'Thay 1 chiếc bàn bằng 2 chiếc ghế, tổng số ghế có khối lượng bằng 36 kg là: 2 + 4 = 6 (chiếc ghế).',
          'Khối lượng của 1 chiếc ghế là: 36 : 6 = 6 (kg).',
          'Khối lượng của 1 chiếc bàn (nặng gấp 2 lần chiếc ghế) là: 6 × 2 = 12 (kg).'
        ],
        finalAnswer: '12 kg',
        rememberTip: 'Sau khi tìm ra giá trị của một món (chiếc ghế), luôn đọc lại câu hỏi xem đề hỏi món đó hay món còn lại (chiếc bàn)!',
        svgType: 'substitution_scale',
        svgData: { val1: '1 bàn = 2 ghế | 1 bàn + 4 ghế = 36 kg', val2: 'Khối lượng 1 chiếc bàn: ?' }
      },
      {
        id: 155,
        level: 'Thông hiểu',
        title: 'Mua sách và vở có giá chênh lệch',
        question: 'Hai quyển sách và 3 quyển vở có tổng giá tiền là 54.000 đồng. Biết giá 1 quyển sách đắt hơn giá 1 quyển vở là 7.000 đồng. Hỏi giá 1 quyển vở là bao nhiêu?',
        options: ['7.000 đồng', '8.000 đồng', '9.000 đồng', '15.000 đồng'],
        correctIndex: 1,
        hint: 'Thế giá 1 quyển sách = giá 1 quyển vở + 7.000 đồng, vậy 2 quyển sách = 2 quyển vở + 14.000 đồng.',
        hints: [
          'Mỗi quyển sách đắt hơn mỗi quyển vở 7.000 đồng. Vậy nếu thay 2 quyển sách bằng 2 quyển vở thì tổng số tiền mua sẽ giảm đi bao nhiêu tiền?',
          'Bớt phần tiền đắt hơn của 2 quyển sách (2 × 7.000 = 14.000 đồng) khỏi 54.000 đồng để xem 2 + 3 = 5 quyển vở hết bao nhiêu tiền!',
          'Chia số tiền của 5 quyển vở cho 5 để tìm giá 1 quyển vở nhé!'
        ],
        solution: '5 quyển vở + 14.000 = 54.000 → 5 quyển vở = 40.000 → 1 quyển vở = 8.000 đồng.',
        methodWhy: 'Thay 2 quyển sách bằng 2 quyển vở cộng thêm phần chênh lệch 14.000 đồng giúp gom tất cả số lượng về cùng một loại là quyển vở.',
        steps: [
          'Phân tích đề: 2 quyển sách và 3 quyển vở giá 54.000 đồng; 1 quyển sách đắt hơn 1 quyển vở 7.000 đồng.',
          'Thay mỗi quyển sách bằng 1 quyển vở cộng thêm 7.000 đồng, thì 2 quyển sách bằng 2 quyển vở cộng thêm: 2 × 7.000 = 14.000 (đồng).',
          'Như vậy 2 quyển sách và 3 quyển vở bằng giá của: 2 + 3 = 5 (quyển vở) cộng thêm 14.000 đồng.',
          'Giá tiền của 5 quyển vở là: 54.000 - 14.000 = 40.000 (đồng).',
          'Giá tiền của 1 quyển vở là: 40.000 : 5 = 8.000 (đồng).'
        ],
        finalAnswer: '8.000 đồng',
        rememberTip: 'Khi thay k món đắt hơn thành k món rẻ hơn, nhớ nhân phần chênh lệch của 1 món với đúng k món rồi mới trừ khỏi tổng!',
        svgType: 'substitution_scale',
        svgData: { val1: '1 sách = 1 vở + 7.000 đ', val2: '2 sách + 3 vở = 54.000 đ → 1 vở: ?' }
      },
      {
        id: 156,
        level: 'Thông hiểu',
        title: 'Thế cạnh hình chữ nhật thành hình vuông',
        question: 'Một hình chữ nhật có chu vi là 84 cm. Nếu giảm chiều dài đi 6 cm và giữ nguyên chiều rộng thì được một hình vuông. Tính diện tích hình chữ nhật ban đầu.',
        options: ['324 cm²', '412 cm²', '432 cm²', '441 cm²'],
        correctIndex: 2,
        hint: 'Từ việc giảm chiều dài 6 cm được hình vuông, suy ra chiều dài = chiều rộng + 6 cm, rồi thế vào nửa chu vi 42 cm.',
        hints: [
          'Bước 1: Tính nửa chu vi (tổng chiều dài và chiều rộng) của hình chữ nhật ban đầu bằng cách lấy chu vi chia cho 2.',
          'Bước 2: Giảm chiều dài 6 cm mà giữ nguyên chiều rộng thì được hình vuông (4 cạnh bằng nhau). Điều này cho biết chiều dài hơn chiều rộng đúng 6 cm, tức chiều dài = chiều rộng + 6 cm.',
          'Bước 3: Thế vào tổng chiều dài + chiều rộng = 42 cm để tìm chiều rộng, từ đó tính chiều dài và diện tích hình chữ nhật ban đầu!'
        ],
        solution: 'Chiều rộng là 18 cm, chiều dài là 24 cm; diện tích là 24 × 18 = 432 cm².',
        methodWhy: 'Dữ kiện biến đổi thành hình vuông giúp liên hệ chiều dài theo chiều rộng (dài = rộng + 6), từ đó thế vào nửa chu vi để tìm hai kích thước.',
        steps: [
          'Phân tích đề: Chu vi hình chữ nhật là 84 cm; giảm chiều dài 6 cm thành hình vuông nghĩa là chiều dài hơn chiều rộng 6 cm.',
          'Nửa chu vi (tổng của chiều dài và chiều rộng) hình chữ nhật là: 84 : 2 = 42 (cm).',
          'Thay chiều dài bằng (chiều rộng + 6 cm), ta có 2 lần chiều rộng cộng thêm 6 cm bằng 42 cm.',
          'Hai lần chiều rộng là: 42 - 6 = 36 (cm), nên chiều rộng là: 36 : 2 = 18 (cm).',
          'Chiều dài hình chữ nhật ban đầu là: 18 + 6 = 24 (cm).',
          'Diện tích hình chữ nhật ban đầu là: 24 × 18 = 432 (cm²).'
        ],
        finalAnswer: '432 cm²',
        rememberTip: 'Trong bài toán hình chữ nhật: Chu vi luôn cho ta TỔNG (Dài + Rộng = Chu vi : 2), còn việc tăng/giảm cạnh thành hình vuông luôn cho ta HIỆU giữa chiều dài và chiều rộng.',
        svgType: 'substitution_scale',
        svgData: { val1: 'Dài = Rộng + 6 cm | Nửa CV = 42 cm', val2: 'Diện tích hình chữ nhật: ? cm²' }
      },
      {
        id: 157,
        level: 'Thông hiểu',
        title: 'Số bi của ba bạn Hùng, Dũng, Tuấn',
        question: 'Ba bạn Hùng, Dũng, Tuấn có tổng cộng 68 viên bi. Biết Hùng có số bi nhiều hơn Dũng 5 viên nhưng ít hơn Tuấn 7 viên. Hỏi Tuấn có bao nhiêu viên bi?',
        options: ['17 viên', '22 viên', '27 viên', '29 viên'],
        correctIndex: 3,
        hint: 'Chọn số bi của Hùng làm chuẩn: Dũng có ít hơn Hùng 5 viên, Tuấn có nhiều hơn Hùng 7 viên. Thế vào tổng 68 viên bi.',
        hints: [
          'Số bi của cả Dũng và Tuấn đều so sánh trực tiếp với Hùng! Hãy vẽ sơ đồ đoạn thẳng lấy đoạn của Hùng làm chuẩn.',
          'Nếu cho Dũng thêm 5 viên (để bằng Hùng) và bớt của Tuấn đi 7 viên (cũng để bằng Hùng), thì cả 3 bạn đều có số bi bằng Hùng. Lúc đó tổng số bi của cả 3 bạn là bao nhiêu?',
          'Chia tổng mới đó cho 3 để tìm số bi của Hùng, rồi cộng thêm 7 viên để tìm số bi của Tuấn nhé!'
        ],
        solution: '3 lần số bi của Hùng là 68 + 5 - 7 = 66 viên → Hùng có 22 viên; Tuấn có 22 + 7 = 29 viên bi.',
        methodWhy: 'Thay thế số bi của Dũng (Hùng - 5) và Tuấn (Hùng + 7) theo cùng một bạn ở giữa là Hùng giúp đưa tổng 3 bạn về 3 phần bằng nhau.',
        steps: [
          'Phân tích đề: Tổng số bi ba bạn là 68 viên; Dũng ít hơn Hùng 5 viên, Tuấn nhiều hơn Hùng 7 viên.',
          'Thế số bi của Dũng bằng (số bi Hùng bớt 5 viên) và số bi của Tuấn bằng (số bi Hùng thêm 7 viên), ta thấy tổng số bi của cả ba bạn bằng 3 lần số bi của Hùng cộng thêm: 7 - 5 = 2 (viên).',
          'Vậy 3 lần số bi của Hùng là: 68 - 2 = 66 (viên).',
          'Số bi của bạn Hùng là: 66 : 3 = 22 (viên).',
          'Số bi của bạn Tuấn là: 22 + 7 = 29 (viên).'
        ],
        finalAnswer: '29 viên',
        rememberTip: 'Khi ba đại lượng liên hệ với đại lượng ở giữa (một cái ít hơn, một cái nhiều hơn), hãy chọn đại lượng ở giữa làm chuẩn để thế rồi vẽ sơ đồ 3 đoạn thẳng.',
        svgType: 'substitution_scale',
        svgData: { val1: 'Dũng ít hơn Hùng 5 | Tuấn nhiều hơn Hùng 7', val2: 'Tổng = 68 viên → Tuấn: ?' }
      },
      {
        id: 158,
        level: 'Vận dụng',
        title: 'Ba thùng dầu và trung bình cộng',
        question: 'Tổng số dầu trong 3 thùng A, B, C là 120 lít. Biết số dầu thùng C lúc đầu bằng trung bình cộng số dầu của hai thùng A và B lúc đầu. Nếu chuyển 10 lít từ thùng A sang thùng B thì thùng B nhiều hơn thùng A đúng 4 lít. Hỏi lúc đầu thùng A có bao nhiêu lít dầu?',
        options: ['32 lít', '40 lít', '46 lít', '48 lít'],
        correctIndex: 3,
        hint: 'Vì thùng C bằng trung bình cộng của hai thùng A và B nên tổng số dầu hai thùng A và B gấp 2 lần thùng C. Thế vào tổng 120 lít để tìm thùng C trước.',
        hints: [
          'Bước 1: Trung bình cộng số dầu của A và B bằng số dầu thùng C, nghĩa là tổng số dầu của (thùng A + thùng B) gấp 2 lần số dầu thùng C! Vậy coi thùng C là 1 phần thì tổng của A và B là 2 phần.',
          'Bước 2: Tổng cả 3 thùng (1 phần + 2 phần = 3 phần) bằng 120 lít. Từ đó em tìm được số dầu thùng C và tổng số dầu của hai thùng A và B lúc đầu.',
          'Bước 3: Khi chuyển 10 lít từ A sang B, tổng dầu của A và B không đổi (vẫn bằng tổng vừa tìm), còn hiệu lúc sau là B hơn A đúng 4 lít. Dùng Tổng – Hiệu tìm số dầu thùng A lúc sau, rồi cộng trả lại 10 lít nhé!'
        ],
        solution: 'Thùng C là 40 lít, tổng A và B là 80 lít. Sau khi chuyển, A có (80 - 4) : 2 = 38 lít, nên lúc đầu thùng A có 48 lít.',
        methodWhy: 'Dữ kiện trung bình cộng cho phép thay tổng của hai thùng A và B bằng 2 phần của thùng C, giải quyết bài toán 3 đại lượng hoàn toàn bằng số phần ở tiểu học.',
        steps: [
          'Phân tích dữ kiện: Số dầu thùng C bằng trung bình cộng số dầu của thùng A và thùng B, nên tổng số dầu hai thùng A và B gấp 2 lần số dầu thùng C.',
          'Coi số dầu thùng C lúc đầu là 1 phần thì tổng số dầu hai thùng A và B lúc đầu là 2 phần như thế. Tổng số phần của cả ba thùng là: 1 + 2 = 3 (phần).',
          'Số lít dầu ở thùng C lúc đầu là: 120 : 3 = 40 (lít).',
          'Tổng số lít dầu ở hai thùng A và B lúc đầu là: 120 - 40 = 80 (lít).',
          'Khi chuyển 10 lít từ thùng A sang thùng B, tổng số dầu của hai thùng A và B vẫn là 80 lít và lúc này thùng B nhiều hơn thùng A là 4 lít.',
          'Số lít dầu ở thùng A sau khi chuyển là: (80 - 4) : 2 = 38 (lít).',
          'Số lít dầu ở thùng A lúc đầu là: 38 + 10 = 48 (lít).'
        ],
        finalAnswer: '48 lít',
        rememberTip: 'Ghi nhớ: Nếu một số bằng trung bình cộng của các số còn lại, thì chính số đó cũng bằng trung bình cộng của tất cả các số! (120 : 3 = 40 lít).',
        svgType: 'substitution_scale',
        svgData: { val1: 'Tổng A, B, C = 120 lít | C = TBC của A và B', val2: 'Thùng A lúc đầu: ?' }
      },
      {
        id: 159,
        level: 'Vận dụng',
        title: 'Thế hiệu hai nhóm túi hạt giống',
        question: 'Cửa hàng có hai loại túi hạt giống: 3 túi loại lớn và 5 túi loại nhỏ nặng tất cả 19 kg; còn 2 túi loại lớn và 5 túi loại nhỏ nặng tất cả 16 kg. Hỏi 1 túi hạt giống loại nhỏ nặng bao nhiêu ki-lô-gam?',
        options: ['1,5 kg', '2 kg', '2,5 kg', '3 kg'],
        correctIndex: 1,
        hint: 'So sánh hai nhóm để thấy hiệu khối lượng 19 - 16 chính là khối lượng của 1 túi lớn, sau đó thế vào nhóm thứ hai để tìm 1 túi nhỏ.',
        hints: [
          'Nhìn kỹ hai nhóm túi: Nhóm đầu có (3 túi lớn + 5 túi nhỏ = 19 kg), nhóm sau có (2 túi lớn + 5 túi nhỏ = 16 kg). Cả hai nhóm đều có 5 túi nhỏ bằng nhau!',
          'Nhóm đầu chỉ hơn nhóm sau đúng 1 túi loại lớn, và nặng hơn 19 - 16 kg. Vậy 1 túi loại lớn nặng bao nhiêu ki-lô-gam?',
          'Thế cân nặng của 1 túi loại lớn vừa tìm được vào nhóm sau (2 túi lớn + 5 túi nhỏ = 16 kg) để tìm cân nặng của 5 túi nhỏ rồi chia cho 5!'
        ],
        solution: '1 túi lớn nặng 3 kg; thay vào nhóm sau được 5 túi nhỏ nặng 10 kg, nên 1 túi nhỏ nặng 2 kg.',
        methodWhy: 'Kết hợp phương pháp khử phần giống nhau (5 túi nhỏ) để tìm 1 túi lớn, rồi dùng phương pháp thế để tìm 1 túi nhỏ.',
        steps: [
          'Phân tích đề: Nhóm 1 (3 túi lớn + 5 túi nhỏ = 19 kg) và Nhóm 2 (2 túi lớn + 5 túi nhỏ = 16 kg) có cùng 5 túi nhỏ.',
          'So sánh hai nhóm, Nhóm 1 nhiều hơn Nhóm 2 đúng: 3 - 2 = 1 (túi loại lớn).',
          'Khối lượng của 1 túi hạt giống loại lớn là: 19 - 16 = 3 (kg).',
          'Thế 1 túi lớn nặng 3 kg vào Nhóm 2, khối lượng của 2 túi lớn là: 2 × 3 = 6 (kg).',
          'Khối lượng của 5 túi loại nhỏ là: 16 - 6 = 10 (kg).',
          'Khối lượng của 1 túi hạt giống loại nhỏ là: 10 : 5 = 2 (kg).'
        ],
        finalAnswer: '2 kg',
        rememberTip: 'Khi thấy số lượng một loại ở hai nhóm bằng nhau sẵn (cùng 5 túi nhỏ), lấy hai tổng trừ nhau là khử ngay được loại đó!',
        svgType: 'substitution_scale',
        svgData: { val1: '3 lớn + 5 nhỏ = 19 kg | 2 lớn + 5 nhỏ = 16 kg', val2: '1 túi nhỏ nặng: ? kg' }
      },
      {
        id: 160,
        level: 'Vận dụng',
        title: 'Cân thăng bằng bí đỏ, bưởi và cam',
        question: 'Trên hai đĩa cân thăng bằng: 1 quả bí đỏ và 2 quả bưởi nặng bằng 13 quả cam; còn 1 quả bí đỏ nặng bằng 1 quả bưởi và 4 quả cam. Hỏi 1 quả bưởi nặng bằng bao nhiêu quả cam?',
        options: ['2 quả cam', '3 quả cam', '4 quả cam', '5 quả cam'],
        correctIndex: 1,
        hint: 'Thay 1 quả bí đỏ trên cân thứ nhất bằng (1 quả bưởi và 4 quả cam) để hai đĩa cân chỉ còn bưởi và cam.',
        hints: [
          'Ở cân thứ nhất có cả bí đỏ, bưởi và cam. Ta muốn bỏ quả bí đỏ đi để chỉ còn bưởi và cam so sánh với nhau!',
          'Dựa vào cân thứ hai, em nhấc 1 quả bí đỏ ra khỏi cân thứ nhất và đặt thế vào đó 1 quả bưởi cùng 4 quả cam. Lúc này trên đĩa cân có mấy quả bưởi và mấy quả cam?',
          'Ta được: 3 quả bưởi và 4 quả cam nặng bằng 13 quả cam. Bớt cùng 4 quả cam ở cả hai bên cân đi để xem 3 quả bưởi nặng bằng mấy quả cam, rồi chia cho 3!'
        ],
        solution: 'Thế 1 bí đỏ bằng 1 bưởi + 4 cam được 3 bưởi + 4 cam = 13 cam; bớt 4 quả cam ở hai bên còn 3 bưởi = 9 cam, nên 1 bưởi = 3 cam.',
        methodWhy: 'Dùng hình ảnh cân thăng bằng trực quan của tiểu học: thay thế vật nặng tương đương (bí đỏ) rồi cùng bớt những quả giống nhau (4 quả cam) ở hai bên đĩa cân.',
        steps: [
          'Phân tích đề: Cân 1 cho 1 quả bí đỏ và 2 quả bưởi nặng bằng 13 quả cam; Cân 2 cho 1 quả bí đỏ nặng bằng 1 quả bưởi và 4 quả cam.',
          'Thay thế 1 quả bí đỏ ở Cân 1 bằng (1 quả bưởi và 4 quả cam), ta được: 1 quả bưởi + 4 quả cam + 2 quả bưởi nặng bằng 13 quả cam.',
          'Gộp số quả bưởi lại: 3 quả bưởi và 4 quả cam nặng bằng 13 quả cam.',
          'Cùng bớt đi 4 quả cam ở cả hai bên cân, ta còn: 3 quả bưởi nặng bằng 13 - 4 = 9 (quả cam).',
          'Vậy 1 quả bưởi nặng bằng: 9 : 3 = 3 (quả cam).'
        ],
        finalAnswer: '3 quả cam',
        rememberTip: 'Trên cân thăng bằng, ta luôn có thể thay một vật bằng nhóm vật có khối lượng bằng nó, và cùng lấy bớt số quả giống nhau ở cả hai đĩa cân.',
        svgType: 'substitution_scale',
        svgData: { val1: '1 bí đỏ = 1 bưởi + 4 cam', val2: '1 bí đỏ + 2 bưởi = 13 cam → 1 bưởi = ?' }
      }
    ]
  },

  // ==================== ĐỀ 17: CAO THỦ TÍNH NHANH (10 CÂU) ====================
  {
    id: 'set-17',
    title: 'Đề 17: Cao thủ Tính nhanh',
    badge: 'Tính thuận tiện',
    description: 'Vận dụng linh hoạt tính chất giao hoán, kết hợp, phân phối và tách nhóm để tính nhanh, tính thuận tiện nhất.',
    color: 'from-lime-500 to-emerald-600',
    borderColor: 'border-lime-500',
    textColor: 'text-emerald-700',
    questions: [
      {
        id: 161,
        level: 'Nhận biết',
        title: 'Nhóm các số thập phân tròn chục',
        question: 'Tính nhanh giá trị của biểu thức: 12,7 + 5,8 + 7,3 + 4,2',
        options: ['29', '30', '31', '32'],
        correctIndex: 1,
        hint: 'Ghép hai cặp số có phần thập phân cộng lại vừa tròn đơn vị: (12,7 với 7,3) và (5,8 với 4,2).',
        hints: [
          'Quan sát chữ số ở hàng phần mười của bốn số: 7, 8, 3, 2. Số nào cộng với số nào thì cho ra 10 phần mười (tức tròn 1 đơn vị)?',
          'Đúng rồi: 0,7 + 0,3 = 1 và 0,8 + 0,2 = 1! Hãy dùng tính chất giao hoán và kết hợp để nhóm thành hai cặp.',
          'Tính giá trị trong mỗi ngoặc tròn chục rồi cộng hai kết quả lại nhé!'
        ],
        solution: '(12,7 + 7,3) + (5,8 + 4,2) = 20 + 10 = 30.',
        methodWhy: 'Phép cộng có tính chất giao hoán và kết hợp, nên ghép các số có phần thập phân cộng lại bằng 1 thành từng nhóm giúp nhẩm ngay số tròn chục.',
        steps: [
          'Phân tích biểu thức: Các số có hàng phần mười lần lượt là 7, 8, 3, 2; trong đó 7 + 3 = 10 và 8 + 2 = 10.',
          'Áp dụng tính chất giao hoán và kết hợp để ghép cặp: (12,7 + 7,3) + (5,8 + 4,2).',
          'Tính giá trị từng ngoặc: 20 + 10.',
          'Tính tổng cuối cùng: 20 + 10 = 30.'
        ],
        finalAnswer: '30',
        rememberTip: 'Khi tính nhanh tổng nhiều số thập phân, luôn liếc nhanh hàng phần mười (hoặc phần trăm) để tìm các cặp cộng lại tròn 1 đơn vị.',
        svgType: 'fast_calc_cards',
        svgData: { val1: '12,7 + 5,8 + 7,3 + 4,2', val2: 'Ghép cặp tròn chục: ?', val3: 'Tìm cặp phần thập phân cộng lại bằng 1' }
      },
      {
        id: 162,
        level: 'Nhận biết',
        title: 'Tích đặc biệt 0,25 × 4',
        question: 'Tính bằng cách thuận tiện nhất: 0,25 × 7,8 × 4',
        options: ['7,8', '15,6', '78', '0,78'],
        correctIndex: 0,
        hint: 'Áp dụng tính chất giao hoán và kết hợp cho cặp tích đẹp: 0,25 × 4 = 1.',
        hints: [
          'Biểu thức chỉ có toàn phép nhân, nên ta có thể đổi chỗ và nhóm các thừa số lại với nhau.',
          'Trong Toán 5 có một cặp nhân rất quen thuộc: 0,25 × 4 bằng đúng bao nhiêu?',
          'Nhóm (0,25 × 4) tính trước, rồi nhân với thừa số còn lại là ra ngay kết quả!'
        ],
        solution: '(0,25 × 4) × 7,8 = 1 × 7,8 = 7,8.',
        methodWhy: 'Nhân 0,25 với 4 ra đúng số 1 giúp phép nhân thứ hai trở thành nhân với 1 cực kỳ đơn giản.',
        steps: [
          'Phân tích biểu thức: Tích có ba thừa số 0,25; 7,8 và 4, trong đó 0,25 × 4 = 1.',
          'Áp dụng tính chất giao hoán và kết hợp của phép nhân: (0,25 × 4) × 7,8.',
          'Thực hiện phép nhân trong ngoặc trước: 1 × 7,8 = 7,8.'
        ],
        finalAnswer: '7,8',
        rememberTip: 'Thuộc lòng 3 cặp tích vàng Toán 5: 0,25 × 4 = 1; 0,5 × 2 = 1; 0,125 × 8 = 1 (và các bội 2,5 × 4 = 10; 12,5 × 8 = 100).',
        svgType: 'fast_calc_cards',
        svgData: { val1: '0,25 × 7,8 × 4', val2: 'Kết quả: ?', val3: 'Nhóm cặp số cho tích bằng 1' }
      },
      {
        id: 163,
        level: 'Nhận biết',
        title: 'Đặt thừa số chung cơ bản',
        question: 'Tính giá trị biểu thức sau bằng cách hợp lý nhất: 3,6 × 45 + 3,6 × 55',
        options: ['36', '360', '3.600', '396'],
        correctIndex: 1,
        hint: 'Đưa thừa số chung 3,6 ra ngoài dấu ngoặc theo tính chất một số nhân với một tổng.',
        hints: [
          'Quan sát hai tích: 3,6 × 45 và 3,6 × 55. Cả hai tích đều có chung thừa số nào?',
          'Áp dụng tính chất một số nhân với một tổng: đưa 3,6 ra ngoài, trong ngoặc còn tổng hai số nào?',
          'Tính tổng trong ngoặc (45 + 55 = 100), rồi nhân 3,6 với 100 (dịch dấu phẩy sang phải 2 chữ số)!'
        ],
        solution: '3,6 × (45 + 55) = 3,6 × 100 = 360.',
        methodWhy: 'Dùng tính chất nhân một số với một tổng theo chiều ngược lại (đặt thừa số chung) biến hai phép nhân lẻ thành một phép nhân với 100.',
        steps: [
          'Phân tích biểu thức: Hai tích có chung thừa số 3,6, còn hai thừa số kia cộng lại vừa tròn 100 (45 + 55 = 100).',
          'Đưa thừa số chung 3,6 ra ngoài ngoặc: 3,6 × (45 + 55).',
          'Tính tổng trong ngoặc: 3,6 × 100.',
          'Nhân nhẩm với 100 (chuyển dấu phẩy sang phải 2 chữ số): 3,6 × 100 = 360.'
        ],
        finalAnswer: '360',
        rememberTip: 'Khi thấy dạng a × b + a × c mà b + c là số tròn chục, tròn trăm, hãy luôn viết thành a × (b + c) rồi tính trong ngoặc trước!',
        svgType: 'fast_calc_cards',
        svgData: { val1: '3,6 × 45 + 3,6 × 55', val2: 'Kết quả: ?', val3: 'Đưa thừa số chung ra ngoài ngoặc' }
      },
      {
        id: 164,
        level: 'Thông hiểu',
        title: 'Ghép hai cặp tích tròn chục, tròn trăm',
        question: 'Tính nhanh giá trị biểu thức: 2,5 × 12,5 × 4 × 8',
        options: ['100', '400', '1.000', '10.000'],
        correctIndex: 2,
        hint: 'Sử dụng hai cặp tích quen thuộc: 2,5 × 4 và 12,5 × 8.',
        hints: [
          'Biểu thức là tích của 4 số: 2,5; 12,5; 4 và 8. Hãy ghép từng cặp sao cho mỗi cặp nhân lại ra số tròn chục, tròn trăm!',
          'Cặp thứ nhất: 2,5 × 4 = 10. Cặp thứ hai: 12,5 × 8 bằng bao nhiêu?',
          'Nhân kết quả của hai cặp tròn chục, tròn trăm đó với nhau!'
        ],
        solution: '(2,5 × 4) × (12,5 × 8) = 10 × 100 = 1.000.',
        methodWhy: 'Tính chất giao hoán và kết hợp của phép nhân cho phép ghép đôi 2,5 với 4 và 12,5 với 8 để ra tích 10 và 100 cực gọn.',
        steps: [
          'Phân tích biểu thức: Xuất hiện hai cặp số quen thuộc là (2,5 và 4) cùng (12,5 và 8).',
          'Áp dụng tính chất giao hoán và kết hợp: (2,5 × 4) × (12,5 × 8).',
          'Tính giá trị từng ngoặc: 2,5 × 4 = 10 và 12,5 × 8 = 100.',
          'Nhân hai kết quả lại: 10 × 100 = 1.000.'
        ],
        finalAnswer: '1.000',
        rememberTip: 'Nhìn thấy 2,5 thì tìm ngay 4 (ra 10); nhìn thấy 12,5 (hoặc 1,25) thì tìm ngay 8 (ra 100 hoặc 10).',
        svgType: 'fast_calc_cards',
        svgData: { val1: '2,5 × 12,5 × 4 × 8', val2: 'Kết quả: ?', val3: 'Ghép hai cặp tích tròn chục, tròn trăm' }
      },
      {
        id: 165,
        level: 'Thông hiểu',
        title: 'Nhận diện thừa số ẩn nhân với 1',
        question: 'Tính giá trị biểu thức sau bằng cách thuận tiện: 4,8 × 19 + 4,8 × 80 + 4,8',
        options: ['475,2', '480', '484,8', '4.800'],
        correctIndex: 1,
        hint: 'Viết số hạng cuối cùng 4,8 thành 4,8 × 1 rồi đặt thừa số chung 4,8 ra ngoài ngoặc.',
        hints: [
          'Nhiều bạn thấy hai số hạng đầu đều nhân với 4,8, nhưng số hạng cuối cùng chỉ có 4,8 đứng một mình nên lúng túng!',
          'Mọi số nhân với 1 đều bằng chính nó, vì vậy em hãy viết 4,8 ở cuối thành 4,8 × 1.',
          'Bây giờ cả ba số hạng đều có thừa số chung 4,8 rồi! Đặt 4,8 ra ngoài, trong ngoặc là (19 + 80 + 1) rồi tính tiếp nhé!'
        ],
        solution: '4,8 × (19 + 80 + 1) = 4,8 × 100 = 480.',
        methodWhy: 'Viết 4,8 = 4,8 × 1 giúp xuất hiện đủ thừa số chung ở cả ba số hạng, biến tổng trong ngoặc thành 100 vừa tròn.',
        steps: [
          'Phân tích biểu thức: Hai số hạng đầu đều có thừa số 4,8, số hạng cuối là 4,8 đứng riêng có thể viết thành 4,8 × 1.',
          'Viết lại biểu thức: 4,8 × 19 + 4,8 × 80 + 4,8 × 1.',
          'Đặt thừa số chung 4,8 ra ngoài dấu ngoặc: 4,8 × (19 + 80 + 1).',
          'Tính trong ngoặc trước rồi nhân: 4,8 × 100 = 480.'
        ],
        finalAnswer: '480',
        rememberTip: 'Gặp dạng a × b + a × c + a, luôn nhớ biến chữ a đứng một mình thành a × 1 để không bị thiếu số 1 trong ngoặc!',
        svgType: 'fast_calc_cards',
        svgData: { val1: '4,8 × 19 + 4,8 × 80 + 4,8', val2: 'Kết quả: ?', val3: 'Chú ý số hạng 4,8 đứng một mình' }
      },
      {
        id: 166,
        level: 'Thông hiểu',
        title: 'Chuyển phép chia cho 0,25 thành phép nhân',
        question: 'Tính nhanh giá trị biểu thức: 15,6 : 0,25 + 15,6 × 6',
        options: ['146', '150', '156', '165'],
        correctIndex: 2,
        hint: 'Nhớ rằng chia một số cho 0,25 chính là nhân số đó với 4.',
        hints: [
          'Cả hai số hạng trong tổng đều có số 15,6, nhưng một bên là phép CHIA cho 0,25 còn bên kia là phép NHÂN với 6. Ta cần đổi phép chia thành phép nhân!',
          'Vì 0,25 = 1/4, nên chia một số cho 0,25 (tức chia cho 1/4) chính là nhân số đó với mấy? Đúng rồi, nhân với 4!',
          'Thay 15,6 : 0,25 bằng 15,6 × 4, sau đó đặt 15,6 làm thừa số chung rồi tính!'
        ],
        solution: '15,6 × 4 + 15,6 × 6 = 15,6 × (4 + 6) = 15,6 × 10 = 156.',
        methodWhy: 'Đổi phép chia cho 0,25 thành phép nhân với 4 làm xuất hiện thừa số chung 15,6 và hai thừa số cộng lại vừa tròn 10.',
        steps: [
          'Phân tích biểu thức: Ta biết 0,25 = 1/4, nên chia một số cho 0,25 cũng chính là nhân số đó với 4.',
          'Đổi phép chia thành phép nhân: 15,6 : 0,25 + 15,6 × 6 = 15,6 × 4 + 15,6 × 6.',
          'Đặt thừa số chung 15,6 ra ngoài ngoặc: 15,6 × (4 + 6).',
          'Tính trong ngoặc rồi nhân với 10: 15,6 × 10 = 156.'
        ],
        finalAnswer: '156',
        rememberTip: 'Bộ đổi phép chia thần tốc Toán 5: Chia 0,5 = Nhân 2; Chia 0,25 = Nhân 4; Chia 0,125 = Nhân 8; Chia 0,2 = Nhân 5!',
        svgType: 'fast_calc_cards',
        svgData: { val1: '15,6 : 0,25 + 15,6 × 6', val2: 'Kết quả: ?', val3: 'Đổi phép chia 0,25 thành phép nhân' }
      },
      {
        id: 167,
        level: 'Thông hiểu',
        title: 'Tổng dãy phân số khử liên tiếp',
        question: 'Tính tổng sau một cách thuận tiện nhất: 1/2 + 1/6 + 1/12 + 1/20 + 1/30',
        options: ['4/5', '5/6', '6/7', '1'],
        correctIndex: 1,
        hint: 'Nhận xét các mẫu số là tích hai số liên tiếp: 2 = 1×2; 6 = 2×3; 12 = 3×4; 20 = 4×5; 30 = 5×6. Tách mỗi phân số thành hiệu hai phân số!',
        hints: [
          'Nếu quy đồng mẫu số cả 5 phân số này sẽ rất dài! Hãy quan sát các mẫu số: 2 = 1×2; 6 = 2×3; 12 = 3×4; 20 = 4×5; 30 = 5×6.',
          'Nhớ công thức tách: 1/(1×2) = 1 - 1/2; 1/(2×3) = 1/2 - 1/3; 1/(3×4) = 1/3 - 1/4... Tương tự cho 1/20 và 1/30.',
          'Khi cộng các hiệu này lại, những phân số ở giữa có dấu "-" và dấu "+" giống hệt nhau sẽ tự khử hết cho nhau, chỉ còn phân số đầu trừ phân số cuối!'
        ],
        solution: 'Các phân số ở giữa tự khử nhau chỉ còn 1 - 1/6 = 5/6.',
        methodWhy: 'Khi mẫu số là tích hai số tự nhiên liên tiếp và tử số bằng 1, tách thành hiệu hai phân số giúp triệt tiêu hàng loạt số hạng ở giữa.',
        steps: [
          'Phân tích mẫu số: 2 = 1 × 2; 6 = 2 × 3; 12 = 3 × 4; 20 = 4 × 5; 30 = 5 × 6.',
          'Tách từng phân số thành hiệu hai phân số: 1/2 = 1 - 1/2; 1/6 = 1/2 - 1/3; 1/12 = 1/3 - 1/4; 1/20 = 1/4 - 1/5; 1/30 = 1/5 - 1/6.',
          'Viết lại tổng: (1 - 1/2) + (1/2 - 1/3) + (1/3 - 1/4) + (1/4 - 1/5) + (1/5 - 1/6).',
          'Triệt tiêu các cặp trừ – cộng giống nhau ở giữa (- 1/2 + 1/2 = 0, - 1/3 + 1/3 = 0, ...), biểu thức chỉ còn: 1 - 1/6 = 5/6.'
        ],
        finalAnswer: '5/6',
        rememberTip: 'Gặp tổng các phân số dạng 1/(1×2) + 1/(2×3) + ... + 1/(n×(n+1)), tách thành hiệu liên tiếp thì đáp số luôn bằng số đầu trừ số cuối: 1 - 1/(n+1)!',
        svgType: 'fast_calc_cards',
        svgData: { val1: '1/2 + 1/6 + 1/12 + 1/20 + 1/30', val2: 'Tổng rút gọn: ?', val3: 'Tách mỗi phân số thành hiệu hai phân số' }
      },
      {
        id: 168,
        level: 'Vận dụng',
        title: 'Quan sát thừa số bằng 0 trước khi tính',
        question: 'Tính nhanh giá trị biểu thức: (100 + 99 + 98 + ... + 1) × (15 × 6 - 90)',
        options: ['0', '100', '5.050', '9.000'],
        correctIndex: 0,
        hint: 'Hãy tính giá trị của ngoặc đơn giản thứ hai (15 × 6 - 90) trước khi vội tính tổng dài ở ngoặc đầu tiên!',
        hints: [
          'Đừng vội vàng tính tổng từ 100 xuống 1 ở ngoặc đầu tiên ngay nhé — hãy quan sát toàn bộ biểu thức trước!',
          'Biểu thức có dạng một ngoặc lớn NHÂN với ngoặc nhỏ (15 × 6 - 90). Em thử tính nhẩm giá trị trong ngoặc nhỏ xem bằng bao nhiêu?',
          'Nếu một thừa số trong phép nhân bằng 0 thì cả tích bằng bao nhiêu?'
        ],
        solution: 'Vì 15 × 6 - 90 = 90 - 90 = 0 nên tích có một thừa số bằng 0, kết quả bằng 0.',
        methodWhy: 'Quan sát toàn cục trước khi tính giúp phát hiện thừa số bằng 0 ở ngoặc thứ hai, không cần mất công tính tổng dãy số dài 100 số hạng.',
        steps: [
          'Phân tích biểu thức: Biểu thức là tích của hai dấu ngoặc, trong đó ngoặc thứ hai rất ngắn và dễ tính.',
          'Tính giá trị của ngoặc thứ hai trước: 15 × 6 - 90 = 90 - 90 = 0.',
          'Thay vào biểu thức: (100 + 99 + 98 + ... + 1) × 0.',
          'Vì bất kỳ số nào nhân với 0 cũng bằng 0 nên giá trị của biểu thức bằng 0.'
        ],
        finalAnswer: '0',
        rememberTip: 'Trước khi lao vào tính toán một biểu thức dài, luôn kiểm tra xem trong phép nhân có thừa số nào bằng 0 hoặc bằng 1 hay không!',
        svgType: 'fast_calc_cards',
        svgData: { val1: '(Tổng 1→100) × (15 × 6 - 90)', val2: 'Giá trị tích: ?', val3: 'Kiểm tra giá trị ngoặc thứ hai trước!' }
      },
      {
        id: 169,
        level: 'Vận dụng',
        title: 'Đặt thừa số chung rồi chia gọn',
        question: 'Tính giá trị của biểu thức: (1,2 + 2,4 + 3,6 + 4,8 + 6,0 + 7,2 + 8,4 + 9,6) : 1,2',
        options: ['32', '36', '42', '43,2'],
        correctIndex: 1,
        hint: 'Nhận xét mỗi số hạng trong ngoặc đều chia hết cho 1,2 (1,2 × 1; 1,2 × 2; ...; 1,2 × 8). Chia từng số hạng cho 1,2 hoặc đặt 1,2 ra ngoài ngoặc!',
        hints: [
          'Nhìn kỹ các số trong ngoặc: 1,2; 2,4; 3,6; 4,8; 6,0; 7,2; 8,4; 9,6. Em có nhận ra chúng đều là bảng nhân của 1,2 không?',
          'Áp dụng quy tắc "một tổng chia cho một số", ta chia từng số hạng trong ngoặc cho 1,2 rồi cộng lại (hoặc đặt 1,2 ra ngoài ngoặc rồi rút gọn phép chia 1,2 : 1,2 = 1).',
          'Khi chia từng số hạng cho 1,2, biểu thức thu gọn thành tổng các số tự nhiên liên tiếp từ 1 đến 8. Hãy tính tổng đó thật nhanh!'
        ],
        solution: 'Chia từng số hạng cho 1,2 được tổng 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 = 36.',
        methodWhy: 'Mọi số hạng trong ngoặc đều là bội của 1,2 nên chia từng số hạng cho 1,2 (hoặc đặt thừa số chung 1,2) khử sạch số thập phân ngay lập tức.',
        steps: [
          'Phân tích biểu thức: Mỗi số hạng trong ngoặc đều là tích của 1,2 với lần lượt các số từ 1 đến 8 (1,2 = 1,2 × 1; 2,4 = 1,2 × 2; ...; 9,6 = 1,2 × 8).',
          'Áp dụng tính chất một tổng chia cho một số (chia lần lượt từng số hạng cho 1,2): 1,2 : 1,2 + 2,4 : 1,2 + 3,6 : 1,2 + 4,8 : 1,2 + 6,0 : 1,2 + 7,2 : 1,2 + 8,4 : 1,2 + 9,6 : 1,2.',
          'Ta được tổng đơn giản: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8.',
          'Ghép cặp đầu – cuối để tính nhanh: (1 + 8) + (2 + 7) + (3 + 6) + (4 + 5) = 9 × 4 = 36.'
        ],
        finalAnswer: '36',
        rememberTip: 'Khi thấy cả một tổng dài cùng chia cho một số thập phân d, hãy thử chia từng số hạng cho d xem có ra dãy số tự nhiên đẹp không nhé!',
        svgType: 'fast_calc_cards',
        svgData: { val1: '(1,2 + 2,4 + ... + 9,6) : 1,2', val2: 'Kết quả: ?', val3: 'Tìm thừa số chung của các số hạng' }
      },
      {
        id: 170,
        level: 'Vận dụng',
        title: 'Tách số theo tính chất phân phối của phép nhân',
        question: 'Tính giá trị biểu thức: (250 × 249 - 1) : (248 × 250 + 249)',
        options: ['0', '1', '2', '249'],
        correctIndex: 1,
        hint: 'Tách số 249 trong tích 250 × 249 thành (248 + 1) để xuất hiện 250 × 248 giống như ở số chia!',
        hints: [
          'Cả số bị chia và số chia đều có số 250 và các số rất gần nhau (249 và 248). Không nên nhân tay các số lớn này, hãy biến đổi cho hai bên giống nhau!',
          'Ở số bị chia có 250 × 249 - 1, còn ở số chia có 248 × 250 + 249. Hãy tách 249 thành (248 + 1) trong phép nhân 250 × 249.',
          'Theo tính chất một số nhân với một tổng: 250 × (248 + 1) = 250 × 248 + 250. Lấy kết quả đó trừ đi 1 sẽ được biểu thức như thế nào so với số chia?'
        ],
        solution: '250 × (248 + 1) - 1 = 250 × 248 + 250 - 1 = 250 × 248 + 249, đúng bằng số chia nên thương bằng 1.',
        methodWhy: 'Tách 249 = 248 + 1 rồi dùng tính chất phân phối biến đổi số bị chia trở thành giống hệt số chia, cho ra thương bằng 1 mà không cần nhân số có 3 chữ số.',
        steps: [
          'Phân tích biểu thức: Số bị chia có tích 250 × 249, số chia có tích 248 × 250. Ta tách 249 = 248 + 1 để làm xuất hiện tích 250 × 248 ở số bị chia.',
          'Biến đổi tích ở số bị chia: 250 × 249 = 250 × (248 + 1) = 250 × 248 + 250 × 1 = 250 × 248 + 250.',
          'Thay vào toàn bộ số bị chia: 250 × 249 - 1 = 250 × 248 + 250 - 1 = 250 × 248 + 249.',
          'Nhận thấy số bị chia (250 × 248 + 249) bằng đúng số chia (248 × 250 + 249), nên thương của phép chia bằng 1.'
        ],
        finalAnswer: '1',
        rememberTip: 'Trong phép chia hai biểu thức lớn, hãy tách một thừa số ở số bị chia (như 249 = 248 + 1) để kiểm tra xem số bị chia có bằng đúng số chia hay gấp đôi số chia không!',
        svgType: 'fast_calc_cards',
        svgData: { val1: '(250 × 249 - 1) : (248 × 250 + 249)', val2: 'Thương bằng: ?', val3: 'Biến đổi để số bị chia giống số chia' }
      }
    ]
  },

  // ==================== ĐỀ 18: KỸ SƯ TRỒNG CÂY (10 CÂU) ====================
  {
    id: 'set-18',
    title: 'Đề 18: Kỹ sư Trồng cây',
    badge: 'Toán trồng cây',
    description: 'Phân biệt chính xác các trường hợp trồng cây có hai đầu, một đầu, không đầu và trồng cây theo đường khép kín.',
    color: 'from-green-500 to-emerald-600',
    borderColor: 'border-green-500',
    textColor: 'text-green-700',
    questions: [
      {
        id: 171,
        level: 'Nhận biết',
        title: 'Trồng cây một bên đường có cả hai đầu',
        question: 'Trên một đoạn đường thẳng dài 120 m, người ta trồng cây xanh ở một bên đường, cứ cách 6 m trồng 1 cây, biết cả hai đầu đường đều trồng cây. Hỏi trồng được tất cả bao nhiêu cây?',
        options: ['19 cây', '20 cây', '21 cây', '22 cây'],
        correctIndex: 2,
        hint: 'Tính số khoảng cách dài 6 m trước, rồi nhớ trường hợp đường thẳng trồng cây ở cả hai đầu: Số cây = Số khoảng + 1.',
        hints: [
          'Đây là bài toán trồng cây trên đường thẳng (chỉ trồng một bên đường) và CẢ HAI ĐẦU đường đều có cây.',
          'Bước 1: Tìm xem đoạn đường dài 120 m chia được thành bao nhiêu khoảng cách đều nhau dài 6 m (lấy 120 : 6).',
          'Bước 2: Vì cả hai đầu đường đều trồng cây nên số cây nhiều hơn số khoảng đúng 1 cây (Số cây = Số khoảng + 1)!'
        ],
        solution: 'Số khoảng là 120 : 6 = 20 khoảng; vì trồng cả hai đầu nên số cây là 20 + 1 = 21 cây.',
        methodWhy: 'Trên một đoạn thẳng mở, cứ 1 khoảng cần 1 cây ở đầu khoảng, và ở cuối đoạn thẳng cần thêm 1 cây chốt ở đầu bên kia nên số cây bằng số khoảng cộng 1.',
        steps: [
          'Phân tích đề: Đoạn đường thẳng dài 120 m, trồng một bên đường, mỗi khoảng dài 6 m và trồng ở cả hai đầu đường.',
          'Số khoảng cách trên đoạn đường dài 120 m là: 120 : 6 = 20 (khoảng).',
          'Vì trồng cây ở cả hai đầu đường nên số cây trồng được là: 20 + 1 = 21 (cây).'
        ],
        finalAnswer: '21 cây',
        rememberTip: 'Đường thẳng trồng cả 2 đầu: Số cây = Số khoảng + 1. Hãy tưởng tượng 1 khoảng có 2 cây ở hai đầu (1 + 1 = 2) để không bao giờ quên dấu +1!',
        svgType: 'tree_line',
        svgData: { val1: 'Dài 120 m · Cách 6 m (1 bên)', val2: 'Cả 2 đầu có cây → ? cây' }
      },
      {
        id: 172,
        level: 'Nhận biết',
        title: 'Đặt chậu hoa quanh vườn hình tròn',
        question: 'Một vườn hoa hình tròn có chu vi 90 m. Người ta đặt các chậu hoa xung quanh viền vườn hoa, cứ cách 3 m đặt 1 chậu hoa. Hỏi cần đặt tất cả bao nhiêu chậu hoa?',
        options: ['29 chậu', '30 chậu', '31 chậu', '32 chậu'],
        correctIndex: 1,
        hint: 'Trên đường khép kín (hình tròn, chu vi hình vuông, hình chữ nhật), chậu đầu và chậu cuối trùng nhau nên Số chậu = Số khoảng.',
        hints: [
          'Vườn hoa hình tròn là một đường KHÉP KÍN, không có hai đầu tách rời như đoạn đường thẳng!',
          'Trên đường khép kín, điểm đầu cũng chính là điểm cuối nên số chậu hoa bằng ĐÚNG số khoảng cách (không cộng 1, không trừ 1).',
          'Lấy chu vi vườn hoa 90 m chia cho khoảng cách 3 m giữa hai chậu để tìm số chậu hoa!'
        ],
        solution: 'Vì là đường khép kín nên số chậu hoa đúng bằng số khoảng: 90 : 3 = 30 chậu.',
        methodWhy: 'Trên đường tròn khép kín, mỗi chậu hoa ứng với một điểm chia và khép vòng lại với nhau nên số chậu bằng đúng số khoảng cách.',
        steps: [
          'Phân tích đề: Viền vườn hoa hình tròn là đường khép kín có chu vi 90 m, khoảng cách giữa hai chậu liên tiếp là 3 m.',
          'Số khoảng cách dài 3 m xung quanh vườn hoa là: 90 : 3 = 30 (khoảng).',
          'Vì trồng theo đường khép kín nên số chậu hoa đúng bằng số khoảng, tức là cần: 30 (chậu).'
        ],
        finalAnswer: '30 chậu',
        rememberTip: 'Trồng cây theo đường khép kín (hình tròn, quanh hồ, quanh vườn kín): Số cây = Chu vi : Khoảng cách (không cộng thêm 1).',
        svgType: 'tree_loop',
        svgData: { val1: 'Chu vi vườn tròn: 90 m', val2: 'Cách 3 m đặt 1 chậu → ? chậu', val3: 'Vườn hoa hình tròn' }
      },
      {
        id: 173,
        level: 'Nhận biết',
        title: 'Trồng cây một đầu có, một đầu không',
        question: 'Dọc theo một bức tường thẳng dài 50 m từ cổng trường vào đến nhà xe, người ta trồng một hàng cây, biết đầu đường ở cổng trường đã có cột cổng nên không trồng cây, đầu kia ở nhà xe có trồng cây, khoảng cách giữa hai cây liên tiếp là 5 m. Hỏi trồng được bao nhiêu cây?',
        options: ['9 cây', '10 cây', '11 cây', '12 cây'],
        correctIndex: 1,
        hint: 'Khi trồng cây trên đoạn thẳng mà chỉ trồng ở một đầu (một đầu có, một đầu không có): Số cây = Số khoảng.',
        hints: [
          'Đọc kỹ điều kiện ở hai đầu bức tường: đầu cổng trường KHÔNG trồng cây, đầu nhà xe CÓ trồng cây — đây là trường hợp chỉ trồng ở MỘT đầu!',
          'Tìm số khoảng cách dài 5 m trên đoạn tường dài 50 m (lấy 50 : 5).',
          'Khi một đầu có cây và một đầu không có cây, mỗi khoảng cách gắn với đúng 1 cây nên Số cây = Số khoảng!'
        ],
        solution: 'Trồng ở một đầu nên số cây bằng số khoảng: 50 : 5 = 10 cây.',
        methodWhy: 'Bớt đi 1 cây ở đầu cổng trường so với trường hợp có cả hai đầu, nên (Số khoảng + 1) - 1 = Số khoảng.',
        steps: [
          'Phân tích đề: Bức tường thẳng dài 50 m, khoảng cách 5 m; một đầu (cổng trường) không trồng cây, đầu kia (nhà xe) có trồng cây.',
          'Số khoảng cách dài 5 m dọc theo bức tường là: 50 : 5 = 10 (khoảng).',
          'Vì chỉ trồng cây ở một đầu đường nên số cây bằng đúng số khoảng, tức là: 10 (cây).'
        ],
        finalAnswer: '10 cây',
        rememberTip: 'Ghi nhớ 3 trường hợp trên đường thẳng: Có cả 2 đầu = Số khoảng + 1; Chỉ có 1 đầu = Số khoảng; Không có cả 2 đầu = Số khoảng - 1.',
        svgType: 'tree_line',
        svgData: { val1: 'Dài 50 m · Cách 5 m', val2: 'Chỉ trồng 1 đầu → ? cây' }
      },
      {
        id: 174,
        level: 'Thông hiểu',
        title: 'Trồng cây hai bên đường thẳng',
        question: 'Hai bên một đoạn đường thẳng dài 240 m đều được trồng cây xanh, cứ 8 m trồng 1 cây và ở cả hai đầu đường đều trồng cây. Hỏi cả hai bên đường trồng được tất cả bao nhiêu cây?',
        options: ['31 cây', '60 cây', '62 cây', '64 cây'],
        correctIndex: 2,
        hint: 'Tính số cây ở một bên đường (có cả hai đầu) trước, rồi nhân đôi để ra tổng số cây của cả hai bên đường.',
        hints: [
          'Cẩn thận đọc ngay chữ đầu tiên: "Hai bên một đoạn đường..."! Nếu chỉ tính một bên thì sẽ chọn nhầm đáp án đấy nhé.',
          'Trước hết xét MỘT BÊN đường dài 240 m, khoảng cách 8 m, cả hai đầu đều trồng cây: tìm số khoảng (240 : 8), rồi cộng thêm 1 để ra số cây ở 1 bên đường.',
          'Vì trồng ở CẢ HAI BÊN đường giống nhau nên em lấy số cây ở 1 bên đường nhân với 2!'
        ],
        solution: 'Một bên đường có 240 : 8 + 1 = 31 cây; cả hai bên đường có 31 × 2 = 62 cây.',
        methodWhy: 'Tính chính xác số cây của một bên đường theo quy tắc "có hai đầu" trước khi nhân 2 giúp tránh lỗi nhân nhầm 1 cây thành 2 lần.',
        steps: [
          'Phân tích đề: Đường thẳng dài 240 m, khoảng cách 8 m, cả hai đầu đều có cây và trồng ở CẢ HAI BÊN đường.',
          'Số khoảng cách trên một bên đường là: 240 : 8 = 30 (khoảng).',
          'Số cây trồng ở một bên đường (vì có cây ở cả hai đầu) là: 30 + 1 = 31 (cây).',
          'Tổng số cây trồng được ở cả hai bên đường là: 31 × 2 = 62 (cây).'
        ],
        finalAnswer: '62 cây',
        rememberTip: 'Gặp chữ "hai bên đường" hoặc "hai bên cầu", luôn tính số cây của MỘT bên hoàn chỉnh (nhớ +1 hay -1 nếu có) rồi cuối cùng mới nhân 2!',
        svgType: 'tree_line',
        svgData: { val1: 'Dài 240 m · Cách 8 m (2 bên)', val2: 'Cả 2 đầu có cây → ? cây' }
      },
      {
        id: 175,
        level: 'Thông hiểu',
        title: 'Đặt chậu cảnh hành lang không có hai đầu',
        question: 'Một hành lang thẳng nối giữa hai tòa nhà dài 45 m. Người ta đặt các chậu cây cảnh dọc hành lang với khoảng cách đều nhau là 3 m, biết sát cửa hai tòa nhà ở hai đầu hành lang đều không đặt chậu cây. Hỏi hành lang đó đặt được bao nhiêu chậu cây?',
        options: ['13 chậu', '14 chậu', '15 chậu', '16 chậu'],
        correctIndex: 1,
        hint: 'Khi không đặt chậu cây ở cả hai đầu đoạn thẳng: Số chậu = Số khoảng - 1.',
        hints: [
          'Hành lang thẳng có hai đầu sát cửa tòa nhà đều KHÔNG đặt chậu cây. Hãy nhớ lại công thức cho trường hợp "không có cả hai đầu"!',
          'Tìm số khoảng cách dài 3 m trên hành lang dài 45 m (45 : 3).',
          'Trên một đoạn thẳng có 15 khoảng, nếu bỏ cả 2 điểm ở hai đầu mút thì chỉ còn lại bao nhiêu điểm đặt chậu cây ở giữa? (Số khoảng - 1)!'
        ],
        solution: 'Số khoảng là 45 : 3 = 15 khoảng; do không đặt ở hai đầu nên số chậu là 15 - 1 = 14 chậu.',
        methodWhy: 'Trên đoạn thẳng chia thành 15 khoảng, có 14 điểm chia nằm ở bên trong và 2 điểm mút ở hai đầu; vì bỏ 2 đầu nên số chậu bằng số khoảng trừ 1.',
        steps: [
          'Phân tích đề: Hành lang thẳng dài 45 m, khoảng cách 3 m, hai đầu hành lang đều không đặt chậu cây.',
          'Số khoảng cách dài 3 m trên hành lang là: 45 : 3 = 15 (khoảng).',
          'Vì ở cả hai đầu hành lang đều không đặt chậu cây nên số chậu cây đặt được là: 15 - 1 = 14 (chậu).'
        ],
        finalAnswer: '14 chậu',
        rememberTip: 'Ví dụ kiểm tra nhanh: Đoạn dài 6 m chia làm 2 khoảng 3 m, bỏ hai đầu thì chỉ đặt được 1 chậu ở chính giữa (2 - 1 = 1 chậu)!',
        svgType: 'tree_line',
        svgData: { val1: 'Hành lang 45 m · Cách 3 m', val2: 'Không đặt 2 đầu → ? chậu' }
      },
      {
        id: 176,
        level: 'Thông hiểu',
        title: 'Đóng cọc rào quanh vườn chữ nhật',
        question: 'Một mảnh vườn hình chữ nhật có chiều dài 36 m, chiều rộng 24 m. Người ta đóng cọc rào xung quanh mảnh vườn, biết các cọc cách đều nhau 3 m (tại bốn góc vườn đều có cọc). Hỏi cần tất cả bao nhiêu chiếc cọc?',
        options: ['38 chiếc', '40 chiếc', '42 chiếc', '44 chiếc'],
        correctIndex: 1,
        hint: 'Tính chu vi mảnh vườn hình chữ nhật, rồi chia cho khoảng cách 3 m vì hàng rào xung quanh vườn là đường khép kín.',
        hints: [
          'Đóng cọc rào xung quanh cả 4 cạnh mảnh vườn hình chữ nhật tạo thành một đường KHÉP KÍN.',
          'Kiểm tra xem ở bốn góc vườn có vừa khớp vị trí đóng cọc không: 36 m và 24 m đều chia hết cho 3 m nên bốn góc đều có cọc vừa khít!',
          'Tính chu vi mảnh vườn hình chữ nhật: (Dài + Rộng) × 2, rồi chia cho khoảng cách 3 m là ra tổng số cọc!'
        ],
        solution: 'Chu vi vườn là (36 + 24) × 2 = 120 m; số cọc cần đóng là 120 : 3 = 40 chiếc.',
        methodWhy: 'Chu vi hình chữ nhật là đường khép kín nên khi các cạnh đều chia hết cho khoảng cách 3 m, ta chỉ cần lấy chu vi chia cho 3 m.',
        steps: [
          'Phân tích đề: Mảnh vườn hình chữ nhật dài 36 m, rộng 24 m; đóng cọc rào khép kín xung quanh cách đều 3 m.',
          'Chu vi của mảnh vườn hình chữ nhật là: (36 + 24) × 2 = 120 (m).',
          'Nhận xét: Vì 36 và 24 đều chia hết cho 3 nên bốn góc vườn đều đúng là vị trí đóng cọc.',
          'Vì hàng rào là đường khép kín nên tổng số chiếc cọc cần dùng là: 120 : 3 = 40 (chiếc).'
        ],
        finalAnswer: '40 chiếc',
        rememberTip: 'Rào quanh vườn hình vuông hay hình chữ nhật đều là đường khép kín: chỉ cần tính Chu vi rồi chia cho khoảng cách (không cộng thêm 4 góc vì 4 góc đã nằm sẵn trong chu vi).',
        svgType: 'tree_loop',
        svgData: { val1: 'Vườn 36 m × 24 m · Cách 3 m', val2: 'Tổng số cọc rào: ?', val3: 'Vườn chữ nhật khép kín' }
      },
      {
        id: 177,
        level: 'Thông hiểu',
        title: 'Tính ngược chiều dài đoạn đường từ số cây',
        question: 'Người ta trồng 16 cây xanh thành một hàng thẳng ở một bên đường, khoảng cách giữa hai cây liên tiếp là 4 m (hai cây ở hai đầu đường cũng nằm trong 16 cây đó). Hỏi đoạn đường từ cây đầu tiên đến cây cuối cùng dài bao nhiêu mét?',
        options: ['56 m', '60 m', '64 m', '68 m'],
        correctIndex: 1,
        hint: '16 cây có cả hai đầu sẽ tạo ra 16 - 1 = 15 khoảng cách giữa các cây liên tiếp.',
        hints: [
          'Đây là bài toán ngược: cho biết số cây (16 cây) ở cả hai đầu đoạn đường, hỏi chiều dài đoạn đường! Đừng lấy 16 × 4 nhé!',
          'Hãy tìm số khoảng cách giữa 16 cây thẳng hàng: cứ 2 cây tạo 1 khoảng, 3 cây tạo 2 khoảng... Vậy 16 cây có cả hai đầu tạo thành bao nhiêu khoảng?',
          'Lấy số khoảng cách vừa tìm được (16 - 1) nhân với độ dài của mỗi khoảng là 4 m!'
        ],
        solution: 'Số khoảng cách là 16 - 1 = 15 khoảng, nên chiều dài đoạn đường là 15 × 4 = 60 m.',
        methodWhy: 'Chiều dài đoạn đường được tạo bởi tổng độ dài các khoảng cách giữa hai cây liên tiếp, và với hàng cây có hai đầu thì Số khoảng = Số cây - 1.',
        steps: [
          'Phân tích đề: Có 16 cây trồng thẳng hàng ở một bên đường (có cây ở cả hai đầu), khoảng cách giữa hai cây liên tiếp là 4 m.',
          'Số khoảng cách giữa 16 cây là: 16 - 1 = 15 (khoảng).',
          'Đoạn đường từ cây đầu tiên đến cây cuối cùng dài là: 15 × 4 = 60 (m).'
        ],
        finalAnswer: '60 m',
        rememberTip: 'Muốn tính độ dài hàng cây từ cây đầu đến cây cuối, luôn tìm SỐ KHOẢNG = Số cây - 1 trước, rồi mới nhân với khoảng cách giữa 2 cây!',
        svgType: 'tree_line',
        svgData: { val1: '16 cây (có 2 đầu) · Cách 4 m', val2: 'Chiều dài đoạn đường: ? m' }
      },
      {
        id: 178,
        level: 'Vận dụng',
        title: 'Trồng cây quanh sân trường có chừa cổng',
        question: 'Một sân trường hình vuông có chu vi là 160 m. Người ta trồng cây xung quanh bốn cạnh sân trường, cứ cách 4 m trồng một cây, trừ phần cổng trường nằm ở chính giữa một cạnh rộng 8 m không trồng cây (ở hai mép cổng có trồng cây). Hỏi quanh sân trường trồng được tất cả bao nhiêu cây?',
        options: ['37 cây', '38 cây', '39 cây', '40 cây'],
        correctIndex: 2,
        hint: 'Phần đường trồng cây đi từ mép cổng bên này vòng quanh sân đến mép cổng bên kia dài 160 - 8 = 152 m và có trồng cây ở cả hai đầu (hai mép cổng).',
        hints: [
          'Cẩn thận nhé: Sân trường bị mở một cổng rộng 8 m không trồng cây nên hàng cây KHÔNG còn là đường khép kín nữa, mà trở thành một đoạn đường mở dài 160 - 8 = 152 m!',
          'Hãy kiểm tra hai đầu của đoạn đường trồng cây dài 152 m này: hai đầu chính là hai mép cổng, và đề bài cho biết "ở hai mép cổng có trồng cây" — vậy đây là trường hợp có cây ở CẢ HAI ĐẦU!',
          'Tìm số khoảng (152 : 4), rồi nhớ cộng thêm 1 (vì có cây ở cả hai mép cổng) nhé!'
        ],
        solution: 'Đoạn đường trồng cây dài 152 m và có cả hai đầu tại hai mép cổng, nên số cây là 152 : 4 + 1 = 39 cây.',
        methodWhy: 'Khi chừa ra phần cổng 8 m, vòng tròn chu vi bị hở thành một đường mở có hai đầu mút là hai mép cổng, nên áp dụng công thức đoạn thẳng có hai đầu.',
        steps: [
          'Phân tích đề: Chu vi sân là 160 m, bỏ trống phần cổng 8 m nên phần đường trồng cây bị hở ra, nối từ mép cổng bên này vòng quanh sân tới mép cổng bên kia.',
          'Độ dài phần đường dùng để trồng cây là: 160 - 8 = 152 (m).',
          'Số khoảng cách trồng cây trên đoạn đường dài 152 m là: 152 : 4 = 38 (khoảng).',
          'Vì ở cả hai mép cổng (hai đầu của phần đường trồng cây) đều có trồng cây, nên tổng số cây trồng được là: 38 + 1 = 39 (cây).'
        ],
        finalAnswer: '39 cây',
        rememberTip: 'Gặp bài trồng cây quanh sân nhưng có chừa cổng ra vào: hãy tưởng tượng kéo thẳng phần tường còn lại thành đoạn thẳng (Chu vi - Bề rộng cổng) có 2 đầu là 2 mép cổng!',
        svgType: 'tree_loop',
        svgData: { val1: 'Chu vi 160 m · Bỏ cổng 8 m', val2: 'Hai mép cổng có cây → ? cây', val3: 'Sân trường mở cổng 8 m' }
      },
      {
        id: 179,
        level: 'Vận dụng',
        title: 'Gắn đèn trang trí hai bên thành cầu',
        question: 'Trên một cây cầu thẳng dài 300 m, người ta gắn đèn trang trí ở cả hai bên thành cầu. Hai đầu cầu đều có cột đèn, khoảng cách giữa hai cột đèn liên tiếp là 15 m. Biết chi phí lắp đặt mỗi cột đèn là 2.500.000 đồng. Hỏi tổng chi phí lắp đặt đèn cho cả hai bên thành cầu là bao nhiêu triệu đồng?',
        options: ['100 triệu đồng', '105 triệu đồng', '110 triệu đồng', '115 triệu đồng'],
        correctIndex: 1,
        hint: 'Tính số cột đèn ở một bên thành cầu (có cả hai đầu) trước, nhân đôi để tìm tổng số cột đèn hai bên, rồi nhân với chi phí mỗi cột.',
        hints: [
          'Bước 1: Tính số cột đèn ở MỘT BÊN thành cầu dài 300 m (khoảng cách 15 m, cả hai đầu cầu đều có cột đèn). Nhớ cộng 1 sau khi chia khoảng nhé!',
          'Bước 2: Vì gắn đèn ở CẢ HAI BÊN thành cầu nên nhân số cột đèn một bên với 2 để có tổng số cột đèn.',
          'Bước 3: Nhân tổng số cột đèn với 2,5 triệu đồng (tức 2.500.000 đồng) để tìm tổng chi phí bằng triệu đồng!'
        ],
        solution: 'Mỗi bên cầu có 300 : 15 + 1 = 21 cột; cả hai bên có 42 cột; tổng chi phí là 42 × 2,5 = 105 triệu đồng.',
        methodWhy: 'Bài toán kết hợp tính số cột đèn trên hai bên đường thẳng có hai đầu với bài toán tính tổng chi phí lắp đặt.',
        steps: [
          'Phân tích đề: Cầu dài 300 m, gắn đèn hai bên, hai đầu cầu đều có đèn, khoảng cách 15 m, giá 2,5 triệu đồng/cột.',
          'Số khoảng cách trên một bên thành cầu là: 300 : 15 = 20 (khoảng).',
          'Số cột đèn ở một bên thành cầu (có ở cả hai đầu cầu) là: 20 + 1 = 21 (cột).',
          'Tổng số cột đèn ở cả hai bên thành cầu là: 21 × 2 = 42 (cột).',
          'Tổng chi phí lắp đặt đèn là: 42 × 2.500.000 = 105.000.000 (đồng) = 105 triệu đồng.'
        ],
        finalAnswer: '105 triệu đồng',
        rememberTip: 'Đọc kỹ cả 3 yếu tố: có hai đầu (+1), hai bên cầu (× 2), và đơn vị câu hỏi (triệu đồng).',
        svgType: 'tree_line',
        svgData: { val1: 'Cầu 300 m (2 bên) · Cách 15 m', val2: '2,5 triệu/cột → Tổng chi phí: ?' }
      },
      {
        id: 180,
        level: 'Vận dụng',
        title: 'Đi bộ giữa các cột cây số',
        question: 'An đi bộ từ cột cây số thứ nhất đến cột cây số thứ 10 dọc một con đường thẳng mất 27 phút (vận tốc không đổi, các cột cây số cách đều nhau). Hỏi nếu An tiếp tục đi với vận tốc như vậy từ cột cây số thứ 10 đến cột cây số thứ 22 thì mất bao nhiêu phút?',
        options: ['30 phút', '33 phút', '36 phút', '39 phút'],
        correctIndex: 2,
        hint: 'Từ cột thứ 1 đến cột thứ 10 có 9 khoảng cách (chứ không phải 10 khoảng); từ cột thứ 10 đến cột thứ 22 có 12 khoảng cách.',
        hints: [
          'Cẩn thận bẫy "số cột và số khoảng"! Khi An đi từ cột thứ nhất đến cột thứ 10, bạn ấy đã đi qua bao nhiêu KHOẢNG CÁCH giữa các cột? (10 - 1 = 9 khoảng).',
          'Vì đi 9 khoảng mất 27 phút với vận tốc không đổi, hãy tính xem An đi mỗi khoảng mất bao nhiêu phút!',
          'Tiếp theo, đếm xem từ cột thứ 10 đến cột thứ 22 có bao nhiêu khoảng cách (22 - 10), rồi nhân với thời gian đi 1 khoảng nhé!'
        ],
        solution: 'Mỗi khoảng đi hết 27 : 9 = 3 phút; từ cột 10 đến cột 22 có 12 khoảng nên mất 12 × 3 = 36 phút.',
        methodWhy: 'Thời gian đi tỉ lệ với số khoảng đường đi được (không tỉ lệ với số cột). Quy về thời gian đi 1 khoảng giúp tính chính xác đoạn đường tiếp theo.',
        steps: [
          'Phân tích đề: Các cột cây số cách đều nhau, nên thời gian đi tỉ lệ với số khoảng cách giữa các cột.',
          'Số khoảng cách từ cột cây số thứ nhất đến cột thứ 10 là: 10 - 1 = 9 (khoảng).',
          'Thời gian An đi hết mỗi khoảng cách là: 27 : 9 = 3 (phút).',
          'Số khoảng cách từ cột thứ 10 đến cột thứ 22 là: 22 - 10 = 12 (khoảng).',
          'Thời gian An tiếp tục đi từ cột thứ 10 đến cột thứ 22 là: 12 × 3 = 36 (phút).'
        ],
        finalAnswer: '36 phút',
        rememberTip: 'Với bài toán đi từ mốc thứ a đến mốc thứ b (hoặc leo cầu thang từ tầng a lên tầng b), số khoảng đi qua luôn bằng b - a!',
        svgType: 'tree_line',
        svgData: { val1: 'Cột 1 → 10 mất 27 phút', val2: 'Cột 10 → 22 mất: ? phút' }
      }
    ]
  },

  // ==================== ĐỀ 19: CỖ MÁY THỜI GIAN - TOÁN TUỔI TÁC (10 CÂU) ====================
  {
    id: 'set-19',
    title: 'Đề 19: Cỗ máy Thời gian',
    badge: 'Toán tuổi tác',
    description: 'Khai thác nguyên lý hiệu số tuổi không đổi và sự thay đổi tổng số tuổi qua các mốc thời gian quá khứ – hiện tại – tương lai.',
    color: 'from-indigo-500 to-blue-600',
    borderColor: 'border-indigo-500',
    textColor: 'text-indigo-700',
    questions: [
      {
        id: 181,
        level: 'Nhận biết',
        title: 'Hiệu số tuổi không đổi theo thời gian',
        question: 'Hiện nay mẹ 36 tuổi, con 9 tuổi. Hỏi 5 năm nữa mẹ hơn con bao nhiêu tuổi?',
        options: ['22 tuổi', '27 tuổi', '32 tuổi', '41 tuổi'],
        correctIndex: 1,
        hint: 'Mỗi năm tuổi mẹ và tuổi con đều tăng thêm 1 tuổi nên hiệu số tuổi giữa hai mẹ con không bao giờ thay đổi.',
        hints: [
          'Hãy nhớ quy tắc vàng của toán tuổi tác: mỗi năm trôi qua, mẹ tăng 1 tuổi thì con cũng tăng 1 tuổi!',
          'Vì cả hai mẹ con tăng thêm cùng một số tuổi (5 tuổi), nên 5 năm nữa mẹ vẫn hơn con số tuổi đúng bằng hiện nay.',
          'Em chỉ cần tính hiệu số tuổi của mẹ và con hiện nay (36 - 9) là ra đáp số!'
        ],
        solution: 'Hiệu số tuổi luôn không đổi và bằng 36 - 9 = 27 tuổi.',
        methodWhy: 'Áp dụng trực tiếp nguyên lý cốt lõi: hiệu số tuổi giữa hai người luôn không thay đổi ở quá khứ, hiện tại hay tương lai.',
        steps: [
          'Phân tích đề: Hiện nay mẹ 36 tuổi, con 9 tuổi; sau 5 năm nữa cả mẹ và con đều tăng thêm 5 tuổi.',
          'Hiện nay mẹ hơn con số tuổi là: 36 - 9 = 27 (tuổi).',
          'Vì hiệu số tuổi của hai người không thay đổi theo thời gian, nên 5 năm nữa mẹ vẫn hơn con đúng 27 tuổi.'
        ],
        finalAnswer: '27 tuổi',
        rememberTip: 'Hiệu số tuổi của hai người là đại lượng KHÔNG BAO GIỜ THAY ĐỔI theo thời gian!',
        svgType: 'age_timeline',
        svgData: { val1: 'Hiện nay: Mẹ 36 tuổi, Con 9 tuổi', val2: '5 năm nữa mẹ hơn con: ?' }
      },
      {
        id: 182,
        level: 'Nhận biết',
        title: 'Tổng số tuổi thay đổi qua mỗi năm',
        question: 'Hiện nay anh 16 tuổi, em 10 tuổi. Hỏi sau bao nhiêu năm nữa thì tổng số tuổi của hai anh em bằng 38 tuổi?',
        options: ['4 năm', '5 năm', '6 năm', '12 năm'],
        correctIndex: 2,
        hint: 'Mỗi năm, cả anh và em đều tăng thêm 1 tuổi nên tổng số tuổi của hai anh em tăng thêm 2 tuổi mỗi năm.',
        hints: [
          'Bước 1: Tính tổng số tuổi của hai anh em ở thời điểm hiện nay (16 + 10), rồi xem tổng số tuổi cần tăng thêm bao nhiêu tuổi nữa để đạt 38 tuổi.',
          'Bước 2: Cẩn thận nhé! Nhiều bạn lấy số tuổi cần tăng đó làm đáp số luôn là bị nhầm đấy! Mỗi năm trôi qua, cả anh và em đều thêm 1 tuổi, vậy tổng tuổi hai anh em tăng thêm mấy tuổi?',
          'Bước 3: Chia số tuổi tổng cộng cần tăng thêm cho 2 để tìm số năm!'
        ],
        solution: 'Tổng tuổi cần tăng là 38 - 26 = 12 tuổi; mỗi năm tổng tăng 2 tuổi nên cần 12 : 2 = 6 năm.',
        methodWhy: 'Tổng số tuổi thay đổi theo số người: có 2 người thì mỗi năm tổng tuổi tăng 2 tuổi, nên phải chia phần tăng thêm cho 2.',
        steps: [
          'Phân tích đề: Hiện nay anh 16 tuổi, em 10 tuổi; cần tìm số năm để tổng tuổi hai anh em đạt 38 tuổi.',
          'Tổng số tuổi của hai anh em hiện nay là: 16 + 10 = 26 (tuổi).',
          'Tổng số tuổi cần tăng thêm là: 38 - 26 = 12 (tuổi).',
          'Vì mỗi năm cả anh và em đều tăng 1 tuổi nên tổng số tuổi của hai anh em tăng thêm 2 tuổi mỗi năm.',
          'Số năm để tổng số tuổi hai anh em bằng 38 tuổi là: 12 : 2 = 6 (năm).'
        ],
        finalAnswer: '6 năm',
        rememberTip: 'Mỗi năm, tổng số tuổi của k người sẽ tăng thêm đúng k tuổi (2 người tăng 2 tuổi, 3 người tăng 3 tuổi).',
        svgType: 'age_timeline',
        svgData: { val1: 'Hiện nay: Anh 16, Em 10', val2: 'Sau ? năm tổng tuổi bằng 38' }
      },
      {
        id: 183,
        level: 'Nhận biết',
        title: 'Tổng và hiệu tuổi hai chị em',
        question: 'Hiện nay tổng số tuổi của hai chị em là 28 tuổi, biết chị hơn em 6 tuổi. Hỏi hiện nay em bao nhiêu tuổi?',
        options: ['10 tuổi', '11 tuổi', '12 tuổi', '17 tuổi'],
        correctIndex: 1,
        hint: 'Áp dụng cách tìm số bé trong bài toán Tổng - Hiệu: (Tổng - Hiệu) : 2.',
        hints: [
          'Bài toán cho biết Tổng số tuổi (28 tuổi) và Hiệu số tuổi (chị hơn em 6 tuổi) ở cùng thời điểm hiện nay.',
          'Nếu vẽ sơ đồ hai đoạn thẳng: đoạn tuổi chị dài hơn đoạn tuổi em là 6 tuổi. Bớt đi 6 tuổi ở tổng sẽ còn lại 2 lần tuổi em!',
          'Tính tuổi em bằng công thức: (Tổng - Hiệu) : 2 nhé!'
        ],
        solution: 'Tuổi em hiện nay là (28 - 6) : 2 = 11 tuổi.',
        methodWhy: 'Cả tổng và hiệu đều đã ở cùng thời điểm hiện nay nên áp dụng trực tiếp dạng toán Tổng – Hiệu để tìm số bé (tuổi em).',
        steps: [
          'Phân tích đề: Hiện nay tổng tuổi hai chị em là 28 tuổi, hiệu tuổi chị và em là 6 tuổi.',
          'Hai lần số tuổi của em hiện nay là: 28 - 6 = 22 (tuổi).',
          'Số tuổi của em hiện nay là: 22 : 2 = 11 (tuổi).'
        ],
        finalAnswer: '11 tuổi',
        rememberTip: 'Công thức Tổng – Hiệu: Số bé = (Tổng - Hiệu) : 2; Số lớn = (Tổng + Hiệu) : 2.',
        svgType: 'age_timeline',
        svgData: { val1: 'Tổng: 28 tuổi · Chị hơn em: 6 tuổi', val2: 'Tuổi em hiện nay: ?' }
      },
      {
        id: 184,
        level: 'Thông hiểu',
        title: 'Khi nào tuổi bố gấp 3 lần tuổi con',
        question: 'Hiện nay bố 40 tuổi và con 12 tuổi. Hỏi sau bao nhiêu năm nữa thì tuổi bố gấp 3 lần tuổi con?',
        options: ['2 năm', '3 năm', '4 năm', '6 năm'],
        correctIndex: 0,
        hint: 'Tính hiệu số tuổi của bố và con (luôn không đổi), rồi giải bài toán Hiệu - Tỉ ở thời điểm tuổi bố gấp 3 lần tuổi con.',
        hints: [
          'Dù sau bao nhiêu năm nữa, hiệu số tuổi giữa bố và con vẫn không đổi! Hãy tính hiệu số tuổi của bố và con hiện nay (40 - 12).',
          'Ở thời điểm tương lai khi tuổi bố gấp 3 lần tuổi con: coi tuổi con khi đó là 1 phần thì tuổi bố là 3 phần. Hiệu số phần bằng nhau là 3 - 1 = 2 phần.',
          'Tìm tuổi con ở thời điểm đó (Hiệu tuổi : 2), rồi so sánh với tuổi con hiện nay (12 tuổi) để biết cần thêm bao nhiêu năm nữa!'
        ],
        solution: 'Bố luôn hơn con 28 tuổi; khi bố gấp 3 lần con thì tuổi con là 28 : 2 = 14 tuổi, tức sau 14 - 12 = 2 năm.',
        methodWhy: 'Khi chuyển sang một mốc thời gian mới có tỉ số tuổi mới, ta luôn bám vào hiệu số tuổi không đổi để đưa về bài toán Hiệu – Tỉ.',
        steps: [
          'Phân tích đề: Hiện nay bố 40 tuổi, con 12 tuổi; cần tìm số năm nữa để tuổi bố gấp 3 lần tuổi con.',
          'Hiệu số tuổi giữa bố và con (không đổi theo thời gian) là: 40 - 12 = 28 (tuổi).',
          'Khi tuổi bố gấp 3 lần tuổi con, coi tuổi con là 1 phần thì tuổi bố là 3 phần. Hiệu số phần bằng nhau là: 3 - 1 = 2 (phần).',
          'Tuổi của con khi tuổi bố gấp 3 lần tuổi con là: 28 : 2 = 14 (tuổi).',
          'Số năm nữa để tuổi bố gấp 3 lần tuổi con là: 14 - 12 = 2 (năm).'
        ],
        finalAnswer: '2 năm',
        rememberTip: 'Gặp câu hỏi "Sau bao nhiêu năm nữa (hoặc trước đây bao nhiêu năm) thì tuổi người lớn gấp k lần tuổi người nhỏ?", luôn dùng Hiệu số tuổi không đổi kết hợp Hiệu – Tỉ!',
        svgType: 'age_timeline',
        svgData: { val1: 'Hiện nay: Bố 40, Con 12', val2: 'Sau ? năm: Bố = 3 × Con' }
      },
      {
        id: 185,
        level: 'Thông hiểu',
        title: 'Biết tổng tuổi ở quá khứ và tỉ số hiện tại',
        question: 'Hiện nay tuổi con bằng 1/4 tuổi mẹ. Cách đây 4 năm, tổng số tuổi của hai mẹ con là 37 tuổi. Hỏi hiện nay mẹ bao nhiêu tuổi?',
        options: ['32 tuổi', '36 tuổi', '40 tuổi', '44 tuổi'],
        correctIndex: 1,
        hint: 'Đưa tổng số tuổi cách đây 4 năm về cùng thời điểm hiện nay bằng cách cộng thêm 4 × 2 = 8 tuổi, sau đó giải Tổng - Tỉ.',
        hints: [
          'Chú ý mốc thời gian bị lệch nhau: Tỉ số tuổi (1/4) là ở HIỆN NAY, còn tổng số tuổi (37 tuổi) lại ở CÁCH ĐÂY 4 NĂM! Phải quy đổi tổng số tuổi về HIỆN NAY trước.',
          'Từ 4 năm trước đến hiện nay, mỗi người (cả mẹ và con) đều tăng thêm 4 tuổi. Vậy tổng số tuổi của hai mẹ con hiện nay tăng thêm 4 × 2 = 8 tuổi thành bao nhiêu?',
          'Biết tổng tuổi hiện nay và tỉ số tuổi con = 1/4 tuổi mẹ (con 1 phần, mẹ 4 phần), em giải bài toán Tổng – Tỉ để tìm tuổi mẹ hiện nay!'
        ],
        solution: 'Tổng tuổi hiện nay là 37 + 8 = 45 tuổi; tuổi mẹ chiếm 4/5 tổng nên mẹ 36 tuổi.',
        methodWhy: 'Không thể kết hợp tỉ số ở hiện nay với tổng tuổi ở quá khứ; phải đưa cả hai dữ kiện về cùng một mốc thời gian hiện nay mới giải được Tổng – Tỉ.',
        steps: [
          'Phân tích đề: Tỉ số tuổi cho ở hiện nay, tổng tuổi cho ở 4 năm trước, nên ta quy đổi tổng tuổi về hiện nay.',
          'Từ 4 năm trước đến nay, cả mẹ và con đều tăng 4 tuổi, nên tổng số tuổi hiện nay của hai mẹ con là: 37 + 4 × 2 = 45 (tuổi).',
          'Hiện nay tuổi con bằng 1/4 tuổi mẹ: coi tuổi con là 1 phần thì tuổi mẹ là 4 phần. Tổng số phần bằng nhau là: 1 + 4 = 5 (phần).',
          'Giá trị 1 phần (tuổi con hiện nay) là: 45 : 5 = 9 (tuổi).',
          'Tuổi mẹ hiện nay là: 9 × 4 = 36 (tuổi).'
        ],
        finalAnswer: '36 tuổi',
        rememberTip: 'Nguyên tắc sắt đá: Muốn dùng Tổng – Tỉ, mọi dữ kiện (tổng và tỉ số) PHẢI ở cùng một thời điểm!',
        svgType: 'age_timeline',
        svgData: { val1: '4 năm trước tổng 37 · Hiện nay Con = 1/4 Mẹ', val2: 'Tuổi mẹ hiện nay: ?' }
      },
      {
        id: 186,
        level: 'Thông hiểu',
        title: 'Tìm mốc thời gian trong quá khứ',
        question: 'Hiện nay ông 65 tuổi, cháu 11 tuổi. Hỏi trước đây bao nhiêu năm tuổi ông gấp 7 lần tuổi cháu?',
        options: ['1 năm', '2 năm', '3 năm', '4 năm'],
        correctIndex: 1,
        hint: 'Hiệu số tuổi giữa ông và cháu luôn không đổi (65 - 11 = 54 tuổi). Tìm tuổi cháu lúc ông gấp 7 lần tuổi cháu rồi so với 11 tuổi.',
        hints: [
          'Tìm hiệu số tuổi giữa ông và cháu hiện nay (65 - 11). Hiệu số tuổi này ở thời điểm quá khứ cũng vẫn giữ nguyên như vậy!',
          'Lúc tuổi ông gấp 7 lần tuổi cháu: coi tuổi cháu là 1 phần thì tuổi ông là 7 phần. Hiệu số phần bằng nhau là 7 - 1 = 6 phần.',
          'Chia hiệu số tuổi cho 6 phần để tìm tuổi cháu lúc đó, rồi lấy tuổi cháu hiện nay (11 tuổi) trừ đi để biết đó là chuyện của bao nhiêu năm về trước!'
        ],
        solution: 'Hiệu tuổi 54 ứng với 7 - 1 = 6 phần → tuổi cháu lúc đó là 9 tuổi → trước đây 11 - 9 = 2 năm.',
        methodWhy: 'Dùng hiệu số tuổi bất biến để tính trực tiếp tuổi cháu ở mốc quá khứ, sau đó lấy tuổi hiện nay trừ đi tuổi quá khứ.',
        steps: [
          'Phân tích đề: Hiện nay ông 65 tuổi, cháu 11 tuổi; cần tìm mốc thời gian quá khứ khi ông gấp 7 lần tuổi cháu.',
          'Hiệu số tuổi giữa ông và cháu (không đổi theo thời gian) là: 65 - 11 = 54 (tuổi).',
          'Khi tuổi ông gấp 7 lần tuổi cháu, coi tuổi cháu là 1 phần thì tuổi ông là 7 phần. Hiệu số phần bằng nhau là: 7 - 1 = 6 (phần).',
          'Tuổi cháu tại thời điểm đó là: 54 : 6 = 9 (tuổi).',
          'Thời điểm tuổi ông gấp 7 lần tuổi cháu cách đây về trước là: 11 - 9 = 2 (năm).'
        ],
        finalAnswer: '2 năm',
        rememberTip: 'Kiểm tra nhanh: 2 năm trước ông 63 tuổi, cháu 9 tuổi, và 63 : 9 = 7 lần (chính xác!).',
        svgType: 'age_timeline',
        svgData: { val1: 'Hiện nay: Ông 65, Cháu 11', val2: 'Trước đây ? năm: Ông = 7 × Cháu' }
      },
      {
        id: 187,
        level: 'Thông hiểu',
        title: 'Tuổi bố con hiện nay',
        question: 'Ba năm trước tổng số tuổi của hai bố con là 42 tuổi. Hiện nay tuổi bố gấp 3 lần tuổi con. Tính tuổi con hiện nay.',
        options: ['10 tuổi', '11 tuổi', '12 tuổi', '14 tuổi'],
        correctIndex: 2,
        hint: 'Ba năm trước tổng là 42 tuổi thì hiện nay cả hai bố con đều thêm 3 tuổi nên tổng tăng thêm 3 × 2 = 6 tuổi.',
        hints: [
          'Tỉ số "tuổi bố gấp 3 lần tuổi con" là ở thời điểm HIỆN NAY, còn tổng 42 tuổi là ở 3 năm trước.',
          'Hãy tính tổng số tuổi của hai bố con ở thời điểm HIỆN NAY (cộng thêm 3 tuổi cho bố và 3 tuổi cho con).',
          'Ở hiện nay: coi tuổi con là 1 phần thì tuổi bố là 3 phần. Lấy tổng tuổi hiện nay chia cho tổng số phần (3 + 1 = 4 phần) để tìm tuổi con!'
        ],
        solution: 'Tổng tuổi hiện nay là 48 tuổi; con chiếm 1 phần trong 4 phần nên con 48 : 4 = 12 tuổi.',
        methodWhy: 'Đưa tổng số tuổi từ quá khứ (3 năm trước) về hiện tại để đồng bộ với tỉ số hiện nay, rồi giải bài toán Tổng – Tỉ.',
        steps: [
          'Phân tích đề: Cần đưa tổng số tuổi hai bố con từ 3 năm trước về hiện nay để dùng chung với tỉ số hiện nay.',
          'Sau 3 năm, cả bố và con đều tăng thêm 3 tuổi, nên tổng số tuổi của hai bố con hiện nay là: 42 + 3 × 2 = 48 (tuổi).',
          'Hiện nay tuổi bố gấp 3 lần tuổi con: coi tuổi con là 1 phần thì tuổi bố là 3 phần. Tổng số phần bằng nhau là: 3 + 1 = 4 (phần).',
          'Tuổi của con hiện nay là: 48 : 4 = 12 (tuổi).'
        ],
        finalAnswer: '12 tuổi',
        rememberTip: 'Khi đưa tổng số tuổi từ quá khứ về hiện tại (hoặc từ hiện tại về tương lai) của 2 người, nhớ nhân số năm chênh lệch với 2!',
        svgType: 'age_timeline',
        svgData: { val1: '3 năm trước tổng 42 · Hiện nay Bố = 3 × Con', val2: 'Tuổi con hiện nay: ?' }
      },
      {
        id: 188,
        level: 'Vận dụng',
        title: 'Ba thế hệ bà, mẹ và con',
        question: 'Tuổi bà hiện nay gấp đôi tuổi mẹ, tuổi mẹ gấp 3 lần tuổi con. Biết 5 năm trước tổng số tuổi của bà và mẹ là 80 tuổi. Hỏi hiện nay con bao nhiêu tuổi?',
        options: ['8 tuổi', '10 tuổi', '12 tuổi', '15 tuổi'],
        correctIndex: 1,
        hint: 'Tính tổng tuổi bà và mẹ hiện nay (80 + 5 × 2 = 90), sau đó coi tuổi con là 1 phần để biểu diễn số phần của tuổi mẹ và tuổi bà.',
        hints: [
          'Bước 1: Đưa tổng số tuổi của hai người (bà và mẹ) từ 5 năm trước về HIỆN NAY bằng cách cộng thêm 5 tuổi cho mỗi người (tổng cộng thêm 5 × 2 tuổi).',
          'Bước 2: Coi tuổi con hiện nay là 1 phần. Vì tuổi mẹ gấp 3 lần tuổi con nên mẹ là 3 phần; tuổi bà gấp đôi tuổi mẹ nên bà là 3 × 2 = 6 phần!',
          'Bước 3: Tổng số tuổi bà và mẹ hiện nay ứng với bao nhiêu phần của tuổi bà và tuổi mẹ (3 + 6 = 9 phần)? Chia ra để tìm giá trị 1 phần (chính là tuổi con)!'
        ],
        solution: 'Hiện nay bà + mẹ = 90 tuổi; coi con 1 phần thì mẹ 3 phần, bà 6 phần (tổng 9 phần) nên 1 phần = 10 tuổi.',
        methodWhy: 'Dùng sơ đồ đoạn thẳng quy đổi tuổi cả ba thế hệ về số phần của tuổi con giúp giải quyết mượt mà bài toán có 3 người.',
        steps: [
          'Phân tích đề: Đưa tổng tuổi của bà và mẹ từ 5 năm trước về hiện nay, rồi biểu diễn tuổi cả ba người theo số phần.',
          'Tổng số tuổi của bà và mẹ hiện nay là: 80 + 5 × 2 = 90 (tuổi).',
          'Coi tuổi con hiện nay là 1 phần thì tuổi mẹ hiện nay là 3 phần, và tuổi bà hiện nay là: 3 × 2 = 6 (phần).',
          'Tổng số phần tuổi của bà và mẹ hiện nay là: 3 + 6 = 9 (phần).',
          'Giá trị 1 phần (tuổi của con hiện nay) là: 90 : 9 = 10 (tuổi).'
        ],
        finalAnswer: '10 tuổi',
        rememberTip: 'Cẩn thận khi cộng số phần ở bước cuối: 90 tuổi là tổng tuổi CỦA BÀ VÀ MẸ (chỉ gồm phần của bà + mẹ = 9 phần), không cộng nhầm phần của con vào!',
        svgType: 'age_timeline',
        svgData: { val1: 'Bà = 2 × Mẹ, Mẹ = 3 × Con | 5 năm trước Bà+Mẹ = 80', val2: 'Tuổi con hiện nay: ?' }
      },
      {
        id: 189,
        level: 'Vận dụng',
        title: 'Hai tỉ số ở hai mốc năm khác nhau',
        question: 'Năm 2026, tuổi cô Mai gấp 4 lần tuổi bé Na. Đến năm 2034, tuổi cô Mai chỉ còn gấp 2,5 lần tuổi bé Na. Hỏi năm 2026 bé Na bao nhiêu tuổi?',
        options: ['6 tuổi', '8 tuổi', '10 tuổi', '12 tuổi'],
        correctIndex: 1,
        hint: 'Từ 2026 đến 2034 là 8 năm. So sánh hiệu số tuổi (không đổi) theo tuổi bé Na ở năm 2026 và theo tuổi bé Na ở năm 2034 để tìm tỉ số giữa hai mốc tuổi của bé Na.',
        hints: [
          'Dữ kiện duy nhất không đổi giữa năm 2026 và năm 2034 chính là HIỆU SỐ TUỔI giữa cô Mai và bé Na!',
          'Năm 2026: tuổi cô Mai gấp 4 lần tuổi bé Na, nên hiệu số tuổi bằng (4 - 1) = 3 lần tuổi bé Na năm 2026. Năm 2034: tuổi cô Mai gấp 2,5 lần tuổi bé Na, nên hiệu số tuổi bằng (2,5 - 1) = 1,5 lần tuổi bé Na năm 2034.',
          'Vì 3 lần tuổi bé Na năm 2026 bằng đúng 1,5 lần tuổi bé Na năm 2034, nên tuổi bé Na năm 2034 gấp mấy lần tuổi bé Na năm 2026? (3 : 1,5 = 2 lần). Lại biết từ năm 2026 đến năm 2034 bé Na tăng thêm đúng số năm chênh lệch (2034 - 2026) — giải Hiệu – Tỉ là xong!'
        ],
        solution: 'Hiệu tuổi không đổi bằng 3 lần tuổi Na năm 2026 và bằng 1,5 lần tuổi Na năm 2034 → tuổi Na năm 2034 gấp 2 lần tuổi Na năm 2026; hiệu 8 tuổi nên năm 2026 Na 8 tuổi.',
        methodWhy: 'Khi đề cho tỉ số tuổi ở hai mốc thời gian khác nhau mà chưa cho tuổi cụ thể, ta lấy hiệu số tuổi không đổi làm cầu nối để tìm tỉ số tuổi của cùng một người tại hai mốc năm đó.',
        steps: [
          'Phân tích đề: Hiệu số tuổi giữa cô Mai và bé Na ở năm 2026 và năm 2034 là bằng nhau.',
          'Năm 2026, tuổi cô Mai gấp 4 lần tuổi bé Na, nên hiệu số tuổi của hai cô cháu bằng: 4 - 1 = 3 (lần tuổi bé Na năm 2026).',
          'Năm 2034, tuổi cô Mai gấp 2,5 lần tuổi bé Na, nên hiệu số tuổi của hai cô cháu bằng: 2,5 - 1 = 1,5 (lần tuổi bé Na năm 2034).',
          'Vì hiệu số tuổi không đổi nên 3 lần tuổi bé Na năm 2026 bằng 1,5 lần tuổi bé Na năm 2034. Vậy tỉ số giữa tuổi bé Na năm 2034 và tuổi bé Na năm 2026 là: 3 : 1,5 = 2 (lần).',
          'Từ năm 2026 đến năm 2034 cách nhau số năm là: 2034 - 2026 = 8 (năm), tức tuổi bé Na năm 2034 hơn tuổi bé Na năm 2026 là 8 tuổi.',
          'Coi tuổi bé Na năm 2026 là 1 phần thì tuổi bé Na năm 2034 là 2 phần như thế. Vậy tuổi bé Na năm 2026 là: 8 : (2 - 1) = 8 (tuổi).'
        ],
        finalAnswer: '8 tuổi',
        rememberTip: 'Bài toán hay gặp trong đề thi HSG: Gặp hai tỉ số tuổi ở hai năm khác nhau, luôn biểu diễn HIỆU SỐ TUỔI theo tuổi người nhỏ ở cả hai mốc để tìm tỉ số tăng tuổi của người nhỏ!',
        svgType: 'age_timeline',
        svgData: { val1: '2026: Mai = 4 × Na | 2034: Mai = 2,5 × Na', val2: 'Tuổi bé Na năm 2026: ?' }
      },
      {
        id: 190,
        level: 'Vận dụng',
        title: 'Tuổi ba anh em cách đều nhau',
        question: 'Hiện nay tổng số tuổi của ba anh em là 36 tuổi. Biết rằng tuổi người anh cả gấp đôi tuổi người em út, và hiệu số tuổi giữa người anh cả với người anh hai đúng bằng hiệu số tuổi giữa người anh hai với người em út. Hỏi hiện nay người anh cả bao nhiêu tuổi?',
        options: ['12 tuổi', '14 tuổi', '16 tuổi', '18 tuổi'],
        correctIndex: 2,
        hint: 'Vì khoảng cách tuổi giữa anh cả – anh hai và anh hai – em út bằng nhau nên tuổi ba anh em tạo thành 3 số cách đều, suy ra tuổi anh hai bằng trung bình cộng tuổi của ba anh em.',
        hints: [
          'Nhìn dữ kiện "hiệu tuổi anh cả với anh hai bằng hiệu tuổi anh hai với em út": điều này có nghĩa là tuổi ba anh em là ba số CÁCH ĐỀU NHAU (ví dụ như 6, 9, 12)!',
          'Trong ba số cách đều nhau, số đứng ở chính giữa (tuổi anh hai) luôn bằng trung bình cộng của cả ba số! Vậy lấy tổng tuổi 36 chia cho 3 để tìm ngay tuổi người anh hai.',
          'Trừ đi tuổi anh hai để tìm tổng số tuổi của anh cả và em út. Biết tuổi anh cả gấp đôi tuổi em út (2 phần và 1 phần), em giải Tổng – Tỉ để tìm tuổi anh cả!'
        ],
        solution: 'Tuổi anh hai = 36 : 3 = 12 tuổi; tổng tuổi anh cả và em út = 24 tuổi; vì cả gấp đôi út nên anh cả 16 tuổi.',
        methodWhy: 'Khai thác tính chất đặc biệt của dãy 3 số cách đều: số ở giữa đúng bằng trung bình cộng của cả 3 số, giúp tìm ngay tuổi anh hai trong 1 phép chia.',
        steps: [
          'Phân tích đề: Hiệu tuổi giữa anh cả – anh hai bằng hiệu tuổi giữa anh hai – em út, nên tuổi của ba anh em là ba số cách đều nhau.',
          'Trong ba số cách đều nhau, số ở giữa đúng bằng trung bình cộng của cả ba số. Vậy tuổi của người anh hai hiện nay là: 36 : 3 = 12 (tuổi).',
          'Tổng số tuổi của người anh cả và người em út là: 36 - 12 = 24 (tuổi).',
          'Vì tuổi anh cả gấp đôi tuổi em út: coi tuổi em út là 1 phần thì tuổi anh cả là 2 phần. Tổng số phần là: 1 + 2 = 3 (phần).',
          'Tuổi của người em út là: 24 : 3 = 8 (tuổi).',
          'Tuổi của người anh cả là: 8 × 2 = 16 (tuổi).'
        ],
        finalAnswer: '16 tuổi',
        rememberTip: 'Ba số cách đều nhau (a, b, c mà b - a = c - b) luôn có số ở giữa b = (a + b + c) : 3. Một mẹo cực hay để rút gọn bài toán 3 đại lượng!',
        svgType: 'age_timeline',
        svgData: { val1: 'Tổng 3 anh em = 36 · Cả = 2 × Út', val2: 'Khoảng cách tuổi đều nhau → Anh cả: ?' }
      }
    ]
  },

  // ==================== ĐỀ 20: GIẢI MÃ CẤU TẠO SỐ (10 CÂU) ====================
  {
    id: 'set-20',
    title: 'Đề 20: Giải mã Cấu tạo số',
    badge: 'Cấu tạo số',
    description: 'Vận dụng giá trị theo hàng, lớp, sự thay đổi khi thêm chữ số hoặc dịch chuyển dấu phẩy để tìm số chưa biết.',
    color: 'from-fuchsia-500 to-rose-600',
    borderColor: 'border-fuchsia-500',
    textColor: 'text-fuchsia-700',
    questions: [
      {
        id: 191,
        level: 'Nhận biết',
        title: 'Giá trị của chữ số trong số thập phân',
        question: 'Trong số thập phân 458,273, giá trị của chữ số 7 là bao nhiêu?',
        options: ['7', '0,7', '0,07', '0,007'],
        correctIndex: 2,
        hint: 'Xác định hàng của chữ số 7 ở phần thập phân: chữ số đầu sau dấu phẩy là hàng phần mười, chữ số thứ hai là hàng phần trăm.',
        hints: [
          'Chữ số 7 nằm bên phải dấu phẩy (thuộc phần thập phân). Hãy đọc thứ tự các hàng từ dấu phẩy sang bên phải!',
          'Chữ số đầu tiên sau dấu phẩy (2) ở hàng phần mười; chữ số thứ hai sau dấu phẩy (7) đứng ở hàng phần trăm.',
          '7 phần trăm viết dưới dạng số thập phân là bao nhiêu?'
        ],
        solution: 'Chữ số 7 đứng ở hàng phần trăm nên có giá trị là 7/100 hay 0,07.',
        methodWhy: 'Phân tích cấu tạo thập phân theo từng hàng bên trái và bên phải dấu phẩy giúp xác định chính xác giá trị của mỗi chữ số.',
        steps: [
          'Phân tích cấu tạo số 458,273: Phần nguyên gồm 4 trăm, 5 chục, 8 đơn vị; phần thập phân có chữ số 2 ở hàng phần mười, chữ số 7 ở hàng phần trăm, chữ số 3 ở hàng phần nghìn.',
          'Vì chữ số 7 đứng ở hàng phần trăm nên giá trị của chữ số 7 là 7 phần trăm, tức 7/100 hay 0,07.'
        ],
        finalAnswer: '0,07',
        rememberTip: 'Thứ tự các hàng bên phải dấu phẩy: hàng phần mười (0,1), hàng phần trăm (0,01), hàng phần nghìn (0,001).',
        svgType: 'number_digits',
        svgData: { val1: 'Số thập phân: 458,273', val2: 'Giá trị của chữ số 7: ?', val3: 'Hàng phần mười · phần trăm' }
      },
      {
        id: 192,
        level: 'Nhận biết',
        title: 'Viết thêm chữ số vào bên trái số có hai chữ số',
        question: 'Khi viết thêm chữ số 3 vào bên trái một số tự nhiên có hai chữ số thì số đó tăng thêm bao nhiêu đơn vị?',
        options: ['30 đơn vị', '300 đơn vị', '303 đơn vị', '3.000 đơn vị'],
        correctIndex: 1,
        hint: 'Chữ số 3 viết ngay bên trái một số có hai chữ số sẽ đứng ở hàng trăm.',
        hints: [
          'Hãy thử lấy một số có hai chữ số làm ví dụ (chẳng hạn số 25). Viết thêm chữ số 3 vào bên trái số 25 ta được số 325.',
          'Trong số mới có ba chữ số đó, chữ số 3 đứng ở hàng nào? Hàng trăm, hàng chục hay hàng đơn vị?',
          'Hai chữ số ban đầu vẫn giữ nguyên vị trí hàng chục và hàng đơn vị, còn chữ số 3 đứng ở hàng trăm nên giá trị tăng thêm đúng bằng giá trị của 3 trăm!'
        ],
        solution: 'Chữ số 3 đứng ở hàng trăm có giá trị 300, hai chữ số cũ giữ nguyên hàng, nên số đó tăng thêm 300 đơn vị.',
        methodWhy: 'Phân tích giá trị theo hàng cho thấy viết thêm chữ số vào bên trái không làm đổi hàng của các chữ số cũ mà chỉ cộng thêm giá trị ở hàng mới.',
        steps: [
          'Phân tích cấu tạo số: Số tự nhiên ban đầu có hai chữ số nên gồm hàng chục và hàng đơn vị.',
          'Khi viết thêm chữ số 3 vào bên trái số đó, ta được số mới có ba chữ số: chữ số 3 đứng ở hàng trăm, còn hai chữ số ban đầu vẫn đứng ở hàng chục và hàng đơn vị.',
          'Vì 3 trăm có giá trị bằng 300, nên số mới bằng số ban đầu cộng thêm 300 đơn vị. Vậy số đó tăng thêm 300 đơn vị.'
        ],
        finalAnswer: '300 đơn vị',
        rememberTip: 'Viết thêm chữ số a vào bên trái số có 2 chữ số thì số mới tăng thêm a trăm (a × 100); vào bên trái số có 3 chữ số thì tăng thêm a nghìn (a × 1.000).',
        svgType: 'number_digits',
        svgData: { val1: 'Thêm chữ số 3 vào bên trái số 2 chữ số', val2: 'Số mới tăng thêm: ?', val3: 'Thêm chữ số 3 vào hàng trăm' }
      },
      {
        id: 193,
        level: 'Nhận biết',
        title: 'Viết thêm chữ số 0 vào bên phải số tự nhiên',
        question: 'Cho một số tự nhiên có hai chữ số. Nếu viết thêm chữ số 0 vào bên phải số đó thì ta được số mới gấp mấy lần số ban đầu?',
        options: ['2 lần', '5 lần', '10 lần', '100 lần'],
        correctIndex: 2,
        hint: 'Viết thêm một chữ số 0 vào bên phải một số tự nhiên chính là nhân số đó với 10.',
        hints: [
          'Hãy thử lấy ví dụ với một số có hai chữ số, chẳng hạn số 45: viết thêm chữ số 0 vào bên phải ta được 450.',
          'Quan sát các hàng: chữ số hàng chục dịch lên hàng trăm, chữ số hàng đơn vị dịch lên hàng chục, và hàng đơn vị có chữ số 0.',
          'Số mới gấp mấy lần số ban đầu?'
        ],
        solution: 'Mỗi chữ số dịch sang trái 1 hàng tức là giá trị tăng gấp 10 lần, nên số mới gấp 10 lần số ban đầu.',
        methodWhy: 'Theo quy tắc hệ thập phân, mỗi hàng bên trái có giá trị gấp 10 lần hàng liền kề bên phải.',
        steps: [
          'Phân tích cấu tạo số: Khi viết thêm chữ số 0 vào bên phải một số tự nhiên có hai chữ số, chữ số hàng chục cũ dịch lên hàng trăm, chữ số hàng đơn vị cũ dịch lên hàng chục, còn hàng đơn vị mới là 0.',
          'Mọi chữ số ban đầu đều dịch sang trái một hàng nên giá trị của số mới gấp 10 lần số ban đầu (tức số mới = số ban đầu × 10).'
        ],
        finalAnswer: '10 lần',
        rememberTip: 'Viết thêm 1 chữ số 0 vào bên phải số tự nhiên thì số đó gấp lên 10 lần; thêm 2 chữ số 0 thì gấp lên 100 lần.',
        svgType: 'number_digits',
        svgData: { val1: 'Số 2 chữ số → thêm 0 bên phải', val2: 'Số mới gấp mấy lần số đầu?', val3: 'Dịch hàng chục sang trăm' }
      },
      {
        id: 194,
        level: 'Thông hiểu',
        title: 'Thêm chữ số 4 vào bên trái được số gấp 9 lần',
        question: 'Tìm một số tự nhiên có hai chữ số, biết rằng nếu viết thêm chữ số 4 vào bên trái số đó thì được số mới gấp 9 lần số ban đầu.',
        options: ['45', '50', '54', '80'],
        correctIndex: 1,
        hint: 'Viết thêm chữ số 4 vào bên trái số có hai chữ số làm số đó tăng thêm 400 đơn vị, đồng thời số mới gấp 9 lần số ban đầu. Đưa về bài toán Hiệu – Tỉ!',
        hints: [
          'Khi viết thêm chữ số 4 vào bên trái một số có hai chữ số, chữ số 4 đứng ở hàng trăm. Do đó số mới LỚN HƠN số ban đầu đúng bao nhiêu đơn vị? (400 đơn vị!).',
          'Mặt khác, đề cho biết số mới GẤP 9 LẦN số ban đầu. Coi số ban đầu là 1 phần thì số mới là 9 phần như thế!',
          'Tìm hiệu số phần bằng nhau (9 - 1 = 8 phần) ứng với 400 đơn vị, rồi chia để tìm giá trị 1 phần (chính là số ban đầu)!'
        ],
        solution: 'Số mới hơn số ban đầu 400 đơn vị và gấp 9 lần số đầu (hiệu 8 phần), nên số ban đầu là 400 : 8 = 50.',
        methodWhy: 'Nhận ra hiệu giữa số mới và số cũ là 400 đơn vị kết hợp với tỉ số 9 lần giúp giải ngay bằng bài toán Hiệu – Tỉ rất quen thuộc ở tiểu học.',
        steps: [
          'Phân tích cấu tạo số: Số ban đầu là số tự nhiên có hai chữ số. Khi viết thêm chữ số 4 vào bên trái, chữ số 4 đứng ở hàng trăm nên số mới lớn hơn số ban đầu đúng 400 đơn vị.',
          'Theo đề bài, số mới gấp 9 lần số ban đầu: coi số ban đầu là 1 phần thì số mới là 9 phần như thế.',
          'Hiệu số phần bằng nhau là: 9 - 1 = 8 (phần), ứng với 400 đơn vị.',
          'Số tự nhiên có hai chữ số ban đầu là: 400 : 8 = 50.',
          'Kiểm tra lại: Viết thêm 4 vào bên trái số 50 được 450; 450 : 50 = 9 lần (đúng).'
        ],
        finalAnswer: '50',
        rememberTip: 'Gặp bài "viết thêm chữ số a vào bên trái được số mới gấp k lần số cũ", luôn đưa về bài toán Hiệu – Tỉ: Hiệu = giá trị chữ số a theo hàng, Tỉ số = k.',
        svgType: 'number_digits',
        svgData: { val1: 'Thêm 4 bên trái → hơn 400 và gấp 9 lần', val2: 'Số có hai chữ số ban đầu là: ?' }
      },
      {
        id: 195,
        level: 'Thông hiểu',
        title: 'Đổi chỗ hai chữ số cho nhau',
        question: 'Tìm một số tự nhiên có hai chữ số, biết tổng hai chữ số bằng 11 và nếu đổi chỗ hai chữ số cho nhau ta được số mới lớn hơn số ban đầu 27 đơn vị.',
        options: ['38', '47', '56', '74'],
        correctIndex: 1,
        hint: 'Khi đổi chỗ hai chữ số của số có hai chữ số, hiệu giữa số lớn và số bé luôn bằng 9 lần hiệu hai chữ số! Từ đó tìm hiệu hai chữ số rồi giải Tổng – Hiệu.',
        hints: [
          'Lấy một ví dụ nhỏ để kiểm chứng quy luật: 85 - 58 = 27 = 9 × (8 - 5); 52 - 25 = 27 = 9 × (5 - 2). Khi đổi chỗ hai chữ số của một số có hai chữ số, hiệu hai số luôn bằng 9 lần hiệu của hai chữ số!',
          'Vì số mới lớn hơn số ban đầu 27 đơn vị nên chữ số hàng đơn vị ban đầu lớn hơn chữ số hàng chục ban đầu là: 27 : 9 = 3.',
          'Biết tổng hai chữ số là 11 và hiệu hai chữ số là 3, em giải Tổng – Hiệu để tìm hai chữ số (chú ý chữ số hàng chục nhỏ hơn hàng đơn vị để số mới lớn hơn số đầu)!'
        ],
        solution: 'Hiệu hai chữ số là 27 : 9 = 3; tổng là 11 nên hai chữ số là 4 và 7. Vì số mới lớn hơn số đầu nên số ban đầu là 47.',
        methodWhy: 'Dựa vào cấu tạo hàng chục và hàng đơn vị: chữ số hàng đơn vị nhảy lên hàng chục tăng thêm 9 lần, chữ số hàng chục lùi xuống hàng đơn vị giảm đi 9 lần, nên hiệu hai số luôn bằng 9 lần hiệu hai chữ số.',
        steps: [
          'Phân tích cấu tạo số: Số mới lớn hơn số ban đầu nên chữ số hàng đơn vị ban đầu lớn hơn chữ số hàng chục ban đầu.',
          'Khi đổi chỗ hai chữ số, chữ số hàng đơn vị ban đầu lên hàng chục (tăng thêm 9 lần giá trị của nó), còn chữ số hàng chục ban đầu xuống hàng đơn vị (giảm đi 9 lần giá trị của nó). Do đó hiệu giữa số mới và số ban đầu đúng bằng 9 lần hiệu hai chữ số.',
          'Hiệu giữa chữ số hàng đơn vị và chữ số hàng chục ban đầu là: 27 : 9 = 3.',
          'Biết tổng hai chữ số bằng 11 và hiệu hai chữ số bằng 3, chữ số hàng đơn vị ban đầu là: (11 + 3) : 2 = 7.',
          'Chữ số hàng chục ban đầu là: 7 - 3 = 4. Vậy số ban đầu cần tìm là 47 (thử lại: 74 - 47 = 27).'
        ],
        finalAnswer: '47',
        rememberTip: 'Quy tắc vàng: Hiệu giữa một số có hai chữ số và số viết theo thứ tự ngược lại của nó luôn bằng 9 lần hiệu của hai chữ số!',
        svgType: 'number_digits',
        svgData: { val1: 'Tổng 2 chữ số = 11 | Đổi chỗ tăng 27', val2: 'Số ban đầu là: ?' }
      },
      {
        id: 196,
        level: 'Thông hiểu',
        title: 'Viết thêm chữ số 5 vào bên phải',
        question: 'Tìm một số tự nhiên có hai chữ số, biết nếu viết thêm chữ số 5 vào bên phải số đó thì số đó tăng thêm 230 đơn vị.',
        options: ['23', '25', '28', '35'],
        correctIndex: 1,
        hint: 'Viết thêm chữ số 5 vào bên phải làm phần số ban đầu dịch sang trái 1 hàng (gấp lên 10 lần) rồi cộng thêm 5 đơn vị.',
        hints: [
          'Khi viết thêm chữ số 5 vào bên phải một số có hai chữ số (ví dụ 34 thành 345), số mới gồm phần số ban đầu gấp lên 10 lần và cộng thêm 5 đơn vị ở hàng đơn vị.',
          'Coi số ban đầu là 1 phần thì số mới là 10 phần cộng thêm 5 đơn vị. Vậy số mới hơn số ban đầu mấy phần và mấy đơn vị? (9 phần và 5 đơn vị!).',
          'Phần tăng thêm đó đề bài cho là 230 đơn vị. Lấy 230 trừ đi 5 rồi chia cho 9 phần để tìm số ban đầu!'
        ],
        solution: 'Số mới gấp 10 lần số cũ cộng thêm 5, nên phần tăng thêm 230 bằng 9 lần số cũ cộng 5 → số cũ là (230 - 5) : 9 = 25.',
        methodWhy: 'Phân tích sự thay đổi hàng khi thêm chữ số vào bên phải cho thấy số mới = 10 phần + 5 đơn vị, đưa thẳng về tìm 1 phần rất dễ hiểu.',
        steps: [
          'Phân tích cấu tạo số: Khi viết thêm chữ số 5 vào bên phải một số có hai chữ số, hai chữ số ban đầu đều dịch sang trái một hàng nên gấp lên 10 lần, rồi cộng thêm 5 ở hàng đơn vị.',
          'Coi số ban đầu là 1 phần thì số mới gồm 10 phần như thế và thêm 5 đơn vị.',
          'Số mới lớn hơn số ban đầu là: 10 - 1 = 9 (phần) và thêm 5 đơn vị. Theo đề bài, phần hơn này bằng 230 đơn vị.',
          'Vậy 9 phần (tức 9 lần số ban đầu) là: 230 - 5 = 225.',
          'Số tự nhiên có hai chữ số cần tìm là: 225 : 9 = 25 (thử lại: 255 - 25 = 230).'
        ],
        finalAnswer: '25',
        rememberTip: 'Viết thêm chữ số b vào bên phải một số tự nhiên thì số mới = 10 × số cũ + b, tức là tăng thêm (9 × số cũ + b) đơn vị!',
        svgType: 'number_digits',
        svgData: { val1: 'Thêm 5 bên phải → tăng 230 đơn vị', val2: 'Số ban đầu là: ?' }
      },
      {
        id: 197,
        level: 'Thông hiểu',
        title: 'Chuyển dấu phẩy của số thập phân sang phải',
        question: 'Tìm một số thập phân A, biết rằng nếu chuyển dấu phẩy của số A sang bên phải một chữ số thì ta được số B, và tổng của hai số A và B bằng 27,5.',
        options: ['2,2', '2,5', '2,75', '5,2'],
        correctIndex: 1,
        hint: 'Khi chuyển dấu phẩy của một số thập phân sang bên phải một chữ số, số mới B gấp 10 lần số A ban đầu.',
        hints: [
          'Nhớ lại quy tắc chuyển dấu phẩy số thập phân: chuyển dấu phẩy của số A sang bên phải 1 chữ số nghĩa là số B gấp mấy lần số A?',
          'Đúng rồi, số B gấp 10 lần số A! Bây giờ hãy vẽ sơ đồ Tổng – Tỉ: coi số A là 1 phần thì số B là 10 phần bằng nhau.',
          'Tổng của số A và số B là 27,5 ứng với tổng số phần là 1 + 10 = 11 phần. Chia 27,5 cho 11 để tìm số A!'
        ],
        solution: 'Vì B gấp 10 lần A nên tổng A và B gồm 1 + 10 = 11 phần; số A là 27,5 : 11 = 2,5.',
        methodWhy: 'Dịch chuyển dấu phẩy sang phải 1 hàng tạo ra tỉ số gấp 10 lần, biến bài toán số thập phân thành bài toán Tổng – Tỉ quen thuộc.',
        steps: [
          'Phân tích đề: Khi chuyển dấu phẩy của số thập phân A sang bên phải một chữ số, ta được số B gấp 10 lần số A.',
          'Coi số A là 1 phần thì số B là 10 phần bằng nhau như thế.',
          'Tổng số phần bằng nhau ứng với tổng 27,5 là: 1 + 10 = 11 (phần).',
          'Số thập phân A cần tìm là: 27,5 : 11 = 2,5 (thử lại: 2,5 + 25 = 27,5).'
        ],
        finalAnswer: '2,5',
        rememberTip: 'Dịch dấu phẩy sang PHẢI 1, 2, 3 chữ số → số mới GẤP 10, 100, 1000 lần số cũ; dịch sang TRÁI 1, 2, 3 chữ số → số mới GIẢM 10, 100, 1000 lần.',
        svgType: 'number_digits',
        svgData: { val1: 'Chuyển dấu phẩy A sang phải 1 hàng được B | A + B = 27,5', val2: 'Số thập phân A: ?' }
      },
      {
        id: 198,
        level: 'Vận dụng',
        title: 'Xóa bỏ chữ số hàng trăm của số có ba chữ số',
        question: 'Tìm một số tự nhiên có ba chữ số, biết rằng nếu xóa bỏ chữ số hàng trăm của số đó thì ta được một số mới có hai chữ số và số ban đầu gấp 7 lần số mới đó.',
        options: ['150', '250', '350', '450'],
        correctIndex: 2,
        hint: 'Xóa bỏ chữ số hàng trăm làm số ban đầu giảm đi một số tròn trăm (từ 100 đến 900). Coi số mới là 1 phần thì số ban đầu là 7 phần, nên hiệu là 6 phần!',
        hints: [
          'Khi xóa bỏ chữ số hàng trăm của một số có ba chữ số (ví dụ 245 thành 45), số ban đầu lớn hơn số mới đúng bằng giá trị của chữ số hàng trăm (tức là một số tròn trăm: 100, 200, ..., hoặc 900).',
          'Mặt khác, số ban đầu gấp 7 lần số mới: coi số mới (có hai chữ số) là 1 phần thì số ban đầu là 7 phần. Vậy hiệu giữa số ban đầu và số mới bằng 7 - 1 = 6 phần!',
          'Điều đó có nghĩa là số tròn trăm bị xóa đi phải CHIA HẾT CHO 6 (tức vừa chia hết cho 2 vừa chia hết cho 3) và khi chia cho 6 phải ra số CÓ HAI CHỮ SỐ! Hãy thử các số tròn trăm chia hết cho 3 là 300, 600, 900 nhé!'
        ],
        solution: 'Hiệu là 6 phần và là số tròn trăm (100–900), lại cần số mới có 2 chữ số (< 100) nên hiệu chỉ có thể là 300; số mới là 300 : 6 = 50, số ban đầu là 350.',
        methodWhy: 'Dùng tính chất Hiệu – Tỉ kết hợp dấu hiệu chia hết cho 3 và điều kiện số mới chỉ có hai chữ số (< 100) giúp thử chọn nhanh gọn không cần dùng chữ biến đại số.',
        steps: [
          'Phân tích cấu tạo số: Khi xóa bỏ chữ số hàng trăm của một số có ba chữ số, phần còn lại là số có hai chữ số (nhỏ hơn 100), và hiệu giữa số ban đầu với số mới đúng bằng giá trị của hàng trăm (là một số tròn trăm từ 100 đến 900).',
          'Theo đề bài, số ban đầu gấp 7 lần số mới: coi số mới là 1 phần thì số ban đầu là 7 phần. Hiệu số phần bằng nhau là: 7 - 1 = 6 (phần).',
          'Do 6 phần bằng một số tròn trăm (chia hết cho 6 nên phải chia hết cho 3), ta chỉ có ba trường hợp cho giá trị hàng trăm là 300, 600 hoặc 900.',
          'Kiểm tra từng trường hợp: nếu hàng trăm là 600 thì số mới là 600 : 6 = 100 (có 3 chữ số, loại); nếu là 900 thì số mới là 900 : 6 = 150 (loại).',
          'Nếu hàng trăm là 300 thì số mới là: 300 : 6 = 50 (là số có hai chữ số, thỏa mãn). Vậy số ban đầu là: 300 + 50 = 350 (thử lại: 350 : 50 = 7 lần).'
        ],
        finalAnswer: '350',
        rememberTip: 'Khi xóa chữ số hàng trăm, hiệu 2 số luôn là một số tròn trăm (100 đến 900) và nhớ kiểm tra điều kiện số mới phải nhỏ hơn 100!',
        svgType: 'number_digits',
        svgData: { val1: 'Xóa chữ số hàng trăm → số đầu gấp 7 lần số mới', val2: 'Số có ba chữ số ban đầu: ?' }
      },
      {
        id: 199,
        level: 'Vận dụng',
        title: 'Viết thêm chữ số 0 vào giữa hai chữ số',
        question: 'Tìm một số tự nhiên có hai chữ số, biết rằng nếu viết thêm chữ số 0 vào giữa hai chữ số của số đó thì được số mới có ba chữ số lớn gấp 9 lần số ban đầu.',
        options: ['25', '35', '45', '54'],
        correctIndex: 2,
        hint: 'Khi viết thêm chữ số 0 vào giữa, chữ số hàng chục cũ tiến lên hàng trăm (tăng thêm 90 lần giá trị chữ số đó), còn chữ số hàng đơn vị giữ nguyên.',
        hints: [
          'Hãy phân tích sự thay đổi vị trí khi viết thêm chữ số 0 vào giữa hai chữ số (ví dụ 27 thành 207): chữ số hàng đơn vị đứng yên, còn chữ số hàng chục tiến lên hàng trăm!',
          'Chữ số hàng chục tiến lên hàng trăm nghĩa là số mới hơn số ban đầu đúng 90 lần chữ số hàng chục (ví dụ 207 - 27 = 180 = 90 × 2). Mặt khác số mới gấp 9 lần số ban đầu nên phần hơn đó bằng 9 - 1 = 8 lần số ban đầu!',
          'Suy ra 8 lần số ban đầu bằng 90 lần chữ số hàng chục (chia đôi: 4 lần số ban đầu bằng 45 lần chữ số hàng chục). Vì số ban đầu gồm 10 lần hàng chục và 1 lần hàng đơn vị, nên 4 lần hàng đơn vị bằng 5 lần hàng chục — hãy tìm cặp chữ số từ 1 đến 9 thỏa mãn!'
        ],
        solution: 'Số mới hơn số cũ 8 lần số cũ và bằng 90 lần chữ số hàng chục → 4 lần hàng đơn vị bằng 5 lần hàng chục → hàng chục là 4, hàng đơn vị là 5, số đó là 45.',
        methodWhy: 'Phân tích sự thay đổi giá trị theo hàng (hàng chục lên hàng trăm tăng 90 lần) kết hợp hiệu 8 lần số ban đầu giúp lập luận hoàn toàn bằng số học lớp 5.',
        steps: [
          'Phân tích cấu tạo số: Khi viết thêm chữ số 0 vào giữa hai chữ số của số có hai chữ số, chữ số hàng đơn vị giữ nguyên giá trị, còn chữ số hàng chục tiến lên hàng trăm (từ 10 lần lên 100 lần, tức tăng thêm 90 lần chữ số hàng chục).',
          'Do đó, hiệu giữa số mới và số ban đầu đúng bằng 90 lần chữ số hàng chục.',
          'Mặt khác, số mới gấp 9 lần số ban đầu nên hiệu giữa số mới và số ban đầu bằng: 9 - 1 = 8 (lần số ban đầu).',
          'Suy ra 8 lần số ban đầu bằng 90 lần chữ số hàng chục. Chia cả hai cho 2, ta có 4 lần số ban đầu bằng 45 lần chữ số hàng chục.',
          'Mà 1 số có hai chữ số gồm (10 lần chữ số hàng chục + chữ số hàng đơn vị), nên 4 lần số ban đầu gồm (40 lần chữ số hàng chục + 4 lần chữ số hàng đơn vị). So sánh với 45 lần chữ số hàng chục, ta suy ra: 4 lần chữ số hàng đơn vị bằng 45 - 40 = 5 (lần chữ số hàng chục).',
          'Vì chữ số hàng chục khác 0 và nhỏ hơn 10, để 5 lần chữ số hàng chục chia hết cho 4 thì chữ số hàng chục phải chia hết cho 4 (có thể là 4 hoặc 8). Nếu hàng chục là 4 thì hàng đơn vị là 5 × 4 : 4 = 5 (thỏa mãn); nếu hàng chục là 8 thì hàng đơn vị là 10 (loại). Vậy số đó là 45 (thử lại: 405 : 45 = 9).'
        ],
        finalAnswer: '45',
        rememberTip: 'Viết thêm chữ số 0 vào giữa số có 2 chữ số luôn làm số tăng thêm đúng 90 lần chữ số hàng chục!',
        svgType: 'number_digits',
        svgData: { val1: 'Thêm 0 vào giữa 2 chữ số → gấp 9 lần số đầu', val2: 'Số có hai chữ số ban đầu: ?' }
      },
      {
        id: 200,
        level: 'Vận dụng',
        title: 'Hiệu hai số thập phân và chuyển dấu phẩy sang trái',
        question: 'Hiệu của hai số thập phân bằng 18,45. Nếu chuyển dấu phẩy của số bé sang bên trái một chữ số rồi cộng với số lớn thì được tổng bằng 45,4. Tìm số bé ban đầu.',
        options: ['22,5', '24,5', '25,4', '42,95'],
        correctIndex: 1,
        hint: 'Chuyển dấu phẩy của số bé sang trái 1 chữ số nghĩa là số bé mới bằng 1/10 số bé ban đầu. Thay số lớn = số bé + 18,45 rồi quy về số phần của số bé!',
        hints: [
          'Bước 1: Chuyển dấu phẩy của số bé sang bên TRÁI 1 chữ số thì số mới bằng 1/10 (một phần mười) số bé ban đầu.',
          'Bước 2: Vì hiệu hai số là 18,45 nên số lớn bằng (số bé ban đầu + 18,45). Thay thế số lớn vào tổng 45,4: ta thấy (1/10 số bé + số bé) cộng thêm 18,45 bằng 45,4!',
          'Bước 3: Lấy 45,4 trừ đi 18,45 để tìm tổng của (số bé và 1/10 số bé). Coi số bé là 10 phần thì 1/10 số bé là 1 phần (tổng 11 phần) — tìm 1 phần rồi nhân 10 để ra số bé ban đầu!'
        ],
        solution: 'Tổng của số bé và 1/10 số bé là 45,4 - 18,45 = 26,95 (ứng với 10 + 1 = 11 phần); giá trị 1 phần là 2,45 nên số bé là 24,5.',
        methodWhy: 'Kết hợp phép thế (thay số lớn bằng số bé + 18,45) và chia tỉ số 10 phần – 1 phần của số thập phân khi dịch dấu phẩy sang trái 1 hàng.',
        steps: [
          'Phân tích đề: Số lớn hơn số bé 18,45 nên số lớn bằng (số bé + 18,45). Khi chuyển dấu phẩy của số bé sang trái 1 chữ số thì số bé mới bằng 1/10 số bé ban đầu.',
          'Theo đề bài, lấy (1/10 số bé) cộng với số lớn tức là (1/10 số bé) + (số bé + 18,45) thì được 45,4.',
          'Tổng của số bé ban đầu và 1/10 số bé ban đầu là: 45,4 - 18,45 = 26,95.',
          'Coi số bé ban đầu là 10 phần bằng nhau thì 1/10 số bé là 1 phần như thế. Tổng số phần bằng nhau là: 10 + 1 = 11 (phần).',
          'Giá trị của 1 phần (tức 1/10 số bé) là: 26,95 : 11 = 2,45.',
          'Số bé ban đầu (10 phần) là: 2,45 × 10 = 24,5 (thử lại: số lớn là 24,5 + 18,45 = 42,95; khi đó 2,45 + 42,95 = 45,4).'
        ],
        finalAnswer: '24,5',
        rememberTip: 'Khi dịch dấu phẩy sang trái 1 chữ số, hãy coi số ban đầu là 10 phần và số sau khi dịch là 1 phần để tính trực tiếp giá trị 1 phần rất nhẹ nhàng!',
        svgType: 'number_digits',
        svgData: { val1: 'Hiệu = 18,45 | Dịch dấu phẩy số bé sang trái 1 hàng', val2: 'Số bé ban đầu: ?' }
      }
    ]
  }
];
