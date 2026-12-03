import type { QuestionSet } from './conquerAdvancedSets';

export const QUESTION_SETS_PART2: QuestionSet[] = [
  // ==================== ĐỀ 11: BÍ MẬT PHÉP TÍNH NGƯỢC (10 CÂU) ====================
  {
    id: 'set-11',
    title: 'Đề 11: Bí mật Phép tính ngược',
    badge: 'Tính ngược từ cuối',
    description: 'Vận dụng phương pháp tính ngược từ cuối để giải các bài toán tìm số ban đầu và biến đổi qua nhiều bước.',
    color: 'from-cyan-500 to-blue-600',
    borderColor: 'border-cyan-500',
    textColor: 'text-cyan-700',
    questions: [
      {
        id: 101,
        level: 'Nhận biết',
        title: 'Tìm số ban đầu qua hai phép tính',
        question: 'Tìm một số biết rằng nếu lấy số đó cộng với 15, được bao nhiêu nhân với 3 thì được kết quả là 90.',
        options: ['12', '15', '25', '45'],
        correctIndex: 1,
        hint: 'Đi ngược từ kết quả cuối 90: phép tính cuối là nhân với 3 nên bước ngược lại là chia cho 3, sau đó trừ đi 15.',
        solution: 'Tính ngược từ cuối: 90 : 3 = 30; 30 - 15 = 15. Chọn đáp án 15.',
        steps: [
          'Phương pháp giải: Tính ngược từ kết quả cuối cùng, đổi phép nhân thành phép chia và phép cộng thành phép trừ.',
          'Trước khi nhân với 3, số thu được là: 90 : 3 = 30.',
          'Số ban đầu cần tìm là: 30 - 15 = 15.',
          'Kiểm tra lại: (15 + 15) × 3 = 30 × 3 = 90. Vậy chọn đáp án 15.'
        ],
        svgType: 'reverse_flow',
        svgData: { val1: '(? + 15) × 3 = 90', val2: '90 → : 3 → - 15 → ?' }
      },
      {
        id: 102,
        level: 'Nhận biết',
        title: 'Tìm số An nghĩ',
        question: 'An nghĩ ra một số. Nếu lấy số đó chia cho 4 rồi trừ đi 7 thì được kết quả là 13. Tìm số An đã nghĩ.',
        options: ['24', '52', '80', '96'],
        correctIndex: 2,
        hint: 'Thực hiện ngược lại từ số 13: cộng thêm 7 trước, rồi lấy kết quả nhân với 4.',
        solution: 'Số trước khi trừ 7 là 20; số An đã nghĩ là 20 × 4 = 80.',
        steps: [
          'Phương pháp giải: Làm ngược lại các phép tính từ cuối về đầu.',
          'Số có được trước khi trừ đi 7 là: 13 + 7 = 20.',
          'Số An đã nghĩ là: 20 × 4 = 80.',
          'Kiểm tra lại: 80 : 4 - 7 = 20 - 7 = 13. Vậy chọn đáp án 80.'
        ],
        svgType: 'reverse_flow',
        svgData: { val1: '(? : 4) - 7 = 13', val2: '13 → + 7 → × 4 → ?' }
      },
      {
        id: 103,
        level: 'Nhận biết',
        title: 'Phép tính ngược với số thập phân',
        question: 'Một số thập phân sau khi nhân với 2,5 rồi cộng thêm 4,8 thì được kết quả bằng 19,8. Số thập phân ban đầu là bao nhiêu?',
        options: ['5,2', '6', '6,4', '7,5'],
        correctIndex: 1,
        hint: 'Lấy 19,8 trừ đi 4,8 trước để tìm tích, sau đó chia cho 2,5.',
        solution: 'Tích tìm được là 15; số thập phân ban đầu là 15 : 2,5 = 6.',
        steps: [
          'Phương pháp giải: Tính ngược từ kết quả cuối 19,8.',
          'Trước khi cộng thêm 4,8, kết quả là: 19,8 - 4,8 = 15.',
          'Số thập phân ban đầu là: 15 : 2,5 = 6.',
          'Kiểm tra lại: 6 × 2,5 + 4,8 = 15 + 4,8 = 19,8. Vậy chọn đáp án 6.'
        ],
        svgType: 'reverse_flow',
        svgData: { val1: '? × 2,5 + 4,8 = 19,8', val2: '19,8 → - 4,8 → : 2,5 → ?' }
      },
      {
        id: 104,
        level: 'Thông hiểu',
        title: 'Số gạo trong cửa hàng',
        question: 'Một cửa hàng có một số ki-lô-gam gạo. Buổi sáng bán được 1/2 số gạo, buổi chiều bán thêm 35 kg nữa thì còn lại 45 kg gạo. Hỏi lúc đầu cửa hàng có bao nhiêu ki-lô-gam gạo?',
        options: ['115 kg', '150 kg', '160 kg', '190 kg'],
        correctIndex: 2,
        hint: 'Tính số gạo còn lại trước khi bán buổi chiều (45 + 35), số gạo đó đúng bằng một nửa số gạo lúc đầu.',
        solution: 'Trước buổi chiều còn 80 kg, nên lúc đầu cửa hàng có 80 × 2 = 160 kg gạo.',
        steps: [
          'Phương pháp giải: Tính ngược từ lượng gạo còn lại cuối ngày.',
          'Số gạo còn lại sau buổi sáng (trước khi bán 35 kg buổi chiều) là: 45 + 35 = 80 (kg).',
          'Vì buổi sáng bán 1/2 số gạo ban đầu nên 80 kg tương ứng với 1 - 1/2 = 1/2 số gạo ban đầu.',
          'Lúc đầu cửa hàng có số ki-lô-gam gạo là: 80 × 2 = 160 (kg). Chọn đáp án 160 kg.'
        ],
        svgType: 'reverse_flow',
        svgData: { val1: 'Bán 1/2 → bán 35 kg → còn 45 kg', val2: 'Tìm số gạo lúc đầu (? kg)' }
      },
      {
        id: 105,
        level: 'Thông hiểu',
        title: 'Túi bi của bạn Minh',
        question: 'Bạn Minh có một số viên bi. Minh cho Bình 1/3 số bi của mình, sau đó Minh mua thêm 8 viên bi nữa thì Minh có tất cả 32 viên bi. Hỏi ban đầu Minh có bao nhiêu viên bi?',
        options: ['28 viên bi', '32 viên bi', '36 viên bi', '40 viên bi'],
        correctIndex: 2,
        hint: 'Trước khi mua thêm 8 viên, Minh có 24 viên. Số bi này chiếm 2/3 số bi ban đầu.',
        solution: 'Trước khi mua thêm còn 24 viên, ứng với 2/3 số bi ban đầu, nên ban đầu Minh có 36 viên bi.',
        steps: [
          'Phương pháp giải: Tính ngược từ 32 viên bi lúc sau.',
          'Số bi của Minh trước khi mua thêm 8 viên là: 32 - 8 = 24 (viên bi).',
          'Sau khi cho Bình 1/3 số bi, số bi còn lại chiếm: 1 - 1/3 = 2/3 (số bi ban đầu).',
          'Số bi ban đầu của Minh là: 24 : 2 × 3 = 36 (viên bi). Chọn đáp án 36 viên bi.'
        ],
        svgType: 'reverse_flow',
        svgData: { val1: 'Cho 1/3 → thêm 8 viên → 32 viên', val2: '24 viên ứng với 2/3 lúc đầu' }
      },
      {
        id: 106,
        level: 'Thông hiểu',
        title: 'Người bán trứng ở chợ',
        question: 'Một người mang một rổ trứng đi bán. Lần thứ nhất bán được 1/2 số trứng và 2 quả. Lần thứ hai bán được 1/2 số trứng còn lại và 2 quả thì trong rổ còn lại đúng 10 quả trứng. Hỏi lúc đầu trong rổ có bao nhiêu quả trứng?',
        options: ['48 quả', '50 quả', '52 quả', '56 quả'],
        correctIndex: 2,
        hint: 'Tính số trứng còn lại sau lần thứ nhất bằng cách lấy (10 + 2) × 2, rồi làm tương tự thêm một bước nữa.',
        solution: 'Sau lần 1 còn (10 + 2) × 2 = 24 quả; lúc đầu có (24 + 2) × 2 = 52 quả trứng.',
        steps: [
          'Phương pháp giải: Tính ngược qua hai lần bán theo sơ đồ phân số.',
          'Ở lần bán thứ hai, sau khi bán 1/2 số trứng còn lại thì còn 10 + 2 = 12 (quả).',
          'Vậy số trứng còn lại ngay sau lần bán thứ nhất là: 12 × 2 = 24 (quả).',
          'Ở lần bán thứ nhất, một nửa số trứng ban đầu là: 24 + 2 = 26 (quả).',
          'Số trứng lúc đầu trong rổ là: 26 × 2 = 52 (quả). Chọn đáp án 52 quả.'
        ],
        svgType: 'reverse_flow',
        svgData: { val1: 'Lần 1: 1/2 và 2 quả | Lần 2: 1/2 còn lại và 2 quả', val2: 'Cuối cùng còn 10 quả → Ban đầu: ?' }
      },
      {
        id: 107,
        level: 'Thông hiểu',
        title: 'Chuỗi bốn bước tính với số thập phân',
        question: 'Khi chia một số thập phân cho 0,5 rồi cộng với 12,4, sau đó nhân tổng tìm được với 2 thì được kết quả bằng 60,8. Tìm số thập phân ban đầu.',
        options: ['4,5', '9', '18', '36'],
        correctIndex: 1,
        hint: 'Đi ngược từ 60,8: chia cho 2, trừ đi 12,4, rồi nhân với 0,5.',
        solution: '60,8 : 2 = 30,4; 30,4 - 12,4 = 18; số ban đầu là 18 × 0,5 = 9.',
        steps: [
          'Phương pháp giải: Đảo ngược thứ tự từng phép toán từ kết quả cuối 60,8.',
          'Tổng trước khi nhân với 2 là: 60,8 : 2 = 30,4.',
          'Thương trước khi cộng thêm 12,4 là: 30,4 - 12,4 = 18.',
          'Số thập phân ban đầu là: 18 × 0,5 = 9. Chọn đáp án 9.'
        ],
        svgType: 'reverse_flow',
        svgData: { val1: '(? : 0,5 + 12,4) × 2 = 60,8', val2: '60,8 → : 2 → - 12,4 → × 0,5' }
      },
      {
        id: 108,
        level: 'Vận dụng',
        title: 'Chuyển thóc giữa ba kho',
        question: 'Ba kho thóc A, B, C chứa tổng cộng 180 tấn thóc. Nếu chuyển 12 tấn thóc từ kho A sang kho B, rồi chuyển 15 tấn thóc từ kho B sang kho C thì số thóc ở ba kho bằng nhau. Hỏi lúc đầu kho B có bao nhiêu tấn thóc?',
        options: ['45 tấn', '57 tấn', '63 tấn', '72 tấn'],
        correctIndex: 2,
        hint: 'Tổng số thóc của cả ba kho không thay đổi nên sau khi chuyển, mỗi kho có 180 : 3 = 60 tấn. Hãy tính ngược lại riêng cho kho B.',
        solution: 'Sau khi chuyển mỗi kho có 60 tấn. Trước khi chuyển sang C, kho B có 75 tấn; lúc đầu kho B có 63 tấn.',
        steps: [
          'Phương pháp giải: Sử dụng tính chất tổng không đổi rồi tính ngược từ trạng thái bằng nhau cuối cùng.',
          'Vì chỉ chuyển thóc giữa các kho nên tổng số thóc vẫn là 180 tấn. Sau khi chuyển, mỗi kho có: 180 : 3 = 60 (tấn).',
          'Trước khi chuyển 15 tấn sang kho C, kho B có: 60 + 15 = 75 (tấn).',
          'Trước khi nhận 12 tấn từ kho A (tức là lúc đầu), kho B có: 75 - 12 = 63 (tấn). Chọn đáp án 63 tấn.'
        ],
        svgType: 'reverse_flow',
        svgData: { val1: 'Tổng 3 kho = 180 tấn → cuối cùng mỗi kho 60 tấn', val2: 'Kho B lúc đầu: ?' }
      },
      {
        id: 109,
        level: 'Vận dụng',
        title: 'Lượng nước trong bể chứa',
        question: 'Một bể đang chứa một lượng nước. Ngày thứ nhất dùng hết 2/5 lượng nước trong bể. Ngày thứ hai dùng hết 1/3 lượng nước còn lại sau ngày thứ nhất, sau đó bơm thêm 120 lít nước thì trong bể có tất cả 480 lít nước. Hỏi lúc đầu trong bể có bao nhiêu lít nước?',
        options: ['750 lít', '800 lít', '900 lít', '1.080 lít'],
        correctIndex: 2,
        hint: 'Bắt đầu từ 480 lít: trừ đi 120 lít mới bơm thêm, lượng còn lại ứng với 2/3 lượng nước sau ngày 1.',
        solution: 'Sau ngày 2 còn 360 lít; sau ngày 1 còn 540 lít (ứng với 3/5 lượng nước đầu); lúc đầu có 900 lít.',
        steps: [
          'Phương pháp giải: Tính ngược từng ngày dựa trên phân số phần còn lại.',
          'Lượng nước trong bể trước khi bơm thêm 120 lít là: 480 - 120 = 360 (lít).',
          '360 lít ứng với 1 - 1/3 = 2/3 lượng nước còn lại sau ngày thứ nhất. Vậy sau ngày thứ nhất bể còn: 360 : 2 × 3 = 540 (lít).',
          '540 lít ứng với 1 - 2/5 = 3/5 lượng nước lúc đầu. Vậy lúc đầu bể có: 540 : 3 × 5 = 900 (lít). Chọn đáp án 900 lít.'
        ],
        svgType: 'reverse_flow',
        svgData: { val1: 'Dùng 2/5 → dùng 1/3 còn lại → +120 lít = 480 lít', val2: 'Tìm lượng nước ban đầu (? lít)' }
      },
      {
        id: 110,
        level: 'Vận dụng',
        title: 'Trò chơi tặng sao giấy',
        question: 'Ba bạn Lan, Hoa, Mai cùng gấp sao giấy. Đầu tiên Lan cho Hoa một số ngôi sao đúng bằng số ngôi sao Hoa đang có. Tiếp theo Hoa cho Mai một số ngôi sao đúng bằng số ngôi sao Mai đang có. Cuối cùng Mai lại cho Lan một số ngôi sao đúng bằng số ngôi sao Lan còn lại lúc đó. Sau cả ba lần cho nhận, mỗi bạn đều có đúng 24 ngôi sao. Hỏi lúc đầu Lan có bao nhiêu ngôi sao?',
        options: ['18 ngôi sao', '21 ngôi sao', '33 ngôi sao', '36 ngôi sao'],
        correctIndex: 2,
        hint: 'Mỗi lần nhận thêm số sao bằng đúng số mình đang có nghĩa là số sao của bạn đó được gấp đôi. Hãy lập bảng ngược từng bước từ (24, 24, 24).',
        solution: 'Lần lượt đảo ngược 3 bước: (12, 24, 36) → (12, 42, 18) → (33, 21, 18). Vậy lúc đầu Lan có 33 ngôi sao.',
        steps: [
          'Phương pháp giải: Lập bảng tính ngược từ trạng thái cuối (Lan: 24, Hoa: 24, Mai: 24).',
          'Trước lần 3 (Mai cho Lan gấp đôi số Lan đang có): Lan có 24 : 2 = 12; Mai có 24 + 12 = 36; Hoa vẫn 24.',
          'Trước lần 2 (Hoa cho Mai gấp đôi số Mai đang có): Mai có 36 : 2 = 18; Hoa có 24 + 18 = 42; Lan vẫn 12.',
          'Trước lần 1 (Lan cho Hoa gấp đôi số Hoa đang có): Hoa có 42 : 2 = 21; Lan có 12 + 21 = 33; Mai vẫn 18.',
          'Vậy lúc đầu Lan có 33 ngôi sao. Chọn đáp án 33 ngôi sao.'
        ],
        svgType: 'reverse_flow',
        svgData: { val1: 'Cuối cùng: Lan 24, Hoa 24, Mai 24', val2: 'Ngược 3 bước cho nhận → Lan lúc đầu: ?' }
      }
    ]
  },

  // ==================== ĐỀ 12: THÁM TỬ GIẢ THIẾT TẠM (10 CÂU) ====================
  {
    id: 'set-12',
    title: 'Đề 12: Thám tử Giả thiết tạm',
    badge: 'Giả thiết tạm',
    description: 'Làm chủ nghệ thuật đặt giả thiết tạm, tính phần chênh lệch và tìm nhanh hai đại lượng chưa biết.',
    color: 'from-amber-500 to-orange-600',
    borderColor: 'border-amber-500',
    textColor: 'text-amber-700',
    questions: [
      {
        id: 111,
        level: 'Nhận biết',
        title: 'Bài toán cổ gà và thỏ',
        question: 'Vừa gà vừa thỏ có tất cả 20 con. Đếm tất cả có 54 cái chân. Biết mỗi con gà có 2 chân, mỗi con thỏ có 4 chân. Hỏi có bao nhiêu con thỏ?',
        options: ['6 con', '7 con', '8 con', '13 con'],
        correctIndex: 1,
        hint: 'Giả sử cả 20 con đều là gà (2 chân) thì tổng số chân là 40. Lấy số chân bị thiếu chia cho hiệu số chân của mỗi con thỏ và gà.',
        solution: 'Giả sử đều là gà có 40 chân, hụt 14 chân. Số thỏ là 14 : (4 - 2) = 7 con.',
        steps: [
          'Phương pháp giải: Giả sử cả 20 con đều là gà.',
          'Tổng số chân khi đó là: 20 × 2 = 40 (chân).',
          'Số chân bị hụt so với thực tế là: 54 - 40 = 14 (chân).',
          'Mỗi con thỏ nhiều hơn mỗi con gà số chân là: 4 - 2 = 2 (chân).',
          'Số con thỏ là: 14 : 2 = 7 (con). Chọn đáp án 7 con.'
        ],
        svgType: 'assumption_balance',
        svgData: { val1: '20 con · Tổng 54 chân', val2: 'Tìm số con thỏ (? con)', val3: 'Giả sử 20 con đều là gà (40 chân)' }
      },
      {
        id: 112,
        level: 'Nhận biết',
        title: 'Bãi giữ xe ô tô và xe máy',
        question: 'Một bãi giữ xe có tất cả 15 chiếc gồm xe máy (2 bánh) và ô tô (4 bánh). Người ta đếm được tất cả có 44 bánh xe. Hỏi trong bãi có bao nhiêu chiếc ô tô?',
        options: ['6 chiếc', '7 chiếc', '8 chiếc', '9 chiếc'],
        correctIndex: 1,
        hint: 'Giả sử cả 15 chiếc đều là xe máy thì chỉ có 30 bánh. Tính số bánh chênh lệch để suy ra số ô tô.',
        solution: 'Chênh lệch số bánh là 44 - 30 = 14 bánh; số ô tô là 14 : (4 - 2) = 7 chiếc.',
        steps: [
          'Phương pháp giải: Đặt giả thiết tạm cả 15 chiếc xe đều là xe máy.',
          'Khi đó tổng số bánh xe là: 15 × 2 = 30 (bánh).',
          'Số bánh xe thực tế nhiều hơn giả thiết là: 44 - 30 = 14 (bánh).',
          'Mỗi chiếc ô tô hơn một chiếc xe máy là: 4 - 2 = 2 (bánh).',
          'Số chiếc ô tô trong bãi là: 14 : 2 = 7 (chiếc). Chọn đáp án 7 chiếc.'
        ],
        svgType: 'assumption_balance',
        svgData: { val1: '15 xe · Tổng 44 bánh', val2: 'Số ô tô 4 bánh: ?', val3: 'Giả sử tất cả là xe máy (30 bánh)' }
      },
      {
        id: 113,
        level: 'Nhận biết',
        title: 'Hai loại mệnh giá tiền',
        question: 'Có 12 tờ tiền gồm hai loại mệnh giá 10.000 đồng và 20.000 đồng. Tổng số tiền là 190.000 đồng. Hỏi có bao nhiêu tờ tiền loại 20.000 đồng?',
        options: ['5 tờ', '6 tờ', '7 tờ', '8 tờ'],
        correctIndex: 2,
        hint: 'Giả sử cả 12 tờ đều là loại 10.000 đồng thì chỉ được 120.000 đồng.',
        solution: 'Số tiền thiếu là 70.000 đồng, chia cho hiệu 10.000 đồng được 7 tờ loại 20.000 đồng.',
        steps: [
          'Phương pháp giải: Giả sử cả 12 tờ tiền đều là loại 10.000 đồng.',
          'Tổng số tiền khi đó là: 12 × 10.000 = 120.000 (đồng).',
          'Số tiền bị thiếu so với thực tế là: 190.000 - 120.000 = 70.000 (đồng).',
          'Mỗi tờ 20.000 đồng hơn mỗi tờ 10.000 đồng là: 20.000 - 10.000 = 10.000 (đồng).',
          'Số tờ tiền loại 20.000 đồng là: 70.000 : 10.000 = 7 (tờ). Chọn đáp án 7 tờ.'
        ],
        svgType: 'assumption_balance',
        svgData: { val1: '12 tờ · Tổng 190.000 đồng', val2: 'Số tờ 20.000 đồng: ?', val3: 'Giả sử tất cả là tờ 10.000 đồng' }
      },
      {
        id: 114,
        level: 'Thông hiểu',
        title: 'Đội văn nghệ đồng diễn cờ',
        question: 'Một đội văn nghệ có 30 bạn tham gia đồng diễn. Mỗi bạn nam cầm 3 lá cờ, mỗi bạn nữ cầm 2 lá cờ. Tổng số lá cờ tất cả các bạn cầm là 72 lá cờ. Hỏi đội văn nghệ có bao nhiêu bạn nữ?',
        options: ['12 bạn', '15 bạn', '18 bạn', '20 bạn'],
        correctIndex: 2,
        hint: 'Để tìm trực tiếp số bạn nữ, hãy giả sử cả 30 bạn đều là bạn nam (cầm 3 lá cờ mỗi bạn).',
        solution: 'Giả sử toàn là nam có 90 lá cờ, dư 18 lá. Số bạn nữ là 18 : (3 - 2) = 18 bạn.',
        steps: [
          'Phương pháp giải: Giả sử cả 30 bạn đều là bạn nam.',
          'Tổng số lá cờ khi đó là: 30 × 3 = 90 (lá cờ).',
          'Số lá cờ dư ra so với thực tế là: 90 - 72 = 18 (lá cờ).',
          'Mỗi lần thay 1 bạn nam bằng 1 bạn nữ thì số lá cờ giảm đi: 3 - 2 = 1 (lá cờ).',
          'Số bạn nữ trong đội văn nghệ là: 18 : 1 = 18 (bạn). Chọn đáp án 18 bạn.'
        ],
        svgType: 'assumption_balance',
        svgData: { val1: '30 bạn · Tổng 72 lá cờ', val2: 'Tìm số bạn nữ (? bạn)', val3: 'Giả sử 30 bạn đều là nam (90 lá cờ)' }
      },
      {
        id: 115,
        level: 'Thông hiểu',
        title: 'Thuyền lớn và thuyền nhỏ qua sông',
        question: 'Một đoàn gồm 44 học sinh đi tham quan bằng 9 chiếc thuyền gồm thuyền lớn chở 6 bạn và thuyền nhỏ chở 4 bạn (thuyền nào cũng chở vừa đủ số bạn). Hỏi đoàn đó cần bao nhiêu chiếc thuyền lớn?',
        options: ['3 chiếc', '4 chiếc', '5 chiếc', '6 chiếc'],
        correctIndex: 1,
        hint: 'Giả sử cả 9 chiếc đều là thuyền nhỏ (4 bạn) thì chở được 36 bạn.',
        solution: 'Chênh lệch 44 - 36 = 8 bạn; số thuyền lớn là 8 : (6 - 4) = 4 chiếc.',
        steps: [
          'Phương pháp giải: Giả sử cả 9 chiếc thuyền đều là thuyền nhỏ.',
          'Tổng số học sinh chở được là: 9 × 4 = 36 (bạn).',
          'Số học sinh còn thiếu là: 44 - 36 = 8 (bạn).',
          'Mỗi chiếc thuyền lớn chở nhiều hơn mỗi chiếc thuyền nhỏ là: 6 - 4 = 2 (bạn).',
          'Số chiếc thuyền lớn là: 8 : 2 = 4 (chiếc). Chọn đáp án 4 chiếc.'
        ],
        svgType: 'assumption_balance',
        svgData: { val1: '9 thuyền · 44 học sinh', val2: 'Số thuyền lớn (6 bạn): ?', val3: 'Giả sử 9 thuyền nhỏ (36 bạn)' }
      },
      {
        id: 116,
        level: 'Thông hiểu',
        title: 'Mua hộp bút phần thưởng',
        question: 'Lớp 5A mua 25 hộp bút làm phần thưởng gồm hộp loại A giá 32.000 đồng một hộp và hộp loại B giá 24.000 đồng một hộp. Tổng số tiền phải trả là 696.000 đồng. Hỏi lớp 5A đã mua bao nhiêu hộp bút loại A?',
        options: ['10 hộp', '12 hộp', '13 hộp', '15 hộp'],
        correctIndex: 1,
        hint: 'Giả sử cả 25 hộp đều là loại B giá 24.000 đồng để tìm số tiền chênh lệch.',
        solution: 'Giả sử 25 hộp loại B hết 600.000 đồng, thiếu 96.000 đồng; số hộp A là 96.000 : 8.000 = 12 hộp.',
        steps: [
          'Phương pháp giải: Giả sử cả 25 hộp bút đều là loại B (24.000 đồng/hộp).',
          'Tổng số tiền phải trả khi đó là: 25 × 24.000 = 600.000 (đồng).',
          'Số tiền thiếu so với thực tế là: 696.000 - 600.000 = 96.000 (đồng).',
          'Mỗi hộp loại A đắt hơn mỗi hộp loại B là: 32.000 - 24.000 = 8.000 (đồng).',
          'Số hộp bút loại A lớp 5A đã mua là: 96.000 : 8.000 = 12 (hộp). Chọn đáp án 12 hộp.'
        ],
        svgType: 'assumption_balance',
        svgData: { val1: '25 hộp · Tổng 696.000 đồng', val2: 'Số hộp loại A (32.000 đ): ?', val3: 'Giả sử cả 25 hộp đều loại B (24.000 đ)' }
      },
      {
        id: 117,
        level: 'Thông hiểu',
        title: 'Chấm điểm bài thi trắc nghiệm',
        question: 'Một bài kiểm tra trắc nghiệm gồm 20 câu hỏi. Mỗi câu trả lời đúng được cộng 5 điểm, mỗi câu trả lời sai bị trừ 2 điểm (không có câu bỏ trống). Bạn Nam làm hết cả 20 câu và đạt 72 điểm. Hỏi Nam đã trả lời đúng bao nhiêu câu?',
        options: ['14 câu', '15 câu', '16 câu', '18 câu'],
        correctIndex: 2,
        hint: 'Chú ý: mỗi câu trả lời sai so với câu trả lời đúng bị mất 5 + 2 = 7 điểm (vừa mất 5 điểm cộng, vừa bị trừ thêm 2 điểm).',
        solution: 'Giả sử đúng 20 câu được 100 điểm, hụt 28 điểm. Số câu sai là 28 : 7 = 4 câu, nên số câu đúng là 16 câu.',
        steps: [
          'Phương pháp giải: Giả sử Nam trả lời đúng cả 20 câu.',
          'Tổng số điểm tối đa khi đó là: 20 × 5 = 100 (điểm).',
          'Số điểm bị hụt so với điểm tối đa là: 100 - 72 = 28 (điểm).',
          'Mỗi câu làm sai so với câu làm đúng làm giảm đi: 5 + 2 = 7 (điểm).',
          'Số câu Nam trả lời sai là: 28 : 7 = 4 (câu). Số câu đúng là: 20 - 4 = 16 (câu). Chọn đáp án 16 câu.'
        ],
        svgType: 'assumption_balance',
        svgData: { val1: '20 câu (+5 đúng, -2 sai) · Đạt 72 đ', val2: 'Số câu trả lời đúng: ?', val3: 'Giả sử đúng cả 20 câu (100 điểm)' }
      },
      {
        id: 118,
        level: 'Vận dụng',
        title: 'Xưởng gốm giao hàng',
        question: 'Một xưởng gốm nhận giao 80 chiếc bình cho cửa hàng. Nếu giao nguyên vẹn mỗi chiếc được trả công 15.000 đồng, nhưng cứ làm vỡ 1 chiếc thì không được tiền công mà còn phải đền 25.000 đồng. Sau khi giao hàng, xưởng nhận được tất cả 1.040.000 đồng. Hỏi xưởng đã làm vỡ bao nhiêu chiếc bình?',
        options: ['3 chiếc', '4 chiếc', '5 chiếc', '6 chiếc'],
        correctIndex: 1,
        hint: 'Mỗi chiếc bình bị vỡ làm xưởng hụt mất 15.000 + 25.000 = 40.000 đồng so với chiếc giao nguyên vẹn.',
        solution: 'Giả sử nguyên vẹn 80 chiếc được 1.200.000 đồng, hụt 160.000 đồng. Số bình vỡ là 160.000 : 40.000 = 4 chiếc.',
        steps: [
          'Phương pháp giải: Giả sử cả 80 chiếc bình đều được giao nguyên vẹn.',
          'Số tiền công nhận được khi đó là: 80 × 15.000 = 1.200.000 (đồng).',
          'Số tiền bị hụt so với thực nhận là: 1.200.000 - 1.040.000 = 160.000 (đồng).',
          'Mỗi chiếc bình bị vỡ làm mất đi: 15.000 + 25.000 = 40.000 (đồng).',
          'Số bình đã làm vỡ là: 160.000 : 40.000 = 4 (chiếc). Chọn đáp án 4 chiếc.'
        ],
        svgType: 'assumption_balance',
        svgData: { val1: '80 chiếc · Thực nhận 1.040.000 đ', val2: 'Số bình bị vỡ: ?', val3: 'Mỗi chiếc vỡ hụt 40.000 đồng' }
      },
      {
        id: 119,
        level: 'Vận dụng',
        title: 'Ba loại con vật với dữ kiện ghép cặp',
        question: 'Trong một khu sinh thái nhỏ có 35 con vật gồm gà, thỏ và cua đồng (biết gà có 2 chân, thỏ có 4 chân, cua đồng có 10 chân; số gà bằng số thỏ). Tổng số chân đếm được của cả 35 con vật là 168 chân. Hỏi có bao nhiêu con cua đồng?',
        options: ['8 con', '9 con', '10 con', '12 con'],
        correctIndex: 1,
        hint: 'Vì số gà bằng số thỏ nên cứ 1 cặp (1 gà + 1 thỏ) có 6 chân, tức trung bình mỗi con trong cặp có 3 chân.',
        solution: 'Giả sử 35 con đều thuộc nhóm gà-thỏ (TB 3 chân/con) được 105 chân, thiếu 63 chân. Số cua đồng là 63 : (10 - 3) = 9 con.',
        steps: [
          'Phương pháp giải: Gộp 1 gà và 1 thỏ thành nhóm có trung bình (2 + 4) : 2 = 3 chân/con, rồi đặt giả thiết tạm.',
          'Giả sử tất cả 35 con đều có trung bình 3 chân/con (thuộc nhóm gà và thỏ) thì tổng số chân là: 35 × 3 = 105 (chân).',
          'Số chân thiếu so với thực tế là: 168 - 105 = 63 (chân).',
          'Mỗi con cua đồng có số chân nhiều hơn mức trung bình 3 chân là: 10 - 3 = 7 (chân).',
          'Số con cua đồng là: 63 : 7 = 9 (con). Chọn đáp án 9 con.'
        ],
        svgType: 'assumption_balance',
        svgData: { val1: '35 con · 168 chân (gà = thỏ)', val2: 'Số cua đồng (10 chân): ?', val3: 'TB nhóm gà & thỏ = 3 chân/con' }
      },
      {
        id: 120,
        level: 'Vận dụng',
        title: 'Xe tải chở ba loại bao nông sản',
        question: 'Một xe tải chở 42 bao nông sản gồm: bao gạo tẻ nặng 50 kg mỗi bao, bao gạo nếp nặng 35 kg mỗi bao và bao đỗ xanh nặng 25 kg mỗi bao. Biết số bao gạo nếp bằng số bao đỗ xanh và tổng khối lượng hàng trên xe là 1.620 kg. Hỏi trên xe có bao nhiêu bao gạo tẻ?',
        options: ['15 bao', '16 bao', '18 bao', '20 bao'],
        correctIndex: 2,
        hint: 'Do số bao gạo nếp bằng số bao đỗ xanh nên trung bình mỗi bao trong hai loại này nặng (35 + 25) : 2 = 30 kg.',
        solution: 'Giả sử cả 42 bao nặng 30 kg/bao được 1.260 kg, thiếu 360 kg. Số bao gạo tẻ là 360 : (50 - 30) = 18 bao.',
        steps: [
          'Phương pháp giải: Tính khối lượng trung bình của cặp gạo nếp – đỗ xanh rồi giả sử toàn bộ 42 bao thuộc nhóm đó.',
          'Vì số bao gạo nếp bằng số bao đỗ xanh nên trung bình mỗi bao thuộc hai loại này nặng: (35 + 25) : 2 = 30 (kg).',
          'Giả sử cả 42 bao đều nặng 30 kg/bao thì tổng khối lượng là: 42 × 30 = 1.260 (kg).',
          'Khối lượng thiếu so với thực tế là: 1.620 - 1.260 = 360 (kg).',
          'Mỗi bao gạo tẻ nặng hơn mức 30 kg là: 50 - 30 = 20 (kg). Vậy số bao gạo tẻ là: 360 : 20 = 18 (bao). Chọn đáp án 18 bao.'
        ],
        svgType: 'assumption_balance',
        svgData: { val1: '42 bao · Tổng 1.620 kg (nếp = đỗ)', val2: 'Số bao gạo tẻ (50 kg): ?', val3: 'TB (nếp + đỗ) = 30 kg/bao' }
      }
    ]
  },

  // ==================== ĐỀ 13: CHUYÊN GIA RÚT VỀ ĐƠN VỊ (10 CÂU) ====================
  {
    id: 'set-13',
    title: 'Đề 13: Chuyên gia Rút về đơn vị',
    badge: 'Rút về đơn vị',
    description: 'Áp dụng phương pháp rút về một đơn vị cho cả bài toán tỉ lệ thuận, tỉ lệ nghịch và bài toán nhiều bước.',
    color: 'from-emerald-500 to-teal-600',
    borderColor: 'border-emerald-500',
    textColor: 'text-emerald-700',
    questions: [
      {
        id: 121,
        level: 'Nhận biết',
        title: 'Mua vở học tập',
        question: 'Mua 4 quyển vở cùng loại hết 36.000 đồng. Hỏi mua 7 quyển vở như thế hết bao nhiêu tiền?',
        options: ['54.000 đồng', '63.000 đồng', '64.000 đồng', '72.000 đồng'],
        correctIndex: 1,
        hint: 'Tìm giá tiền của 1 quyển vở bằng phép chia, sau đó nhân với 7.',
        solution: '1 quyển vở giá 9.000 đồng, nên 7 quyển vở có giá 9.000 × 7 = 63.000 đồng.',
        steps: [
          'Phương pháp giải: Rút về giá tiền của 1 quyển vở.',
          'Giá tiền 1 quyển vở là: 36.000 : 4 = 9.000 (đồng).',
          'Mua 7 quyển vở hết số tiền là: 9.000 × 7 = 63.000 (đồng). Chọn đáp án 63.000 đồng.'
        ],
        svgType: 'unitary_bars',
        svgData: { val1: '4 quyển → 36.000 đồng', val2: '7 quyển → ? đồng' }
      },
      {
        id: 122,
        level: 'Nhận biết',
        title: 'Rót dầu vào can',
        question: 'Có 35 lít dầu rót đều vào 7 can như nhau. Hỏi muốn rót đầy 12 can như thế thì cần bao nhiêu lít dầu?',
        options: ['50 lít', '55 lít', '60 lít', '65 lít'],
        correctIndex: 2,
        hint: 'Tìm số lít dầu trong 1 can trước, rồi nhân với 12 can.',
        solution: 'Mỗi can chứa 35 : 7 = 5 lít; 12 can cần 5 × 12 = 60 lít dầu.',
        steps: [
          'Phương pháp giải: Tìm dung tích của 1 can dầu.',
          'Mỗi can chứa số lít dầu là: 35 : 7 = 5 (lít).',
          'Số lít dầu cần để rót đầy 12 can là: 5 × 12 = 60 (lít). Chọn đáp án 60 lít.'
        ],
        svgType: 'unitary_bars',
        svgData: { val1: '7 can → 35 lít dầu', val2: '12 can → ? lít dầu' }
      },
      {
        id: 123,
        level: 'Nhận biết',
        title: 'May đồng phục học sinh',
        question: 'Một người thợ may 6 bộ quần áo đồng phục hết 15 m vải. Hỏi may 10 bộ quần áo như thế hết bao nhiêu mét vải?',
        options: ['22 m', '24 m', '25 m', '28 m'],
        correctIndex: 2,
        hint: 'Tìm số mét vải để may 1 bộ quần áo bằng phép chia 15 : 6, rồi nhân với 10.',
        solution: 'May 1 bộ hết 2,5 m vải; may 10 bộ hết 2,5 × 10 = 25 m vải.',
        steps: [
          'Phương pháp giải: Rút về số mét vải cần cho 1 bộ quần áo.',
          'May 1 bộ quần áo hết số mét vải là: 15 : 6 = 2,5 (m).',
          'May 10 bộ quần áo hết số mét vải là: 2,5 × 10 = 25 (m). Chọn đáp án 25 m.'
        ],
        svgType: 'unitary_bars',
        svgData: { val1: '6 bộ → 15 m vải', val2: '10 bộ → ? m vải' }
      },
      {
        id: 124,
        level: 'Thông hiểu',
        title: 'Ô tô đi đường dài',
        question: 'Một ô tô đi trong 3 giờ được 144 km. Với mức chạy như vậy, trong 4 giờ 30 phút ô tô đó đi được quãng đường dài bao nhiêu ki-lô-mét?',
        options: ['192 km', '206 km', '216 km', '224 km'],
        correctIndex: 2,
        hint: 'Đổi 4 giờ 30 phút thành 4,5 giờ. Tìm quãng đường ô tô đi được trong 1 giờ rồi nhân với 4,5.',
        solution: 'Mỗi giờ đi được 48 km; trong 4,5 giờ đi được 48 × 4,5 = 216 km.',
        steps: [
          'Phương pháp giải: Đổi cùng đơn vị giờ rồi rút về quãng đường đi trong 1 giờ.',
          'Đổi: 4 giờ 30 phút = 4,5 giờ.',
          'Trong 1 giờ ô tô đi được là: 144 : 3 = 48 (km).',
          'Trong 4,5 giờ ô tô đi được quãng đường là: 48 × 4,5 = 216 (km). Chọn đáp án 216 km.'
        ],
        svgType: 'unitary_bars',
        svgData: { val1: '3 giờ → 144 km', val2: '4 giờ 30 phút (4,5 giờ) → ? km' }
      },
      {
        id: 125,
        level: 'Thông hiểu',
        title: 'Đóng thùng sách thư viện',
        question: 'Người ta xếp đều 480 quyển sách vào 12 thùng giống nhau. Nhà trường cần đóng gói 720 quyển sách như vậy thì cần ít nhất bao nhiêu thùng?',
        options: ['16 thùng', '18 thùng', '20 thùng', '24 thùng'],
        correctIndex: 1,
        hint: 'Tìm số quyển sách xếp trong 1 thùng, rồi lấy 720 chia cho số sách mỗi thùng.',
        solution: 'Mỗi thùng đựng 40 quyển sách; 720 quyển cần 720 : 40 = 18 thùng.',
        steps: [
          'Phương pháp giải: Rút về số quyển sách đựng trong 1 thùng.',
          'Mỗi thùng đựng số quyển sách là: 480 : 12 = 40 (quyển).',
          'Số thùng cần để đóng gói 720 quyển sách là: 720 : 40 = 18 (thùng). Chọn đáp án 18 thùng.'
        ],
        svgType: 'unitary_bars',
        svgData: { val1: '12 thùng → 480 quyển', val2: '720 quyển → ? thùng' }
      },
      {
        id: 126,
        level: 'Thông hiểu',
        title: 'Tăng cường công nhân sửa đường',
        question: 'Có 12 công nhân cùng sửa xong một đoạn đường trong 10 ngày. Hỏi nếu muốn sửa xong đoạn đường đó trong 8 ngày (mức làm của mỗi người như nhau) thì cần bổ sung thêm bao nhiêu công nhân nữa?',
        options: ['3 công nhân', '4 công nhân', '5 công nhân', '15 công nhân'],
        correctIndex: 0,
        hint: 'Tìm số ngày để 1 công nhân sửa xong đoạn đường (tổng số công ngày), chia cho 8 ngày để tìm tổng số công nhân rồi trừ đi 12 công nhân ban đầu.',
        solution: 'Cần tổng cộng 120 công ngày; để xong trong 8 ngày cần 15 công nhân, tức là bổ sung thêm 15 - 12 = 3 công nhân.',
        steps: [
          'Phương pháp giải: Rút về thời gian làm của 1 công nhân (bài toán tỉ lệ nghịch).',
          '1 công nhân làm xong đoạn đường đó hết số ngày là: 12 × 10 = 120 (ngày).',
          'Để làm xong trong 8 ngày cần tổng số công nhân là: 120 : 8 = 15 (công nhân).',
          'Số công nhân cần bổ sung thêm là: 15 - 12 = 3 (công nhân). Chọn đáp án 3 công nhân.'
        ],
        svgType: 'unitary_bars',
        svgData: { val1: '12 người → 10 ngày', val2: 'Muốn xong trong 8 ngày → thêm ? người' }
      },
      {
        id: 127,
        level: 'Thông hiểu',
        title: 'Bếp ăn bán trú sau khi thêm học sinh',
        question: 'Một bếp ăn chuẩn bị đủ gạo cho 60 em học sinh ăn trong 15 ngày. Sau khi ăn được 3 ngày thì có thêm 12 em học sinh chuyển đến cùng ăn (mức ăn mỗi em như nhau). Hỏi số gạo còn lại đủ cho tất cả các em ăn trong bao nhiêu ngày nữa?',
        options: ['8 ngày', '9 ngày', '10 ngày', '12 ngày'],
        correctIndex: 2,
        hint: 'Sau 3 ngày, lượng gạo còn lại đủ cho 60 em ăn trong 12 ngày. Quy đổi thành số suất ăn cho 1 em trong 1 ngày rồi chia cho 72 em.',
        solution: 'Số gạo còn lại đủ cho 60 × 12 = 720 suất ngày; khi có 72 em sẽ ăn được 720 : 72 = 10 ngày.',
        steps: [
          'Phương pháp giải: Tính số ngày dự kiến còn lại cho 60 em, rồi rút về 1 suất ăn.',
          'Sau 3 ngày, số gạo còn lại đủ cho 60 em ăn trong: 15 - 3 = 12 (ngày).',
          'Số suất ăn 1 ngày còn lại là: 60 × 12 = 720 (suất).',
          'Tổng số học sinh lúc sau là: 60 + 12 = 72 (em).',
          'Số gạo còn lại đủ ăn trong số ngày là: 720 : 72 = 10 (ngày). Chọn đáp án 10 ngày.'
        ],
        svgType: 'unitary_bars',
        svgData: { val1: '60 em còn 12 ngày (720 suất)', val2: '72 em ăn trong ? ngày' }
      },
      {
        id: 128,
        level: 'Vận dụng',
        title: 'Máy bơm nước hai bước rút đơn vị',
        question: '4 máy bơm cùng bơm nước liên tục trong 6 giờ thì đầy một hồ chứa có dung tích 144 m³. Hỏi nếu dùng 6 máy bơm cùng loại đó để bơm đầy một hồ chứa có dung tích 270 m³ thì cần bao nhiêu giờ?',
        options: ['6 giờ 30 phút', '7 giờ', '7 giờ 30 phút', '8 giờ'],
        correctIndex: 2,
        hint: 'Tìm xem 1 máy bơm trong 1 giờ bơm được bao nhiêu mét khối nước, từ đó tính công suất của 6 máy bơm trong 1 giờ.',
        solution: '1 máy bơm 1 giờ được 6 m³; 6 máy bơm 1 giờ được 36 m³; thời gian cần là 270 : 36 = 7,5 giờ = 7 giờ 30 phút.',
        steps: [
          'Phương pháp giải: Rút về lượng nước 1 máy bơm chảy được trong 1 giờ.',
          'Trong 1 giờ, 1 máy bơm bơm được: 144 : 4 : 6 = 6 (m³).',
          'Trong 1 giờ, 6 máy bơm cùng bơm được: 6 × 6 = 36 (m³).',
          'Thời gian để 6 máy bơm đầy hồ 270 m³ là: 270 : 36 = 7,5 (giờ) = 7 giờ 30 phút. Chọn đáp án 7 giờ 30 phút.'
        ],
        svgType: 'unitary_bars',
        svgData: { val1: '4 máy × 6 giờ → 144 m³', val2: '6 máy × ? giờ → 270 m³' }
      },
      {
        id: 129,
        level: 'Vận dụng',
        title: 'Khử phần giống nhau để rút đơn vị',
        question: 'Mua 3 kg táo và 2 kg cam hết 230.000 đồng. Mua 3 kg táo và 5 kg cam cùng loại hết 350.000 đồng. Hỏi giá 1 kg táo là bao nhiêu tiền?',
        options: ['40.000 đồng', '45.000 đồng', '50.000 đồng', '55.000 đồng'],
        correctIndex: 2,
        hint: 'Hai lần mua đều có 3 kg táo như nhau nên phần tiền chênh lệch chính là giá của 3 kg cam.',
        solution: '3 kg cam giá 120.000 đồng nên 1 kg cam 40.000 đồng; suy ra 3 kg táo giá 150.000 đồng, 1 kg táo giá 50.000 đồng.',
        steps: [
          'Phương pháp giải: So sánh hai lần mua để tìm giá 1 kg cam, sau đó tìm giá 1 kg táo.',
          'Lần mua thứ hai nhiều hơn lần thứ nhất: 5 - 2 = 3 (kg cam) và số tiền nhiều hơn là: 350.000 - 230.000 = 120.000 (đồng).',
          'Giá tiền 1 kg cam là: 120.000 : 3 = 40.000 (đồng).',
          'Giá tiền 3 kg táo là: 230.000 - 2 × 40.000 = 150.000 (đồng).',
          'Giá tiền 1 kg táo là: 150.000 : 3 = 50.000 (đồng). Chọn đáp án 50.000 đồng.'
        ],
        svgType: 'unitary_bars',
        svgData: { val1: '3 táo + 2 cam = 230.000 đ | 3 táo + 5 cam = 350.000 đ', val2: 'Giá 1 kg táo: ?' }
      },
      {
        id: 130,
        level: 'Vận dụng',
        title: 'Năng suất trồng cây theo giờ công',
        question: 'Một tổ gồm 8 bạn trồng cây trong 3 ngày, mỗi ngày làm việc 4 giờ thì trồng được 192 cây. Hỏi một tổ khác gồm 10 bạn (năng suất mỗi bạn như nhau) làm việc trong 5 ngày, mỗi ngày 3 giờ thì trồng được bao nhiêu cây?',
        options: ['240 cây', '280 cây', '300 cây', '320 cây'],
        correctIndex: 2,
        hint: 'Tìm số cây 1 bạn trồng được trong 1 giờ, rồi nhân với tổng số giờ công (10 × 5 × 3) của tổ thứ hai.',
        solution: '1 bạn trồng 1 giờ được 2 cây; tổ hai có 150 giờ công nên trồng được 150 × 2 = 300 cây.',
        steps: [
          'Phương pháp giải: Rút về số cây mà 1 bạn trồng được trong 1 giờ.',
          'Tổng số giờ công của tổ thứ nhất là: 8 × 3 × 4 = 96 (giờ công).',
          'Mỗi giờ, 1 bạn trồng được số cây là: 192 : 96 = 2 (cây).',
          'Tổng số giờ công của tổ thứ hai là: 10 × 5 × 3 = 150 (giờ công).',
          'Số cây tổ thứ hai trồng được là: 150 × 2 = 300 (cây). Chọn đáp án 300 cây.'
        ],
        svgType: 'unitary_bars',
        svgData: { val1: '8 bạn × 3 ngày × 4 giờ → 192 cây', val2: '10 bạn × 5 ngày × 3 giờ → ? cây' }
      }
    ]
  },

  // ==================== ĐỀ 14: BIỆT ĐỘI HOÀN THÀNH CÔNG VIỆC (10 CÂU) ====================
  {
    id: 'set-14',
    title: 'Đề 14: Biệt đội Hoàn thành công việc',
    badge: 'Công việc chung – riêng',
    description: 'Quy đổi phần công việc hoàn thành trong một đơn vị thời gian để giải quyết các bài toán làm chung, làm riêng.',
    color: 'from-sky-500 to-indigo-600',
    borderColor: 'border-sky-500',
    textColor: 'text-sky-700',
    questions: [
      {
        id: 131,
        level: 'Nhận biết',
        title: 'Hai người thợ cùng làm chung',
        question: 'Người thợ thứ nhất làm một mình xong một công việc trong 6 giờ. Người thợ thứ hai làm một mình xong công việc đó trong 3 giờ. Hỏi nếu cả hai người cùng làm chung thì sau bao lâu sẽ xong công việc đó?',
        options: ['1,5 giờ', '2 giờ', '2,5 giờ', '4,5 giờ'],
        correctIndex: 1,
        hint: 'Tính phần công việc mỗi người làm được trong 1 giờ (1/6 và 1/3), cộng lại rồi lấy 1 chia cho tổng đó.',
        solution: 'Trong 1 giờ cả hai làm được 1/6 + 1/3 = 1/2 công việc, nên làm chung xong trong 2 giờ.',
        steps: [
          'Phương pháp giải: Coi toàn bộ công việc là 1 đơn vị, tính phần việc làm được trong 1 giờ.',
          'Trong 1 giờ, người thứ nhất làm được 1/6 công việc; người thứ hai làm được 1/3 công việc.',
          'Trong 1 giờ, cả hai người cùng làm được: 1/6 + 1/3 = 1/2 (công việc).',
          'Thời gian để cả hai cùng làm xong công việc là: 1 : 1/2 = 2 (giờ). Chọn đáp án 2 giờ.'
        ],
        svgType: 'work_rate_bars',
        svgData: { val1: 'Người 1: 6 giờ xong | Người 2: 3 giờ xong', val2: 'Cùng làm chung xong sau: ? giờ' }
      },
      {
        id: 132,
        level: 'Nhận biết',
        title: 'Phần bể chảy được trong 1 giờ',
        question: 'Vòi nước thứ nhất chảy một mình đầy bể trong 4 giờ, vòi nước thứ hai chảy một mình đầy bể trong 12 giờ. Hỏi khi bể đang cạn, nếu mở cả hai vòi cùng lúc thì trong 1 giờ cả hai vòi chảy được mấy phần bể?',
        options: ['1/3 bể', '1/4 bể', '1/6 bể', '1/8 bể'],
        correctIndex: 0,
        hint: 'Cộng phân số phần bể mà vòi 1 và vòi 2 chảy được trong 1 giờ rồi rút gọn.',
        solution: 'Trong 1 giờ cả hai vòi chảy được 1/4 + 1/12 = 4/12 = 1/3 bể.',
        steps: [
          'Phương pháp giải: Tìm lượng nước mỗi vòi chảy trong 1 giờ rồi cộng lại.',
          'Trong 1 giờ, vòi thứ nhất chảy được 1/4 bể; vòi thứ hai chảy được 1/12 bể.',
          'Trong 1 giờ, cả hai vòi chảy được: 1/4 + 1/12 = 3/12 + 1/12 = 4/12 = 1/3 (bể). Chọn đáp án 1/3 bể.'
        ],
        svgType: 'work_rate_bars',
        svgData: { val1: 'Vòi 1: 4 giờ đầy | Vòi 2: 12 giờ đầy', val2: 'Trong 1 giờ cả hai chảy: ? phần bể' }
      },
      {
        id: 133,
        level: 'Nhận biết',
        title: 'Tìm thời gian làm riêng của tổ Hai',
        question: 'Hai tổ công nhân cùng sửa xong một con đường trong 5 ngày. Biết rằng nếu làm một mình thì tổ Một sửa xong con đường đó trong 10 ngày. Hỏi tổ Hai làm một mình thì sau bao nhiêu ngày sẽ sửa xong con đường đó?',
        options: ['5 ngày', '8 ngày', '10 ngày', '15 ngày'],
        correctIndex: 2,
        hint: 'Lấy phần việc của cả hai tổ trong 1 ngày (1/5) trừ đi phần việc của tổ Một trong 1 ngày (1/10).',
        solution: 'Trong 1 ngày tổ Hai làm được 1/5 - 1/10 = 1/10 con đường, nên làm một mình xong trong 10 ngày.',
        steps: [
          'Phương pháp giải: Tìm phần công việc làm được trong 1 ngày của tổ Hai.',
          'Trong 1 ngày, cả hai tổ làm được 1/5 con đường; tổ Một làm được 1/10 con đường.',
          'Trong 1 ngày, tổ Hai làm được: 1/5 - 1/10 = 1/10 (con đường).',
          'Thời gian để tổ Hai làm một mình xong con đường là: 1 : 1/10 = 10 (ngày). Chọn đáp án 10 ngày.'
        ],
        svgType: 'work_rate_bars',
        svgData: { val1: 'Cả hai tổ: 5 ngày | Tổ Một: 10 ngày', val2: 'Tổ Hai làm một mình: ? ngày' }
      },
      {
        id: 134,
        level: 'Thông hiểu',
        title: 'Làm chung rồi làm tiếp phần còn lại',
        question: 'Bác Hùng sơn xong hàng rào trường học một mình hết 6 giờ, chú Tuấn sơn xong một mình hết 12 giờ. Hai người cùng sơn với nhau được 2 giờ thì bác Hùng có việc bận phải nghỉ. Hỏi chú Tuấn phải sơn một mình thêm bao nhiêu giờ nữa mới xong phần hàng rào còn lại?',
        options: ['4 giờ', '5 giờ', '6 giờ', '8 giờ'],
        correctIndex: 2,
        hint: 'Tính phần việc cả hai làm được trong 2 giờ, tìm phần việc còn lại rồi chia cho năng suất 1 giờ của chú Tuấn.',
        solution: '2 giờ cả hai sơn được 1/2 hàng rào; còn lại 1/2 hàng rào nên chú Tuấn cần 1/2 : 1/12 = 6 giờ nữa.',
        steps: [
          'Phương pháp giải: Tính lượng công việc đã làm khi làm chung, tìm phần việc còn lại rồi chia cho mức làm của người ở lại.',
          'Trong 1 giờ, cả hai người sơn được: 1/6 + 1/12 = 3/12 = 1/4 (hàng rào).',
          'Trong 2 giờ làm chung, cả hai sơn được: 2 × 1/4 = 1/2 (hàng rào).',
          'Phần hàng rào còn lại là: 1 - 1/2 = 1/2 (hàng rào).',
          'Thời gian chú Tuấn sơn tiếp một mình là: 1/2 : 1/12 = 6 (giờ). Chọn đáp án 6 giờ.'
        ],
        svgType: 'work_rate_bars',
        svgData: { val1: 'Làm chung 2 giờ (1/6 + 1/12 mỗi giờ)', val2: 'Chú Tuấn làm nốt phần còn lại: ? giờ' }
      },
      {
        id: 135,
        level: 'Thông hiểu',
        title: 'Máy gặt làm trước rồi gặt chung',
        question: 'Để gặt xong một thửa ruộng, máy thứ nhất gặt một mình hết 10 giờ, còn máy thứ hai gặt một mình hết 15 giờ. Lúc đầu máy thứ nhất gặt một mình trong 4 giờ, sau đó cả hai máy cùng gặt tiếp cho đến khi xong thửa ruộng. Hỏi cả hai máy cùng gặt tiếp trong bao lâu nữa?',
        options: ['3 giờ', '3 giờ 20 phút', '3 giờ 36 phút', '4 giờ'],
        correctIndex: 2,
        hint: 'Máy 1 gặt 4 giờ được 4/10 = 2/5 thửa ruộng. Lấy 3/5 thửa ruộng còn lại chia cho tổng năng suất 1 giờ của cả hai máy.',
        solution: 'Phần ruộng còn lại là 3/5; 1 giờ hai máy gặt được 1/6 ruộng; thời gian gặt chung là 3/5 : 1/6 = 3,6 giờ = 3 giờ 36 phút.',
        steps: [
          'Phương pháp giải: Tính phần ruộng máy thứ nhất gặt riêng, tìm phần còn lại và chia cho năng suất chung.',
          'Trong 4 giờ đầu, máy thứ nhất gặt được: 4 × 1/10 = 2/5 (thửa ruộng).',
          'Phần thửa ruộng còn lại là: 1 - 2/5 = 3/5 (thửa ruộng).',
          'Trong 1 giờ, cả hai máy cùng gặt được: 1/10 + 1/15 = 5/30 = 1/6 (thửa ruộng).',
          'Thời gian cả hai máy gặt tiếp là: 3/5 : 1/6 = 18/5 = 3,6 (giờ) = 3 giờ 36 phút. Chọn đáp án 3 giờ 36 phút.'
        ],
        svgType: 'work_rate_bars',
        svgData: { val1: 'Máy 1 gặt 4 giờ (còn 3/5 ruộng)', val2: 'Hai máy cùng gặt tiếp: ? lâu' }
      },
      {
        id: 136,
        level: 'Thông hiểu',
        title: 'Vòi chảy vào và vòi xả ra',
        question: 'Một bể nước đang cạn có hai vòi: vòi chảy vào một mình đầy bể trong 4 giờ, vòi xả ra một mình tháo cạn bể đầy nước trong 6 giờ. Nếu mở đồng thời cả hai vòi khi bể đang cạn thì sau bao lâu bể sẽ đầy nước?',
        options: ['8 giờ', '10 giờ', '12 giờ', '24 giờ'],
        correctIndex: 2,
        hint: 'Vì một vòi chảy vào và một vòi tháo ra nên trong 1 giờ lượng nước tăng thêm bằng hiệu 1/4 - 1/6.',
        solution: 'Mỗi giờ bể nhận thêm 1/4 - 1/6 = 1/12 bể, nên sau 12 giờ bể sẽ đầy.',
        steps: [
          'Phương pháp giải: Lấy phần nước chảy vào trừ phần nước chảy ra trong 1 giờ.',
          'Trong 1 giờ, vòi chảy vào thêm được 1/4 bể, vòi xả ra bớt đi 1/6 bể.',
          'Trong 1 giờ, lượng nước trong bể tăng thêm được: 1/4 - 1/6 = 3/12 - 2/12 = 1/12 (bể).',
          'Thời gian để bể đầy nước là: 1 : 1/12 = 12 (giờ). Chọn đáp án 12 giờ.'
        ],
        svgType: 'work_rate_bars',
        svgData: { val1: 'Chảy vào: 1/4 bể/giờ | Xả ra: 1/6 bể/giờ', val2: 'Thời gian đầy bể: ? giờ' }
      },
      {
        id: 137,
        level: 'Thông hiểu',
        title: 'Suy ra thời gian làm riêng từ phần việc còn lại',
        question: 'Hai người thợ cùng làm một công việc thì sau 6 ngày sẽ xong. Họ làm chung với nhau được 4 ngày thì người thứ nhất chuyển đi làm việc khác, người thứ hai làm tiếp phần việc còn lại một mình trong 5 ngày nữa mới hoàn thành. Hỏi nếu người thứ hai làm một mình toàn bộ công việc ngay từ đầu thì mất bao nhiêu ngày?',
        options: ['10 ngày', '12 ngày', '15 ngày', '18 ngày'],
        correctIndex: 2,
        hint: '4 ngày làm chung hoàn thành 4/6 = 2/3 công việc. Người thứ hai làm 1/3 công việc còn lại trong 5 ngày.',
        solution: 'Người thứ hai làm 1/3 công việc mất 5 ngày nên làm cả công việc mất 5 × 3 = 15 ngày.',
        steps: [
          'Phương pháp giải: Tính phần việc còn lại mà người thứ hai làm trong 5 ngày.',
          'Trong 4 ngày làm chung, hai người làm được: 4 : 6 = 2/3 (công việc).',
          'Phần công việc còn lại người thứ hai phải làm là: 1 - 2/3 = 1/3 (công việc).',
          'Người thứ hai làm 1/3 công việc mất 5 ngày, vậy làm cả công việc hết: 5 : 1/3 = 15 (ngày). Chọn đáp án 15 ngày.'
        ],
        svgType: 'work_rate_bars',
        svgData: { val1: 'Làm chung 4/6 ngày → còn 1/3 việc', val2: 'Người 2 làm 1/3 việc hết 5 ngày' }
      },
      {
        id: 138,
        level: 'Vận dụng',
        title: 'Ba vòi nước chảy theo từng cặp',
        question: 'Ba vòi nước cùng chảy vào một cái bể cạn. Nếu mở riêng vòi 1 và vòi 2 thì đầy bể trong 6 giờ; mở riêng vòi 2 và vòi 3 thì đầy bể trong 8 giờ; mở riêng vòi 1 và vòi 3 thì đầy bể trong 12 giờ. Hỏi nếu mở cả ba vòi cùng một lúc thì sau bao lâu bể sẽ đầy?',
        options: ['4 giờ 30 phút', '5 giờ', '5 giờ 20 phút', '5 giờ 40 phút'],
        correctIndex: 2,
        hint: 'Cộng cả ba năng suất theo từng cặp lại sẽ được 2 lần tổng năng suất của cả ba vòi trong 1 giờ.',
        solution: '2 lần tổng 3 vòi trong 1 giờ là 3/8 bể → 3 vòi 1 giờ chảy 3/16 bể → đầy trong 16/3 giờ = 5 giờ 20 phút.',
        steps: [
          'Phương pháp giải: Cộng năng suất 1 giờ của ba cặp vòi rồi chia cho 2.',
          'Trong 1 giờ: (vòi 1 + vòi 2) chảy 1/6 bể; (vòi 2 + vòi 3) chảy 1/8 bể; (vòi 1 + vòi 3) chảy 1/12 bể.',
          'Hai lần lượng nước cả ba vòi chảy trong 1 giờ là: 1/6 + 1/8 + 1/12 = 4/24 + 3/24 + 2/24 = 9/24 = 3/8 (bể).',
          'Trong 1 giờ cả ba vòi cùng chảy được: 3/8 : 2 = 3/16 (bể).',
          'Thời gian cả ba vòi cùng chảy đầy bể là: 1 : 3/16 = 16/3 (giờ) = 5 giờ 20 phút. Chọn đáp án 5 giờ 20 phút.'
        ],
        svgType: 'work_rate_bars',
        svgData: { val1: '(V1+V2): 6h | (V2+V3): 8h | (V1+V3): 12h', val2: 'Cả 3 vòi cùng chảy: ? giờ' }
      },
      {
        id: 139,
        level: 'Vận dụng',
        title: 'Tìm giờ hoàn thành khi có người tạm nghỉ',
        question: 'Để hoàn thành một sản phẩm thủ công, anh An làm một mình mất 8 giờ, còn em Bình làm một mình mất 12 giờ. Hai anh em cùng bắt tay vào làm lúc 7 giờ 30 phút sáng. Làm chung được 3 giờ thì anh An nghỉ mất 1 giờ 30 phút (trong lúc đó em Bình vẫn làm liên tục), rồi anh An quay lại cùng em Bình làm tiếp đến khi xong. Hỏi sản phẩm hoàn thành lúc mấy giờ?',
        options: ['12 giờ 42 phút', '13 giờ 00 phút', '13 giờ 12 phút', '13 giờ 30 phút'],
        correctIndex: 2,
        hint: 'Tính phần việc sau 3 giờ làm chung và sau 1,5 giờ Bình làm một mình, rồi tính thời gian cả hai làm nốt phần còn lại.',
        solution: 'Làm chung 3h được 5/8; Bình làm 1,5h được 1/8; còn 1/4 làm chung hết 1h12p. Tổng 5h42p → xong lúc 13 giờ 12 phút.',
        steps: [
          'Phương pháp giải: Tính lượng công việc hoàn thành ở từng giai đoạn theo đơn vị giờ.',
          'Trong 3 giờ đầu làm chung, hai anh em làm được: 3 × (1/8 + 1/12) = 3 × 5/24 = 15/24 = 5/8 (công việc).',
          'Trong 1 giờ 30 phút (1,5 giờ) Bình làm một mình được: 1,5 × 1/12 = 1/8 (công việc).',
          'Phần công việc còn lại là: 1 - (5/8 + 1/8) = 2/8 = 1/4 (công việc).',
          'Thời gian hai anh em cùng làm nốt 1/4 công việc là: 1/4 : (1/8 + 1/12) = 1/4 : 5/24 = 6/5 = 1,2 (giờ) = 1 giờ 12 phút.',
          'Tổng thời gian làm từ lúc bắt đầu là: 3 giờ + 1 giờ 30 phút + 1 giờ 12 phút = 5 giờ 42 phút. Hoàn thành lúc: 7 giờ 30 phút + 5 giờ 42 phút = 13 giờ 12 phút.'
        ],
        svgType: 'work_rate_bars',
        svgData: { val1: '7h30 bắt đầu · Làm 3h chung + 1h30 riêng', val2: 'Hoàn thành sản phẩm lúc mấy giờ?' }
      },
      {
        id: 140,
        level: 'Vận dụng',
        title: 'Thống nhất đơn vị ngày và giờ làm việc',
        question: 'Trong 1 ngày (8 giờ làm việc), máy cày thứ nhất cày được 3/8 diện tích cánh đồng, máy thứ hai cày được 1/4 diện tích cánh đồng. Ngày đầu cả hai máy cùng làm trọn 1 ngày; sang ngày hôm sau chỉ còn máy thứ hai làm tiếp phần còn lại với năng suất không đổi. Hỏi máy thứ hai cần làm thêm bao nhiêu giờ nữa mới xong cánh đồng?',
        options: ['8 giờ', '10 giờ', '12 giờ', '16 giờ'],
        correctIndex: 2,
        hint: 'Tìm phần diện tích còn lại sau ngày đầu (1 - 3/8 - 1/4), rồi quy đổi năng suất của máy thứ hai từ ngày (8 giờ) sang giờ.',
        solution: 'Sau ngày đầu còn 3/8 cánh đồng; máy thứ hai cày 1/4 (= 2/8) cánh đồng trong 8 giờ (mỗi 1/8 mất 4 giờ), nên 3/8 mất 12 giờ.',
        steps: [
          'Phương pháp giải: Quy đổi năng suất máy thứ hai về cùng đơn vị giờ làm việc.',
          'Trong ngày đầu tiên, cả hai máy cày được: 3/8 + 1/4 = 3/8 + 2/8 = 5/8 (cánh đồng).',
          'Phần diện tích còn lại chưa cày là: 1 - 5/8 = 3/8 (cánh đồng).',
          'Trong 1 ngày (8 giờ), máy thứ hai cày được 1/4 = 2/8 cánh đồng, vậy trong 1 giờ máy thứ hai cày được: 1/4 : 8 = 1/32 (cánh đồng).',
          'Thời gian máy thứ hai cần làm thêm là: 3/8 : 1/32 = 12 (giờ). Chọn đáp án 12 giờ.'
        ],
        svgType: 'work_rate_bars',
        svgData: { val1: '1 ngày = 8 giờ · Chung 5/8, còn 3/8', val2: 'Máy 2 (1/4 ngày) làm nốt trong: ? giờ' }
      }
    ]
  },

  // ==================== ĐỀ 15: THÁM TỬ TRANG SÁCH (10 CÂU) ====================
  {
    id: 'set-15',
    title: 'Đề 15: Thám tử Trang sách',
    badge: 'Trang sách & chữ số',
    description: 'Phân tích số chữ số theo từng nhóm trang có 1 chữ số, 2 chữ số, 3 chữ số để tìm tổng số chữ số hoặc số trang.',
    color: 'from-violet-500 to-purple-600',
    borderColor: 'border-violet-500',
    textColor: 'text-violet-700',
    questions: [
      {
        id: 141,
        level: 'Nhận biết',
        title: 'Đếm chữ số cuốn vở mỏng',
        question: 'Để đánh số trang của một cuốn vở mỏng dày 25 trang (từ trang 1 đến trang 25), người ta cần dùng tất cả bao nhiêu chữ số?',
        options: ['25 chữ số', '34 chữ số', '41 chữ số', '43 chữ số'],
        correctIndex: 2,
        hint: 'Chia thành hai nhóm: từ trang 1 đến trang 9 (mỗi trang 1 chữ số) và từ trang 10 đến trang 25 (mỗi trang 2 chữ số).',
        solution: 'Từ 1–9 có 9 chữ số; từ 10–25 có 16 trang dùng 32 chữ số; tổng cộng là 41 chữ số.',
        steps: [
          'Phương pháp giải: Đếm số trang trong từng nhóm có cùng số chữ số.',
          'Từ trang 1 đến trang 9 có 9 trang có 1 chữ số, cần dùng: 9 × 1 = 9 (chữ số).',
          'Từ trang 10 đến trang 25 có: (25 - 10) + 1 = 16 (trang) có 2 chữ số, cần dùng: 16 × 2 = 32 (chữ số).',
          'Tổng số chữ số cần dùng là: 9 + 32 = 41 (chữ số). Chọn đáp án 41 chữ số.'
        ],
        svgType: 'book_pages_visual',
        svgData: { val1: 'Trang 1 → 25', val2: 'Tổng số chữ số cần dùng: ?', val3: '25 trang' }
      },
      {
        id: 142,
        level: 'Nhận biết',
        title: 'Đánh số trang từ 1 đến 99',
        question: 'Một cuốn sách có 99 trang (đánh số từ trang 1 đến trang 99). Hỏi cần dùng bao nhiêu chữ số để đánh hết số trang của cuốn sách đó?',
        options: ['180 chữ số', '189 chữ số', '198 chữ số', '199 chữ số'],
        correctIndex: 1,
        hint: 'Có 9 trang có 1 chữ số và 90 trang có 2 chữ số.',
        solution: 'Số chữ số cần dùng là 9 × 1 + 90 × 2 = 189 chữ số.',
        steps: [
          'Phương pháp giải: Phân nhóm trang 1 chữ số và trang 2 chữ số.',
          'Từ trang 1 đến trang 9 có 9 trang, dùng: 9 × 1 = 9 (chữ số).',
          'Từ trang 10 đến trang 99 có: (99 - 10) + 1 = 90 (trang), dùng: 90 × 2 = 180 (chữ số).',
          'Tổng số chữ số cần dùng là: 9 + 180 = 189 (chữ số). Chọn đáp án 189 chữ số.'
        ],
        svgType: 'book_pages_visual',
        svgData: { val1: 'Trang 1 → 99', val2: 'Tổng số chữ số: ?', val3: '99 trang' }
      },
      {
        id: 143,
        level: 'Nhận biết',
        title: 'Đếm số lần xuất hiện của một chữ số',
        question: 'Để đánh số trang một quyển truyện có 45 trang (từ trang 1 đến trang 45), chữ số 3 xuất hiện tất cả bao nhiêu lần?',
        options: ['14 lần', '15 lần', '16 lần', '17 lần'],
        correctIndex: 1,
        hint: 'Đếm riêng chữ số 3 ở hàng đơn vị (3, 13, 23, 33, 43) và chữ số 3 ở hàng chục (từ 30 đến 39).',
        solution: 'Ở hàng đơn vị có 5 lần, ở hàng chục có 10 lần; tổng cộng chữ số 3 xuất hiện 15 lần.',
        steps: [
          'Phương pháp giải: Đếm tách biệt theo từng hàng để không bỏ sót số 33 (có hai chữ số 3).',
          'Chữ số 3 đứng ở hàng đơn vị gồm các trang: 3, 13, 23, 33, 43 (5 lần).',
          'Chữ số 3 đứng ở hàng chục gồm các trang: 30, 31, 32, 33, 34, 35, 36, 37, 38, 39 (10 lần).',
          'Tổng số lần chữ số 3 xuất hiện là: 5 + 10 = 15 (lần). Chọn đáp án 15 lần.'
        ],
        svgType: 'book_pages_visual',
        svgData: { val1: 'Trang 1 → 45', val2: 'Số lần xuất hiện chữ số 3: ?', val3: '45 trang' }
      },
      {
        id: 144,
        level: 'Thông hiểu',
        title: 'Đánh số sách giáo khoa 148 trang',
        question: 'Một cuốn sách Toán lớp 5 dày 148 trang (đánh số từ trang 1 đến trang 148). Hỏi phải dùng tất cả bao nhiêu chữ số để đánh số trang cho cuốn sách đó?',
        options: ['333 chữ số', '336 chữ số', '339 chữ số', '342 chữ số'],
        correctIndex: 1,
        hint: 'Từ trang 1 đến 99 đã dùng 189 chữ số. Tính thêm số chữ số của các trang từ 100 đến 148 (mỗi trang 3 chữ số).',
        solution: 'Từ 100–148 có 49 trang (147 chữ số), cộng thêm 189 chữ số trước đó được 336 chữ số.',
        steps: [
          'Phương pháp giải: Chia làm ba nhóm trang 1 chữ số, 2 chữ số và 3 chữ số.',
          'Từ trang 1 đến trang 99 cần: 9 × 1 + 90 × 2 = 189 (chữ số).',
          'Từ trang 100 đến trang 148 có: (148 - 100) + 1 = 49 (trang), mỗi trang 3 chữ số nên cần: 49 × 3 = 147 (chữ số).',
          'Tổng số chữ số phải dùng là: 189 + 147 = 336 (chữ số). Chọn đáp án 336 chữ số.'
        ],
        svgType: 'book_pages_visual',
        svgData: { val1: '1–99 (189 cs) + 100–148', val2: 'Tổng số chữ số: ?', val3: '148 trang' }
      },
      {
        id: 145,
        level: 'Thông hiểu',
        title: 'Tìm số trang từ 135 chữ số',
        question: 'Người ta dùng tất cả 135 chữ số để đánh số trang cho một cuốn sổ tay bắt đầu từ trang 1. Hỏi cuốn sổ tay đó có bao nhiêu trang?',
        options: ['68 trang', '70 trang', '72 trang', '75 trang'],
        correctIndex: 2,
        hint: 'Vì 135 lớn hơn 9 và nhỏ hơn 189 nên trang cuối có 2 chữ số. Trừ đi 9 chữ số của 9 trang đầu rồi chia cho 2.',
        solution: 'Còn lại 126 chữ số cho 63 trang có 2 chữ số; tổng số trang là 9 + 63 = 72 trang.',
        steps: [
          'Phương pháp giải: Bóc tách số chữ số của nhóm trang 1 chữ số trước, phần còn lại chia cho 2.',
          'Từ trang 1 đến trang 9 dùng hết: 9 × 1 = 9 (chữ số).',
          'Số chữ số dùng cho các trang có 2 chữ số là: 135 - 9 = 126 (chữ số).',
          'Số trang có 2 chữ số là: 126 : 2 = 63 (trang).',
          'Cuốn sổ tay có tất cả số trang là: 9 + 63 = 72 (trang). Chọn đáp án 72 trang.'
        ],
        svgType: 'book_pages_visual',
        svgData: { val1: 'Tổng cộng: 135 chữ số', val2: 'Số trang cuốn sổ tay: ?', val3: 'Trang cuối 2 cs' }
      },
      {
        id: 146,
        level: 'Thông hiểu',
        title: 'Tìm số trang từ 393 chữ số',
        question: 'Để đánh số trang của một cuốn sách từ trang 1, người ta phải dùng tất cả 393 chữ số. Hỏi cuốn sách đó có bao nhiêu trang?',
        options: ['165 trang', '167 trang', '168 trang', '172 trang'],
        correctIndex: 1,
        hint: 'Từ trang 1 đến 99 hết 189 chữ số. Lấy 393 - 189 rồi chia cho 3 để tìm số trang có 3 chữ số.',
        solution: 'Số chữ số dành cho trang 3 chữ số là 204, ứng với 68 trang; tổng là 99 + 68 = 167 trang.',
        steps: [
          'Phương pháp giải: Bóc tách 189 chữ số của 99 trang đầu tiên.',
          '99 trang đầu (từ trang 1 đến trang 99) dùng hết 189 chữ số.',
          'Số chữ số còn lại dùng để đánh các trang có 3 chữ số là: 393 - 189 = 204 (chữ số).',
          'Số trang có 3 chữ số là: 204 : 3 = 68 (trang).',
          'Tổng số trang của cuốn sách là: 99 + 68 = 167 (trang). Chọn đáp án 167 trang.'
        ],
        svgType: 'book_pages_visual',
        svgData: { val1: 'Tổng cộng: 393 chữ số', val2: 'Số trang cuốn sách: ?', val3: 'Trang cuối 3 cs' }
      },
      {
        id: 147,
        level: 'Thông hiểu',
        title: 'Đếm số tờ giấy bị rách mất',
        question: 'Một quyển sách bị rách mất một xấp tờ liên tiếp bắt đầu từ trang 35 đến hết trang 54 (biết mỗi tờ gồm 2 trang liên tiếp: trang lẻ ở mặt trước và trang chẵn ở mặt sau như trang 1-2, trang 3-4,...). Hỏi xấp giấy bị mất gồm bao nhiêu tờ?',
        options: ['9 tờ', '10 tờ', '11 tờ', '20 tờ'],
        correctIndex: 1,
        hint: 'Đếm tổng số trang từ trang 35 đến trang 54, rồi chia cho 2 vì mỗi tờ sách gồm 2 trang.',
        solution: 'Có (54 - 35) + 1 = 20 trang, tương ứng với 20 : 2 = 10 tờ giấy.',
        steps: [
          'Phương pháp giải: Đếm số trang bị mất rồi quy đổi ra số tờ (2 trang = 1 tờ).',
          'Số trang bị rách từ trang 35 đến trang 54 là: (54 - 35) + 1 = 20 (trang).',
          'Vì mỗi tờ gồm 2 trang (một mặt lẻ, một mặt chẵn kế tiếp) nên số tờ bị mất là: 20 : 2 = 10 (tờ). Chọn đáp án 10 tờ.'
        ],
        svgType: 'book_pages_visual',
        svgData: { val1: 'Rách từ trang 35 → 54', val2: 'Số tờ bị mất (2 trang/tờ): ?', val3: 'Trang 35–54' }
      },
      {
        id: 148,
        level: 'Vận dụng',
        title: 'Đếm chữ số 0 trong sách 120 trang',
        question: 'Một cuốn sách dày 120 trang (đánh số từ trang 1 đến trang 120). Hỏi trong tất cả các số trang của cuốn sách đó, chữ số 0 xuất hiện bao nhiêu lần?',
        options: ['20 lần', '21 lần', '22 lần', '23 lần'],
        correctIndex: 2,
        hint: 'Đếm tách biệt chữ số 0 ở hàng đơn vị (10, 20,..., 120) và chữ số 0 ở hàng chục (100, 101,..., 109).',
        solution: 'Hàng đơn vị có 12 lần, hàng chục có 10 lần; tổng cộng chữ số 0 xuất hiện 22 lần.',
        steps: [
          'Phương pháp giải: Liệt kê chữ số 0 theo từng hàng (hàng đơn vị và hàng chục).',
          'Chữ số 0 ở hàng đơn vị xuất hiện tại: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120 (12 lần).',
          'Chữ số 0 ở hàng chục xuất hiện tại: 100, 101, 102, 103, 104, 105, 106, 107, 108, 109 (10 lần).',
          'Tổng số lần chữ số 0 xuất hiện là: 12 + 10 = 22 (lần). Chọn đáp án 22 lần.'
        ],
        svgType: 'book_pages_visual',
        svgData: { val1: 'Trang 1 → 120', val2: 'Số lần xuất hiện chữ số 0: ?', val3: '120 trang' }
      },
      {
        id: 149,
        level: 'Vận dụng',
        title: 'Trung bình mỗi trang dùng 2 chữ số',
        question: 'Để đánh số trang cho một cuốn sách (bắt đầu từ trang 1), trung bình mỗi trang cần dùng đúng 2 chữ số. Hỏi cuốn sách đó dày bao nhiêu trang?',
        options: ['105 trang', '108 trang', '109 trang', '118 trang'],
        correctIndex: 1,
        hint: '9 trang đầu mỗi trang thiếu 1 chữ số so với mức trung bình 2 chữ số. Do đó cần đúng 9 trang có 3 chữ số (mỗi trang dư 1 chữ số) để bù vào.',
        solution: '9 trang 1 chữ số thiếu 9 chữ số, cần bù bằng 9 trang 3 chữ số (100 đến 108), nên sách dày 108 trang.',
        steps: [
          'Phương pháp giải: Bù trừ phần thiếu và phần thừa chữ số so với mức trung bình 2 chữ số/trang.',
          'Từ trang 1 đến trang 9 (9 trang) mỗi trang có 1 chữ số, tức thiếu 9 chữ số so với mức 2 chữ số/trang.',
          'Từ trang 10 đến trang 99, mỗi trang dùng đúng 2 chữ số nên không thừa không thiếu.',
          'Từ trang 100 trở đi, mỗi trang có 3 chữ số (dư 1 chữ số/trang). Để bù đủ 9 chữ số bị thiếu, cần đúng 9 trang có 3 chữ số.',
          'Tổng số trang của cuốn sách là: 99 + 9 = 108 (trang). Chọn đáp án 108 trang.'
        ],
        svgType: 'book_pages_visual',
        svgData: { val1: 'Trung bình = 2 chữ số / trang', val2: 'Bù trừ nhóm 1 cs & 3 cs → Số trang: ?', val3: '100 – ?' }
      },
      {
        id: 150,
        level: 'Vận dụng',
        title: 'Số chữ số gấp đôi số trang cộng thêm 12',
        question: 'Một cuốn tài liệu đánh số trang từ trang 1 đến trang cuối. Người ta nhận thấy tổng số chữ số phải dùng đúng bằng gấp đôi số trang cộng thêm 12 chữ số. Hỏi cuốn tài liệu đó có bao nhiêu trang?',
        options: ['111 trang', '118 trang', '120 trang', '121 trang'],
        correctIndex: 2,
        hint: 'Ở 108 trang đầu, số chữ số vừa bằng gấp đôi số trang. Từ trang 109 trở đi, mỗi trang có 3 chữ số giúp tăng thêm 1 chữ số dư.',
        solution: '108 trang đầu cho số chữ số bằng 2 × số trang; để dư thêm 12 chữ số cần thêm 12 trang nữa, vậy có 120 trang.',
        steps: [
          'Phương pháp giải: Mở rộng quy luật bù trừ từ mốc 108 trang.',
          'Như đã biết, nếu có 108 trang thì tổng số chữ số bằng đúng 2 × 108 = 216 (vừa bằng 2 lần số trang).',
          'Từ trang thứ 109 trở đi, mỗi trang dùng 3 chữ số nên dư thêm: 3 - 2 = 1 (chữ số) so với 2 lần số trang.',
          'Để tổng số chữ số hơn 2 lần số trang đúng 12 chữ số, cần thêm 12 trang có 3 chữ số nữa.',
          'Số trang của cuốn tài liệu là: 108 + 12 = 120 (trang). Chọn đáp án 120 trang.'
        ],
        svgType: 'book_pages_visual',
        svgData: { val1: 'Số chữ số = 2 × Số trang + 12', val2: 'Tìm tổng số trang: ?', val3: 'Mốc 108 + ?' }
      }
    ]
  },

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
        hint: 'Thế 1 chiếc bút mực bằng 3 chiếc bút chì để tính tổng số chiếc bút chì tương ứng với 25.000 đồng.',
        solution: '1 bút mực + 2 bút chì = 3 + 2 = 5 bút chì, vậy 1 bút chì giá 25.000 : 5 = 5.000 đồng.',
        steps: [
          'Phương pháp giải: Quy đổi giá mua về cùng một loại là bút chì.',
          'Thay 1 chiếc bút mực bằng 3 chiếc bút chì, tổng số bút chì tương ứng là: 3 + 2 = 5 (chiếc).',
          'Giá tiền của 1 chiếc bút chì là: 25.000 : 5 = 5.000 (đồng). Chọn đáp án 5.000 đồng.'
        ],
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
        hint: 'Thế "bao gạo = bao ngô + 15 kg" vào tổng khối lượng 65 kg.',
        solution: '2 lần bao ngô cộng thêm 15 kg bằng 65 kg, nên bao ngô nặng (65 - 15) : 2 = 25 kg.',
        steps: [
          'Phương pháp giải: Thay thế bao gạo bằng (bao ngô + 15 kg).',
          'Khi đó ta có: bao ngô + (bao ngô + 15 kg) = 65 kg.',
          'Hai lần khối lượng bao ngô là: 65 - 15 = 50 (kg).',
          'Bao ngô nặng: 50 : 2 = 25 (kg). Chọn đáp án 25 kg.'
        ],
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
        hint: 'Thế "1 quả xoài = 3 quả quýt" vào để tìm xem 1 quả dưa hấu bằng mấy quả quýt trước.',
        solution: '1 quả dưa hấu = 2 × 3 = 6 quả quýt, nên 2 quả dưa hấu = 12 quả quýt.',
        steps: [
          'Phương pháp giải: Thế liên tiếp hai lần để quy về quả quýt.',
          '1 quả dưa hấu nặng bằng: 2 × 3 = 6 (quả quýt).',
          'Vậy 2 quả dưa hấu nặng bằng: 6 × 2 = 12 (quả quýt). Chọn đáp án 12 quả quýt.'
        ],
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
        hint: 'Thế 1 chiếc bàn bằng 2 chiếc ghế để tìm khối lượng 1 chiếc ghế trước, rồi nhân đôi.',
        solution: '2 + 4 = 6 chiếc ghế nặng 36 kg nên 1 ghế nặng 6 kg, suy ra chiếc bàn nặng 12 kg.',
        steps: [
          'Phương pháp giải: Thế chiếc bàn theo chiếc ghế.',
          'Thay 1 chiếc bàn bằng 2 chiếc ghế, tổng số ghế tương đương là: 2 + 4 = 6 (chiếc ghế).',
          'Một chiếc ghế nặng là: 36 : 6 = 6 (kg).',
          'Chiếc bàn nặng gấp 2 lần chiếc ghế nên nặng là: 6 × 2 = 12 (kg). Chọn đáp án 12 kg.'
        ],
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
        hint: 'Thế 1 quyển sách = 1 quyển vở + 7.000 đồng, do đó 2 quyển sách = 2 quyển vở + 14.000 đồng.',
        solution: '5 quyển vở + 14.000 = 54.000 → 5 quyển vở = 40.000 → 1 quyển vở = 8.000 đồng.',
        steps: [
          'Phương pháp giải: Thay 2 quyển sách bằng 2 quyển vở cộng thêm 14.000 đồng.',
          'Thay thế vào tổng số tiền: (2 quyển vở + 14.000) + 3 quyển vở = 54.000 (đồng).',
          'Giá tiền của 5 quyển vở là: 54.000 - 14.000 = 40.000 (đồng).',
          'Giá tiền của 1 quyển vở là: 40.000 : 5 = 8.000 (đồng). Chọn đáp án 8.000 đồng.'
        ],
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
        hint: 'Từ việc giảm chiều dài 6 cm được hình vuông, suy ra chiều dài = chiều rộng + 6 cm rồi thế vào nửa chu vi 42 cm.',
        solution: 'Chiều rộng là 18 cm, chiều dài là 24 cm; diện tích là 24 × 18 = 432 cm².',
        steps: [
          'Phương pháp giải: Biểu diễn chiều dài theo chiều rộng rồi thay vào nửa chu vi.',
          'Nửa chu vi hình chữ nhật là: 84 : 2 = 42 (cm).',
          'Giảm chiều dài 6 cm được hình vuông nên chiều dài = chiều rộng + 6 cm.',
          'Thay vào nửa chu vi: chiều rộng + (chiều rộng + 6) = 42 → chiều rộng là: (42 - 6) : 2 = 18 (cm).',
          'Chiều dài là: 18 + 6 = 24 (cm). Diện tích hình chữ nhật là: 24 × 18 = 432 (cm²). Chọn đáp án 432 cm².'
        ],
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
        hint: 'Thế số bi của Dũng = Hùng - 5 và số bi của Tuấn = Hùng + 7 vào tổng 68 viên bi.',
        solution: '3 lần số bi của Hùng + 2 = 68 → Hùng có 22 viên; Tuấn có 22 + 7 = 29 viên bi.',
        steps: [
          'Phương pháp giải: Thay số bi của Dũng và Tuấn theo số bi của Hùng.',
          'Ta có: Dũng = Hùng - 5; Tuấn = Hùng + 7.',
          'Thay vào tổng số bi: Hùng + (Hùng - 5) + (Hùng + 7) = 68.',
          'Suy ra 3 lần số bi của Hùng cộng thêm 2 bằng 68, nên 3 lần số bi của Hùng là: 68 - 2 = 66 (viên).',
          'Số bi của Hùng là: 66 : 3 = 22 (viên). Số bi của Tuấn là: 22 + 7 = 29 (viên). Chọn đáp án 29 viên.'
        ],
        svgType: 'substitution_scale',
        svgData: { val1: 'Dũng = Hùng - 5 | Tuấn = Hùng + 7', val2: 'Tổng = 68 viên → Tuấn: ?' }
      },
      {
        id: 158,
        level: 'Vận dụng',
        title: 'Ba thùng dầu và trung bình cộng',
        question: 'Tổng số dầu trong 3 thùng A, B, C là 120 lít. Biết số dầu thùng C lúc đầu bằng trung bình cộng số dầu của hai thùng A và B lúc đầu. Nếu chuyển 10 lít từ thùng A sang thùng B thì thùng B nhiều hơn thùng A đúng 4 lít. Hỏi lúc đầu thùng A có bao nhiêu lít dầu?',
        options: ['32 lít', '40 lít', '46 lít', '48 lít'],
        correctIndex: 3,
        hint: 'Vì C bằng trung bình cộng của A và B nên A + B = 2 × C. Thay vào tổng 120 lít để tìm riêng tổng (A + B) trước.',
        solution: 'Thay A + B = 2 × C tìm được C = 40 lít, A + B = 80 lít. Sau chuyển A còn (80 - 4) : 2 = 38 lít, nên lúc đầu A có 48 lít.',
        steps: [
          'Phương pháp giải: Dùng phép thế để tìm tổng A + B, sau đó tìm A qua tổng - hiệu.',
          'Vì C = (A + B) : 2 nên A + B = 2 × C. Thay vào tổng: 2 × C + C = 120 → 3 × C = 120 → C = 40 (lít).',
          'Tổng số dầu của thùng A và thùng B là: 120 - 40 = 80 (lít).',
          'Khi chuyển 10 lít từ A sang B, tổng vẫn là 80 lít và thùng B mới hơn thùng A mới là 4 lít.',
          'Số dầu thùng A sau khi chuyển là: (80 - 4) : 2 = 38 (lít). Lúc đầu thùng A có: 38 + 10 = 48 (lít). Chọn đáp án 48 lít.'
        ],
        svgType: 'substitution_scale',
        svgData: { val1: 'A + B = 2 × C | A + B + C = 120 lít', val2: 'Thùng A lúc đầu: ?' }
      },
      {
        id: 159,
        level: 'Vận dụng',
        title: 'Thế hiệu hai nhóm túi hạt giống',
        question: 'Cửa hàng có hai loại túi hạt giống: 3 túi loại lớn và 5 túi loại nhỏ nặng tất cả 19 kg; còn 2 túi loại lớn và 5 túi loại nhỏ nặng tất cả 16 kg. Hỏi 1 túi hạt giống loại nhỏ nặng bao nhiêu ki-lô-gam?',
        options: ['1,5 kg', '2 kg', '2,5 kg', '3 kg'],
        correctIndex: 1,
        hint: 'So sánh hai nhóm để thấy hiệu khối lượng 19 - 16 chính là khối lượng của 1 túi lớn, sau đó thế vào tìm 1 túi nhỏ.',
        solution: '1 túi lớn nặng 3 kg; thay vào 2 túi lớn + 5 túi nhỏ = 16 kg được 5 túi nhỏ = 10 kg, nên 1 túi nhỏ nặng 2 kg.',
        steps: [
          'Phương pháp giải: Tìm khối lượng 1 túi lớn bằng phép khử, rồi thế vào biểu thức còn lại.',
          'Nhóm đầu hơn nhóm sau đúng 1 túi lớn, nên 1 túi lớn nặng: 19 - 16 = 3 (kg).',
          'Thay 1 túi lớn = 3 kg vào (2 túi lớn + 5 túi nhỏ = 16 kg): 2 × 3 + 5 túi nhỏ = 16.',
          'Khối lượng 5 túi nhỏ là: 16 - 6 = 10 (kg). Vậy 1 túi nhỏ nặng: 10 : 5 = 2 (kg). Chọn đáp án 2 kg.'
        ],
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
        hint: 'Thay 1 quả bí đỏ trên cân thứ nhất bằng (1 quả bưởi + 4 quả cam) để chỉ còn bưởi và cam.',
        solution: 'Thế 1 bí đỏ = 1 bưởi + 4 cam vào cân đầu được 3 bưởi + 4 cam = 13 cam → 3 bưởi = 9 cam → 1 bưởi = 3 cam.',
        steps: [
          'Phương pháp giải: Thế khối lượng quả bí đỏ bằng quả bưởi và quả cam.',
          'Thay 1 bí đỏ = 1 bưởi + 4 cam vào cân thứ nhất: (1 bưởi + 4 cam) + 2 bưởi = 13 cam.',
          'Suy ra: 3 quả bưởi + 4 quả cam = 13 quả cam.',
          'Bớt cả hai bên đi 4 quả cam ta được: 3 quả bưởi = 9 quả cam.',
          'Vậy 1 quả bưởi nặng bằng: 9 : 3 = 3 (quả cam). Chọn đáp án 3 quả cam.'
        ],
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
        hint: 'Ghép hai cặp số có phần thập phân cộng lại thành số nguyên: (12,7 + 7,3) và (5,8 + 4,2).',
        solution: '(12,7 + 7,3) + (5,8 + 4,2) = 20 + 10 = 30.',
        steps: [
          'Phương pháp giải: Áp dụng tính chất giao hoán và kết hợp của phép cộng.',
          'Nhóm biểu thức: (12,7 + 7,3) + (5,8 + 4,2).',
          'Tính từng ngoặc: 20 + 10 = 30. Chọn đáp án 30.'
        ],
        svgType: 'fast_calc_cards',
        svgData: { val1: '12,7 + 5,8 + 7,3 + 4,2', val2: 'Ghép cặp tròn chục: ?', val3: '(12,7 + 7,3) + (5,8 + 4,2)' }
      },
      {
        id: 162,
        level: 'Nhận biết',
        title: 'Tích đặc biệt 0,25 × 4',
        question: 'Tính bằng cách thuận tiện nhất: 0,25 × 7,8 × 4',
        options: ['7,8', '15,6', '78', '0,78'],
        correctIndex: 0,
        hint: 'Nhớ cặp tích đẹp: 0,25 × 4 = 1.',
        solution: '(0,25 × 4) × 7,8 = 1 × 7,8 = 7,8.',
        steps: [
          'Phương pháp giải: Giao hoán và kết hợp 0,25 với 4.',
          'Viết lại biểu thức: (0,25 × 4) × 7,8 = 1 × 7,8 = 7,8. Chọn đáp án 7,8.'
        ],
        svgType: 'fast_calc_cards',
        svgData: { val1: '0,25 × 7,8 × 4', val2: 'Kết quả: ?', val3: '0,25 × 4 = 1' }
      },
      {
        id: 163,
        level: 'Nhận biết',
        title: 'Đặt thừa số chung cơ bản',
        question: 'Tính giá trị biểu thức sau bằng cách hợp lý nhất: 3,6 × 45 + 3,6 × 55',
        options: ['36', '360', '3.600', '396'],
        correctIndex: 1,
        hint: 'Đưa thừa số chung 3,6 ra ngoài dấu ngoặc: 3,6 × (45 + 55).',
        solution: '3,6 × (45 + 55) = 3,6 × 100 = 360.',
        steps: [
          'Phương pháp giải: Áp dụng tính chất phân phối giữa phép nhân và phép cộng.',
          'Biểu thức bằng: 3,6 × (45 + 55) = 3,6 × 100 = 360. Chọn đáp án 360.'
        ],
        svgType: 'fast_calc_cards',
        svgData: { val1: '3,6 × 45 + 3,6 × 55', val2: 'Kết quả: ?', val3: '3,6 × (45 + 55)' }
      },
      {
        id: 164,
        level: 'Thông hiểu',
        title: 'Ghép hai cặp tích tròn chục, tròn trăm',
        question: 'Tính nhanh giá trị biểu thức: 2,5 × 12,5 × 4 × 8',
        options: ['100', '400', '1.000', '10.000'],
        correctIndex: 2,
        hint: 'Sử dụng hai cặp tích quen thuộc: 2,5 × 4 = 10 và 12,5 × 8 = 100.',
        solution: '(2,5 × 4) × (12,5 × 8) = 10 × 100 = 1.000.',
        steps: [
          'Phương pháp giải: Kết hợp từng cặp số cho tích là số tròn chục, tròn trăm.',
          'Nhóm: (2,5 × 4) × (12,5 × 8) = 10 × 100 = 1.000. Chọn đáp án 1.000.'
        ],
        svgType: 'fast_calc_cards',
        svgData: { val1: '2,5 × 12,5 × 4 × 8', val2: 'Kết quả: ?', val3: '(2,5 × 4) × (12,5 × 8)' }
      },
      {
        id: 165,
        level: 'Thông hiểu',
        title: 'Nhận diện thừa số ẩn nhân với 1',
        question: 'Tính giá trị biểu thức sau bằng cách thuận tiện: 4,8 × 19 + 4,8 × 80 + 4,8',
        options: ['475,2', '480', '484,8', '4.800'],
        correctIndex: 1,
        hint: 'Viết số hạng cuối cùng 4,8 thành 4,8 × 1 rồi đặt thừa số chung 4,8 ra ngoài.',
        solution: '4,8 × (19 + 80 + 1) = 4,8 × 100 = 480.',
        steps: [
          'Phương pháp giải: Đưa về dạng tích có thừa số chung bằng cách viết 4,8 = 4,8 × 1.',
          'Biểu thức bằng: 4,8 × 19 + 4,8 × 80 + 4,8 × 1 = 4,8 × (19 + 80 + 1).',
          'Tính tiếp: 4,8 × 100 = 480. Chọn đáp án 480.'
        ],
        svgType: 'fast_calc_cards',
        svgData: { val1: '4,8 × 19 + 4,8 × 80 + 4,8 × 1', val2: 'Kết quả: ?', val3: '4,8 × (19 + 80 + 1)' }
      },
      {
        id: 166,
        level: 'Thông hiểu',
        title: 'Chuyển phép chia cho 0,25 thành phép nhân',
        question: 'Tính nhanh giá trị biểu thức: 15,6 : 0,25 + 15,6 × 6',
        options: ['146', '150', '156', '165'],
        correctIndex: 2,
        hint: 'Nhớ rằng chia một số cho 0,25 chính là nhân số đó với 4.',
        solution: '15,6 × 4 + 15,6 × 6 = 15,6 × (4 + 6) = 15,6 × 10 = 156.',
        steps: [
          'Phương pháp giải: Đổi phép chia cho 0,25 thành phép nhân với 4 để xuất hiện thừa số chung 15,6.',
          'Vì 1 : 0,25 = 4 nên 15,6 : 0,25 = 15,6 × 4.',
          'Biểu thức trở thành: 15,6 × 4 + 15,6 × 6 = 15,6 × (4 + 6) = 15,6 × 10 = 156. Chọn đáp án 156.'
        ],
        svgType: 'fast_calc_cards',
        svgData: { val1: '15,6 : 0,25 + 15,6 × 6', val2: 'Kết quả: ?', val3: 'Chia 0,25 = Nhân 4' }
      },
      {
        id: 167,
        level: 'Thông hiểu',
        title: 'Tổng dãy phân số khử liên tiếp',
        question: 'Tính tổng sau một cách thuận tiện nhất: 1/2 + 1/6 + 1/12 + 1/20 + 1/30',
        options: ['4/5', '5/6', '6/7', '1'],
        correctIndex: 1,
        hint: 'Tách mỗi phân số thành hiệu hai phân số: 1/2 = 1 - 1/2; 1/6 = 1/2 - 1/3; 1/12 = 1/3 - 1/4...',
        solution: 'Các phân số ở giữa tự khử nhau chỉ còn 1 - 1/6 = 5/6.',
        steps: [
          'Phương pháp giải: Viết mẫu số dưới dạng tích hai số tự nhiên liên tiếp rồi tách hiệu.',
          'Ta có: 1/2 = 1 - 1/2; 1/6 = 1/2 - 1/3; 1/12 = 1/3 - 1/4; 1/20 = 1/4 - 1/5; 1/30 = 1/5 - 1/6.',
          'Cộng lại và triệt tiêu các cặp đối nhau ở giữa, chỉ còn: 1 - 1/6 = 5/6. Chọn đáp án 5/6.'
        ],
        svgType: 'fast_calc_cards',
        svgData: { val1: '1/2 + 1/6 + 1/12 + 1/20 + 1/30', val2: 'Tổng rút gọn: ?', val3: '(1 - 1/2) + (1/2 - 1/3) + ...' }
      },
      {
        id: 168,
        level: 'Vận dụng',
        title: 'Quan sát thừa số bằng 0 trước khi tính',
        question: 'Tính nhanh giá trị biểu thức: (100 + 99 + 98 + ... + 1) × (15 × 6 - 90)',
        options: ['0', '100', '5.050', '9.000'],
        correctIndex: 0,
        hint: 'Hãy tính giá trị của ngoặc thứ hai (15 × 6 - 90) trước khi vội tính tổng ở ngoặc đầu tiên!',
        solution: 'Vì 15 × 6 - 90 = 90 - 90 = 0 nên tích có một thừa số bằng 0, kết quả bằng 0.',
        steps: [
          'Phương pháp giải: Kiểm tra các thừa số đặc biệt (như 0 hoặc 1) trước khi thực hiện phép tính dài.',
          'Xét ngoặc thứ hai: 15 × 6 - 90 = 90 - 90 = 0.',
          'Vì số nào nhân với 0 cũng bằng 0 nên giá trị biểu thức bằng 0. Chọn đáp án 0.'
        ],
        svgType: 'fast_calc_cards',
        svgData: { val1: '(Tổng 1→100) × (15 × 6 - 90)', val2: 'Giá trị tích: ?', val3: 'Chú ý thừa số thứ hai!' }
      },
      {
        id: 169,
        level: 'Vận dụng',
        title: 'Đặt thừa số chung rồi chia gọn',
        question: 'Tính giá trị của biểu thức: (1,2 + 2,4 + 3,6 + 4,8 + 6,0 + 7,2 + 8,4 + 9,6) : 1,2',
        options: ['32', '36', '42', '43,2'],
        correctIndex: 1,
        hint: 'Nhận xét mỗi số hạng trong ngoặc đều là bội của 1,2 (1,2 × 1; 1,2 × 2; ...; 1,2 × 8). Hãy đặt 1,2 ra ngoài ngoặc trước khi chia.',
        solution: '1,2 × (1 + 2 + ... + 8) : 1,2 = 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 = 36.',
        steps: [
          'Phương pháp giải: Đưa thừa số chung 1,2 ra ngoài dấu ngoặc để rút gọn phép chia.',
          'Biểu thức trong ngoặc viết thành: 1,2 × (1 + 2 + 3 + 4 + 5 + 6 + 7 + 8).',
          'Chia cho 1,2 ta còn: 1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 = (1 + 8) × 8 : 2 = 36. Chọn đáp án 36.'
        ],
        svgType: 'fast_calc_cards',
        svgData: { val1: '(1,2 + 2,4 + ... + 9,6) : 1,2', val2: 'Kết quả: ?', val3: 'Tách 1,2 × (1 + 2 + ... + 8)' }
      },
      {
        id: 170,
        level: 'Vận dụng',
        title: 'Tách số theo tính chất phân phối của phép nhân',
        question: 'Tính giá trị biểu thức: (250 × 249 - 1) : (248 × 250 + 249)',
        options: ['0', '1', '2', '249'],
        correctIndex: 1,
        hint: 'Tách số 249 ở số bị chia thành (248 + 1) rồi áp dụng tính chất phân phối của phép nhân với 250.',
        solution: '250 × (248 + 1) - 1 = 250 × 248 + 250 - 1 = 250 × 248 + 249, đúng bằng số chia nên thương bằng 1.',
        steps: [
          'Phương pháp giải: Biến đổi số bị chia sao cho giống với số chia.',
          'Xét số bị chia: 250 × 249 - 1 = 250 × (248 + 1) - 1.',
          'Áp dụng tính chất phân phối: 250 × 248 + 250 - 1 = 250 × 248 + 249.',
          'Ta thấy số bị chia bằng đúng số chia (248 × 250 + 249), nên thương bằng 1. Chọn đáp án 1.'
        ],
        svgType: 'fast_calc_cards',
        svgData: { val1: '(250 × 249 - 1) : (248 × 250 + 249)', val2: 'Thương bằng: ?', val3: 'Tách 249 = 248 + 1' }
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
        hint: 'Khi trồng cây ở cả hai đầu đường thẳng: Số cây = Số khoảng + 1.',
        solution: 'Số khoảng là 120 : 6 = 20 khoảng; vì trồng cả hai đầu nên số cây là 20 + 1 = 21 cây.',
        steps: [
          'Phương pháp giải: Xác định đúng dạng bài trồng cây trên đường thẳng có cả hai đầu.',
          'Số khoảng cách trên đoạn đường dài 120 m là: 120 : 6 = 20 (khoảng).',
          'Do cả hai đầu đường đều trồng cây nên số cây trồng được là: 20 + 1 = 21 (cây). Chọn đáp án 21 cây.'
        ],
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
        hint: 'Trên đường khép kín (hình tròn, chu vi hình vuông, hình chữ nhật), số chậu hoa bằng đúng số khoảng cách.',
        solution: 'Vì là đường khép kín nên số chậu hoa đúng bằng số khoảng: 90 : 3 = 30 chậu.',
        steps: [
          'Phương pháp giải: Trồng cây theo đường khép kín có Số cây = Số khoảng.',
          'Số chậu hoa cần đặt xung quanh vườn hoa là: 90 : 3 = 30 (chậu). Chọn đáp án 30 chậu.'
        ],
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
        hint: 'Khi trồng cây một đầu có, một đầu không có: Số cây = Số khoảng.',
        solution: 'Trồng ở một đầu nên số cây bằng số khoảng: 50 : 5 = 10 cây.',
        steps: [
          'Phương pháp giải: Áp dụng công thức trồng cây chỉ có ở một đầu: Số cây = Số khoảng.',
          'Số cây trồng được dọc theo bức tường là: 50 : 5 = 10 (cây). Chọn đáp án 10 cây.'
        ],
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
        hint: 'Tính số cây ở một bên đường (có cả hai đầu) rồi nhân đôi để ra tổng số cây của cả hai bên đường.',
        solution: 'Một bên đường có 240 : 8 + 1 = 31 cây; cả hai bên đường có 31 × 2 = 62 cây.',
        steps: [
          'Phương pháp giải: Tính số cây một bên đường rồi nhân 2.',
          'Số khoảng trên một bên đường là: 240 : 8 = 30 (khoảng).',
          'Số cây ở một bên đường (có cả hai đầu) là: 30 + 1 = 31 (cây).',
          'Tổng số cây ở cả hai bên đường là: 31 × 2 = 62 (cây). Chọn đáp án 62 cây.'
        ],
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
        hint: 'Khi không trồng/không đặt ở cả hai đầu: Số vật = Số khoảng - 1.',
        solution: 'Số khoảng là 45 : 3 = 15 khoảng; do không đặt ở hai đầu nên số chậu là 15 - 1 = 14 chậu.',
        steps: [
          'Phương pháp giải: Áp dụng công thức đường thẳng không có ở cả hai đầu: Số chậu = Số khoảng - 1.',
          'Số khoảng cách dài 3 m trên hành lang 45 m là: 45 : 3 = 15 (khoảng).',
          'Số chậu cây đặt được là: 15 - 1 = 14 (chậu). Chọn đáp án 14 chậu.'
        ],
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
        hint: 'Tính chu vi mảnh vườn hình chữ nhật, rồi chia cho khoảng cách 3 m vì hàng rào là đường khép kín.',
        solution: 'Chu vi vườn là (36 + 24) × 2 = 120 m; số cọc cần đóng là 120 : 3 = 40 chiếc.',
        steps: [
          'Phương pháp giải: Rào quanh vườn là bài toán đường khép kín (Số cọc = Chu vi : Khoảng cách).',
          'Chu vi mảnh vườn hình chữ nhật là: (36 + 24) × 2 = 120 (m).',
          'Vì 36 m và 24 m đều chia hết cho 3 m nên bốn góc đều vừa khớp vị trí đóng cọc.',
          'Số chiếc cọc cần tất cả là: 120 : 3 = 40 (chiếc). Chọn đáp án 40 chiếc.'
        ],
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
        solution: 'Số khoảng cách là 16 - 1 = 15 khoảng, nên chiều dài đoạn đường là 15 × 4 = 60 m.',
        steps: [
          'Phương pháp giải: Tính số khoảng cách giữa các cây (Số khoảng = Số cây - 1) rồi nhân với độ dài một khoảng.',
          'Số khoảng cách giữa 16 cây là: 16 - 1 = 15 (khoảng).',
          'Đoạn đường từ cây đầu tiên đến cây cuối cùng dài: 15 × 4 = 60 (m). Chọn đáp án 60 m.'
        ],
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
        hint: 'Phần đường trồng cây đi từ mép cổng bên này vòng quanh sân đến mép cổng bên kia dài 160 - 8 = 152 m và có trồng ở cả hai đầu (hai mép cổng).',
        solution: 'Đoạn đường trồng cây dài 152 m và có cả hai đầu tại hai mép cổng, nên số cây là 152 : 4 + 1 = 39 cây.',
        steps: [
          'Phương pháp giải: Đưa bài toán về trồng cây trên đoạn đường thẳng mở có chiều dài bằng chu vi trừ bề rộng cổng.',
          'Phần chu vi dùng để trồng cây (nối từ mép cổng này vòng qua 4 cạnh tới mép cổng kia) dài là: 160 - 8 = 152 (m).',
          'Vì ở cả hai mép cổng đều trồng cây nên đây là trường hợp có cây ở cả hai đầu.',
          'Số cây trồng được quanh sân trường là: 152 : 4 + 1 = 38 + 1 = 39 (cây). Chọn đáp án 39 cây.'
        ],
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
        hint: 'Tính số cột đèn ở một bên cầu trước, nhân đôi để tìm tổng số cột đèn hai bên, rồi nhân với chi phí mỗi cột.',
        solution: 'Mỗi bên cầu có 300 : 15 + 1 = 21 cột; cả hai bên có 42 cột; tổng chi phí là 42 × 2,5 = 105 triệu đồng.',
        steps: [
          'Phương pháp giải: Tìm tổng số cột đèn ở hai bên cầu rồi nhân với đơn giá lắp đặt.',
          'Số cột đèn ở một bên thành cầu là: 300 : 15 + 1 = 21 (cột).',
          'Tổng số cột đèn ở cả hai bên thành cầu là: 21 × 2 = 42 (cột).',
          'Tổng chi phí lắp đặt là: 42 × 2.500.000 = 105.000.000 (đồng) = 105 triệu đồng. Chọn đáp án 105 triệu đồng.'
        ],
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
        hint: 'Từ cột thứ 1 đến cột thứ 10 có 9 khoảng cách; từ cột thứ 10 đến cột thứ 22 có 12 khoảng cách.',
        solution: 'Mỗi khoảng đi hết 27 : 9 = 3 phút; từ cột 10 đến cột 22 có 12 khoảng nên mất 12 × 3 = 36 phút.',
        steps: [
          'Phương pháp giải: Quy về số khoảng cách giữa các cột cây số rồi rút về thời gian đi 1 khoảng.',
          'Số khoảng cách từ cột thứ nhất đến cột thứ 10 là: 10 - 1 = 9 (khoảng).',
          'Thời gian An đi hết mỗi khoảng cách là: 27 : 9 = 3 (phút).',
          'Số khoảng cách từ cột thứ 10 đến cột thứ 22 là: 22 - 10 = 12 (khoảng).',
          'Thời gian An đi tiếp là: 12 × 3 = 36 (phút). Chọn đáp án 36 phút.'
        ],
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
        hint: 'Mỗi năm tuổi mẹ và tuổi con đều tăng thêm 1 nên hiệu số tuổi giữa hai mẹ con không bao giờ thay đổi.',
        solution: 'Hiệu số tuổi luôn không đổi và bằng 36 - 9 = 27 tuổi.',
        steps: [
          'Phương pháp giải: Vận dụng tính chất hiệu số tuổi của hai người không thay đổi theo thời gian.',
          'Hiện nay mẹ hơn con số tuổi là: 36 - 9 = 27 (tuổi).',
          '5 năm nữa mẹ vẫn hơn con đúng 27 tuổi. Chọn đáp án 27 tuổi.'
        ],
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
        hint: 'Mỗi năm, cả anh và em đều tăng 1 tuổi nên tổng số tuổi của hai anh em tăng thêm 2 tuổi.',
        solution: 'Tổng tuổi cần tăng là 38 - 26 = 12 tuổi; mỗi năm tổng tăng 2 tuổi nên cần 12 : 2 = 6 năm.',
        steps: [
          'Phương pháp giải: Tính số tuổi tổng cộng cần tăng thêm rồi chia cho 2 (vì có 2 người).',
          'Tổng số tuổi của hai anh em hiện nay là: 16 + 10 = 26 (tuổi).',
          'Tổng số tuổi cần tăng thêm là: 38 - 26 = 12 (tuổi).',
          'Mỗi năm tổng số tuổi hai anh em tăng thêm 2 tuổi, nên sau số năm là: 12 : 2 = 6 (năm). Chọn đáp án 6 năm.'
        ],
        svgType: 'age_timeline',
        svgData: { val1: 'Hiện nay: Anh 16, Em 10 (Tổng 26)', val2: 'Sau ? năm tổng tuổi bằng 38' }
      },
      {
        id: 183,
        level: 'Nhận biết',
        title: 'Tổng và hiệu tuổi hai chị em',
        question: 'Hiện nay tổng số tuổi của hai chị em là 28 tuổi, biết chị hơn em 6 tuổi. Hỏi hiện nay em bao nhiêu tuổi?',
        options: ['10 tuổi', '11 tuổi', '12 tuổi', '17 tuổi'],
        correctIndex: 1,
        hint: 'Áp dụng công thức tìm số bé trong bài toán Tổng - Hiệu: (Tổng - Hiệu) : 2.',
        solution: 'Tuổi em hiện nay là (28 - 6) : 2 = 11 tuổi.',
        steps: [
          'Phương pháp giải: Áp dụng dạng toán tìm hai số khi biết tổng và hiệu.',
          'Số tuổi của em hiện nay là: (28 - 6) : 2 = 11 (tuổi). Chọn đáp án 11 tuổi.'
        ],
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
        hint: 'Tính hiệu số tuổi của bố và con, rồi giải bài toán Hiệu - Tỉ ở thời điểm tuổi bố gấp 3 lần tuổi con.',
        solution: 'Bố luôn hơn con 28 tuổi; khi bố gấp 3 lần con thì tuổi con là 28 : 2 = 14 tuổi, tức sau 14 - 12 = 2 năm.',
        steps: [
          'Phương pháp giải: Dựa vào hiệu số tuổi không đổi để đưa về bài toán Hiệu - Tỉ.',
          'Hiệu số tuổi giữa bố và con là: 40 - 12 = 28 (tuổi).',
          'Khi tuổi bố gấp 3 lần tuổi con, hiệu số phần bằng nhau là: 3 - 1 = 2 (phần).',
          'Tuổi con khi đó là: 28 : 2 = 14 (tuổi).',
          'Số năm cần thêm là: 14 - 12 = 2 (năm). Chọn đáp án 2 năm.'
        ],
        svgType: 'age_timeline',
        svgData: { val1: 'Hiện nay: Bố 40, Con 12 (Hiệu 28)', val2: 'Sau ? năm: Bố = 3 × Con' }
      },
      {
        id: 185,
        level: 'Thông hiểu',
        title: 'Biết tổng tuổi ở quá khứ và tỉ số hiện tại',
        question: 'Hiện nay tuổi con bằng 1/4 tuổi mẹ. Cách đây 4 năm, tổng số tuổi của hai mẹ con là 37 tuổi. Hỏi hiện nay mẹ bao nhiêu tuổi?',
        options: ['32 tuổi', '36 tuổi', '40 tuổi', '44 tuổi'],
        correctIndex: 1,
        hint: 'Đưa tổng số tuổi cách đây 4 năm về hiện nay bằng cách cộng thêm 4 × 2 = 8 tuổi, sau đó giải Tổng - Tỉ.',
        solution: 'Tổng tuổi hiện nay là 37 + 8 = 45 tuổi; tuổi mẹ chiếm 4/5 tổng nên mẹ 36 tuổi.',
        steps: [
          'Phương pháp giải: Quy đổi tổng số tuổi về cùng thời điểm hiện nay với tỉ số tuổi.',
          'Tổng số tuổi của hai mẹ con hiện nay là: 37 + 4 × 2 = 45 (tuổi).',
          'Coi tuổi con hiện nay là 1 phần thì tuổi mẹ là 4 phần. Tổng số phần là: 1 + 4 = 5 (phần).',
          'Tuổi mẹ hiện nay là: 45 : 5 × 4 = 36 (tuổi). Chọn đáp án 36 tuổi.'
        ],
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
        hint: 'Hiệu số tuổi giữa ông và cháu luôn bằng 54 tuổi. Tìm tuổi cháu lúc ông gấp 7 lần tuổi cháu rồi so với 11 tuổi.',
        solution: 'Hiệu tuổi 54 ứng với 7 - 1 = 6 phần → tuổi cháu lúc đó là 9 tuổi → trước đây 11 - 9 = 2 năm.',
        steps: [
          'Phương pháp giải: Dùng hiệu số tuổi không đổi để tìm tuổi cháu ở thời điểm quá khứ.',
          'Hiệu số tuổi của ông và cháu là: 65 - 11 = 54 (tuổi).',
          'Khi tuổi ông gấp 7 lần tuổi cháu, hiệu số phần bằng nhau là: 7 - 1 = 6 (phần).',
          'Tuổi cháu khi đó là: 54 : 6 = 9 (tuổi).',
          'Thời điểm đó cách hiện nay về trước là: 11 - 9 = 2 (năm). Chọn đáp án 2 năm.'
        ],
        svgType: 'age_timeline',
        svgData: { val1: 'Hiện nay: Ông 65, Cháu 11 (Hiệu 54)', val2: 'Trước đây ? năm: Ông = 7 × Cháu' }
      },
      {
        id: 187,
        level: 'Thông hiểu',
        title: 'Tuổi bố con sau 3 năm',
        question: 'Ba năm trước tổng số tuổi của hai bố con là 42 tuổi. Hiện nay tuổi bố gấp 3 lần tuổi con. Tính tuổi con hiện nay.',
        options: ['10 tuổi', '11 tuổi', '12 tuổi', '14 tuổi'],
        correctIndex: 2,
        hint: 'Ba năm trước tổng là 42 tuổi thì hiện nay tổng tăng thêm 3 × 2 = 6 tuổi thành 48 tuổi.',
        solution: 'Tổng tuổi hiện nay là 48 tuổi; con chiếm 1 phần trong 4 phần nên con 48 : 4 = 12 tuổi.',
        steps: [
          'Phương pháp giải: Tính tổng số tuổi hiện nay rồi giải bài toán Tổng - Tỉ.',
          'Tổng số tuổi của hai bố con hiện nay là: 42 + 3 × 2 = 48 (tuổi).',
          'Hiện nay tuổi bố gấp 3 lần tuổi con, tổng số phần bằng nhau là: 3 + 1 = 4 (phần).',
          'Tuổi con hiện nay là: 48 : 4 = 12 (tuổi). Chọn đáp án 12 tuổi.'
        ],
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
        hint: 'Tính tổng tuổi bà và mẹ hiện nay (80 + 10 = 90), sau đó biểu diễn tuổi mẹ và tuổi bà theo số phần của tuổi con.',
        solution: 'Hiện nay bà + mẹ = 90 tuổi; coi con 1 phần thì mẹ 3 phần, bà 6 phần (tổng 9 phần) nên 1 phần = 10 tuổi.',
        steps: [
          'Phương pháp giải: Đưa tổng tuổi bà và mẹ về hiện nay rồi chia theo tỉ số phần.',
          'Tổng số tuổi của bà và mẹ hiện nay là: 80 + 5 × 2 = 90 (tuổi).',
          'Coi tuổi con hiện nay là 1 phần thì tuổi mẹ là 3 phần và tuổi bà là 3 × 2 = 6 (phần).',
          'Tổng số phần tuổi của bà và mẹ là: 3 + 6 = 9 (phần).',
          'Tuổi con hiện nay là: 90 : 9 = 10 (tuổi). Chọn đáp án 10 tuổi.'
        ],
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
        hint: 'Từ 2026 đến 2034 là 8 năm. So sánh hiệu số tuổi ở hai mốc: hiệu bằng 3 lần tuổi Na (năm 2026) và cũng bằng 1,5 lần tuổi Na (năm 2034).',
        solution: '3 × Na(2026) = 1,5 × Na(2034) nên Na(2034) gấp đôi Na(2026); hiệu 8 năm suy ra Na(2026) = 8 tuổi.',
        steps: [
          'Phương pháp giải: Biểu diễn hiệu số tuổi không đổi ở cả hai năm theo tuổi bé Na.',
          'Năm 2026, tuổi cô Mai gấp 4 lần tuổi Na nên hiệu số tuổi bằng: 4 - 1 = 3 (lần tuổi Na năm 2026).',
          'Năm 2034, tuổi cô Mai gấp 2,5 lần tuổi Na nên hiệu số tuổi bằng: 2,5 - 1 = 1,5 (lần tuổi Na năm 2034).',
          'Vì hiệu số tuổi không đổi nên 3 × tuổi Na(2026) = 1,5 × tuổi Na(2034), suy ra tuổi Na năm 2034 gấp 2 lần tuổi Na năm 2026.',
          'Từ năm 2026 đến năm 2034 tăng: 2034 - 2026 = 8 (tuổi). Vậy năm 2026 bé Na là: 8 : (2 - 1) = 8 (tuổi). Chọn đáp án 8 tuổi.'
        ],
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
        hint: 'Vì khoảng cách tuổi giữa anh cả – anh hai và anh hai – em út bằng nhau nên tuổi anh hai đúng bằng trung bình cộng tuổi của ba anh em.',
        solution: 'Tuổi anh hai = 36 : 3 = 12 tuổi; tổng tuổi anh cả và em út = 24 tuổi; vì cả gấp đôi út nên anh cả 16 tuổi.',
        steps: [
          'Phương pháp giải: Khai thác tính chất dãy số cách đều để tìm tuổi người ở giữa (anh hai).',
          'Vì hiệu tuổi (cả - hai) = (hai - út) nên tuổi anh hai là trung bình cộng của tuổi anh cả và em út, tức là bằng trung bình cộng của cả ba anh em.',
          'Tuổi người anh hai là: 36 : 3 = 12 (tuổi).',
          'Tổng số tuổi của người anh cả và người em út là: 36 - 12 = 24 (tuổi).',
          'Vì tuổi anh cả gấp đôi tuổi em út nên tuổi em út là: 24 : (2 + 1) = 8 (tuổi), tuổi anh cả là: 8 × 2 = 16 (tuổi). Chọn đáp án 16 tuổi.'
        ],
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
        solution: 'Chữ số 7 đứng ở hàng phần trăm nên có giá trị là 7/100 = 0,07.',
        steps: [
          'Phương pháp giải: Xác định đúng vị trí hàng của chữ số sau dấu phẩy.',
          'Trong số 458,273, chữ số 2 ở hàng phần mười, chữ số 7 ở hàng phần trăm, chữ số 3 ở hàng phần nghìn.',
          'Vậy giá trị của chữ số 7 là 7/100 hay 0,07. Chọn đáp án 0,07.'
        ],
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
        hint: 'Chữ số 3 viết bên trái một số có hai chữ số sẽ đứng ở hàng trăm.',
        solution: 'Số mới có dạng 3ab = 300 + ab, nên số đó tăng thêm 300 đơn vị.',
        steps: [
          'Phương pháp giải: Phân tích cấu tạo thập phân theo hàng.',
          'Gọi số tự nhiên có hai chữ số là ab. Khi viết thêm chữ số 3 vào bên trái ta được số có ba chữ số là 3ab.',
          'Ta có: 3ab = 300 + ab. Vậy số đó tăng thêm 300 đơn vị. Chọn đáp án 300 đơn vị.'
        ],
        svgType: 'number_digits',
        svgData: { val1: 'ab → 3ab = 300 + ab', val2: 'Số mới tăng thêm: ?', val3: 'Thêm chữ số 3 vào hàng trăm' }
      },
      {
        id: 193,
        level: 'Nhận biết',
        title: 'Viết thêm chữ số 0 vào bên phải số tự nhiên',
        question: 'Cho một số tự nhiên có hai chữ số. Nếu viết thêm chữ số 0 vào bên phải số đó thì ta được số mới gấp mấy lần số ban đầu?',
        options: ['2 lần', '5 lần', '10 lần', '100 lần'],
        correctIndex: 2,
        hint: 'Viết thêm một chữ số 0 vào bên phải một số tự nhiên nghĩa là nhân số đó với 10.',
        solution: 'Số ab0 = 10 × ab, nên số mới gấp 10 lần số ban đầu.',
        steps: [
          'Phương pháp giải: Phân tích sự dịch chuyển hàng khi viết thêm chữ số 0 bên phải.',
          'Gọi số ban đầu là ab. Viết thêm 0 vào bên phải được ab0 = ab × 10.',
          'Vậy số mới gấp 10 lần số ban đầu. Chọn đáp án 10 lần.'
        ],
        svgType: 'number_digits',
        svgData: { val1: 'ab → ab0', val2: 'Số mới gấp mấy lần số đầu?', val3: 'Dịch hàng chục sang trăm' }
      },
      {
        id: 194,
        level: 'Thông hiểu',
        title: 'Thêm chữ số 4 vào bên trái được số gấp 9 lần',
        question: 'Tìm một số tự nhiên có hai chữ số, biết rằng nếu viết thêm chữ số 4 vào bên trái số đó thì được số mới gấp 9 lần số ban đầu.',
        options: ['45', '50', '54', '80'],
        correctIndex: 1,
        hint: 'Phân tích 4ab = 400 + ab. Vì số mới gấp 9 lần số ban đầu nên 400 + ab = 9 × ab.',
        solution: '400 = 8 × ab nên ab = 400 : 8 = 50. Kiểm tra: 450 = 9 × 50.',
        steps: [
          'Phương pháp giải: Phân tích cấu tạo số để đưa về bài toán Hiệu - Tỉ.',
          'Gọi số cần tìm là ab. Khi viết thêm 4 vào bên trái ta được 4ab = 400 + ab.',
          'Theo đề bài: 400 + ab = 9 × ab.',
          'Cùng bớt ab ở hai bên: 8 × ab = 400 → ab = 400 : 8 = 50. Chọn đáp án 50.'
        ],
        svgType: 'number_digits',
        svgData: { val1: '4ab = 400 + ab = 9 × ab', val2: 'Số có hai chữ số ab là: ?' }
      },
      {
        id: 195,
        level: 'Thông hiểu',
        title: 'Đổi chỗ hai chữ số cho nhau',
        question: 'Tìm một số tự nhiên có hai chữ số, biết tổng hai chữ số bằng 11 và nếu đổi chỗ hai chữ số cho nhau ta được số mới lớn hơn số ban đầu 27 đơn vị.',
        options: ['38', '47', '56', '74'],
        correctIndex: 1,
        hint: 'Phân tích hiệu ba - ab = 9 × (b - a) = 27 để tìm hiệu b - a, rồi kết hợp với tổng b + a = 11.',
        solution: 'Tìm được b - a = 3 và b + a = 11, suy ra b = 7, a = 4. Số đó là 47.',
        steps: [
          'Phương pháp giải: Phân tích hiệu hai số có chữ số đảo ngược rồi đưa về Tổng - Hiệu hai chữ số.',
          'Gọi số ban đầu là ab (a < b). Số mới là ba.',
          'Ta có: ba - ab = (10 × b + a) - (10 × a + b) = 9 × (b - a) = 27 → b - a = 3.',
          'Biết b + a = 11 và b - a = 3, ta tìm được: b = (11 + 3) : 2 = 7; a = 7 - 3 = 4.',
          'Số cần tìm là 47 (thử lại: 74 - 47 = 27). Chọn đáp án 47.'
        ],
        svgType: 'number_digits',
        svgData: { val1: 'a + b = 11 | ba - ab = 27', val2: 'Số ban đầu ab là: ?' }
      },
      {
        id: 196,
        level: 'Thông hiểu',
        title: 'Viết thêm chữ số 5 vào bên phải',
        question: 'Tìm một số tự nhiên có hai chữ số, biết nếu viết thêm chữ số 5 vào bên phải số đó thì số đó tăng thêm 230 đơn vị.',
        options: ['23', '25', '28', '35'],
        correctIndex: 1,
        hint: 'Khi viết thêm 5 vào bên phải số ab, ta được số ab5 = 10 × ab + 5.',
        solution: '10 × ab + 5 - ab = 230 → 9 × ab = 225 → ab = 25.',
        steps: [
          'Phương pháp giải: Biểu diễn số mới theo số ban đầu: ab5 = 10 × ab + 5.',
          'Theo đề bài: (10 × ab + 5) - ab = 230.',
          'Suy ra: 9 × ab + 5 = 230 → 9 × ab = 225.',
          'Số cần tìm là: 225 : 9 = 25 (thử lại: 255 - 25 = 230). Chọn đáp án 25.'
        ],
        svgType: 'number_digits',
        svgData: { val1: 'ab5 = 10 × ab + 5 | ab5 - ab = 230', val2: 'Số ban đầu ab là: ?' }
      },
      {
        id: 197,
        level: 'Thông hiểu',
        title: 'Chuyển dấu phẩy của số thập phân sang phải',
        question: 'Tìm một số thập phân A, biết rằng nếu chuyển dấu phẩy của số A sang bên phải một chữ số thì ta được số B, và tổng của hai số A và B bằng 27,5.',
        options: ['2,2', '2,5', '2,75', '5,2'],
        correctIndex: 1,
        hint: 'Khi chuyển dấu phẩy sang bên phải một chữ số, số mới B gấp 10 lần số A ban đầu.',
        solution: 'Vì B = 10 × A nên tổng A + B = 11 × A = 27,5 → A = 27,5 : 11 = 2,5.',
        steps: [
          'Phương pháp giải: Xác định tỉ số khi dịch chuyển dấu phẩy sang phải 1 chữ số.',
          'Chuyển dấu phẩy của số A sang phải 1 chữ số ta được B = 10 × A.',
          'Khi đó tổng A + B gồm: 1 + 10 = 11 (lần số A).',
          'Số thập phân A là: 27,5 : 11 = 2,5 (thử lại: 2,5 + 25 = 27,5). Chọn đáp án 2,5.'
        ],
        svgType: 'number_digits',
        svgData: { val1: 'B = 10 × A | A + B = 27,5', val2: 'Số thập phân A: ?' }
      },
      {
        id: 198,
        level: 'Vận dụng',
        title: 'Xóa bỏ chữ số hàng trăm của số có ba chữ số',
        question: 'Tìm một số tự nhiên có ba chữ số, biết rằng nếu xóa bỏ chữ số hàng trăm của số đó thì ta được một số mới có hai chữ số và số ban đầu gấp 7 lần số mới đó.',
        options: ['150', '250', '350', '450'],
        correctIndex: 2,
        hint: 'Viết abc = 100 × a + bc = 7 × bc, suy ra 100 × a = 6 × bc, hay 50 × a = 3 × bc.',
        solution: 'Từ 50 × a = 3 × bc (với a từ 1 đến 9 và bc < 100), chỉ có a = 3, bc = 50 thỏa mãn. Số cần tìm là 350.',
        steps: [
          'Phương pháp giải: Phân tích cấu tạo số và sử dụng dấu hiệu chia hết cho 3 kết hợp giới hạn bc < 100.',
          'Gọi số ban đầu là abc (a khác 0). Khi xóa a còn lại số có hai chữ số là bc.',
          'Theo đề bài: 100 × a + bc = 7 × bc → 100 × a = 6 × bc → 50 × a = 3 × bc.',
          'Vì 50 không chia hết cho 3 nên a phải chia hết cho 3 (a có thể bằng 3, 6 hoặc 9).',
          'Nếu a = 3 thì bc = 150 : 3 = 50 (thỏa mãn). Nếu a ≥ 6 thì bc ≥ 100 (loại vì bc có 2 chữ số). Vậy số đó là 350.'
        ],
        svgType: 'number_digits',
        svgData: { val1: '100 × a + bc = 7 × bc', val2: 'Số có ba chữ số abc: ?' }
      },
      {
        id: 199,
        level: 'Vận dụng',
        title: 'Viết thêm chữ số 0 vào giữa hai chữ số',
        question: 'Tìm một số tự nhiên có hai chữ số, biết rằng nếu viết thêm chữ số 0 vào giữa hai chữ số của số đó thì được số mới có ba chữ số lớn gấp 9 lần số ban đầu.',
        options: ['25', '35', '45', '54'],
        correctIndex: 2,
        hint: 'Phân tích a0b = 100 × a + b và so sánh với 9 × (10 × a + b) = 90 × a + 9 × b.',
        solution: 'Rút gọn được 10 × a = 8 × b hay 5 × a = 4 × b → b = 5, a = 4. Số cần tìm là 45.',
        steps: [
          'Phương pháp giải: Phân tích cấu tạo hai số rồi giản ước biểu thức.',
          'Gọi số có hai chữ số là ab. Khi thêm 0 vào giữa ta được a0b.',
          'Ta có: 100 × a + b = 9 × (10 × a + b) = 90 × a + 9 × b.',
          'Cùng bớt 90 × a và b ở hai vế: 10 × a = 8 × b, suy ra 5 × a = 4 × b.',
          'Vì a là chữ số khác 0 và 5 không chia hết cho 4 nên a chia hết cho 4, suy ra a = 4 (vì nếu a = 8 thì b = 10, loại). Với a = 4 ta được b = 5. Số đó là 45.'
        ],
        svgType: 'number_digits',
        svgData: { val1: 'a0b = 9 × ab → 5 × a = 4 × b', val2: 'Số ban đầu ab: ?' }
      },
      {
        id: 200,
        level: 'Vận dụng',
        title: 'Hiệu hai số thập phân và chuyển dấu phẩy sang trái',
        question: 'Hiệu của hai số thập phân bằng 18,45. Nếu chuyển dấu phẩy của số bé sang bên trái một chữ số rồi cộng với số lớn thì được tổng bằng 45,4. Tìm số bé ban đầu.',
        options: ['22,5', '24,5', '25,4', '42,95'],
        correctIndex: 1,
        hint: 'Chuyển dấu phẩy của số bé sang trái 1 chữ số nghĩa là số bé mới bằng 0,1 lần số bé ban đầu. Thế số lớn = số bé + 18,45 vào tổng mới.',
        solution: '0,1 × số bé + (số bé + 18,45) = 45,4 → 1,1 × số bé = 26,95 → số bé = 24,5.',
        steps: [
          'Phương pháp giải: Kết hợp tính chất dịch dấu phẩy sang trái (chia cho 10, tức nhân 0,1) và phép thế.',
          'Gọi số bé ban đầu là B, số lớn là L. Ta có L = B + 18,45.',
          'Chuyển dấu phẩy của số bé sang trái 1 chữ số thì số mới bằng 0,1 × B.',
          'Thế vào tổng mới: 0,1 × B + B + 18,45 = 45,4 → 1,1 × B = 45,4 - 18,45 = 26,95.',
          'Số bé ban đầu là: 26,95 : 1,1 = 24,5 (thử lại: số lớn = 42,95; 2,45 + 42,95 = 45,4). Chọn đáp án 24,5.'
        ],
        svgType: 'number_digits',
        svgData: { val1: 'Lớn - Bé = 18,45 | 0,1×Bé + Lớn = 45,4', val2: 'Số bé ban đầu: ?' }
      }
    ]
  }
];
