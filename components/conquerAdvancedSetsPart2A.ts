import type { QuestionSet } from './conquerAdvancedSets';

export const QUESTION_SETS_PART2A: QuestionSet[] = [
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
        hint: 'Đi ngược từ kết quả cuối 90: đổi phép nhân với 3 thành phép chia cho 3, rồi đổi phép cộng 15 thành phép trừ 15.',
        hints: [
          'Đọc kỹ đề và xác định thứ tự các phép tính từ số ban đầu: cộng với 15 trước, sau đó nhân với 3 để được 90. Đây là dạng toán dùng phương pháp tính ngược từ cuối.',
          'Bước đầu tiên khi đi ngược từ kết quả cuối 90: phép tính cuối cùng là nhân với 3, nên muốn tìm số trước khi nhân ta thực hiện phép chia cho 3.',
          'Sau khi tìm được kết quả trước khi nhân với 3, em hãy thực hiện phép tính ngược của "cộng với 15" là trừ đi 15 để ra số cần tìm nhé!'
        ],
        solution: 'Tính ngược từ cuối: 90 : 3 = 30; 30 - 15 = 15. Đáp số: 15.',
        methodWhy: 'Bài toán cho biết kết quả cuối cùng sau hai phép tính liên tiếp và hỏi số ban đầu, nên dùng phương pháp tính ngược từ cuối (đảo ngược từng phép tính) là nhanh và chính xác nhất.',
        steps: [
          'Phân tích đề: Số cần tìm sau khi cộng thêm 15 rồi nhân với 3 thì bằng 90. Ta lần ngược lại từ 90 về số ban đầu.',
          'Tìm kết quả ngay trước khi nhân với 3 (đổi phép nhân thành phép chia): 90 : 3 = 30.',
          'Tìm số ban đầu (đổi phép cộng 15 thành phép trừ 15): 30 - 15 = 15.',
          'Kiểm tra lại: (15 + 15) × 3 = 30 × 3 = 90 (đúng với đề bài).'
        ],
        finalAnswer: '15',
        rememberTip: 'Khi tính ngược từ cuối, em luôn đi từ kết quả cuối cùng về đầu và đổi ngược dấu phép tính: cộng thành trừ, trừ thành cộng, nhân thành chia, chia thành nhân.',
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
        hint: 'Thực hiện ngược lại từ kết quả 13: cộng thêm 7 trước, rồi lấy kết quả nhân với 4.',
        hints: [
          'Xác định chuỗi biến đổi từ số An nghĩ: chia cho 4 rồi trừ đi 7 thì được 13. Em hãy áp dụng phương pháp tính ngược từ cuối.',
          'Phép tính cuối cùng là trừ đi 7 để được 13. Vậy trước khi trừ đi 7, kết quả bằng bao nhiêu? (Đổi trừ thành cộng).',
          'Khi đã có kết quả của phép chia cho 4, em hãy lấy kết quả đó nhân với 4 để tìm lại số An đã nghĩ nhé!'
        ],
        solution: 'Số trước khi trừ 7 là 20; số An đã nghĩ là 20 × 4 = 80.',
        methodWhy: 'Ta biết kết quả cuối cùng là 13 và thứ tự hai phép tính (chia 4, trừ 7), nên tính ngược từ cuối sẽ tìm thẳng ra số ban đầu mà không cần thử chọn.',
        steps: [
          'Phân tích đề: An lấy số đã nghĩ chia cho 4, được kết quả nào trừ đi 7 thì bằng 13.',
          'Tìm kết quả ngay trước khi trừ đi 7 (đổi trừ 7 thành cộng 7): 13 + 7 = 20.',
          'Tìm số An đã nghĩ (đổi chia 4 thành nhân 4): 20 × 4 = 80.',
          'Kiểm tra lại: 80 : 4 - 7 = 20 - 7 = 13 (đúng với đề bài).'
        ],
        finalAnswer: '80',
        rememberTip: 'Luôn thực hiện ngược lại từ phép tính ở cuối cùng trước, tuyệt đối không đảo ngược thứ tự các bước tính!',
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
        hints: [
          'Số ban đầu trải qua hai bước: nhân với 2,5, sau đó cộng thêm 4,8 để được 19,8. Hãy tính ngược lại từ 19,8.',
          'Trước khi cộng thêm 4,8 thì kết quả bằng bao nhiêu? Em hãy lấy 19,8 trừ đi 4,8.',
          'Kết quả vừa tìm được chính là số ban đầu nhân với 2,5. Hãy chia kết quả đó cho 2,5 để tìm số thập phân ban đầu!'
        ],
        solution: 'Tích tìm được là 15; số thập phân ban đầu là 15 : 2,5 = 6.',
        methodWhy: 'Dù đề bài dùng số thập phân, chuỗi phép tính vẫn đi theo một chiều từ số ban đầu ra kết quả cuối 19,8, nên tính ngược từ cuối vẫn là cách giải trực tiếp nhất.',
        steps: [
          'Phân tích đề: Số thập phân ban đầu nhân 2,5 rồi cộng 4,8 được 19,8.',
          'Tìm tích của số ban đầu với 2,5 (trước khi cộng 4,8): 19,8 - 4,8 = 15.',
          'Tìm số thập phân ban đầu (chia cho 2,5): 15 : 2,5 = 6.',
          'Kiểm tra lại: 6 × 2,5 + 4,8 = 15 + 4,8 = 19,8 (đúng).'
        ],
        finalAnswer: '6',
        rememberTip: 'Với số thập phân, cách tính ngược hoàn toàn giống số tự nhiên; tính xong em nhớ thử lại để chắc chắn không nhầm dấu phẩy.',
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
        hint: 'Tính số gạo còn lại ngay sau buổi sáng (45 + 35), số gạo đó tương ứng với 1/2 số gạo lúc đầu.',
        hints: [
          'Hãy vẽ sơ đồ theo diễn biến trong ngày: Lúc đầu → Buổi sáng bán 1/2 số gạo → Buổi chiều bán thêm 35 kg → Còn lại 45 kg. Ta tính ngược từ 45 kg.',
          'Trước khi bán 35 kg vào buổi chiều, cửa hàng còn lại bao nhiêu ki-lô-gam gạo? Hãy gộp số gạo còn lại và số gạo bán buổi chiều.',
          'Vì buổi sáng bán đúng 1/2 số gạo lúc đầu nên phần gạo còn lại sau buổi sáng chính bằng 1/2 số gạo lúc đầu. Từ đó em tính ra số gạo lúc đầu nhé!'
        ],
        solution: 'Trước buổi chiều còn 80 kg, nên lúc đầu cửa hàng có 80 × 2 = 160 kg gạo.',
        methodWhy: 'Số gạo thay đổi qua hai buổi bán liên tiếp và ta biết lượng gạo còn lại cuối ngày (45 kg), nên tính ngược từ cuối ngày về đầu ngày sẽ tìm được ngay số gạo ban đầu.',
        steps: [
          'Phân tích dữ kiện: Buổi chiều bán 35 kg thì còn 45 kg, vậy ta tìm được số gạo ngay sau buổi sáng.',
          'Số gạo còn lại sau buổi sáng (trước khi bán 35 kg vào buổi chiều) là: 45 + 35 = 80 (kg).',
          'Vì buổi sáng bán 1/2 số gạo ban đầu nên phân số chỉ số gạo còn lại sau buổi sáng là: 1 - 1/2 = 1/2 (số gạo lúc đầu).',
          'Số ki-lô-gam gạo lúc đầu cửa hàng có là: 80 × 2 = 160 (kg).'
        ],
        finalAnswer: '160 kg',
        rememberTip: 'Trong bài toán bớt đi một phân số rồi bớt thêm một số lượng cụ thể, khi tính ngược ta cộng lại phần số lượng cụ thể trước, rồi mới chia/nhân theo phân số còn lại.',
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
        hint: 'Tìm số bi trước khi mua thêm 8 viên, rồi xem số bi đó ứng với mấy phần của số bi ban đầu.',
        hints: [
          'Tóm tắt quá trình thay đổi số bi: Ban đầu → Cho Bình 1/3 số bi → Mua thêm 8 viên → Có 32 viên. Ta đi ngược từ kết quả cuối là 32 viên.',
          'Trước khi mua thêm 8 viên bi, Minh có bao nhiêu viên bi? (Lấy 32 trừ đi 8).',
          'Sau khi cho Bình 1/3 số bi, Minh còn lại 1 - 1/3 = 2/3 số bi ban đầu. Vậy kết quả bước 2 chính là 2/3 số bi ban đầu — em hãy tìm 3/3 (tức cả số bi ban đầu)!'
        ],
        solution: 'Trước khi mua thêm còn 24 viên, ứng với 2/3 số bi ban đầu, nên ban đầu Minh có 36 viên bi.',
        methodWhy: 'Số bi thay đổi theo từng bước (cho đi rồi mua thêm) và biết tổng cuối cùng là 32 viên, nên dùng tính ngược kết hợp tìm một số biết giá trị một phân số của nó.',
        steps: [
          'Phân tích dữ kiện: Minh có 32 viên bi sau khi đã mua thêm 8 viên, ta tìm số bi ngay trước lúc mua thêm.',
          'Số bi của Minh ngay sau khi cho Bình (trước khi mua thêm 8 viên) là: 32 - 8 = 24 (viên bi).',
          'Phân số chỉ số bi còn lại của Minh sau khi cho Bình 1/3 số bi là: 1 - 1/3 = 2/3 (số bi ban đầu).',
          'Vì 2/3 số bi ban đầu bằng 24 viên, nên 1/3 số bi ban đầu là: 24 : 2 = 12 (viên bi).',
          'Số bi ban đầu của Minh là: 12 × 3 = 36 (viên bi).'
        ],
        finalAnswer: '36 viên bi',
        rememberTip: 'Khi biết giá trị của một phân số (ví dụ 2/3 số bi là 24 viên), muốn tìm số ban đầu ta chia cho tử số để tìm 1 phần rồi nhân với mẫu số.',
        svgType: 'reverse_flow',
        svgData: { val1: 'Cho 1/3 → thêm 8 viên → 32 viên', val2: 'Ban đầu có ? viên bi' }
      },
      {
        id: 106,
        level: 'Thông hiểu',
        title: 'Người bán trứng ở chợ',
        question: 'Một người mang một rổ trứng đi bán. Lần thứ nhất bán được 1/2 số trứng và 2 quả. Lần thứ hai bán được 1/2 số trứng còn lại và 2 quả thì trong rổ còn lại đúng 10 quả trứng. Hỏi lúc đầu trong rổ có bao nhiêu quả trứng?',
        options: ['48 quả', '50 quả', '52 quả', '56 quả'],
        correctIndex: 2,
        hint: 'Ở lần bán thứ hai, sau khi bán một nửa số trứng còn lại thì còn 10 + 2 quả. Lặp lại cách làm đó cho lần thứ nhất.',
        hints: [
          'Ở bài toán bán nhiều lần dạng "1/2 và thêm vài quả", em hãy vẽ sơ đồ đoạn thẳng cho lần bán thứ hai trước (tính ngược từ 10 quả cuối cùng).',
          'Trước khi bán thêm 2 quả ở lần thứ hai, người đó còn số trứng là 10 + 2 quả. Số trứng này đúng bằng 1/2 số trứng còn lại sau lần thứ nhất!',
          'Tìm được số trứng sau lần bán thứ nhất rồi, em cộng thêm 2 quả đã bán kèm ở lần thứ nhất để ra 1/2 số trứng ban đầu, rồi nhân đôi nhé!'
        ],
        solution: 'Sau lần 1 còn (10 + 2) × 2 = 24 quả; lúc đầu có (24 + 2) × 2 = 52 quả trứng.',
        methodWhy: 'Lượng trứng bán lần hai phụ thuộc vào phần còn lại sau lần một, nên tính ngược từ cuối qua từng lần bán sẽ tách bạch được từng đoạn bằng nhau rất rõ ràng.',
        steps: [
          'Phân tích lần bán thứ hai: Lần hai bán 1/2 số trứng còn lại và 2 quả thì còn 10 quả.',
          'Một nửa số trứng còn lại sau lần thứ nhất là: 10 + 2 = 12 (quả).',
          'Số trứng còn lại ngay sau lần bán thứ nhất là: 12 × 2 = 24 (quả).',
          'Phân tích lần bán thứ nhất: Lần một bán 1/2 số trứng ban đầu và 2 quả thì còn 24 quả, vậy một nửa số trứng ban đầu là: 24 + 2 = 26 (quả).',
          'Số trứng lúc đầu trong rổ có là: 26 × 2 = 52 (quả).'
        ],
        finalAnswer: '52 quả',
        rememberTip: 'Với dạng "bán 1/2 rồi bán thêm k quả", khi tính ngược ở mỗi chặng ta luôn lấy phần còn lại cộng thêm k rồi nhân với 2.',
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
        hint: 'Đi ngược từ 60,8 qua ba phép tính: chia cho 2, trừ đi 12,4, rồi nhân với 0,5.',
        hints: [
          'Viết sơ đồ thứ tự xuôi: Số ban đầu → (: 0,5) → (+ 12,4) → (× 2) → 60,8. Hãy đi ngược từ 60,8 về đầu.',
          'Bước ngược đầu tiên: tìm tổng trước khi nhân với 2 bằng cách lấy 60,8 chia cho 2.',
          'Sau khi trừ đi 12,4 để tìm thương lúc trước, bước cuối cùng em nhớ đổi phép "chia cho 0,5" thành "nhân với 0,5" (tức chia cho 2) nhé!'
        ],
        solution: '60,8 : 2 = 30,4; 30,4 - 12,4 = 18; số ban đầu là 18 × 0,5 = 9.',
        methodWhy: 'Chuỗi phép tính gồm 3 bước liên tiếp cho ra kết quả 60,8, nên vẽ sơ đồ mũi tên rồi tính ngược từng bước giúp tránh nhầm thứ tự phép tính.',
        steps: [
          'Phân tích thứ tự phép tính: Số ban đầu chia 0,5, cộng 12,4, rồi nhân 2 thì được 60,8.',
          'Tổng tìm được ngay trước khi nhân với 2 là: 60,8 : 2 = 30,4.',
          'Thương của số ban đầu với 0,5 (trước khi cộng 12,4) là: 30,4 - 12,4 = 18.',
          'Số thập phân ban đầu là: 18 × 0,5 = 9.',
          'Kiểm tra lại: (9 : 0,5 + 12,4) × 2 = (18 + 12,4) × 2 = 30,4 × 2 = 60,8 (đúng).'
        ],
        finalAnswer: '9',
        rememberTip: 'Cẩn thận khi đổi ngược "chia cho 0,5": phép ngược của chia cho 0,5 là nhân với 0,5 (bằng một nửa), không phải nhân với 2!',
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
        hint: 'Tổng số thóc của cả ba kho không đổi nên lúc sau mỗi kho có 180 : 3 = 60 tấn. Hãy tính ngược lại riêng cho kho B.',
        hints: [
          'Vì thóc chỉ chuyển từ kho này sang kho khác nên tổng số thóc của cả 3 kho vẫn là 180 tấn. Vậy lúc cuối cùng ba kho bằng nhau thì mỗi kho có bao nhiêu tấn?',
          'Kho B ở trạng thái cuối có 60 tấn sau khi đã chuyển đi 15 tấn sang kho C. Vậy ngay trước khi chuyển sang kho C, kho B có bao nhiêu tấn?',
          'Biết số thóc của kho B trước khi chuyển sang kho C rồi, nhưng trước đó kho B đã nhận thêm 12 tấn từ kho A. Hãy trừ đi 12 tấn để tìm số thóc lúc đầu của kho B!'
        ],
        solution: 'Sau khi chuyển mỗi kho có 60 tấn. Trước khi chuyển sang C, kho B có 75 tấn; lúc đầu kho B có 63 tấn.',
        methodWhy: 'Kết hợp tính chất tổng không đổi để tìm số thóc cuối cùng ở mỗi kho, sau đó tính ngược lại cho riêng kho B qua hai lần nhận và chuyển.',
        steps: [
          'Phân tích đề: Chỉ chuyển thóc qua lại giữa ba kho nên tổng số thóc không đổi, vẫn là 180 tấn.',
          'Số thóc ở mỗi kho sau khi chuyển (khi ba kho bằng nhau) là: 180 : 3 = 60 (tấn).',
          'Trước khi chuyển 15 tấn từ kho B sang kho C, kho B có số thóc là: 60 + 15 = 75 (tấn).',
          'Trước khi nhận 12 tấn từ kho A chuyển sang, lúc đầu kho B có số thóc là: 75 - 12 = 63 (tấn).'
        ],
        finalAnswer: '63 tấn',
        rememberTip: 'Khi chuyển qua lại giữa các nhóm, tổng chung luôn không đổi; từ trạng thái bằng nhau cuối cùng, kho nào chuyển đi ta cộng lại, kho nào nhận vào ta trừ đi.',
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
        hint: 'Tính ngược từ 480 lít: trừ đi 120 lít mới bơm thêm, rồi tìm lượng nước sau ngày thứ nhất và lượng nước ban đầu.',
        hints: [
          'Sơ đồ các bước: Lúc đầu → Dùng 2/5 → Dùng 1/3 lượng còn lại → Bơm thêm 120 lít → Được 480 lít. Ta tính ngược từ 480 lít.',
          'Trước khi bơm thêm 120 lít vào cuối ngày thứ hai, trong bể có bao nhiêu lít nước? Đó là lượng nước còn lại sau khi dùng 1/3 lượng nước sau ngày thứ nhất.',
          'Vì ngày thứ hai dùng 1/3 lượng nước sau ngày thứ nhất nên phần còn lại chiếm 2/3. Tính được lượng nước sau ngày thứ nhất, em lại nhớ lượng này chiếm 3/5 lượng nước ban đầu!'
        ],
        solution: 'Sau ngày 2 còn 360 lít; sau ngày 1 còn 540 lít (ứng với 3/5 lượng nước đầu); lúc đầu có 900 lít.',
        methodWhy: 'Mỗi ngày dùng theo phân số của lượng nước hiện có tại thời điểm đó rồi bơm thêm nước, nên phải đi ngược từng mốc thời gian để xác định đúng phân số tương ứng.',
        steps: [
          'Phân tích đề: Lượng nước cuối cùng là 480 lít do trước đó bơm thêm 120 lít.',
          'Lượng nước trong bể sau khi dùng ở ngày thứ hai (trước khi bơm thêm 120 lít) là: 480 - 120 = 360 (lít).',
          'Ngày thứ hai dùng 1/3 lượng nước sau ngày thứ nhất, nên 360 lít ứng với: 1 - 1/3 = 2/3 (lượng nước sau ngày thứ nhất).',
          'Lượng nước còn lại sau ngày thứ nhất là: 360 : 2 × 3 = 540 (lít).',
          'Ngày thứ nhất dùng 2/5 lượng nước lúc đầu, nên 540 lít ứng với: 1 - 2/5 = 3/5 (lượng nước lúc đầu).',
          'Lượng nước lúc đầu có trong bể là: 540 : 3 × 5 = 900 (lít).'
        ],
        finalAnswer: '900 lít',
        rememberTip: 'Ở mỗi bước tính ngược có phân số, luôn xác định rõ phần còn lại chiếm mấy phần rồi chia cho tử số và nhân với mẫu số.',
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
        hint: 'Mỗi lần nhận thêm số sao bằng đúng số mình đang có nghĩa là số sao của bạn nhận được gấp đôi. Hãy lập bảng ngược từng bước từ (24, 24, 24).',
        hints: [
          'Khi bạn A cho bạn B một số sao bằng đúng số bạn B đang có, tức là số sao của bạn B được gấp đôi lên! Vậy khi tính ngược lại, số sao của người vừa nhận bị chia đôi, và người cho được cộng lại phần đó.',
          'Xét bước cuối (lần 3): Mai cho Lan bằng số sao Lan đang có, rồi cả ba bạn đều có 24 sao. Chia đôi số sao của Lan (24 : 2 = 12) để biết Lan có trước lần 3, còn Mai lấy 24 cộng thêm 12.',
          'Tiếp tục làm tương tự: ở lần 2 Hoa cho Mai gấp đôi số Mai đang có, rồi ở lần 1 Lan cho Hoa gấp đôi số Hoa đang có. Hãy lập bảng 3 cột Lan – Hoa – Mai để tính ngược không bị nhầm!'
        ],
        solution: 'Lập bảng ngược 3 bước: (12, 24, 36) → (12, 42, 18) → (33, 21, 18). Vậy lúc đầu Lan có 33 ngôi sao.',
        methodWhy: 'Số sao của ba bạn thay đổi đan xen qua 3 lượt nhưng luôn biết trạng thái cuối cùng (24, 24, 24), nên lập bảng tính ngược từng lượt là phương pháp rõ ràng nhất ở tiểu học.',
        steps: [
          'Phân tích quy luật: Ai nhận số sao bằng đúng số mình đang có thì số sao của người đó tăng gấp đôi. Khi đi ngược lại, ta chia đôi số sao của người nhận rồi cộng phần đó trả về cho người cho.',
          'Trạng thái cuối cùng: Lan có 24 sao, Hoa có 24 sao, Mai có 24 sao.',
          'Đi ngược lần 3 (Mai cho Lan): Trước lần 3, Lan có 24 : 2 = 12 (ngôi sao); Mai có 24 + 12 = 36 (ngôi sao); Hoa giữ nguyên 24 ngôi sao.',
          'Đi ngược lần 2 (Hoa cho Mai): Trước lần 2, Mai có 36 : 2 = 18 (ngôi sao); Hoa có 24 + 18 = 42 (ngôi sao); Lan giữ nguyên 12 ngôi sao.',
          'Đi ngược lần 1 (Lan cho Hoa): Trước lần 1 (lúc đầu), Hoa có 42 : 2 = 21 (ngôi sao); Lan có 12 + 21 = 33 (ngôi sao); Mai giữ nguyên 18 ngôi sao.'
        ],
        finalAnswer: '33 ngôi sao',
        rememberTip: 'Với bài toán cho nhận nhiều người qua nhiều lượt, em hãy kẻ bảng ghi số lượng của từng người sau mỗi bước từ dưới lên trên.',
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
        hint: 'Giả sử cả 20 con đều là gà (2 chân) thì tổng số chân là 40. Lấy số chân bị hụt chia cho hiệu số chân của mỗi con thỏ và gà.',
        hints: [
          'Ta biết tổng số con (20 con) và tổng số chân (54 chân), mỗi con gà có 2 chân và mỗi con thỏ có 4 chân. Hãy dùng phương pháp giả thiết tạm!',
          'Để tìm ngay số con thỏ, em hãy giả sử cả 20 con đều là gà. Khi đó tổng số chân chỉ có 20 × 2 = 40 chân, bị hụt đi bao nhiêu chân so với 54 chân?',
          'Cứ thay 1 con gà bằng 1 con thỏ thì tổng số chân tăng thêm 4 - 2 = 2 chân. Lấy số chân bị hụt chia cho 2 sẽ ra số con thỏ!'
        ],
        solution: 'Giả sử đều là gà có 40 chân, hụt 14 chân. Số thỏ là 14 : (4 - 2) = 7 con.',
        methodWhy: 'Khi biết tổng số lượng hai loại và tổng một giá trị đi kèm (số chân), đặt giả thiết tạm đưa tất cả về cùng một loại sẽ tính được phần chênh lệch để suy ra số lượng loại kia.',
        steps: [
          'Phân tích dữ kiện: Tổng có 20 con và 54 chân; mỗi con thỏ hơn mỗi con gà 4 - 2 = 2 chân.',
          'Giả sử cả 20 con đều là gà thì tổng số chân là: 20 × 2 = 40 (chân).',
          'Số chân bị hụt đi so với thực tế là: 54 - 40 = 14 (chân).',
          'Mỗi lần thay 1 con gà bằng 1 con thỏ thì số chân tăng thêm là: 4 - 2 = 2 (chân).',
          'Số con thỏ là: 14 : 2 = 7 (con).'
        ],
        finalAnswer: '7 con',
        rememberTip: 'Mẹo hay: Muốn tìm trực tiếp loại nào thì em đặt giả thiết tạm tất cả 100% đều là loại kia (ví dụ muốn tìm thỏ thì giả sử tất cả là gà).',
        svgType: 'assumption_balance',
        svgData: { val1: '20 con · Tổng 54 chân', val2: 'Tìm số con thỏ (? con)', val3: 'Giả sử 20 con đều là gà' }
      },
      {
        id: 112,
        level: 'Nhận biết',
        title: 'Bãi giữ xe ô tô và xe máy',
        question: 'Một bãi giữ xe có tất cả 15 chiếc gồm xe máy (2 bánh) và ô tô (4 bánh). Người ta đếm được tất cả có 44 bánh xe. Hỏi trong bãi có bao nhiêu chiếc ô tô?',
        options: ['6 chiếc', '7 chiếc', '8 chiếc', '9 chiếc'],
        correctIndex: 1,
        hint: 'Giả sử cả 15 chiếc đều là xe máy (2 bánh) rồi tìm số bánh xe còn thiếu so với 44 bánh.',
        hints: [
          'Bài toán cho tổng số xe là 15 chiếc và tổng số bánh là 44 bánh. Để tìm số ô tô (4 bánh), ta giả sử tất cả đều là xe máy (2 bánh).',
          'Nếu cả 15 chiếc đều là xe máy thì chỉ có 15 × 2 = 30 bánh xe. Tính xem thực tế nhiều hơn bao nhiêu bánh xe.',
          'Mỗi chiếc ô tô có nhiều hơn một chiếc xe máy là 4 - 2 = 2 bánh. Lấy số bánh chênh lệch chia cho 2 sẽ tìm được số ô tô!'
        ],
        solution: 'Chênh lệch số bánh là 44 - 30 = 14 bánh; số ô tô là 14 : (4 - 2) = 7 chiếc.',
        methodWhy: 'Giả sử toàn bộ 15 xe là xe máy giúp quy đổi về một loại duy nhất, từ đó dùng phép chia phần chênh lệch để tìm đúng số ô tô.',
        steps: [
          'Phân tích dữ kiện: Bãi có 15 xe gồm loại 2 bánh và loại 4 bánh, tổng cộng 44 bánh.',
          'Giả sử cả 15 chiếc xe đều là xe máy thì tổng số bánh xe là: 15 × 2 = 30 (bánh).',
          'Số bánh xe thực tế nhiều hơn so với giả thiết là: 44 - 30 = 14 (bánh).',
          'Mỗi chiếc ô tô nhiều hơn một chiếc xe máy số bánh là: 4 - 2 = 2 (bánh).',
          'Số chiếc ô tô trong bãi là: 14 : 2 = 7 (chiếc).'
        ],
        finalAnswer: '7 chiếc',
        rememberTip: 'Các bước giải giả thiết tạm luôn gồm 4 bước: Tính tổng giả thiết → Tìm chênh lệch lớn → Tìm hiệu 1 đơn vị → Chia để tìm số lượng.',
        svgType: 'assumption_balance',
        svgData: { val1: '15 xe · Tổng 44 bánh', val2: 'Số ô tô 4 bánh: ?', val3: 'Giả sử tất cả là xe máy' }
      },
      {
        id: 113,
        level: 'Nhận biết',
        title: 'Hai loại mệnh giá tiền',
        question: 'Có 12 tờ tiền gồm hai loại mệnh giá 10.000 đồng và 20.000 đồng. Tổng số tiền là 190.000 đồng. Hỏi có bao nhiêu tờ tiền loại 20.000 đồng?',
        options: ['5 tờ', '6 tờ', '7 tờ', '8 tờ'],
        correctIndex: 2,
        hint: 'Giả sử cả 12 tờ đều là loại 10.000 đồng rồi tính số tiền chênh lệch so với 190.000 đồng.',
        hints: [
          'Đề hỏi số tờ loại 20.000 đồng, vậy em hãy đặt giả thiết tạm cả 12 tờ đều là loại 10.000 đồng.',
          'Khi cả 12 tờ đều là 10.000 đồng thì tổng số tiền là bao nhiêu? So sánh với 190.000 đồng xem bị thiếu bao nhiêu tiền.',
          'Mỗi tờ 20.000 đồng hơn mỗi tờ 10.000 đồng là 10.000 đồng. Lấy số tiền bị thiếu chia cho 10.000 đồng sẽ ra số tờ 20.000 đồng!'
        ],
        solution: 'Số tiền thiếu là 70.000 đồng, chia cho hiệu 10.000 đồng được 7 tờ loại 20.000 đồng.',
        methodWhy: 'Có tổng số tờ (12 tờ) và tổng số tiền (190.000 đồng) của hai mệnh giá khác nhau nên dùng giả thiết tạm là cách làm nhanh gọn nhất.',
        steps: [
          'Phân tích dữ kiện: Có 12 tờ gồm loại 10.000 đồng và loại 20.000 đồng, tổng giá trị 190.000 đồng.',
          'Giả sử cả 12 tờ tiền đều là loại 10.000 đồng thì tổng số tiền là: 12 × 10.000 = 120.000 (đồng).',
          'Số tiền bị thiếu so với thực tế là: 190.000 - 120.000 = 70.000 (đồng).',
          'Mỗi tờ loại 20.000 đồng hơn mỗi tờ loại 10.000 đồng là: 20.000 - 10.000 = 10.000 (đồng).',
          'Số tờ tiền loại 20.000 đồng là: 70.000 : 10.000 = 7 (tờ).'
        ],
        finalAnswer: '7 tờ',
        rememberTip: 'Với các số tròn nghìn như 10.000 đồng và 20.000 đồng, em tính cẩn thận số chữ số 0 để không chia nhầm hàng.',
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
        hints: [
          'Bài toán hỏi số bạn nữ (mỗi bạn cầm 2 lá cờ), nên em hãy giả sử cả 30 bạn đều là bạn nam (mỗi bạn cầm 3 lá cờ).',
          'Nếu cả 30 bạn đều là nam thì tổng số lá cờ là 30 × 3 = 90 lá cờ, nhiều hơn thực tế (72 lá cờ) bao nhiêu lá cờ?',
          'Mỗi lần thay 1 bạn nam bằng 1 bạn nữ thì số lá cờ giảm đi 3 - 2 = 1 lá cờ. Chia phần chênh lệch cho 1 để tìm số bạn nữ!'
        ],
        solution: 'Giả sử toàn là nam có 90 lá cờ, dư 18 lá. Số bạn nữ là 18 : (3 - 2) = 18 bạn.',
        methodWhy: 'Giả sử tất cả đều là bạn nam giúp tổng số cờ vượt lên trên thực tế, phần dư ra chia cho hiệu số cờ giữa một bạn nam và một bạn nữ chính là số bạn nữ.',
        steps: [
          'Phân tích dữ kiện: Có 30 bạn cầm tổng cộng 72 lá cờ; bạn nam cầm 3 lá cờ, bạn nữ cầm 2 lá cờ.',
          'Giả sử cả 30 bạn đều là bạn nam thì tổng số lá cờ là: 30 × 3 = 90 (lá cờ).',
          'Số lá cờ dư ra so với thực tế là: 90 - 72 = 18 (lá cờ).',
          'Mỗi lần thay 1 bạn nam bằng 1 bạn nữ thì số lá cờ giảm đi là: 3 - 2 = 1 (lá cờ).',
          'Số bạn nữ trong đội văn nghệ là: 18 : 1 = 18 (bạn).'
        ],
        finalAnswer: '18 bạn',
        rememberTip: 'Dù giả sử theo loại lớn hơn (tổng giả thiết > thực tế) hay loại bé hơn (tổng giả thiết < thực tế), ta đều lấy số lớn trừ số bé để tìm độ chênh lệch.',
        svgType: 'assumption_balance',
        svgData: { val1: '30 bạn · Tổng 72 lá cờ', val2: 'Tìm số bạn nữ (? bạn)', val3: 'Giả sử 30 bạn đều là nam' }
      },
      {
        id: 115,
        level: 'Thông hiểu',
        title: 'Thuyền lớn và thuyền nhỏ qua sông',
        question: 'Một đoàn gồm 44 học sinh đi tham quan bằng 9 chiếc thuyền gồm thuyền lớn chở 6 bạn và thuyền nhỏ chở 4 bạn (thuyền nào cũng chở vừa đủ số bạn). Hỏi đoàn đó cần bao nhiêu chiếc thuyền lớn?',
        options: ['3 chiếc', '4 chiếc', '5 chiếc', '6 chiếc'],
        correctIndex: 1,
        hint: 'Giả sử cả 9 chiếc đều là thuyền nhỏ (4 bạn) để tìm số bạn còn thiếu so với 44 bạn.',
        hints: [
          'Đề hỏi số chiếc thuyền lớn, vậy ta hãy giả sử cả 9 chiếc thuyền đều là thuyền nhỏ (mỗi thuyền chở 4 bạn).',
          'Tính số học sinh chở được khi dùng 9 thuyền nhỏ, rồi lấy 44 trừ đi số đó để biết còn thiếu bao nhiêu học sinh chưa lên thuyền.',
          'Mỗi chiếc thuyền lớn chở nhiều hơn thuyền nhỏ là 6 - 4 = 2 bạn. Chia số học sinh còn thiếu cho 2 để tìm số thuyền lớn!'
        ],
        solution: 'Chênh lệch 44 - 36 = 8 bạn; số thuyền lớn là 8 : (6 - 4) = 4 chiếc.',
        methodWhy: 'Khi có tổng số thuyền (9 chiếc) và tổng số học sinh (44 bạn) với hai sức chứa cố định (6 và 4), giả thiết tạm tìm ngay số thuyền mỗi loại.',
        steps: [
          'Phân tích dữ kiện: Có 9 thuyền chở vừa đủ 44 bạn; thuyền lớn chở 6 bạn, thuyền nhỏ chở 4 bạn.',
          'Giả sử cả 9 chiếc thuyền đều là thuyền nhỏ thì chở được tất cả: 9 × 4 = 36 (bạn).',
          'Số học sinh còn thiếu so với thực tế là: 44 - 36 = 8 (bạn).',
          'Mỗi chiếc thuyền lớn chở nhiều hơn mỗi chiếc thuyền nhỏ là: 6 - 4 = 2 (bạn).',
          'Số chiếc thuyền lớn là: 8 : 2 = 4 (chiếc).'
        ],
        finalAnswer: '4 chiếc',
        rememberTip: 'Kiểm tra nhanh kết quả sau khi tính: 4 thuyền lớn chở 24 bạn, 5 thuyền nhỏ chở 20 bạn, tổng 24 + 20 = 44 bạn (đúng!).',
        svgType: 'assumption_balance',
        svgData: { val1: '9 thuyền · 44 học sinh', val2: 'Số thuyền lớn (6 bạn): ?', val3: 'Giả sử 9 thuyền đều là thuyền nhỏ' }
      },
      {
        id: 116,
        level: 'Thông hiểu',
        title: 'Mua hộp bút phần thưởng',
        question: 'Lớp 5A mua 25 hộp bút làm phần thưởng gồm hộp loại A giá 32.000 đồng một hộp và hộp loại B giá 24.000 đồng một hộp. Tổng số tiền phải trả là 696.000 đồng. Hỏi lớp 5A đã mua bao nhiêu hộp bút loại A?',
        options: ['10 hộp', '12 hộp', '13 hộp', '15 hộp'],
        correctIndex: 1,
        hint: 'Giả sử cả 25 hộp đều là loại B giá 24.000 đồng để tính số tiền chênh lệch.',
        hints: [
          'Đề hỏi số hộp loại A, nên ta giả sử cả 25 hộp bút lớp 5A mua đều là hộp loại B (giá 24.000 đồng/hộp).',
          'Tính tổng số tiền của 25 hộp loại B (25 × 24.000), sau đó lấy 696.000 trừ đi số tiền đó để tìm phần tiền chênh lệch.',
          'Một hộp loại A đắt hơn một hộp loại B là 32.000 - 24.000 = 8.000 đồng. Lấy phần tiền chênh lệch chia cho 8.000 đồng để ra số hộp loại A!'
        ],
        solution: 'Giả sử 25 hộp loại B hết 600.000 đồng, thiếu 96.000 đồng; số hộp A là 96.000 : 8.000 = 12 hộp.',
        methodWhy: 'Giả sử tất cả đều mua loại rẻ hơn (loại B) giúp phép nhân đơn giản (25 × 24.000) và phần tiền dôi ra chia cho hiệu giá mỗi hộp sẽ tìm được số hộp loại A.',
        steps: [
          'Phân tích dữ kiện: Mua 25 hộp hết 696.000 đồng; loại A giá 32.000 đồng/hộp, loại B giá 24.000 đồng/hộp.',
          'Giả sử cả 25 hộp bút đều là loại B thì số tiền phải trả là: 25 × 24.000 = 600.000 (đồng).',
          'Số tiền thực tế nhiều hơn giả thiết là: 696.000 - 600.000 = 96.000 (đồng).',
          'Mỗi hộp bút loại A đắt hơn mỗi hộp loại B số tiền là: 32.000 - 24.000 = 8.000 (đồng).',
          'Số hộp bút loại A lớp 5A đã mua là: 96.000 : 8.000 = 12 (hộp).'
        ],
        finalAnswer: '12 hộp',
        rememberTip: 'Khi chia các số tròn nghìn (như 96.000 : 8.000), ta có thể bỏ bớt 3 chữ số 0 ở cả số bị chia và số chia thành 96 : 8 để tính nhẩm thật nhanh.',
        svgType: 'assumption_balance',
        svgData: { val1: '25 hộp · Tổng 696.000 đồng', val2: 'Số hộp loại A (32.000 đ): ?', val3: 'Giả sử cả 25 hộp đều loại B' }
      },
      {
        id: 117,
        level: 'Thông hiểu',
        title: 'Chấm điểm bài thi trắc nghiệm',
        question: 'Một bài kiểm tra trắc nghiệm gồm 20 câu hỏi. Mỗi câu trả lời đúng được cộng 5 điểm, mỗi câu trả lời sai bị trừ 2 điểm (không có câu bỏ trống). Bạn Nam làm hết cả 20 câu và đạt 72 điểm. Hỏi Nam đã trả lời đúng bao nhiêu câu?',
        options: ['14 câu', '15 câu', '16 câu', '18 câu'],
        correctIndex: 2,
        hint: 'Chú ý: mỗi câu trả lời sai so với câu trả lời đúng làm mất 5 + 2 = 7 điểm (vừa mất 5 điểm cộng, vừa bị trừ thêm 2 điểm).',
        hints: [
          'Giả sử Nam trả lời đúng cả 20 câu hỏi thì bạn ấy sẽ đạt số điểm tối đa là 20 × 5 = 100 điểm. Thực tế Nam chỉ được 72 điểm, tức là bị hụt đi bao nhiêu điểm?',
          'Hãy thật cẩn thận ở bước này: nếu đổi 1 câu ĐÚNG (+5 điểm) thành 1 câu SAI (-2 điểm), tổng số điểm bị giảm xuống không phải 5 - 2, mà là 5 + 2 = 7 điểm!',
          'Lấy số điểm bị hụt chia cho 7 để tìm số câu Nam làm SAI, rồi lấy 20 trừ đi số câu sai để ra số câu đúng nhé!'
        ],
        solution: 'Giả sử đúng 20 câu được 100 điểm, hụt 28 điểm. Số câu sai là 28 : 7 = 4 câu, nên số câu đúng là 16 câu.',
        methodWhy: 'Dạng bài có điểm cộng và điểm trừ rất dễ nhầm khi tính hiệu điểm giữa một câu đúng và một câu sai; đặt giả thiết tạm làm đúng hết giúp thấy rõ tổng điểm bị mất.',
        steps: [
          'Phân tích dữ kiện: Có 20 câu, đúng +5 điểm, sai -2 điểm; Nam đạt 72 điểm.',
          'Giả sử Nam trả lời đúng cả 20 câu thì số điểm đạt được là: 20 × 5 = 100 (điểm).',
          'Số điểm bị hụt so với điểm tối đa là: 100 - 72 = 28 (điểm).',
          'Mỗi câu làm sai so với câu làm đúng thì mất 5 điểm không được cộng và còn bị trừ thêm 2 điểm, tức là giảm đi: 5 + 2 = 7 (điểm).',
          'Số câu Nam trả lời sai là: 28 : 7 = 4 (câu).',
          'Số câu Nam trả lời đúng là: 20 - 4 = 16 (câu).'
        ],
        finalAnswer: '16 câu',
        rememberTip: 'Cảnh giác bẫy kinh điển: Trong bài toán có "cộng a" và "trừ b", chênh lệch giữa 1 lần đúng và 1 lần sai luôn là PHÉP CỘNG (a + b), không phải phép trừ!',
        svgType: 'assumption_balance',
        svgData: { val1: '20 câu (+5 đúng, -2 sai) · Đạt 72 đ', val2: 'Số câu trả lời đúng: ?', val3: 'Giả sử đúng cả 20 câu' }
      },
      {
        id: 118,
        level: 'Vận dụng',
        title: 'Xưởng gốm giao hàng',
        question: 'Một xưởng gốm nhận giao 80 chiếc bình cho cửa hàng. Nếu giao nguyên vẹn mỗi chiếc được trả công 15.000 đồng, nhưng cứ làm vỡ 1 chiếc thì không được tiền công mà còn phải đền 25.000 đồng. Sau khi giao hàng, xưởng nhận được tất cả 1.040.000 đồng. Hỏi xưởng đã làm vỡ bao nhiêu chiếc bình?',
        options: ['3 chiếc', '4 chiếc', '5 chiếc', '6 chiếc'],
        correctIndex: 1,
        hint: 'Giả sử cả 80 chiếc đều giao nguyên vẹn, sau đó nhớ rằng mỗi chiếc bị vỡ làm hụt mất 15.000 + 25.000 = 40.000 đồng.',
        hints: [
          'Giả sử cả 80 chiếc bình đều được giao nguyên vẹn thì xưởng sẽ nhận được bao nhiêu tiền công? (Tính 80 × 15.000 đồng).',
          'So sánh số tiền theo giả thiết đó với số tiền thực nhận 1.040.000 đồng để tìm số tiền xưởng bị mất đi.',
          'Mỗi chiếc bình bị vỡ vừa không được 15.000 đồng tiền công, vừa phải đền 25.000 đồng, nên mất tổng cộng 40.000 đồng. Chia số tiền bị mất cho 40.000 đồng sẽ ra số bình vỡ!'
        ],
        solution: 'Giả sử nguyên vẹn 80 chiếc được 1.200.000 đồng, hụt 160.000 đồng. Số bình vỡ là 160.000 : 40.000 = 4 chiếc.',
        methodWhy: 'Tương tự bài thi có điểm trừ, mỗi chiếc bình vỡ tạo ra khoản hụt gồm cả tiền công bị mất và tiền đền bù, nên giả thiết tất cả nguyên vẹn sẽ tìm ra ngay số bình vỡ.',
        steps: [
          'Phân tích dữ kiện: Tổng 80 chiếc bình; giao tốt được 15.000 đồng/chiếc, làm vỡ mất tiền công và đền thêm 25.000 đồng/chiếc; thực nhận 1.040.000 đồng.',
          'Giả sử cả 80 chiếc bình đều giao nguyên vẹn thì tiền công nhận được là: 80 × 15.000 = 1.200.000 (đồng).',
          'Số tiền bị hụt so với thực nhận là: 1.200.000 - 1.040.000 = 160.000 (đồng).',
          'Mỗi chiếc bình bị vỡ so với chiếc nguyên vẹn làm giảm đi: 15.000 + 25.000 = 40.000 (đồng).',
          'Số chiếc bình xưởng đã làm vỡ là: 160.000 : 40.000 = 4 (chiếc).'
        ],
        finalAnswer: '4 chiếc',
        rememberTip: 'Trong bài toán "giao hàng làm vỡ/hỏng bị phạt đền", số tiền chênh lệch cho 1 sản phẩm hỏng = tiền công lẽ ra được nhận + tiền phải đền.',
        svgType: 'assumption_balance',
        svgData: { val1: '80 chiếc · Thực nhận 1.040.000 đ', val2: 'Số bình bị vỡ: ?', val3: 'Giả sử giao nguyên vẹn cả 80 chiếc' }
      },
      {
        id: 119,
        level: 'Vận dụng',
        title: 'Ba loại con vật với dữ kiện ghép cặp',
        question: 'Trong một khu sinh thái nhỏ có 35 con vật gồm gà, thỏ và cua đồng (biết gà có 2 chân, thỏ có 4 chân, cua đồng có 10 chân; số gà bằng số thỏ). Tổng số chân đếm được của cả 35 con vật là 168 chân. Hỏi có bao nhiêu con cua đồng?',
        options: ['8 con', '9 con', '10 con', '12 con'],
        correctIndex: 1,
        hint: 'Vì số gà bằng số thỏ nên trung bình mỗi con trong nhóm gà và thỏ có (2 + 4) : 2 = 3 chân. Từ đó đưa bài toán 3 loại về 2 loại!',
        hints: [
          'Bài toán có tới 3 loại con vật, nhưng cho biết thêm "số gà bằng số thỏ". Nhờ dữ kiện này ta có thể gộp gà và thỏ thành một nhóm chung!',
          'Cứ 1 cặp gồm 1 gà (2 chân) và 1 thỏ (4 chân) có tổng 6 chân, tức trung bình mỗi con trong nhóm gà – thỏ có 3 chân. Bây giờ hãy giả sử cả 35 con đều có 3 chân!',
          'Tính số chân còn thiếu so với 168 chân rồi chia cho hiệu số chân giữa một con cua đồng (10 chân) với mức trung bình 3 chân nhé!'
        ],
        solution: 'Giả sử 35 con đều thuộc nhóm gà-thỏ (TB 3 chân/con) được 105 chân, thiếu 63 chân. Số cua đồng là 63 : (10 - 3) = 9 con.',
        methodWhy: 'Khi có 3 đối tượng nhưng 2 đối tượng có số lượng bằng nhau, ta tính trung bình cộng của 2 đối tượng đó để gộp thành 1 nhóm, rồi áp dụng giả thiết tạm như bài 2 đối tượng.',
        steps: [
          'Phân tích dữ kiện: Có 35 con và 168 chân; vì số gà bằng số thỏ nên ta ghép mỗi con gà với một con thỏ thành một cặp có số lượng bằng nhau.',
          'Trung bình mỗi con trong nhóm gà và thỏ có số chân là: (2 + 4) : 2 = 3 (chân).',
          'Giả sử cả 35 con đều có trung bình 3 chân/con (thuộc nhóm gà và thỏ) thì tổng số chân là: 35 × 3 = 105 (chân).',
          'Số chân thiếu so với thực tế là: 168 - 105 = 63 (chân).',
          'Mỗi con cua đồng có số chân nhiều hơn mức trung bình 3 chân là: 10 - 3 = 7 (chân).',
          'Số con cua đồng là: 63 : 7 = 9 (con).'
        ],
        finalAnswer: '9 con',
        rememberTip: 'Gặp bài toán giả thiết tạm có 3 đối tượng mà hai đối tượng có số lượng bằng nhau, hãy gộp hai đối tượng đó lại bằng cách tính trung bình cộng.',
        svgType: 'assumption_balance',
        svgData: { val1: '35 con · 168 chân (số gà = số thỏ)', val2: 'Số cua đồng (10 chân): ?', val3: 'Gộp gà và thỏ thành một nhóm' }
      },
      {
        id: 120,
        level: 'Vận dụng',
        title: 'Xe tải chở ba loại bao nông sản',
        question: 'Một xe tải chở 42 bao nông sản gồm: bao gạo tẻ nặng 50 kg mỗi bao, bao gạo nếp nặng 35 kg mỗi bao và bao đỗ xanh nặng 25 kg mỗi bao. Biết số bao gạo nếp bằng số bao đỗ xanh và tổng khối lượng hàng trên xe là 1.620 kg. Hỏi trên xe có bao nhiêu bao gạo tẻ?',
        options: ['15 bao', '16 bao', '18 bao', '20 bao'],
        correctIndex: 2,
        hint: 'Do số bao gạo nếp bằng số bao đỗ xanh nên trung bình mỗi bao trong hai loại này nặng (35 + 25) : 2 = 30 kg.',
        hints: [
          'Ta thấy số bao gạo nếp bằng số bao đỗ xanh. Hãy tính khối lượng trung bình của 1 bao thuộc cặp (gạo nếp + đỗ xanh) để gộp hai loại này lại!',
          'Khi gộp rồi, xe chỉ còn hai nhóm là bao gạo tẻ (50 kg/bao) và nhóm gạo nếp – đỗ xanh (trung bình 30 kg/bao). Để tìm số bao gạo tẻ, hãy giả sử cả 42 bao đều nặng 30 kg!',
          'Lấy khối lượng thực tế 1.620 kg trừ đi khối lượng giả thiết, rồi chia cho hiệu khối lượng giữa 1 bao gạo tẻ và mức trung bình 30 kg.'
        ],
        solution: 'Giả sử cả 42 bao nặng 30 kg/bao được 1.260 kg, thiếu 360 kg. Số bao gạo tẻ là 360 : (50 - 30) = 18 bao.',
        methodWhy: 'Số bao gạo nếp bằng số bao đỗ xanh cho phép thay thế cả hai loại bằng mức khối lượng trung bình 30 kg/bao, đưa bài toán 3 loại bao về dạng giả thiết tạm quen thuộc.',
        steps: [
          'Phân tích dữ kiện: Có 42 bao, tổng nặng 1.620 kg; số bao gạo nếp (35 kg) bằng số bao đỗ xanh (25 kg).',
          'Khối lượng trung bình của một bao gạo nếp và một bao đỗ xanh là: (35 + 25) : 2 = 30 (kg/bao).',
          'Giả sử cả 42 bao đều nặng trung bình 30 kg thì tổng khối lượng là: 42 × 30 = 1.260 (kg).',
          'Khối lượng còn thiếu so với thực tế là: 1.620 - 1.260 = 360 (kg).',
          'Mỗi bao gạo tẻ nặng hơn mức trung bình 30 kg là: 50 - 30 = 20 (kg).',
          'Số bao gạo tẻ trên xe là: 360 : 20 = 18 (bao).'
        ],
        finalAnswer: '18 bao',
        rememberTip: 'Kiểm tra lại kết quả: 18 bao gạo tẻ nặng 900 kg; còn 24 bao chia đều cho 12 bao nếp và 12 bao đỗ nặng 12 × (35 + 25) = 720 kg; tổng 900 + 720 = 1.620 kg (đúng!).',
        svgType: 'assumption_balance',
        svgData: { val1: '42 bao · Tổng 1.620 kg (nếp = đỗ)', val2: 'Số bao gạo tẻ (50 kg): ?', val3: 'Tính trung bình nhóm nếp và đỗ' }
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
        hints: [
          'Số quyển vở và số tiền là hai đại lượng tỉ lệ thuận (mua càng nhiều quyển vở thì càng hết nhiều tiền). Ta dùng phương pháp rút về đơn vị.',
          'Bước 1 (Rút về 1 đơn vị): Tìm giá tiền của 1 quyển vở bằng cách lấy 36.000 đồng chia cho 4.',
          'Bước 2: Lấy giá tiền của 1 quyển vở vừa tìm được nhân với 7 quyển vở nhé!'
        ],
        solution: '1 quyển vở giá 9.000 đồng, nên 7 quyển vở có giá 9.000 × 7 = 63.000 đồng.',
        methodWhy: 'Số 7 không chia hết cho 4 nên không thể dùng cách tìm tỉ số dễ dàng; rút về giá tiền của 1 quyển vở rồi nhân lên 7 quyển là cách làm chuẩn xác nhất.',
        steps: [
          'Phân tích đề: Mua 4 quyển vở cùng loại hết 36.000 đồng, cần tính số tiền mua 7 quyển vở như thế.',
          'Giá tiền của 1 quyển vở là: 36.000 : 4 = 9.000 (đồng).',
          'Số tiền để mua 7 quyển vở như thế là: 9.000 × 7 = 63.000 (đồng).'
        ],
        finalAnswer: '63.000 đồng',
        rememberTip: 'Với bài toán tỉ lệ thuận: Bước 1 chia để tìm giá trị của 1 đơn vị, Bước 2 nhân với số đơn vị cần tìm.',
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
        hints: [
          'Các can đều giống nhau nên số can càng nhiều thì lượng dầu càng nhiều (tỉ lệ thuận). Hãy tìm lượng dầu đựng trong 1 can trước.',
          'Lấy 35 lít chia đều cho 7 can để biết 1 can đựng được bao nhiêu lít dầu.',
          'Nhân sức chứa của 1 can với 12 can để tìm tổng số lít dầu cần dùng!'
        ],
        solution: 'Mỗi can chứa 35 : 7 = 5 lít; 12 can cần 5 × 12 = 60 lít dầu.',
        methodWhy: 'Tìm đúng lượng dầu chứa trong 1 can giúp ta tính được lượng dầu cho bất kỳ số can nào.',
        steps: [
          'Phân tích đề: 35 lít dầu chia đều vào 7 can bằng nhau, cần tìm số lít dầu rót đầy 12 can như vậy.',
          'Số lít dầu trong mỗi can là: 35 : 7 = 5 (lít).',
          'Số lít dầu cần để rót đầy 12 can là: 5 × 12 = 60 (lít).'
        ],
        finalAnswer: '60 lít',
        rememberTip: 'Đọc kỹ câu hỏi để xem bài toán cho biết giá trị của mấy đơn vị và hỏi giá trị của mấy đơn vị mới.',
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
        hint: 'Tìm số mét vải để may 1 bộ quần áo bằng phép chia 15 : 6 (ra số thập phân), rồi nhân với 10.',
        hints: [
          'Số bộ quần áo và số mét vải tỉ lệ thuận với nhau. Em hãy rút về số mét vải cần để may 1 bộ quần áo.',
          'Khi chia 15 cho 6, kết quả là một số thập phân (viết dưới dạng có dấu phẩy). Em cứ chia bình thường nhé!',
          'Sau khi tìm được số mét vải may 1 bộ, em nhân với 10 (chỉ việc dịch dấu phẩy sang phải một chữ số) là xong!'
        ],
        solution: 'May 1 bộ hết 2,5 m vải; may 10 bộ hết 2,5 × 10 = 25 m vải.',
        methodWhy: 'Áp dụng rút về đơn vị với phép chia số tự nhiên cho số tự nhiên ra thương là số thập phân — kiến thức trọng tâm của Toán lớp 5.',
        steps: [
          'Phân tích đề: May 6 bộ hết 15 m vải, hỏi may 10 bộ hết bao nhiêu mét vải.',
          'Số mét vải để may 1 bộ quần áo là: 15 : 6 = 2,5 (m).',
          'Số mét vải để may 10 bộ quần áo như thế là: 2,5 × 10 = 25 (m).'
        ],
        finalAnswer: '25 m',
        rememberTip: 'Khi chia 15 cho 6 không chia hết thành số tự nhiên, ta viết dấu phẩy vào thương rồi thêm chữ số 0 vào số dư để chia tiếp thành 2,5.',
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
        hint: 'Đổi 4 giờ 30 phút thành 4,5 giờ. Tìm quãng đường đi được trong 1 giờ rồi nhân với 4,5.',
        hints: [
          'Hai mốc thời gian có đơn vị khác nhau (3 giờ và 4 giờ 30 phút). Bước đầu tiên em cần đổi 4 giờ 30 phút ra đơn vị giờ (dạng số thập phân).',
          'Tìm quãng đường ô tô đi được trong 1 giờ (tức vận tốc của ô tô) bằng phép chia 144 : 3.',
          'Lấy quãng đường đi trong 1 giờ nhân với số giờ đã đổi (4,5 giờ) để tìm đáp án!'
        ],
        solution: 'Mỗi giờ đi được 48 km; trong 4,5 giờ đi được 48 × 4,5 = 216 km.',
        methodWhy: 'Phải đổi về cùng một đơn vị thời gian là giờ, sau đó rút về quãng đường đi trong 1 giờ mới có thể nhân với 4,5 giờ.',
        steps: [
          'Phân tích dữ kiện: Đổi đơn vị thời gian để cùng đơn vị giờ: 4 giờ 30 phút = 4,5 giờ.',
          'Trong 1 giờ ô tô đó đi được quãng đường là: 144 : 3 = 48 (km).',
          'Trong 4,5 giờ (4 giờ 30 phút), ô tô đi được quãng đường là: 48 × 4,5 = 216 (km).'
        ],
        finalAnswer: '216 km',
        rememberTip: 'Với số đo thời gian, 30 phút = 0,5 giờ nên 4 giờ 30 phút = 4,5 giờ. Luôn đổi cùng đơn vị trước khi tính toán!',
        svgType: 'unitary_bars',
        svgData: { val1: '3 giờ → 144 km', val2: '4 giờ 30 phút → ? km' }
      },
      {
        id: 125,
        level: 'Thông hiểu',
        title: 'Đóng thùng sách thư viện',
        question: 'Người ta xếp đều 480 quyển sách vào 12 thùng giống nhau. Nhà trường cần đóng gói 720 quyển sách như vậy thì cần ít nhất bao nhiêu thùng?',
        options: ['16 thùng', '18 thùng', '20 thùng', '24 thùng'],
        correctIndex: 1,
        hint: 'Tìm số quyển sách xếp trong 1 thùng, rồi lấy 720 chia cho số sách mỗi thùng.',
        hints: [
          'Số quyển sách tăng từ 480 lên 720 thì số thùng cũng tăng tương ứng. Trước hết, hãy rút về số quyển sách có trong 1 thùng.',
          'Lấy 480 quyển sách chia đều cho 12 thùng để biết mỗi thùng chứa bao nhiêu quyển.',
          'Muốn đóng gói 720 quyển sách thì lấy 720 chia cho số sách của 1 thùng nhé!'
        ],
        solution: 'Mỗi thùng đựng 40 quyển sách; 720 quyển cần 720 : 40 = 18 thùng.',
        methodWhy: 'Đây là dạng bài rút về đơn vị kiểu thứ hai: Bước 1 chia để tìm giá trị 1 đơn vị (số sách trong 1 thùng), Bước 2 chia tiếp để tìm số thùng cần dùng.',
        steps: [
          'Phân tích đề: 12 thùng chứa 480 quyển sách, cần tìm số thùng để chứa 720 quyển sách.',
          'Số quyển sách xếp trong 1 thùng là: 480 : 12 = 40 (quyển).',
          'Số thùng cần để đóng gói 720 quyển sách là: 720 : 40 = 18 (thùng).'
        ],
        finalAnswer: '18 thùng',
        rememberTip: 'Chú ý phân biệt hai kiểu bài rút về đơn vị: nếu biết số lượng (số can, số bộ) thì Bước 2 là phép NHÂN; nếu biết tổng mới (tổng sách, tổng tiền) thì Bước 2 là phép CHIA.',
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
        hint: 'Tìm số ngày để 1 công nhân làm xong đoạn đường, chia cho 8 ngày để tìm tổng số công nhân rồi trừ đi 12 công nhân ban đầu.',
        hints: [
          'Chú ý: muốn làm xong sớm hơn (từ 10 ngày rút xuống 8 ngày) thì số công nhân phải TĂNG lên — đây là bài toán tỉ lệ nghịch!',
          'Rút về 1 công nhân: nếu chỉ có 1 công nhân làm hết đoạn đường đó thì cần 12 × 10 = 120 ngày (tổng là 120 công ngày).',
          'Chia 120 ngày cho 8 ngày để ra TỔNG số công nhân cần thiết, rồi đọc kỹ câu hỏi: đề hỏi cần "bổ sung thêm" bao nhiêu người nữa chứ không phải tổng số người!'
        ],
        solution: 'Cần tổng cộng 120 công ngày; để xong trong 8 ngày cần 15 công nhân, tức là bổ sung thêm 15 - 12 = 3 công nhân.',
        methodWhy: 'Số công nhân và số ngày làm xong cùng một đoạn đường là hai đại lượng tỉ lệ nghịch, nên khi rút về 1 công nhân phải dùng phép nhân (12 × 10), rồi chia cho 8 ngày.',
        steps: [
          'Phân tích đề: Cùng một đoạn đường, muốn rút ngắn thời gian xuống 8 ngày thì cần nhiều người hơn.',
          'Thời gian để 1 công nhân sửa xong đoạn đường đó là: 12 × 10 = 120 (ngày).',
          'Tổng số công nhân cần có để sửa xong đoạn đường trong 8 ngày là: 120 : 8 = 15 (công nhân).',
          'Số công nhân cần bổ sung thêm so với ban đầu là: 15 - 12 = 3 (công nhân).'
        ],
        finalAnswer: '3 công nhân',
        rememberTip: 'Đọc thật kỹ chữ "thêm" hay "tất cả" trong câu hỏi, đồng thời nhớ ở bài toán tỉ lệ nghịch thì Bước 1 rút về 1 người dùng phép NHÂN.',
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
        hint: 'Sau 3 ngày, lượng gạo còn lại đủ cho 60 em ăn trong 12 ngày. Quy về số ngày nếu chỉ có 1 em ăn rồi chia cho 72 em.',
        hints: [
          'Sau khi 60 em đã ăn được 3 ngày, lượng gạo còn lại vừa đủ cho chính 60 em đó ăn trong bao nhiêu ngày nữa? (15 - 3 = 12 ngày).',
          'Bây giờ rút về 1 em ăn: số gạo còn lại đủ cho 1 em ăn trong 60 × 12 ngày.',
          'Thực tế có thêm 12 em đến nữa nên tổng số học sinh lúc sau là 60 + 12 = 72 em. Chia tổng số ngày cho 72 em để biết ăn được bao nhiêu ngày nữa!'
        ],
        solution: 'Số gạo còn lại đủ cho 60 × 12 = 720 suất ngày; khi có 72 em sẽ ăn được 720 : 72 = 10 ngày.',
        methodWhy: 'Do 3 ngày đầu số học sinh chưa thay đổi nên ta trừ 3 ngày đã ăn để xét đúng lượng gạo còn lại, rồi áp dụng rút về 1 suất ăn theo tỉ lệ nghịch.',
        steps: [
          'Phân tích dữ kiện: 3 ngày đầu vẫn là 60 em ăn, chỉ kể từ ngày thứ 4 trở đi mới tăng thêm 12 em.',
          'Sau khi ăn 3 ngày, số gạo còn lại đủ cho 60 em ăn trong số ngày là: 15 - 3 = 12 (ngày).',
          'Nếu chỉ có 1 em ăn thì số gạo còn lại đủ ăn trong số ngày (tức số suất ăn 1 ngày) là: 60 × 12 = 720 (ngày).',
          'Tổng số học sinh ăn số gạo còn lại là: 60 + 12 = 72 (em).',
          'Số gạo còn lại đủ cho tất cả các em ăn trong số ngày nữa là: 720 : 72 = 10 (ngày).'
        ],
        finalAnswer: '10 ngày',
        rememberTip: 'Với bài toán bếp ăn có thay đổi số người giữa chừng, luôn tính số ngày còn lại cho nhóm ban đầu TRƯỚC, rồi mới đổi số người.',
        svgType: 'unitary_bars',
        svgData: { val1: '60 em đã ăn 3 ngày (còn 12 ngày)', val2: 'Thêm 12 em → 72 em ăn trong ? ngày' }
      },
      {
        id: 128,
        level: 'Vận dụng',
        title: 'Máy bơm nước hai bước rút đơn vị',
        question: '4 máy bơm cùng bơm nước liên tục trong 6 giờ thì đầy một hồ chứa có dung tích 144 m³. Hỏi nếu dùng 6 máy bơm cùng loại đó để bơm đầy một hồ chứa có dung tích 270 m³ thì cần bao nhiêu giờ?',
        options: ['6 giờ 30 phút', '7 giờ', '7 giờ 30 phút', '8 giờ'],
        correctIndex: 2,
        hint: 'Tìm xem 1 máy bơm trong 1 giờ bơm được bao nhiêu mét khối nước, từ đó tính lượng nước 6 máy bơm trong 1 giờ.',
        hints: [
          'Bài toán có 3 đại lượng cùng thay đổi: số máy bơm, số giờ và dung tích hồ. Cách tốt nhất là rút về công suất của ĐÚNG 1 máy bơm trong 1 giờ!',
          '4 máy bơm trong 6 giờ được 144 m³. Vậy chia cho 4 để tìm 1 máy bơm trong 6 giờ, rồi chia tiếp cho 6 để tìm 1 máy bơm trong 1 giờ.',
          'Biết 1 máy bơm trong 1 giờ được bao nhiêu mét khối rồi, em nhân với 6 để tìm lượng nước 6 máy bơm trong 1 giờ, rồi lấy 270 m³ chia cho lượng đó (nhớ đổi phần thập phân giờ ra phút)!'
        ],
        solution: '1 máy bơm 1 giờ được 6 m³; 6 máy bơm 1 giờ được 36 m³; thời gian cần là 270 : 36 = 7,5 giờ = 7 giờ 30 phút.',
        methodWhy: 'Rút về năng suất của 1 máy bơm trong 1 giờ giúp tách rời hai yếu tố số máy và thời gian, tránh nhầm lẫn giữa tỉ lệ thuận và tỉ lệ nghịch.',
        steps: [
          'Phân tích dữ kiện: Cần tìm lượng nước mà 1 máy bơm bơm được trong 1 giờ làm chuẩn.',
          'Trong 6 giờ, 1 máy bơm bơm được lượng nước là: 144 : 4 = 36 (m³).',
          'Trong 1 giờ, 1 máy bơm bơm được lượng nước là: 36 : 6 = 6 (m³).',
          'Trong 1 giờ, 6 máy bơm cùng lúc bơm được lượng nước là: 6 × 6 = 36 (m³).',
          'Thời gian để 6 máy bơm đầy hồ 270 m³ là: 270 : 36 = 7,5 (giờ) = 7 giờ 30 phút.'
        ],
        finalAnswer: '7 giờ 30 phút',
        rememberTip: 'Khi bài toán có 3 đại lượng (người/máy – thời gian – sản phẩm), bước chìa khóa luôn là tìm lượng sản phẩm của 1 người (1 máy) trong 1 đơn vị thời gian.',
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
        hint: 'Hai lần mua đều có 3 kg táo giống hệt nhau nên phần tiền chênh lệch chính là giá của 3 kg cam.',
        hints: [
          'So sánh hai lần mua: Cả hai lần đều mua đúng 3 kg táo như nhau, chỉ khác nhau ở số ki-lô-gam cam!',
          'Lần thứ hai mua nhiều hơn lần thứ nhất bao nhiêu ki-lô-gam cam, và phải trả thêm bao nhiêu tiền? Từ đó rút về giá tiền của 1 kg cam.',
          'Khi đã biết giá của 1 kg cam rồi, em tính tiền 2 kg cam ở lần mua thứ nhất, lấy 230.000 đồng trừ đi sẽ ra tiền 3 kg táo, rồi chia cho 3 để tìm giá 1 kg táo!'
        ],
        solution: '3 kg cam giá 120.000 đồng nên 1 kg cam 40.000 đồng; suy ra 3 kg táo giá 150.000 đồng, 1 kg táo giá 50.000 đồng.',
        methodWhy: 'Hai lần mua có cùng khối lượng táo (3 kg) nên so sánh hiệu hai lần mua sẽ khử được táo, rút về giá 1 kg cam rồi suy ngược lại giá 1 kg táo.',
        steps: [
          'Phân tích dữ kiện: Cả hai lần mua đều có 3 kg táo giống nhau; số cam tăng từ 2 kg lên 5 kg làm số tiền tăng từ 230.000 đồng lên 350.000 đồng.',
          'Lần mua thứ hai nhiều hơn lần mua thứ nhất số ki-lô-gam cam là: 5 - 2 = 3 (kg).',
          'Số tiền của 3 kg cam là: 350.000 - 230.000 = 120.000 (đồng).',
          'Giá tiền của 1 kg cam là: 120.000 : 3 = 40.000 (đồng).',
          'Giá tiền của 3 kg táo là: 230.000 - 2 × 40.000 = 150.000 (đồng).',
          'Giá tiền của 1 kg táo là: 150.000 : 3 = 50.000 (đồng).'
        ],
        finalAnswer: '50.000 đồng',
        rememberTip: 'Khi gặp hai phép mua bán cùng lúc 2 loại hàng, hãy tìm xem có đại lượng nào đã bằng nhau sẵn để trừ hai lần mua cho nhau và rút về giá 1 đơn vị.',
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
        hint: 'Tìm tổng số giờ làm việc của tổ thứ nhất để rút về số cây 1 bạn trồng được trong 1 giờ, rồi nhân với tổng số giờ làm việc của tổ thứ hai.',
        hints: [
          'Đề bài có số bạn, số ngày và số giờ mỗi ngày. Ta hãy quy đổi thời gian làm việc của mỗi bạn ra tổng số giờ, rồi tìm xem 1 bạn trong 1 giờ trồng được mấy cây!',
          'Tổ 1 có 8 bạn, mỗi bạn làm 3 ngày × 4 giờ = 12 giờ, tức cả tổ có tất cả 8 × 12 = 96 giờ làm việc của 1 người (96 giờ công). Chia 192 cây cho 96 giờ để tìm số cây 1 bạn trồng trong 1 giờ.',
          'Tính tổng số giờ làm việc của tổ 2 (10 bạn × 5 ngày × 3 giờ) rồi nhân với năng suất 1 bạn trong 1 giờ vừa tìm được!'
        ],
        solution: '1 bạn trồng 1 giờ được 2 cây; tổ hai có 150 giờ công nên trồng được 150 × 2 = 300 cây.',
        methodWhy: 'Quy đổi công sức làm việc của nhiều người trong nhiều ngày, nhiều giờ về một đơn vị chung là "1 bạn làm trong 1 giờ" giúp bài toán trở nên rất gọn.',
        steps: [
          'Phân tích dữ kiện: Mọi bạn có năng suất như nhau, nên ta tính số cây 1 bạn trồng được trong 1 giờ.',
          'Tổng số giờ làm việc của tất cả các bạn ở tổ thứ nhất là: 8 × 3 × 4 = 96 (giờ).',
          'Trong 1 giờ, 1 bạn trồng được số cây là: 192 : 96 = 2 (cây).',
          'Tổng số giờ làm việc của tất cả các bạn ở tổ thứ hai là: 10 × 5 × 3 = 150 (giờ).',
          'Số cây tổ thứ hai trồng được là: 150 × 2 = 300 (cây).'
        ],
        finalAnswer: '300 cây',
        rememberTip: 'Tổng thời gian làm việc chung của cả tổ = Số người × Số ngày × Số giờ mỗi ngày. Chỉ cần nhân đúng là tìm ngay ra năng suất 1 giờ của 1 người.',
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
        hint: 'Coi cả công việc là 1 đơn vị. Tính phần công việc mỗi người làm được trong 1 giờ (1/6 và 1/3), cộng lại rồi lấy 1 chia cho tổng đó.',
        hints: [
          'Cẩn thận nhé: hai người cùng làm thì phải xong NHANH hơn 3 giờ, tuyệt đối không lấy (6 + 3) : 2! Ta cần tính phần công việc làm được trong 1 giờ.',
          'Coi cả công việc là 1 đơn vị: trong 1 giờ, người thứ nhất làm được 1/6 công việc, người thứ hai làm được 1/3 công việc. Cộng hai phân số đó để biết 1 giờ cả hai làm được mấy phần công việc.',
          'Muốn biết cả hai làm xong cả công việc (tức 1 đơn vị) mất bao nhiêu giờ, em lấy 1 chia cho phân số công việc cả hai làm được trong 1 giờ!'
        ],
        solution: 'Trong 1 giờ cả hai làm được 1/6 + 1/3 = 1/2 công việc, nên làm chung xong trong 2 giờ.',
        methodWhy: 'Không thể cộng hay chia trung bình thời gian hoàn thành riêng; phải quy đổi về phần công việc hoàn thành trong cùng 1 giờ rồi mới cộng lại.',
        steps: [
          'Phân tích đề: Coi toàn bộ công việc là 1 đơn vị, ta tính phần việc mỗi người làm được trong 1 giờ.',
          'Trong 1 giờ, người thứ nhất làm được 1/6 công việc; người thứ hai làm được 1/3 công việc.',
          'Trong 1 giờ, cả hai người cùng làm được là: 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2 (công việc).',
          'Thời gian để cả hai người cùng làm xong công việc là: 1 : 1/2 = 2 (giờ).'
        ],
        finalAnswer: '2 giờ',
        rememberTip: 'Trong toán làm chung công việc: Thời gian làm chung = 1 : (Tổng phần việc các người làm được trong 1 giờ hoặc 1 ngày).',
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
        hints: [
          'Coi dung tích cả bể là 1 đơn vị. Vòi 1 chảy đầy bể trong 4 giờ, vậy trong 1 giờ vòi 1 chảy được mấy phần bể?',
          'Tương tự, vòi 2 chảy đầy bể trong 12 giờ thì trong 1 giờ vòi 2 chảy được 1/12 bể.',
          'Cộng lượng nước mỗi vòi chảy được trong 1 giờ (quy đồng mẫu số chung là 12) rồi rút gọn phân số kết quả nhé!'
        ],
        solution: 'Trong 1 giờ cả hai vòi chảy được 1/4 + 1/12 = 4/12 = 1/3 bể.',
        methodWhy: 'Đề bài hỏi trực tiếp lượng nước cả hai vòi chảy được trong 1 giờ nên chỉ cần quy đổi mỗi vòi về 1 giờ rồi cộng hai phân số lại.',
        steps: [
          'Phân tích đề: Coi bể nước là 1 đơn vị, ta tìm phần bể mỗi vòi chảy được trong 1 giờ.',
          'Trong 1 giờ, vòi thứ nhất chảy được 1/4 bể; vòi thứ hai chảy được 1/12 bể.',
          'Trong 1 giờ, cả hai vòi chảy được là: 1/4 + 1/12 = 3/12 + 1/12 = 4/12 = 1/3 (bể).'
        ],
        finalAnswer: '1/3 bể',
        rememberTip: 'Sau khi cộng phân số, luôn nhớ rút gọn về phân số tối giản để đối chiếu đúng với đáp án.',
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
        hints: [
          'Coi toàn bộ con đường là 1 đơn vị. Trong 1 ngày, cả hai tổ cùng sửa được 1/5 con đường, còn riêng tổ Một sửa được 1/10 con đường.',
          'Để tìm phần việc của riêng tổ Hai trong 1 ngày, em lấy phần việc chung trong 1 ngày trừ đi phần việc của tổ Một trong 1 ngày.',
          'Biết được 1 ngày tổ Hai làm được mấy phần con đường rồi, lấy 1 chia cho phân số đó để ra số ngày tổ Hai làm một mình!'
        ],
        solution: 'Trong 1 ngày tổ Hai làm được 1/5 - 1/10 = 1/10 con đường, nên làm một mình xong trong 10 ngày.',
        methodWhy: 'Khi biết năng suất chung và năng suất riêng của một tổ trong 1 ngày, phép trừ hai phân số cho ta đúng năng suất riêng của tổ còn lại.',
        steps: [
          'Phân tích đề: Coi cả con đường là 1 đơn vị, ta tính phần việc làm trong 1 ngày.',
          'Trong 1 ngày, cả hai tổ cùng sửa được 1/5 con đường; tổ Một sửa được 1/10 con đường.',
          'Trong 1 ngày, tổ Hai làm một mình được: 1/5 - 1/10 = 2/10 - 1/10 = 1/10 (con đường).',
          'Thời gian để tổ Hai làm một mình sửa xong con đường là: 1 : 1/10 = 10 (ngày).'
        ],
        finalAnswer: '10 ngày',
        rememberTip: 'Muốn tìm phần việc làm trong 1 ngày của người thứ hai = Phần việc làm chung 1 ngày - Phần việc người thứ nhất làm trong 1 ngày.',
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
        hint: 'Tính phần hàng rào cả hai sơn được trong 2 giờ, tìm phần hàng rào còn lại rồi chia cho năng suất 1 giờ của chú Tuấn.',
        hints: [
          'Bước 1: Tính phần hàng rào cả bác Hùng và chú Tuấn sơn được trong 1 giờ (1/6 + 1/12), rồi nhân với 2 để biết trong 2 giờ làm chung đã sơn được bao nhiêu phần.',
          'Bước 2: Lấy 1 trừ đi phần hàng rào đã sơn để tìm phần hàng rào còn lại mà một mình chú Tuấn phải sơn.',
          'Bước 3: Trong 1 giờ chú Tuấn sơn được 1/12 hàng rào. Lấy phần hàng rào còn lại chia cho 1/12 để ra số giờ chú Tuấn cần sơn thêm!'
        ],
        solution: '2 giờ cả hai sơn được 1/2 hàng rào; còn lại 1/2 hàng rào nên chú Tuấn cần 1/2 : 1/12 = 6 giờ nữa.',
        methodWhy: 'Công việc chia thành hai giai đoạn (làm chung 2 giờ, rồi làm riêng), nên tính xong phần việc ở giai đoạn đầu mới biết phần còn lại cho chú Tuấn.',
        steps: [
          'Phân tích đề: Coi cả hàng rào là 1 đơn vị. Trong 1 giờ, bác Hùng sơn được 1/6 hàng rào, chú Tuấn sơn được 1/12 hàng rào.',
          'Trong 1 giờ, cả hai người cùng sơn được: 1/6 + 1/12 = 2/12 + 1/12 = 3/12 = 1/4 (hàng rào).',
          'Trong 2 giờ làm chung, cả hai người sơn được: 2 × 1/4 = 1/2 (hàng rào).',
          'Phần hàng rào còn lại chưa sơn là: 1 - 1/2 = 1/2 (hàng rào).',
          'Thời gian chú Tuấn sơn một mình phần còn lại là: 1/2 : 1/12 = 6 (giờ).'
        ],
        finalAnswer: '6 giờ',
        rememberTip: 'Với bài toán làm chung rồi có người nghỉ: Tính phần việc làm chung → Tìm phần việc còn lại → Chia cho năng suất 1 giờ của người làm nốt.',
        svgType: 'work_rate_bars',
        svgData: { val1: 'Làm chung 2 giờ (1/6 và 1/12 mỗi giờ)', val2: 'Chú Tuấn làm nốt phần còn lại: ? giờ' }
      },
      {
        id: 135,
        level: 'Thông hiểu',
        title: 'Máy gặt làm trước rồi gặt chung',
        question: 'Để gặt xong một thửa ruộng, máy thứ nhất gặt một mình hết 10 giờ, còn máy thứ hai gặt một mình hết 15 giờ. Lúc đầu máy thứ nhất gặt một mình trong 4 giờ, sau đó cả hai máy cùng gặt tiếp cho đến khi xong thửa ruộng. Hỏi cả hai máy cùng gặt tiếp trong bao lâu nữa?',
        options: ['3 giờ', '3 giờ 20 phút', '3 giờ 36 phút', '4 giờ'],
        correctIndex: 2,
        hint: 'Máy 1 gặt 4 giờ được 4/10 = 2/5 thửa ruộng. Lấy 3/5 thửa ruộng còn lại chia cho tổng phần ruộng cả hai máy gặt được trong 1 giờ.',
        hints: [
          'Giai đoạn 1: Máy thứ nhất làm một mình trong 4 giờ (mỗi giờ được 1/10 thửa ruộng). Hãy tính xem máy thứ nhất gặt được mấy phần thửa ruộng và còn lại mấy phần.',
          'Giai đoạn 2: Tính trong 1 giờ cả hai máy cùng gặt được bao nhiêu phần thửa ruộng (1/10 + 1/15).',
          'Lấy phần ruộng còn lại chia cho phần ruộng hai máy gặt trong 1 giờ. Nếu kết quả ra số thập phân giờ (như 3,6 giờ), nhớ đổi phần thập phân 0,6 giờ ra phút bằng cách nhân với 60!'
        ],
        solution: 'Phần ruộng còn lại là 3/5; 1 giờ hai máy gặt được 1/6 ruộng; thời gian gặt chung là 3/5 : 1/6 = 3,6 giờ = 3 giờ 36 phút.',
        methodWhy: 'Giai đoạn đầu chỉ có máy thứ nhất hoạt động 4 giờ, nên phải trừ phần máy thứ nhất đã gặt để tìm phần ruộng còn lại cho cả hai máy cùng làm.',
        steps: [
          'Phân tích đề: Coi thửa ruộng là 1 đơn vị. Trong 1 giờ máy thứ nhất gặt được 1/10 thửa ruộng, máy thứ hai gặt được 1/15 thửa ruộng.',
          'Trong 4 giờ đầu, máy thứ nhất gặt được: 4 × 1/10 = 4/10 = 2/5 (thửa ruộng).',
          'Phần thửa ruộng còn lại là: 1 - 2/5 = 3/5 (thửa ruộng).',
          'Trong 1 giờ, cả hai máy cùng gặt được: 1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 (thửa ruộng).',
          'Thời gian để cả hai máy cùng gặt tiếp xong phần còn lại là: 3/5 : 1/6 = 18/5 = 3,6 (giờ).',
          'Đổi: 3,6 giờ = 3 giờ + 0,6 × 60 phút = 3 giờ 36 phút.'
        ],
        finalAnswer: '3 giờ 36 phút',
        rememberTip: 'Đừng quên đổi số thập phân của giờ sang phút: lấy phần thập phân nhân với 60 (ví dụ 0,6 giờ = 0,6 × 60 = 36 phút).',
        svgType: 'work_rate_bars',
        svgData: { val1: 'Máy 1 gặt 4 giờ riêng', val2: 'Hai máy cùng gặt tiếp: ? lâu' }
      },
      {
        id: 136,
        level: 'Thông hiểu',
        title: 'Vòi chảy vào và vòi xả ra',
        question: 'Một bể nước đang cạn có hai vòi: vòi chảy vào một mình đầy bể trong 4 giờ, vòi xả ra một mình tháo cạn bể đầy nước trong 6 giờ. Nếu mở đồng thời cả hai vòi khi bể đang cạn thì sau bao lâu bể sẽ đầy nước?',
        options: ['8 giờ', '10 giờ', '12 giờ', '24 giờ'],
        correctIndex: 2,
        hint: 'Vì một vòi chảy vào và một vòi tháo ra nên trong 1 giờ lượng nước tăng thêm bằng hiệu 1/4 - 1/6.',
        hints: [
          'Đây là bài toán hai vòi làm ngược chiều nhau: một vòi đưa nước vào, một vòi lấy nước ra! Trong 1 giờ vòi chảy vào thêm được 1/4 bể, còn vòi xả ra làm bớt đi 1/6 bể.',
          'Do một vòi chảy vào và một vòi xả ra cùng lúc, muốn biết mỗi giờ lượng nước trong bể tăng thêm mấy phần thì ta làm phép CỘNG hay phép TRỪ?',
          'Sau khi tìm được phần bể nước tăng thêm trong 1 giờ (1/4 - 1/6), lấy 1 chia cho phân số đó để tìm thời gian đầy bể!'
        ],
        solution: 'Mỗi giờ bể nhận thêm 1/4 - 1/6 = 1/12 bể, nên sau 12 giờ bể sẽ đầy.',
        methodWhy: 'Hai vòi tác động ngược chiều (chảy vào và xả ra), nên lượng nước thực giữ lại trong bể sau 1 giờ là hiệu giữa lượng chảy vào và lượng xả ra.',
        steps: [
          'Phân tích đề: Coi cả bể nước là 1 đơn vị. Trong 1 giờ, vòi chảy vào thêm 1/4 bể, vòi xả ra bớt 1/6 bể.',
          'Vì 1/4 > 1/6 nên khi mở đồng thời cả hai vòi, trong 1 giờ lượng nước trong bể tăng thêm được: 1/4 - 1/6 = 3/12 - 2/12 = 1/12 (bể).',
          'Thời gian để bể đầy nước là: 1 : 1/12 = 12 (giờ).'
        ],
        finalAnswer: '12 giờ',
        rememberTip: 'Ghi nhớ quy tắc dấu trong bài vòi nước: Cùng chảy vào thì CỘNG phân số; một vòi chảy vào, một vòi chảy ra thì TRỪ phân số.',
        svgType: 'work_rate_bars',
        svgData: { val1: 'Chảy vào: 4 giờ đầy | Xả ra: 6 giờ cạn', val2: 'Mở cả hai vòi đầy bể sau: ? giờ' }
      },
      {
        id: 137,
        level: 'Thông hiểu',
        title: 'Suy ra thời gian làm riêng từ phần việc còn lại',
        question: 'Hai người thợ cùng làm một công việc thì sau 6 ngày sẽ xong. Họ làm chung với nhau được 4 ngày thì người thứ nhất chuyển đi làm việc khác, người thứ hai làm tiếp phần việc còn lại một mình trong 5 ngày nữa mới hoàn thành. Hỏi nếu người thứ hai làm một mình toàn bộ công việc ngay từ đầu thì mất bao nhiêu ngày?',
        options: ['10 ngày', '12 ngày', '15 ngày', '18 ngày'],
        correctIndex: 2,
        hint: '4 ngày làm chung hoàn thành được 4/6 = 2/3 công việc. Người thứ hai làm phần việc còn lại trong 5 ngày.',
        hints: [
          'Cả hai người làm chung 6 ngày thì xong, vậy mỗi ngày làm chung được 1/6 công việc. Sau 4 ngày làm chung, hai người đã hoàn thành được mấy phần công việc?',
          'Lấy 1 trừ đi phần việc đã làm để biết còn lại bao nhiêu phần công việc mà người thứ hai phải tự làm nốt.',
          'Người thứ hai làm phần việc còn lại đó mất đúng 5 ngày. Vậy nếu làm cả công việc (tức chia 5 ngày cho phân số công việc còn lại) thì mất bao nhiêu ngày?'
        ],
        solution: 'Người thứ hai làm 1/3 công việc mất 5 ngày nên làm cả công việc mất 5 × 3 = 15 ngày.',
        methodWhy: 'Không cần biết năng suất riêng của người thứ nhất; chỉ cần tìm phần việc còn lại sau 4 ngày làm chung là suy thẳng ra thời gian làm cả công việc của người thứ hai.',
        steps: [
          'Phân tích đề: Coi cả công việc là 1 đơn vị. Trong 1 ngày cả hai người làm chung được 1/6 công việc.',
          'Trong 4 ngày làm chung, hai người đã làm được: 4 × 1/6 = 4/6 = 2/3 (công việc).',
          'Phần công việc còn lại người thứ hai phải làm nốt là: 1 - 2/3 = 1/3 (công việc).',
          'Người thứ hai làm 1/3 công việc hết 5 ngày, vậy trong 1 ngày người thứ hai làm được: 1/3 : 5 = 1/15 (công việc).',
          'Nếu người thứ hai làm một mình toàn bộ công việc ngay từ đầu thì hết số ngày là: 1 : 1/15 = 15 (ngày).'
        ],
        finalAnswer: '15 ngày',
        rememberTip: 'Khi biết một người làm một phân số công việc mất a ngày, em có thể tìm năng suất 1 ngày bằng phép chia phân số cho a, hoặc lấy a chia cho phân số để ra tổng số ngày.',
        svgType: 'work_rate_bars',
        svgData: { val1: 'Làm chung 6 ngày xong · Đã làm chung 4 ngày', val2: 'Người 2 làm nốt hết 5 ngày → Làm riêng: ?' }
      },
      {
        id: 138,
        level: 'Vận dụng',
        title: 'Ba vòi nước chảy theo từng cặp',
        question: 'Ba vòi nước cùng chảy vào một cái bể cạn. Nếu mở riêng vòi 1 và vòi 2 thì đầy bể trong 6 giờ; mở riêng vòi 2 và vòi 3 thì đầy bể trong 8 giờ; mở riêng vòi 1 và vòi 3 thì đầy bể trong 12 giờ. Hỏi nếu mở cả ba vòi cùng một lúc thì sau bao lâu bể sẽ đầy?',
        options: ['4 giờ 30 phút', '5 giờ', '5 giờ 20 phút', '5 giờ 40 phút'],
        correctIndex: 2,
        hint: 'Cộng năng suất 1 giờ của ba cặp vòi lại sẽ được đúng 2 lần lượng nước cả ba vòi chảy trong 1 giờ.',
        hints: [
          'Tính trong 1 giờ từng cặp vòi chảy được mấy phần bể: (V1 + V2) chảy 1/6 bể, (V2 + V3) chảy 1/8 bể, (V1 + V3) chảy 1/12 bể.',
          'Nếu cộng cả ba phân số 1/6 + 1/8 + 1/12, mỗi vòi V1, V2, V3 được tính mấy lần? Đúng 2 lần! Vậy muốn tìm lượng nước cả 3 vòi chảy trong 1 giờ ta phải chia tổng đó cho 2.',
          'Cuối cùng lấy 1 chia cho lượng nước 3 vòi chảy trong 1 giờ (nếu ra phân số giờ thì đổi phần phân số giờ ra phút bằng cách nhân 60 nhé!).'
        ],
        solution: '2 lần tổng 3 vòi trong 1 giờ là 3/8 bể → 3 vòi 1 giờ chảy 3/16 bể → đầy trong 16/3 giờ = 5 giờ 20 phút.',
        methodWhy: 'Khi đề cho năng suất theo từng cặp đôi khép kín (1-2, 2-3, 1-3), cộng cả ba cặp lại tạo thành gấp đôi tổng năng suất của cả ba vòi.',
        steps: [
          'Phân tích đề: Coi bể nước là 1 đơn vị. Trong 1 giờ: (vòi 1 + vòi 2) chảy 1/6 bể; (vòi 2 + vòi 3) chảy 1/8 bể; (vòi 1 + vòi 3) chảy 1/12 bể.',
          'Cộng lượng nước cả ba cặp chảy trong 1 giờ ta được 2 lần lượng nước của cả ba vòi chảy trong 1 giờ: 1/6 + 1/8 + 1/12 = 4/24 + 3/24 + 2/24 = 9/24 = 3/8 (bể).',
          'Trong 1 giờ, cả ba vòi cùng chảy được: 3/8 : 2 = 3/16 (bể).',
          'Thời gian cả ba vòi cùng chảy đầy bể là: 1 : 3/16 = 16/3 (giờ).',
          'Đổi: 16/3 giờ = 5 và 1/3 giờ = 5 giờ + 1/3 × 60 phút = 5 giờ 20 phút.'
        ],
        finalAnswer: '5 giờ 20 phút',
        rememberTip: 'Gặp dạng 3 đối tượng cho theo 3 cặp (A+B, B+C, A+C), luôn nhớ cộng 3 giá trị 1 giờ lại rồi CHIA CHO 2 để tìm giá trị 1 giờ của cả ba!',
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
        hint: 'Tính phần việc sau 3 giờ làm chung và sau 1,5 giờ Bình làm một mình, rồi tính thời gian cả hai làm nốt phần còn lại và cộng vào lúc 7 giờ 30 phút.',
        hints: [
          'Chia quá trình làm việc thành 3 chặng rõ ràng: Chặng 1 (3 giờ hai anh em cùng làm) → Chặng 2 (1 giờ 30 phút tức 1,5 giờ riêng em Bình làm) → Chặng 3 (cả hai cùng làm phần còn lại).',
          'Tính tổng phần việc làm được ở Chặng 1 và Chặng 2 (lấy 3 × (1/8 + 1/12) cộng với 1,5 × 1/12), rồi lấy 1 trừ đi để tìm phần việc ở Chặng 3.',
          'Tìm thời gian làm Chặng 3 bằng cách lấy phần việc còn lại chia cho (1/8 + 1/12). Cộng thời gian cả 3 chặng vào mốc 7 giờ 30 phút sáng nhé!'
        ],
        solution: 'Làm chung 3h được 5/8; Bình làm 1,5h được 1/8; còn 1/4 làm chung hết 1h12p. Tổng 5h42p → xong lúc 13 giờ 12 phút.',
        methodWhy: 'Chia nhỏ theo từng chặng thời gian làm việc giúp tính chính xác lượng việc hoàn thành ở mỗi chặng mà không bỏ sót quãng thời gian nghỉ 1 giờ 30 phút.',
        steps: [
          'Phân tích đề: Coi sản phẩm là 1 đơn vị. Trong 1 giờ: anh An làm được 1/8 sản phẩm, em Bình làm được 1/12 sản phẩm.',
          'Trong 1 giờ cả hai anh em làm được: 1/8 + 1/12 = 3/24 + 2/24 = 5/24 (sản phẩm).',
          'Chặng 1 (3 giờ cùng làm), hai anh em làm được: 3 × 5/24 = 15/24 = 5/8 (sản phẩm).',
          'Chặng 2 (anh An nghỉ 1 giờ 30 phút = 1,5 giờ), riêng em Bình làm được: 1,5 × 1/12 = 3/24 = 1/8 (sản phẩm).',
          'Phần công việc còn lại cho Chặng 3 là: 1 - (5/8 + 1/8) = 1 - 6/8 = 2/8 = 1/4 (sản phẩm).',
          'Thời gian cả hai cùng làm nốt 1/4 sản phẩm ở Chặng 3 là: 1/4 : 5/24 = 6/5 = 1,2 (giờ) = 1 giờ 12 phút.',
          'Tổng thời gian từ lúc bắt đầu đến khi xong là: 3 giờ + 1 giờ 30 phút + 1 giờ 12 phút = 5 giờ 42 phút. Thời điểm hoàn thành là: 7 giờ 30 phút + 5 giờ 42 phút = 13 giờ 12 phút.'
        ],
        finalAnswer: '13 giờ 12 phút',
        rememberTip: 'Khi bài toán hỏi "lúc mấy giờ", sau khi tính tổng thời gian làm việc em phải cộng thêm vào giờ bắt đầu (và nhớ đổi 60 phút = 1 giờ nếu số phút vượt 60).',
        svgType: 'work_rate_bars',
        svgData: { val1: '7h30 bắt đầu · 3h chung + 1h30 Bình làm riêng', val2: 'Hoàn thành sản phẩm lúc mấy giờ?' }
      },
      {
        id: 140,
        level: 'Vận dụng',
        title: 'Thống nhất đơn vị ngày và giờ làm việc',
        question: 'Trong 1 ngày (8 giờ làm việc), máy cày thứ nhất cày được 3/8 diện tích cánh đồng, máy thứ hai cày được 1/4 diện tích cánh đồng. Ngày đầu cả hai máy cùng làm trọn 1 ngày; sang ngày hôm sau chỉ còn máy thứ hai làm tiếp phần còn lại với năng suất không đổi. Hỏi máy thứ hai cần làm thêm bao nhiêu giờ nữa mới xong cánh đồng?',
        options: ['8 giờ', '10 giờ', '12 giờ', '16 giờ'],
        correctIndex: 2,
        hint: 'Tìm phần diện tích còn lại sau ngày đầu (1 - 3/8 - 1/4), rồi tính xem trong 1 giờ máy thứ hai cày được mấy phần cánh đồng.',
        hints: [
          'Ngày đầu cả hai máy làm trọn 1 ngày, vậy sau ngày đầu cả hai máy đã cày được 3/8 + 1/4 cánh đồng. Hãy tính phần diện tích còn lại chưa cày!',
          'Đề hỏi máy thứ hai cần làm thêm bao nhiêu GIỜ nữa, trong khi dữ kiện cho theo NGÀY (1 ngày = 8 giờ). Em hãy tìm xem trong 1 giờ máy thứ hai cày được bao nhiêu phần cánh đồng (lấy 1/4 : 8).',
          'Lấy phần diện tích còn lại chia cho phần diện tích máy thứ hai cày được trong 1 giờ để tìm số giờ làm thêm!'
        ],
        solution: 'Sau ngày đầu còn 3/8 cánh đồng; máy hai 1 giờ cày được 1/32 cánh đồng, nên 3/8 cánh đồng mất 12 giờ.',
        methodWhy: 'Dữ kiện ban đầu cho theo đơn vị "ngày" (8 giờ) nhưng câu hỏi yêu cầu "giờ", vì vậy cần tính phần còn lại theo ngày rồi quy đổi năng suất máy thứ hai về 1 giờ.',
        steps: [
          'Phân tích đề: Coi diện tích cả cánh đồng là 1 đơn vị; 1 ngày làm việc bằng 8 giờ.',
          'Trong ngày đầu tiên, cả hai máy cùng cày được: 3/8 + 1/4 = 3/8 + 2/8 = 5/8 (cánh đồng).',
          'Phần diện tích cánh đồng còn lại chưa cày là: 1 - 5/8 = 3/8 (cánh đồng).',
          'Trong 1 ngày (tức 8 giờ), máy thứ hai cày được 1/4 cánh đồng, nên trong 1 giờ máy thứ hai cày được: 1/4 : 8 = 1/32 (cánh đồng).',
          'Thời gian máy thứ hai cần làm thêm để cày xong phần còn lại là: 3/8 : 1/32 = 3/8 × 32 = 12 (giờ).'
        ],
        finalAnswer: '12 giờ',
        rememberTip: 'Mỗi khi thấy câu hỏi dùng đơn vị thời gian nhỏ hơn đề bài (ngày và giờ), nhớ đổi về cùng đơn vị nhỏ trước khi thực hiện phép chia cuối cùng.',
        svgType: 'work_rate_bars',
        svgData: { val1: '1 ngày (8 giờ): Máy 1 được 3/8, Máy 2 được 1/4', val2: 'Ngày sau Máy 2 làm nốt trong: ? giờ' }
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
        hints: [
          'Không phải trang nào cũng có cùng số chữ số! Các trang từ 1 đến 9 có 1 chữ số, còn từ trang 10 trở đi có 2 chữ số.',
          'Đếm số trang trong mỗi nhóm: nhóm 1 (từ 1 đến 9) có 9 trang; nhóm 2 (từ 10 đến 25) có (25 - 10) + 1 = 16 trang.',
          'Tính số chữ số của từng nhóm (nhân số trang với số chữ số của mỗi trang) rồi cộng hai kết quả lại nhé!'
        ],
        solution: 'Từ 1–9 có 9 chữ số; từ 10–25 có 16 trang dùng 32 chữ số; tổng cộng là 41 chữ số.',
        methodWhy: 'Các số trang có số lượng chữ số khác nhau (1 chữ số và 2 chữ số), nên chia thành từng nhóm có cùng số chữ số sẽ đếm chính xác không bị sót.',
        steps: [
          'Phân tích đề: Số trang từ 1 đến 25 gồm các số có 1 chữ số và các số có 2 chữ số.',
          'Nhóm trang có 1 chữ số (từ trang 1 đến trang 9) có 9 trang, cần dùng: 9 × 1 = 9 (chữ số).',
          'Nhóm trang có 2 chữ số (từ trang 10 đến trang 25) có số trang là: (25 - 10) + 1 = 16 (trang).',
          'Số chữ số cần dùng cho 16 trang có 2 chữ số là: 16 × 2 = 32 (chữ số).',
          'Tổng số chữ số cần dùng để đánh số trang là: 9 + 32 = 41 (chữ số).'
        ],
        finalAnswer: '41 chữ số',
        rememberTip: 'Công thức đếm số các số liên tiếp từ a đến b: (b - a) + 1. Đừng quên cộng thêm 1 nhé!',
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
        hint: 'Chia làm hai nhóm: 9 trang có 1 chữ số (1–9) và các trang có 2 chữ số (10–99).',
        hints: [
          'Các trang từ 1 đến 99 gồm hai nhóm: trang có 1 chữ số (từ 1 đến 9) và trang có 2 chữ số (từ 10 đến 99).',
          'Từ trang 10 đến trang 99 có tất cả bao nhiêu trang? Hãy dùng công thức: (99 - 10) + 1.',
          'Nhân số trang có 2 chữ số với 2, rồi cộng với 9 chữ số của 9 trang đầu tiên!'
        ],
        solution: 'Số chữ số cần dùng là 9 × 1 + 90 × 2 = 189 chữ số.',
        methodWhy: 'Phân tách nhóm 1 chữ số và nhóm 2 chữ số giúp tìm được mốc quan trọng 189 chữ số cho 99 trang đầu tiên.',
        steps: [
          'Phân tích đề: Đánh số từ 1 đến 99 gồm các số có 1 chữ số và các số có 2 chữ số.',
          'Từ trang 1 đến trang 9 có 9 trang (mỗi trang 1 chữ số), dùng hết: 9 × 1 = 9 (chữ số).',
          'Từ trang 10 đến trang 99 có số trang là: (99 - 10) + 1 = 90 (trang).',
          'Số chữ số dùng cho 90 trang có 2 chữ số là: 90 × 2 = 180 (chữ số).',
          'Tổng số chữ số cần dùng là: 9 + 180 = 189 (chữ số).'
        ],
        finalAnswer: '189 chữ số',
        rememberTip: 'Hãy nhớ mốc vàng trong toán trang sách: từ trang 1 đến trang 9 dùng 9 chữ số; từ trang 1 đến trang 99 dùng 189 chữ số!',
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
        hint: 'Đếm riêng số lần chữ số 3 đứng ở hàng đơn vị (3, 13, 23, 33, 43) và số lần chữ số 3 đứng ở hàng chục (từ 30 đến 39).',
        hints: [
          'Chú ý đặc biệt số 33: số này có tới HAI chữ số 3! Nếu chỉ đếm xem có bao nhiêu trang chứa chữ số 3 thì sẽ bị thiếu 1 lần.',
          'Cách đếm không bao giờ nhầm là đếm riêng theo từng hàng: trước tiên liệt kê các trang có chữ số 3 ở hàng đơn vị (từ 1 đến 45).',
          'Tiếp theo, liệt kê các trang có chữ số 3 ở hàng chục (từ 30 đến 39) rồi cộng số lần ở cả hai hàng lại!'
        ],
        solution: 'Ở hàng đơn vị có 5 lần, ở hàng chục có 10 lần; tổng cộng chữ số 3 xuất hiện 15 lần.',
        methodWhy: 'Đếm tách biệt theo từng hàng (hàng đơn vị, hàng chục) tự động tính đúng 2 lần cho trang 33 mà không bị bỏ sót hay đếm trùng.',
        steps: [
          'Phân tích đề: Cần đếm số lần xuất hiện của chữ số 3 trong các số từ 1 đến 45 (trang 33 có hai chữ số 3 nên được tính 2 lần).',
          'Các trang có chữ số 3 ở hàng đơn vị là: 3, 13, 23, 33, 43 — có 5 lần xuất hiện.',
          'Các trang có chữ số 3 ở hàng chục là: 30, 31, 32, 33, 34, 35, 36, 37, 38, 39 — có (39 - 30) + 1 = 10 lần xuất hiện.',
          'Tổng số lần chữ số 3 xuất hiện là: 5 + 10 = 15 (lần).'
        ],
        finalAnswer: '15 lần',
        rememberTip: 'Muốn đếm số lần xuất hiện của một chữ số, luôn tách riêng từng hàng (hàng đơn vị, hàng chục, hàng trăm) rồi cộng lại.',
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
        hints: [
          'Cuốn sách 148 trang có đủ 3 nhóm trang: nhóm 1 chữ số (1–9), nhóm 2 chữ số (10–99), và nhóm 3 chữ số (100–148).',
          'Tính số chữ số từ trang 1 đến trang 99 (9 × 1 + 90 × 2 = 189 chữ số). Tiếp theo tìm số trang từ trang 100 đến trang 148 bằng (148 - 100) + 1.',
          'Nhân số trang có 3 chữ số với 3, rồi cộng với 189 chữ số của 99 trang đầu!'
        ],
        solution: 'Từ 100–148 có 49 trang (147 chữ số), cộng thêm 189 chữ số trước đó được 336 chữ số.',
        methodWhy: 'Phân nhóm theo số lượng chữ số (1 chữ số, 2 chữ số, 3 chữ số) giúp tính nhanh và không nhầm số trang.',
        steps: [
          'Phân tích đề: Chia 148 trang thành ba nhóm: 1 chữ số (1–9), 2 chữ số (10–99) và 3 chữ số (100–148).',
          'Từ trang 1 đến trang 9 có 9 trang, dùng: 9 × 1 = 9 (chữ số).',
          'Từ trang 10 đến trang 99 có (99 - 10) + 1 = 90 trang, dùng: 90 × 2 = 180 (chữ số).',
          'Từ trang 100 đến trang 148 có số trang là: (148 - 100) + 1 = 49 (trang).',
          'Số chữ số dùng cho 49 trang có 3 chữ số là: 49 × 3 = 147 (chữ số).',
          'Tổng số chữ số phải dùng là: 9 + 180 + 147 = 336 (chữ số).'
        ],
        finalAnswer: '336 chữ số',
        rememberTip: 'Từ trang 100 đến trang cuối có 3 chữ số, nhiều bạn hay lấy 148 - 100 = 48 trang mà quên cộng thêm 1. Luôn nhớ: (Số cuối - Số đầu) + 1!',
        svgType: 'book_pages_visual',
        svgData: { val1: 'Nhóm 1 cs · Nhóm 2 cs · Nhóm 3 cs', val2: 'Tổng số chữ số: ?', val3: '148 trang' }
      },
      {
        id: 145,
        level: 'Thông hiểu',
        title: 'Tìm số trang từ 135 chữ số',
        question: 'Người ta dùng tất cả 135 chữ số để đánh số trang cho một cuốn sổ tay bắt đầu từ trang 1. Hỏi cuốn sổ tay đó có bao nhiêu trang?',
        options: ['68 trang', '70 trang', '72 trang', '75 trang'],
        correctIndex: 2,
        hint: 'Vì 135 lớn hơn 9 và nhỏ hơn 189 nên trang cuối có 2 chữ số. Trừ đi 9 chữ số của 9 trang đầu rồi chia cho 2.',
        hints: [
          'Đây là bài toán ngược: biết tổng số chữ số là 135, tìm số trang. Trước hết kiểm tra xem trang cuối có mấy chữ số: 9 < 135 < 189 nên trang cuối có 2 chữ số!',
          '9 trang đầu (từ trang 1 đến trang 9) dùng hết 9 chữ số. Lấy 135 trừ đi 9 để biết còn bao nhiêu chữ số dành cho các trang có 2 chữ số.',
          'Lấy số chữ số còn lại chia cho 2 để tìm số trang có 2 chữ số, rồi CỘNG THÊM 9 trang đầu tiên để ra tổng số trang!'
        ],
        solution: 'Còn lại 126 chữ số cho 63 trang có 2 chữ số; tổng số trang là 9 + 63 = 72 trang.',
        methodWhy: 'So sánh 135 với mốc 9 và 189 giúp xác định ngay trang cuối có 2 chữ số, sau đó bóc tách nhóm 1 chữ số để tính phần còn lại.',
        steps: [
          'Phân tích đề: Từ 1 đến 9 dùng 9 chữ số, từ 1 đến 99 dùng 189 chữ số. Vì 9 < 135 < 189 nên trang cuối cùng là số có 2 chữ số.',
          '9 trang đầu (trang 1 đến trang 9) dùng hết: 9 × 1 = 9 (chữ số).',
          'Số chữ số dùng để đánh các trang có 2 chữ số là: 135 - 9 = 126 (chữ số).',
          'Số trang có 2 chữ số là: 126 : 2 = 63 (trang).',
          'Tổng số trang của cuốn sổ tay là: 9 + 63 = 72 (trang).'
        ],
        finalAnswer: '72 trang',
        rememberTip: 'Bước dễ quên nhất ở bài toán ngược tìm số trang: sau khi chia tìm số trang có 2 chữ số, nhớ cộng lại 9 trang đầu tiên!',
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
        hints: [
          '99 trang đầu dùng 189 chữ số, còn 999 trang đầu dùng 2.889 chữ số. Vì 189 < 393 < 2.889 nên trang cuối cùng có 3 chữ số.',
          'Bóc tách 99 trang đầu tiên (hết 189 chữ số): lấy 393 - 189 để tìm số chữ số dùng cho các trang có 3 chữ số.',
          'Chia số chữ số vừa tìm được cho 3 để ra số trang có 3 chữ số, rồi cộng với 99 trang đầu nhé!'
        ],
        solution: 'Số chữ số dành cho trang 3 chữ số là 204, ứng với 68 trang; tổng là 99 + 68 = 167 trang.',
        methodWhy: 'Khi tổng chữ số vượt quá 189, ta trừ thẳng 189 chữ số của 99 trang đầu để phần còn lại đều là các trang 3 chữ số.',
        steps: [
          'Phân tích đề: Từ trang 1 đến trang 99 dùng hết 9 × 1 + 90 × 2 = 189 (chữ số). Vì 393 > 189 nên cuốn sách có hơn 99 trang.',
          'Số chữ số còn lại dùng cho các trang có 3 chữ số là: 393 - 189 = 204 (chữ số).',
          'Số trang có 3 chữ số là: 204 : 3 = 68 (trang).',
          'Tổng số trang của cuốn sách là: 99 + 68 = 167 (trang).'
        ],
        finalAnswer: '167 trang',
        rememberTip: 'Thử lại nhanh: 99 trang đầu (189 chữ số) + 68 trang từ 100 đến 167 (68 × 3 = 204 chữ số) = 393 chữ số.',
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
        hints: [
          'Mỗi tờ giấy trong quyển sách được in 2 mặt: mặt trước mang số trang lẻ (35), mặt sau mang số trang chẵn kế tiếp (36), ..., đến trang cuối cùng là 54.',
          'Hãy đếm xem từ trang 35 đến hết trang 54 có tất cả bao nhiêu trang bị mất bằng công thức (54 - 35) + 1.',
          'Vì mỗi tờ sách gồm đúng 2 trang nên lấy tổng số trang bị mất chia cho 2 để tìm số tờ giấy!'
        ],
        solution: 'Có (54 - 35) + 1 = 20 trang, tương ứng với 20 : 2 = 10 tờ giấy.',
        methodWhy: 'Trang bắt đầu là số lẻ (35) và trang kết thúc là số chẵn (54) nên vừa khớp các tờ hoàn chỉnh; chỉ cần đếm số trang rồi chia 2.',
        steps: [
          'Phân tích đề: Mỗi tờ gồm 2 trang (mặt trước lẻ, mặt sau chẵn). Rách từ đầu tờ trang 35 đến hết mặt sau trang 54 là trọn vẹn các tờ.',
          'Tổng số trang bị rách mất từ trang 35 đến hết trang 54 là: (54 - 35) + 1 = 20 (trang).',
          'Số tờ giấy trong xấp bị mất là: 20 : 2 = 10 (tờ).'
        ],
        finalAnswer: '10 tờ',
        rememberTip: 'Phân biệt rõ "trang" và "tờ": 1 tờ có 2 trang (mặt trước số lẻ, mặt sau số chẵn liền sau). Đọc kỹ xem đề hỏi tờ hay trang!',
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
        hints: [
          'Lưu ý: Trang 100 có tới HAI chữ số 0 (một ở hàng đơn vị và một ở hàng chục), đồng thời các số 101, 102,..., 109 cũng có chữ số 0 ở hàng chục!',
          'Đếm chữ số 0 ở hàng đơn vị: từ 10, 20, 30, ..., đến 120 có tất cả bao nhiêu số tròn chục?',
          'Đếm thêm chữ số 0 ở hàng chục: đó là các trang từ 100 đến 109 (chữ số 0 đứng ở giữa). Cộng hai kết quả lại nhé!'
        ],
        solution: 'Hàng đơn vị có 12 lần, hàng chục có 10 lần; tổng cộng chữ số 0 xuất hiện 22 lần.',
        methodWhy: 'Chữ số 0 không bao giờ đứng ở đầu (trang 0 không có), nên chỉ xuất hiện ở hàng đơn vị hoặc hàng chục; tách hai hàng giúp không bỏ sót nhóm 101–109.',
        steps: [
          'Phân tích đề: Đánh số từ 1 đến 120, chữ số 0 có thể đứng ở hàng đơn vị hoặc hàng chục.',
          'Chữ số 0 đứng ở hàng đơn vị gồm các trang: 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120 — có 12 lần.',
          'Chữ số 0 đứng ở hàng chục gồm các trang: 100, 101, 102, 103, 104, 105, 106, 107, 108, 109 — có (109 - 100) + 1 = 10 lần.',
          'Tổng số lần chữ số 0 xuất hiện là: 12 + 10 = 22 (lần).'
        ],
        finalAnswer: '22 lần',
        rememberTip: 'Khi đếm chữ số 0 trong sách dày trên 100 trang, đừng bao giờ quên dãy số từ 100 đến 109 có chữ số 0 ở hàng chục!',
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
        hint: '9 trang đầu mỗi trang thiếu 1 chữ số so với mức trung bình 2 chữ số. Cần đúng 9 trang có 3 chữ số (mỗi trang dư 1 chữ số) để bù vào.',
        hints: [
          'Hãy dùng phương pháp "bù trừ" so với mức trung bình 2 chữ số mỗi trang! Từ trang 1 đến trang 9 (9 trang), mỗi trang chỉ có 1 chữ số nên mỗi trang bị THIẾU 1 chữ số.',
          'Vậy nhóm từ 1 đến 9 thiếu tổng cộng 9 chữ số. Từ trang 10 đến trang 99, mỗi trang có đúng 2 chữ số nên vừa đủ, không thừa không thiếu.',
          'Từ trang 100 trở đi, mỗi trang có 3 chữ số nên DƯ ra 1 chữ số so với mức trung bình 2 chữ số. Để bù đủ 9 chữ số bị thiếu ở nhóm đầu, cần thêm bao nhiêu trang có 3 chữ số kể từ trang 100?'
        ],
        solution: '9 trang 1 chữ số thiếu 9 chữ số, cần bù bằng 9 trang 3 chữ số (100 đến 108), nên sách dày 108 trang.',
        methodWhy: 'Cách bù trừ giữa phần thiếu (trang 1 chữ số) và phần thừa (trang 3 chữ số) so với mức trung bình 2 chữ số giải nhanh bài toán mà không cần đặt ẩn.',
        steps: [
          'Phân tích đề: Trung bình mỗi trang dùng 2 chữ số nghĩa là tổng số chữ số bằng 2 lần số trang.',
          'Nhóm từ trang 1 đến trang 9 (gồm 9 trang) mỗi trang chỉ dùng 1 chữ số, nên thiếu so với mức trung bình là: 9 × (2 - 1) = 9 (chữ số).',
          'Nhóm từ trang 10 đến trang 99 mỗi trang dùng đúng 2 chữ số nên không thừa, không thiếu.',
          'Từ trang 100 trở đi, mỗi trang dùng 3 chữ số, tức là thừa ra: 3 - 2 = 1 (chữ số) mỗi trang.',
          'Để phần thừa bù vừa đủ 9 chữ số bị thiếu, cần đúng: 9 : 1 = 9 (trang có 3 chữ số).',
          'Tổng số trang của cuốn sách là: 99 + 9 = 108 (trang).'
        ],
        finalAnswer: '108 trang',
        rememberTip: 'Ghi nhớ mốc đặc biệt: Cuốn sách dày 108 trang có tổng số chữ số vừa tròn gấp 2 lần số trang (216 chữ số cho 108 trang)!',
        svgType: 'book_pages_visual',
        svgData: { val1: 'Trung bình = 2 chữ số / trang', val2: 'Bù trừ phần thiếu & thừa → Số trang: ?', val3: '100 – ?' }
      },
      {
        id: 150,
        level: 'Vận dụng',
        title: 'Số chữ số gấp đôi số trang cộng thêm 12',
        question: 'Một cuốn tài liệu đánh số trang từ trang 1 đến trang cuối. Người ta nhận thấy tổng số chữ số phải dùng đúng bằng gấp đôi số trang cộng thêm 12 chữ số. Hỏi cuốn tài liệu đó có bao nhiêu trang?',
        options: ['111 trang', '118 trang', '120 trang', '121 trang'],
        correctIndex: 2,
        hint: '9 trang đầu thiếu 9 chữ số; để cuối cùng tổng chữ số lại DƯ ra 12 chữ số so với 2 lần số trang, cần bao nhiêu trang 3 chữ số vừa bù 9 vừa dư thêm 12?',
        hints: [
          'Tương tự phương pháp bù trừ so với mức 2 chữ số mỗi trang: 9 trang đầu (1 chữ số) làm tổng chữ số bị THIẾU 9 chữ số so với 2 lần số trang.',
          'Để tổng số chữ số không những bù hết 9 chữ số thiếu mà còn DƯ THÊM 12 chữ số, thì phần trang 3 chữ số phải dư ra tổng cộng 9 + 12 = 21 chữ số!',
          'Mỗi trang có 3 chữ số tạo ra 1 chữ số dư (3 - 2 = 1). Vậy có 21 trang có 3 chữ số kể từ trang 100 — cộng vào 99 trang đầu để ra đáp số!'
        ],
        solution: '9 trang 1 chữ số thiếu 9; để dư thêm 12 chữ số cần 9 + 12 = 21 trang 3 chữ số, vậy có 99 + 21 = 120 trang.',
        methodWhy: 'Dùng phép bù trừ với mốc 2 chữ số/trang: phần trang 3 chữ số vừa phải gánh 9 chữ số bị thiếu ở nhóm 1–9, vừa phải tạo thêm 12 chữ số dư.',
        steps: [
          'Phân tích đề: Tổng số chữ số bằng 2 lần số trang cộng thêm 12 chữ số (tức trung bình nhiều hơn 2 chữ số/trang đúng 12 chữ số).',
          'Từ trang 1 đến trang 9 (9 trang) chỉ có 1 chữ số/trang nên bị thiếu so với mức 2 chữ số/trang là: 9 × (2 - 1) = 9 (chữ số).',
          'Từ trang 10 đến trang 99 (90 trang) có đúng 2 chữ số/trang nên không thừa, không thiếu.',
          'Để tổng chữ số bù được 9 chữ số thiếu và còn dư thêm 12 chữ số nữa, các trang có 3 chữ số phải dư tổng cộng: 9 + 12 = 21 (chữ số).',
          'Mỗi trang có 3 chữ số dư ra 3 - 2 = 1 chữ số, nên số trang có 3 chữ số là: 21 : 1 = 21 (trang).',
          'Tổng số trang của cuốn tài liệu là: 99 + 21 = 120 (trang).'
        ],
        finalAnswer: '120 trang',
        rememberTip: 'Tổng chữ số = 2 × số trang + d → số trang có 3 chữ số luôn bằng 9 + d (miễn là chưa vượt quá trang 999)!',
        svgType: 'book_pages_visual',
        svgData: { val1: 'Số chữ số = 2 lần số trang + 12', val2: 'Tìm tổng số trang: ?', val3: '99 + ? trang' }
      }
    ]
  }
];
