import type { Question, SummaryTableSection, TableData } from '../types';

export const SONG_HONG_TABLE: TableData = {
  title: 'LƯU LƯỢNG NƯỚC TRUNG BÌNH THÁNG CỦA SÔNG HỒNG (TRẠM SƠN TÂY)',
  unitNote: 'Đơn vị: m³/s',
  headers: ['Tháng', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  rows: [
    {
      label: 'Lưu lượng',
      values: ['1318', '1100', '914', '1071', '1893', '4692', '7986', '9246', '6690', '4122', '2813', '1746'],
    },
  ],
};

export const HA_NOI_TABLE: TableData = {
  title: 'NHIỆT ĐỘ VÀ LƯỢNG MƯA TRUNG BÌNH THÁNG TẠI TRẠM KHÍ TƯỢNG HÀ NỘI',
  headers: ['Tháng', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
  rows: [
    {
      label: 'Nhiệt độ (°C)',
      values: ['16,6', '17,7', '20,3', '24,2', '27,6', '29,3', '29,4', '28,7', '27,7', '25,3', '21,9', '18,3'],
    },
    {
      label: 'Lượng mưa (mm)',
      values: ['22,5', '24,6', '47,0', '91,8', '185,4', '253,3', '280,1', '309,4', '228,3', '140,7', '66,7', '20,2'],
    },
  ],
};

export const DAI_VIET_SUMMARY_TABLE: SummaryTableSection[] = [
  {
    heading: '1. Kinh tế',
    items: [
      'Nông nghiệp: Đàng Ngoài sa sút, nông dân mất ruộng đất và ruộng công bị biến thành ruộng tư; Đàng Trong phát triển hơn nhờ khai hoang, điều kiện tự nhiên thuận lợi và hình thành tầng lớp địa chủ lớn.',
      'Thủ công nghiệp: Duy trì quan xưởng và phát triển nhiều làng nghề thủ công truyền thống (gốm, dệt, rèn, khai mỏ...).',
      'Thương nghiệp: Buôn bán trong nước và ngoại thương phát triển, nhiều đô thị hưng khởi như (Phố Hiến, Hội An), sau suy giảm do chính sách hạn chế ngoại thương.',
    ],
  },
  {
    heading: '2. Văn hóa',
    items: [
      'Chữ viết: Chữ Quốc ngữ ra đời từ việc dùng chữ cái La-tinh ghi âm tiếng Việt.',
      'Văn học: Văn học chữ Hán vẫn giữ ưu thế; văn học chữ Nôm và văn học dân gian phát triển mạnh mẽ, phong phú.',
      'Nghệ thuật dân gian: Điêu khắc, sân khấu (hát chèo, tuồng, ả đào...) và các điệu múa phát triển đa dạng.',
    ],
  },
  {
    heading: '3. Tôn giáo',
    items: [
      'Nho giáo vẫn được đề cao trong giáo dục, thi cử. Phật giáo và Đạo giáo phục hồi. Năm 1533, Công giáo được du nhập và truyền bá vào nước ta.',
    ],
  },
];

const TAY_SON_PASSAGE =
  'Từ giữa thế kỉ XVIII, chính quyền phong kiến Đàng Trong suy yếu, quan lại tham nhũng, đời sống nhân dân cực khổ. Năm 1771, ba anh em Tây Sơn dựng cờ khởi nghĩa, thu hút đông đảo nhân dân tham gia. Dưới sự lãnh đạo của Nguyễn Huệ và bộ chỉ huy, phong trào đã lật đổ chính quyền chúa Nguyễn, chúa Trịnh, đánh tan quân Xiêm và đại phá quân Thanh.\n[...] Thắng lợi của phong trào bắt nguồn từ tinh thần yêu nước, sự đoàn kết của nhân dân và tài năng lãnh đạo của Nguyễn Huệ – Quang Trung. Sau chiến thắng, Quang Trung thực hiện nhiều chính sách nhằm khôi phục và phát triển đất nước.';

const TAY_SON_CITATION =
  '(Phan Huy Lê (chủ biên), Lịch sử Việt Nam, tập II, NXB Giáo dục Việt Nam, năm 2012, trang 614 - 615).';

export const ALL_QUESTIONS: Question[] = [
  // =========================================================================
  // ĐỊA LÍ 8 — PHẦN I. CÂU HỎI TRẮC NGHIỆM NHIỀU LỰA CHỌN (20 câu)
  // =========================================================================
  {
    id: 'dl-p1-q1',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 1',
    type: 'mcq',
    prompt: 'Phần lớn diện tích lãnh thổ phần đất liền nước ta là',
    options: [
      { key: 'A', text: 'cao nguyên badan.' },
      { key: 'B', text: 'đồng bằng châu thổ.' },
      { key: 'C', text: 'đồi núi (chiếm 3/4 diện tích).' },
      { key: 'D', text: 'bán bình nguyên và đồi trung du.' },
    ],
    correctKey: 'C',
  },
  {
    id: 'dl-p1-q2',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 2',
    type: 'mcq',
    prompt: 'Đồng bằng nước ta chiếm bao nhiêu phần diện tích lãnh thổ?',
    options: [
      { key: 'A', text: '1/4.' },
      { key: 'B', text: '2/3.' },
      { key: 'C', text: '3/4.' },
      { key: 'D', text: '3/5.' },
    ],
    correctKey: 'A',
  },
  {
    id: 'dl-p1-q3',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 3',
    type: 'mcq',
    prompt: 'Hai hướng nghiêng chính của địa hình nước ta là',
    options: [
      { key: 'A', text: 'tây – đông và vòng cung.' },
      { key: 'B', text: 'tây bắc – đông nam và vòng cung.' },
      { key: 'C', text: 'đông bắc – tây nam và kinh tuyến.' },
      { key: 'D', text: 'bắc – nam và tây bắc – đông nam.' },
    ],
    correctKey: 'B',
  },
  {
    id: 'dl-p1-q4',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 4',
    type: 'mcq',
    prompt: 'Đồi núi nước ta chiếm bao nhiêu phần diện tích lãnh thổ?',
    options: [
      { key: 'A', text: '1/4.' },
      { key: 'B', text: '2/3.' },
      { key: 'C', text: '3/4.' },
      { key: 'D', text: '3/5.' },
    ],
    correctKey: 'C',
  },
  {
    id: 'dl-p1-q5',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 5',
    type: 'mcq',
    prompt: 'Địa hình vùng núi Trường Sơn Nam bao gồm?',
    options: [
      { key: 'A', text: 'các khối núi và cao nguyên.' },
      { key: 'B', text: 'các cao nguyên và đồng bằng.' },
      { key: 'C', text: 'các đồng bằng và đồi trung du.' },
      { key: 'D', text: 'các cao nguyên và đồi trung du.' },
    ],
    correctKey: 'A',
  },
  {
    id: 'dl-p1-q6',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 6',
    type: 'mcq',
    prompt: 'Nét nổi bật của vùng núi Đông Bắc là?',
    options: [
      { key: 'A', text: 'Có địa hình cao nhất nước ta.' },
      { key: 'B', text: 'Địa hình núi thấp chiếm phần lớn diện tích.' },
      { key: 'C', text: 'Gồm các dãy núi liền kề với các cao nguyên.' },
      { key: 'D', text: 'Có 3 mạch núi lớn hướng tây bắc – đông nam.' },
    ],
    correctKey: 'B',
  },
  {
    id: 'dl-p1-q7',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 7',
    type: 'mcq',
    prompt: 'Khu vực đồi núi nước ta được chia thành mấy vùng?',
    options: [
      { key: 'A', text: '2 vùng.' },
      { key: 'B', text: '3 vùng.' },
      { key: 'C', text: '4 vùng.' },
      { key: 'D', text: '5 vùng.' },
    ],
    correctKey: 'C',
    explanation: 'Đáp án theo tệp đề cương đính kèm là C (4 vùng: Đông Bắc, Tây Bắc, Trường Sơn Bắc, Trường Sơn Nam).',
  },
  {
    id: 'dl-p1-q8',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 8',
    type: 'mcq',
    prompt: 'Đặc điểm nổi bật của vùng núi Đông Bắc nước ta là',
    options: [
      { key: 'A', text: 'địa hình cao nhất nước ta, chạy theo hướng tây bắc – đông nam.' },
      { key: 'B', text: 'chủ yếu là đồi núi thấp, nổi bật với 4 cánh cung lớn chụm lại ở Tam Đảo.' },
      { key: 'C', text: 'gồm các khối núi cổ và các cao nguyên badan xếp tầng rộng lớn.' },
      { key: 'D', text: 'địa hình hẹp ngang, được nâng cao ở hai đầu và thấp trũng ở giữa.' },
    ],
    correctKey: 'B',
  },
  {
    id: 'dl-p1-q9',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 9',
    type: 'mcq',
    prompt: 'Bờ biển nước ta có hai dạng địa hình chính là',
    options: [
      { key: 'A', text: 'bờ biển mài mòn và bờ biển bồi tụ.' },
      { key: 'B', text: 'bờ biển vịnh cửa sông và bờ biển tam giác châu.' },
      { key: 'C', text: 'bờ biển rìa lục địa và bờ biển đảo, quần đảo.' },
      { key: 'D', text: 'bờ biển vũng vịnh nước sâu và bờ biển đầm phá.' },
    ],
    correctKey: 'A',
  },
  {
    id: 'dl-p1-q10',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 10',
    type: 'mcq',
    prompt: 'Tài nguyên khoáng sản nước ta có đặc điểm chung là',
    options: [
      { key: 'A', text: 'nghèo nàn, đơn điệu, chỉ có một vài loại có giá trị.' },
      { key: 'B', text: 'phong phú, đa dạng nhưng phần lớn các mỏ có trữ lượng vừa và nhỏ.' },
      { key: 'C', text: 'trữ lượng rất lớn, phân bố tập trung ở đồng bằng.' },
      { key: 'D', text: 'phân bố đồng đều trên tất cả các vùng miền cả nước.' },
    ],
    correctKey: 'B',
  },
  {
    id: 'dl-p1-q11',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 11',
    type: 'mcq',
    prompt: 'Tính chất nhiệt đới nước ta thể hiện như thế nào?',
    options: [
      { key: 'A', text: 'Lượng mưa hàng năm lớn.' },
      { key: 'B', text: 'Nhiệt độ cao trung bình trên 25°C.' },
      { key: 'C', text: 'Tổng bức xạ lớn, cân bằng bức xạ luôn dương, nhiệt độ trung bình cao trên 20°C.' },
      { key: 'D', text: 'Có hai mùa gió chính hoạt động trong năm là gió mùa Đông Bắc và gió mùa Tây Nam.' },
    ],
    correctKey: 'C',
  },
  {
    id: 'dl-p1-q12',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 12',
    type: 'mcq',
    prompt: 'Tính chất gió mùa của khí hậu nước ta thể hiện như thế nào?',
    options: [
      { key: 'A', text: 'Lượng mưa hàng năm lớn.' },
      { key: 'B', text: 'Nhiệt độ cao trung bình trên 25°C.' },
      { key: 'C', text: 'Tổng bức xạ lớn, cân bằng bức xạ luôn dương, nhiệt độ trung bình cao trên 20°C.' },
      { key: 'D', text: 'Có hai mùa gió chính hoạt động trong năm là gió mùa Đông Bắc và gió mùa Tây Nam.' },
    ],
    correctKey: 'D',
  },
  {
    id: 'dl-p1-q13',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 13',
    type: 'mcq',
    prompt:
      'Hiện tượng thời tiết khô nóng gay gắt (thường gọi là "gió Lào") xuất hiện phổ biến ở vùng Bắc Trung Bộ nước ta vào đầu và giữa mùa hạ là do tác động kết hợp của những nhân tố nào?',
    options: [
      { key: 'A', text: 'Gió Tín phong hoạt động mạnh mẽ quanh năm kết hợp với hiệu ứng nhà kính.' },
      { key: 'B', text: 'Gió mùa Tây Nam vượt qua dãy Trường Sơn bị biến tính và địa hình chắn gió.' },
      { key: 'C', text: 'Khối khí lạnh phương Bắc suy yếu và tràn xuống tạo ra các đợt không khí khô hạn.' },
      { key: 'D', text: 'Khối khí chí tuyến khô nóng từ lục địa châu Á thổi trực tiếp xuống đồng bằng ven biển.' },
    ],
    correctKey: 'B',
  },
  {
    id: 'dl-p1-q14',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 14',
    type: 'mcq',
    prompt:
      'Nguyên nhân chủ yếu nào sau đây gây ra hiện tượng mưa lớn kéo dài vào mùa hạ cho khu vực Tây Nguyên và Nam Bộ nước ta?',
    options: [
      { key: 'A', text: 'Do tác động trực tiếp của gió mùa Đông Bắc kết hợp với dải hội tụ nhiệt đới.' },
      { key: 'B', text: 'Do hoạt động của khối khí lạnh phương Bắc di chuyển qua vùng biển phía đông.' },
      { key: 'C', text: 'Do sự thổi thường xuyên của gió Tín phong bán cầu Bắc mang theo nhiều hơi ẩm.' },
      { key: 'D', text: 'Do gió mùa Tây Nam xuất phát từ vịnh Bengan thổi vào mang theo lượng ẩm lớn.' },
    ],
    correctKey: 'D',
  },
  {
    id: 'dl-p1-q15',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 15',
    type: 'mcq',
    prompt: 'Gió mùa Đông Bắc hoạt động ở nước ta vào khoảng thời gian nào trong năm?',
    options: [
      { key: 'A', text: 'Từ tháng 1 đến tháng 6.' },
      { key: 'B', text: 'Từ tháng 5 đến tháng 10.' },
      { key: 'C', text: 'Từ tháng 7 đến tháng 12.' },
      { key: 'D', text: 'Từ tháng 11 đến tháng 4 năm sau.' },
    ],
    correctKey: 'D',
  },
  {
    id: 'dl-p1-q16',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 16',
    type: 'mcq',
    prompt: 'Kiểu thời tiết đặc trưng của miền Bắc nước ta vào nửa sau mùa đông (tháng 2 – tháng 4) là',
    options: [
      { key: 'A', text: 'lạnh khô, ít mưa.' },
      { key: 'B', text: 'nóng ẩm, mưa nhiều.' },
      { key: 'C', text: 'lạnh ẩm, có mưa phùn.' },
      { key: 'D', text: 'khô nóng, có gió Tây.' },
    ],
    correctKey: 'C',
  },
  {
    id: 'dl-p1-q17',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 17',
    type: 'mcq',
    prompt: 'Nguyên nhân chủ yếu làm cho khí hậu nước ta có sự phân hóa theo chiều Bắc – Nam là do',
    options: [
      { key: 'A', text: 'tác động của Biển Đông và dòng biển.' },
      { key: 'B', text: 'sự thay đổi của góc nhập xạ và ảnh hưởng của gió mùa Đông Bắc.' },
      { key: 'C', text: 'sự phân hóa của địa hình đồi núi và đồng bằng.' },
      { key: 'D', text: 'ảnh hưởng của gió Tín phong bán cầu Bắc.' },
    ],
    correctKey: 'B',
  },
  {
    id: 'dl-p1-q18',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 18',
    type: 'mcq',
    prompt: 'Chế độ nước của sông ngòi nước ta?',
    options: [
      { key: 'A', text: 'Lũ vào thời kì mùa xuân.' },
      { key: 'B', text: 'Sông ngòi đầy nước quanh năm.' },
      { key: 'C', text: 'Hai mùa nước: mùa lũ và mùa cạn khác nhau rõ rệt.' },
      { key: 'D', text: 'Sông ngòi nhiều nước nhưng càng về hạ lưu thì lượng nước càng giảm.' },
    ],
    correctKey: 'C',
  },
  {
    id: 'dl-p1-q19',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 19',
    type: 'mcq',
    prompt: 'Sông ngòi ở miền Bắc thường có lũ vào các tháng:',
    options: [
      { key: 'A', text: 'Từ tháng 4 đến tháng 9.' },
      { key: 'B', text: 'Từ tháng 6 đến tháng 10.' },
      { key: 'C', text: 'Từ tháng 7 đến tháng 11.' },
      { key: 'D', text: 'Từ tháng 9 đến tháng 12.' },
    ],
    correctKey: 'B',
  },
  {
    id: 'dl-p1-q20',
    subject: 'dia-li',
    sectionLabel: 'Phần I · Trắc nghiệm nhiều lựa chọn',
    numberLabel: 'Câu 20',
    type: 'mcq',
    prompt: 'Mùa lũ trên các sông ở Trung Bộ thường tập trung vào khoảng thời gian nào?',
    options: [
      { key: 'A', text: 'Từ tháng 1 đến tháng 5.' },
      { key: 'B', text: 'Từ tháng 6 đến tháng 10.' },
      { key: 'C', text: 'Từ tháng 7 đến tháng 11.' },
      { key: 'D', text: 'Từ tháng 9 đến tháng 12.' },
    ],
    correctKey: 'D',
  },

  // =========================================================================
  // ĐỊA LÍ 8 — PHẦN II. CÂU HỎI TRẮC NGHIỆM ĐÚNG – SAI (2 câu)
  // =========================================================================
  {
    id: 'dl-p2-q1',
    subject: 'dia-li',
    sectionLabel: 'Phần II · Trắc nghiệm Đúng – Sai',
    numberLabel: 'Câu 1',
    type: 'true-false',
    prompt: 'Đọc đoạn thông tin sau và chọn Đúng hoặc Sai cho mỗi ý a), b), c), d)...',
    passage:
      '"Việt Nam là quốc gia có nguồn tài nguyên khoáng sản phong phú, đa dạng với hơn 5.000 điểm mỏ của khoảng 60 loại khoáng sản khác nhau. Tuy nhiên, phần lớn các mỏ khoáng sản ở nước ta có quy mô vừa và nhỏ. Một số khoáng sản có trữ lượng lớn, đóng vai trò quan trọng trong phát triển kinh tế như than đá, dầu mỏ, khí tự nhiên, bô-xít, sắt, a-pa-tít, đá vôi... Hiện nay, việc khai thác và sử dụng khoáng sản ở một số nơi còn lãng phí, gây ô nhiễm môi trường và suy giảm tài nguyên."',
    statements: [
      {
        key: 'a',
        text: 'Nước ta có nguồn tài nguyên khoáng sản đa dạng với khoảng 60 loại khoáng sản khác nhau.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Sự đa dạng về chủng loại khoáng sản của nước ta là kết quả tất yếu của quá trình phát triển địa chất lâu dài và cấu trúc địa chất phân hóa mạnh.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Vị trí nằm ở ngã tư đường giao lưu của hai vành đai sinh khoáng lớn là Thái Bình Dương và Ấn Độ Dương giúp khoáng sản nước ta đa dạng.',
        correct: false,
        note: 'Hai vành đai sinh khoáng lớn là Thái Bình Dương và Địa Trung Hải',
      },
      {
        key: 'd',
        text: 'Nguồn vốn đầu tư nhỏ và công nghệ khai thác thủ công là đủ để khai thác hiệu quả các mỏ khoáng sản ở nước ta hiện nay.',
        correct: false,
      },
      {
        key: 'e',
        text: 'Nguồn tài nguyên khoáng sản phong phú và đa dạng là cơ sở quan trọng để nước ta phát triển nhiều ngành công nghiệp trọng điểm (như năng lượng, vật liệu xây dựng, hóa chất).',
        correct: true,
      },
      {
        key: 'f',
        text: 'Khai thác khoáng sản ở vùng sâu, vùng xa ngoài khó khăn về kỹ thuật còn đòi hỏi phải chú trọng xây dựng hạ tầng giao thông và giải quyết tốt vấn đề an sinh xã hội cho người dân địa phương.',
        correct: true,
      },
      {
        key: 'g',
        text: 'Việc áp dụng công nghệ hiện đại trong thăm dò và khai thác vừa giúp tận thu tối đa nguồn tài nguyên, vừa giảm thiểu tác động xấu đến môi trường.',
        correct: true,
      },
      {
        key: 'h',
        text: 'Phần lớn các mỏ khoáng sản ở nước ta đều có trữ lượng rất lớn, thuận lợi cho khai thác quy mô công nghiệp hiện đại.',
        correct: false,
        note: 'Phần lớn các mỏ có quy mô vừa và nhỏ',
      },
      {
        key: 'i',
        text: 'Việc sử dụng ngày càng nhiều năng lượng sạch, năng lượng tái tạo thay thế cho năng lượng hóa thạch góp phần giải quyết vấn đề thiếu nhiên liệu và ô nhiễm môi trường.',
        correct: true,
      },
      {
        key: 'k',
        text: 'Việc khai thác khoáng sản bừa bãi không chỉ làm cạn kiệt tài nguyên mà còn gây xói mòn, sạt lở đất và ô nhiễm nguồn nước.',
        correct: true,
      },
    ],
  },
  {
    id: 'dl-p2-q2',
    subject: 'dia-li',
    sectionLabel: 'Phần II · Trắc nghiệm Đúng – Sai',
    numberLabel: 'Câu 2',
    type: 'true-false',
    prompt: 'Đọc đoạn thông tin sau và chọn Đúng hoặc Sai cho mỗi ý a), b), c), d)...',
    passage:
      '"Khí hậu nước ta mang tính chất nhiệt đới ẩm gió mùa và có sự phân hóa đa dạng. Trung bình mỗi năm, lãnh thổ nước ta nhận được lượng bức xạ Mặt Trời lớn, nhiệt độ trung bình năm trên 20°C (trừ vùng núi cao), số giờ nắng đạt từ 1.400 – 3.000 giờ/năm. Lượng mưa trung bình năm lớn từ 1.500 – 2.000 mm, độ ẩm không khí cao trên 80%. Trong năm có hai mùa gió chính là gió mùa mùa đông và gió mùa mùa hạ."',
    statements: [
      {
        key: 'a',
        text: 'Nhiệt độ trung bình năm trên toàn lãnh thổ nước ta đều vượt quá 25°C.',
        correct: false,
        note: 'Trên 20°C, trừ vùng núi cao',
      },
      {
        key: 'b',
        text: 'Độ ẩm không khí cao (trên 80%) kết hợp với lượng mưa lớn giúp thảm thực vật nước ta xanh tốt quanh năm.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Vào mùa hạ, gió mùa Tây Nam thổi qua dãy Trường Sơn gây ra hiệu ứng phơn khô nóng cho vùng đồng bằng ven biển miền Trung.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Tính chất thất thường của khí hậu gió mùa gây ra nhiều thiên tai như bão, ngập lụt, hạn hán, rét đậm rét hại, ảnh hưởng lớn đến sản xuất nông nghiệp.',
        correct: true,
      },
    ],
  },

  // =========================================================================
  // ĐỊA LÍ 8 — PHẦN III. CÂU HỎI TRẢ LỜI NGẮN (2 câu)
  // =========================================================================
  {
    id: 'dl-p3-q1',
    subject: 'dia-li',
    sectionLabel: 'Phần III · Trả lời ngắn',
    numberLabel: 'Câu 1',
    type: 'short-answer',
    prompt: 'Cho bảng số liệu: LƯU LƯỢNG NƯỚC TRUNG BÌNH THÁNG CỦA SÔNG HỒNG (TRẠM SƠN TÂY) (Đơn vị: m³/s). Hãy trả lời các ý tính toán và nhận xét bên dưới.',
    table: SONG_HONG_TABLE,
    subItems: [
      {
        key: 'a_max',
        label: 'a) Tháng có lưu lượng nước lớn nhất',
        placeholder: 'Ví dụ: 8',
        expectedAnswers: ['8', 'tháng 8', 'thang 8'],
        numericCheck: { value: 8, tolerance: 0 },
        unit: '(9.246 m³/s)',
        solutionText: 'Tháng có lưu lượng nước lớn nhất là tháng 8 (9.246 m³/s).',
      },
      {
        key: 'a_min',
        label: 'a) Tháng có lưu lượng nước thấp nhất',
        placeholder: 'Ví dụ: 3',
        expectedAnswers: ['3', 'tháng 3', 'thang 3'],
        numericCheck: { value: 3, tolerance: 0 },
        unit: '(914 m³/s)',
        solutionText: 'Tháng có lưu lượng nước thấp nhất là tháng 3 (914 m³/s).',
      },
      {
        key: 'b',
        label: 'b) Lưu lượng nước trung bình năm của sông Hồng tại trạm Sơn Tây',
        placeholder: 'Ví dụ: 3632,6',
        expectedAnswers: ['3632,6', '3632.6', '3.632,6'],
        numericCheck: { value: 3632.6, tolerance: 0.2 },
        unit: 'm³/s',
        solutionText: '(1318 + 1100 + 914 + 1071 + 1893 + 4692 + 7986 + 9246 + 6690 + 4122 + 2813 + 1746) / 12 = 43.591 / 12 ≈ 3.632,6 m³/s.',
      },
      {
        key: 'c',
        label: 'c) Mùa lũ của sông Hồng kéo dài trong mấy tháng?',
        placeholder: 'Ví dụ: 5',
        expectedAnswers: ['5', '5 tháng', '5 thang'],
        numericCheck: { value: 5, tolerance: 0 },
        unit: 'tháng',
        solutionText: 'Các tháng có lưu lượng nước lớn hơn trung bình năm (3.632,6 m³/s) gồm: tháng 6, 7, 8, 9, 10. Vậy mùa lũ của sông Hồng kéo dài trong 5 tháng.',
      },
    ],
    fullSolution: [
      'a) Tháng có lưu lượng nước lớn nhất là tháng 8 (9.246 m³/s). Tháng có lưu lượng nước thấp nhất là tháng 3 (914 m³/s).',
      'b) Lưu lượng nước trung bình năm của sông Hồng tại trạm Sơn Tây: (1318 + 1100 + 914 + 1071 + 1893 + 4692 + 7986 + 9246 + 6690 + 4122 + 2813 + 1746) / 12 = 43.591 / 12 ≈ 3.632,6 m³/s.',
      'c) Các tháng có lưu lượng nước lớn hơn trung bình năm (3.632,6 m³/s) gồm: tháng 6, 7, 8, 9, 10. Vậy mùa lũ của sông Hồng kéo dài trong 5 tháng.',
    ],
  },
  {
    id: 'dl-p3-q2',
    subject: 'dia-li',
    sectionLabel: 'Phần III · Trả lời ngắn',
    numberLabel: 'Câu 2',
    type: 'short-answer',
    prompt: 'Cho bảng số liệu: NHIỆT ĐỘ VÀ LƯỢNG MƯA TRUNG BÌNH THÁNG TẠI TRẠM KHÍ TƯỢNG HÀ NỘI. Hãy tính biên độ nhiệt độ trung bình năm và tổng lượng mưa trung bình năm.',
    table: HA_NOI_TABLE,
    subItems: [
      {
        key: 'a',
        label: 'a) Biên độ nhiệt độ trung bình năm tại Hà Nội',
        placeholder: 'Ví dụ: 12,8',
        expectedAnswers: ['12,8', '12.8'],
        numericCheck: { value: 12.8, tolerance: 0.1 },
        unit: '°C',
        solutionText: 'Nhiệt độ cao nhất (tháng 7: 29,4°C) – Nhiệt độ thấp nhất (tháng 1: 16,6°C) = 12,8°C.',
      },
      {
        key: 'b',
        label: 'b) Tổng lượng mưa trung bình năm tại Hà Nội',
        placeholder: 'Ví dụ: 1670',
        expectedAnswers: ['1670', '1.670', '1670,0'],
        numericCheck: { value: 1670, tolerance: 0.5 },
        unit: 'mm',
        solutionText: '22,5 + 24,6 + 47,0 + 91,8 + 185,4 + 253,3 + 280,1 + 309,4 + 228,3 + 140,7 + 66,7 + 20,2 = 1.670 mm.',
      },
    ],
    fullSolution: [
      'a) Biên độ nhiệt độ trung bình năm tại Hà Nội = Nhiệt độ cao nhất (tháng 7: 29,4°C) – Nhiệt độ thấp nhất (tháng 1: 16,6°C) = 12,8°C.',
      'b) Tổng lượng mưa trung bình năm tại Hà Nội = 22,5 + 24,6 + 47,0 + 91,8 + 185,4 + 253,3 + 280,1 + 309,4 + 228,3 + 140,7 + 66,7 + 20,2 = 1.670 mm.',
    ],
  },

  // =========================================================================
  // ĐỊA LÍ 8 — PHẦN IV. CÂU HỎI TỰ LUẬN (3 câu)
  // =========================================================================
  {
    id: 'dl-p4-q1',
    subject: 'dia-li',
    sectionLabel: 'Phần IV · Tự luận',
    numberLabel: 'Câu 1',
    type: 'essay',
    prompt: 'Chứng minh khí hậu nước ta mang tính chất nhiệt đới.',
    sections: [
      {
        bullets: [
          'Tổng lượng bức xạ Mặt Trời lớn, cán cân bức xạ quanh năm luôn dương (đạt từ 70 – 100 kcal/cm²/năm).',
          'Nhiệt độ trung bình năm trên toàn quốc đều cao trên 20°C (trừ các vùng núi cao trên 1.500m) và tăng dần từ Bắc vào Nam.',
          'Số giờ nắng trong năm cao, đạt từ 1.400 – 3.000 giờ/năm.',
        ],
      },
    ],
  },
  {
    id: 'dl-p4-q2',
    subject: 'dia-li',
    sectionLabel: 'Phần IV · Tự luận',
    numberLabel: 'Câu 2',
    type: 'essay',
    prompt: 'Hãy trình bày những nét đặc trưng của các mùa khí hậu ở nước ta.',
    sections: [
      {
        heading: 'Mùa gió mùa Đông Bắc (từ tháng 11 đến tháng 4 năm sau):',
        bullets: [
          'Miền Bắc chịu ảnh hưởng trực tiếp của gió mùa Đông Bắc nên có mùa đông lạnh (nửa đầu mùa đông lạnh khô, nửa sau mùa đông lạnh ẩm có mưa phùn).',
          'Miền Nam (từ dãy Bạch Mã trở vào) gió mùa Đông Bắc suy yếu, chịu tác động của Tín phong bán cầu Bắc nên có mùa khô nóng, ít mưa (riêng duyên hải miền Trung có mưa lớn vào thu – đông).',
        ],
      },
      {
        heading: 'Mùa gió mùa Tây Nam (từ tháng 5 đến tháng 10):',
        bullets: [
          'Gió mùa Tây Nam hoạt động mạnh trên cả nước mang theo lượng ẩm lớn, gây mưa nhiều cho hầu hết các vùng (đặc biệt là Tây Nguyên và Nam Bộ).',
          'Ở đồng bằng ven biển miền Trung (nhất là Bắc Trung Bộ), gió Tây Nam vượt qua dãy Trường Sơn bị biến tính gây ra hiện tượng gió Tây khô nóng (gió Lào) vào đầu và giữa mùa hạ.',
        ],
      },
    ],
  },
  {
    id: 'dl-p4-q3',
    subject: 'dia-li',
    sectionLabel: 'Phần IV · Tự luận',
    numberLabel: 'Câu 3',
    type: 'essay',
    prompt: 'Nêu các kỹ năng phòng chống thiên tai thường xuyên xảy ra ở địa phương.',
    sections: [
      {
        heading: 'Trước khi thiên tai xảy ra:',
        bullets: [
          'Thường xuyên theo dõi thông tin dự báo thời tiết, cảnh báo thiên tai trên các phương tiện truyền thông chính thống.',
          'Gia cố, chằng chống nhà cửa; khơi thông cống rãnh; chuẩn bị sẵn sàng túi đồ dùng khẩn cấp (nước uống, lương thực khô, thuốc men, đèn pin, sạc dự phòng).',
        ],
      },
      {
        heading: 'Trong khi thiên tai xảy ra:',
        bullets: [
          'Tuyệt đối ở yên trong nơi trú ẩn an toàn, không ra ngoài khi có bão lớn, lũ quét hoặc sạt lở đất; ngắt nguồn điện để phòng tránh chập cháy, điện giật.',
          'Chấp hành nghiêm lệnh sơ tán của chính quyền địa phương khi ở vùng nguy hiểm.',
        ],
      },
      {
        heading: 'Sau khi thiên tai đi qua:',
        bullets: [
          'Kiểm tra an toàn điện, kết cấu nhà ở trước khi sử dụng lại; dọn dẹp vệ sinh môi trường, khử trùng nguồn nước để phòng tránh dịch bệnh.',
        ],
      },
    ],
  },

  // =========================================================================
  // LỊCH SỬ 8 — A. TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN (20 câu)
  // =========================================================================
  {
    id: 'ls-pa-q1',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 1',
    type: 'mcq',
    prompt: 'Vào giữa thế kỉ XVIII, tình hình chính quyền phong kiến Đàng Ngoài có điểm gì nổi bật?',
    options: [
      { key: 'A', text: 'Vua Lê nắm thực quyền.' },
      { key: 'B', text: 'Lâm vào khủng hoảng sâu sắc.' },
      { key: 'C', text: 'Chúa Trịnh thực hiện các cải cách.' },
      { key: 'D', text: 'Chính quyền được củng cố về mọi mặt.' },
    ],
    correctKey: 'B',
  },
  {
    id: 'ls-pa-q2',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 2',
    type: 'mcq',
    prompt: 'Kết quả chung của phong trào nông dân ở Đàng Ngoài giữa thế kỉ XVIII là gì?',
    options: [
      { key: 'A', text: 'Đều giành thắng lợi và lập nên chính quyền mới.' },
      { key: 'B', text: 'Lật đổ được chính quyền phong kiến vua Lê, chúa Trịnh.' },
      { key: 'C', text: 'Thu hút nông dân cả nước tham gia và giành quyền làm chủ.' },
      { key: 'D', text: 'Đều thất bại nhưng thể hiện ý chí đấu tranh chống áp bức của nhân dân ta.' },
    ],
    correctKey: 'D',
  },
  {
    id: 'ls-pa-q3',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 3',
    type: 'mcq',
    prompt: 'Nguyên nhân bùng nổ phong trào nông dân Đàng Ngoài giữa thế kỉ XVIII?',
    options: [
      { key: 'A', text: 'Quan lại ngạo mạn, hách dịch.' },
      { key: 'B', text: 'Nông dân phải đi xây nhiều chùa lớn.' },
      { key: 'C', text: 'Cuộc sống của nông dân khó khăn về mọi mặt.' },
      { key: 'D', text: 'Chính quyền phong kiến dần củng cố và ổn định.' },
    ],
    correctKey: 'C',
  },
  {
    id: 'ls-pa-q4',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 4',
    type: 'mcq',
    prompt: 'Cuộc khởi nghĩa nào được xem là tiêu biểu trong phong trào nông dân Đàng Ngoài ở thế kỉ XVIII?',
    options: [
      { key: 'A', text: 'Lam Sơn.' },
      { key: 'B', text: 'Ba Đình.' },
      { key: 'C', text: 'Hương Khê.' },
      { key: 'D', text: 'Nguyễn Hữu Cầu.' },
    ],
    correctKey: 'D',
  },
  {
    id: 'ls-pa-q5',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 5',
    type: 'mcq',
    prompt: 'Phong trào nông dân Đàng Ngoài có ý nghĩa gì đối với Đại Việt thế kỉ XVIII?',
    options: [
      { key: 'A', text: 'Đời sống nhân dân được nâng cao về mọi mặt.' },
      { key: 'B', text: 'Đất nước bước sang một giai đoạn mới phát triển hơn trước.' },
      { key: 'C', text: 'Chấm dứt thời kì khùng hoảng sâu sắc, toàn diện của chế độ phong kiến.' },
      { key: 'D', text: 'Chuẩn bị “mảnh đất” thuận lợi cho phong trào Tây sơn phát triển ra Đàng Ngoài.' },
    ],
    correctKey: 'D',
  },
  {
    id: 'ls-pa-q6',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 6',
    type: 'mcq',
    prompt: 'Người được nhân dân gọi là Quận He khi lãnh đạo nông dân khởi nghĩa ở Đàng Ngoài vào thế kỉ XVIII?',
    options: [
      { key: 'A', text: 'Nguyễn Hữu Cầu.' },
      { key: 'B', text: 'Hoàng Công Chất.' },
      { key: 'C', text: 'Nguyễn Danh Phương.' },
      { key: 'D', text: 'Nguyễn Dương Hưng.' },
    ],
    correctKey: 'A',
    explanation: 'Đáp án theo tệp đề cương đính kèm là A (Nguyễn Hữu Cầu được nhân dân gọi là Quận He).',
  },
  {
    id: 'ls-pa-q7',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 7',
    type: 'mcq',
    prompt: 'Tình trạng nào diễn ra ngày càng phổ biến trong nông nghiệp Đàng Ngoài ở các thế kỉ XVI – XVIII?',
    options: [
      { key: 'A', text: 'Nông dân được chia ruộng đất.' },
      { key: 'B', text: 'Hình thành tầng lớp tăng lữ, quý tộc.' },
      { key: 'C', text: 'Ruộng công bị biến thành ruộng tư.' },
      { key: 'D', text: 'Ruộng tư bị biến thành ruộng công.' },
    ],
    correctKey: 'C',
  },
  {
    id: 'ls-pa-q8',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 8',
    type: 'mcq',
    prompt: 'Ở Đàng Ngoài, bên cạnh Thăng Long (Kẻ Chợ), đô thị nào cũng trở thành một trung tâm buôn bán lớn?',
    options: [
      { key: 'A', text: 'Phố Hiến.' },
      { key: 'B', text: 'Thanh Hà.' },
      { key: 'C', text: 'Hội An.' },
      { key: 'D', text: 'Gia Định.' },
    ],
    correctKey: 'A',
  },
  {
    id: 'ls-pa-q9',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 9',
    type: 'mcq',
    prompt: 'Cảng thị lớn nhất hình thành, phát triển trong các thế kỉ XVII – XVIII ở Đàng Trong là',
    options: [
      { key: 'A', text: 'Hội An.' },
      { key: 'B', text: 'Thanh Hà.' },
      { key: 'C', text: 'Phố Hiến.' },
      { key: 'D', text: 'Gia Định.' },
    ],
    correctKey: 'A',
  },
  {
    id: 'ls-pa-q10',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 10',
    type: 'mcq',
    prompt: 'Làng gốm nổi tiếng ở Đại Việt trong các thế kỉ XVI - XVIII là',
    options: [
      { key: 'A', text: 'Bát Tràng.' },
      { key: 'B', text: 'La Khê.' },
      { key: 'C', text: 'Nho Lâm.' },
      { key: 'D', text: 'Phú Bài.' },
    ],
    correctKey: 'A',
  },
  {
    id: 'ls-pa-q11',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 11',
    type: 'mcq',
    prompt: 'Từ cuối thế kỉ XIX, tình hình kinh tế nước Anh như thế nào?',
    options: [
      { key: 'A', text: 'Dẫn đầu thế giới.' },
      { key: 'B', text: 'Ở vị trí thứ ba thế giới, sau Mỹ và Đức.' },
      { key: 'C', text: 'Ở vị trí thứ ba thế giới, sau Mỹ và Pháp.' },
      { key: 'D', text: 'Ở vị trí thứ tư thế giới, sau Mỹ, Pháp và Đức.' },
    ],
    correctKey: 'B',
  },
  {
    id: 'ls-pa-q12',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 12',
    type: 'mcq',
    prompt: 'Đến cuối thế kỉ XIX, quốc gia nào có hệ thống thuộc địa lớn nhất thế giới?',
    options: [
      { key: 'A', text: 'Anh.' },
      { key: 'B', text: 'Pháp.' },
      { key: 'C', text: 'Đức.' },
      { key: 'D', text: 'Mỹ.' },
    ],
    correctKey: 'A',
  },
  {
    id: 'ls-pa-q13',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 13',
    type: 'mcq',
    prompt: 'Đến cuối thế kỉ XIX, quốc gia nào có hệ thống thuộc địa lớn thứ hai thế giới?',
    options: [
      { key: 'A', text: 'Anh.' },
      { key: 'B', text: 'Pháp.' },
      { key: 'C', text: 'Đức.' },
      { key: 'D', text: 'Mỹ.' },
    ],
    correctKey: 'B',
  },
  {
    id: 'ls-pa-q14',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 14',
    type: 'mcq',
    prompt: 'Hai đảng thay nhau nắm quyền ở nước Mỹ là',
    options: [
      { key: 'A', text: 'Đảng Tự do và Đảng Bảo thủ.' },
      { key: 'B', text: 'Đảng Cộng sản và Đảng Dân chủ.' },
      { key: 'C', text: 'Đảng Quốc Đại và Đảng Cộng sản.' },
      { key: 'D', text: 'Đảng Dân chủ và Đảng Cộng hòa.' },
    ],
    correctKey: 'D',
  },
  {
    id: 'ls-pa-q15',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 15',
    type: 'mcq',
    prompt: 'Các công ti độc quyền ở Anh xuất hiện trong nhiều lĩnh vực, đặc biệt là',
    options: [
      { key: 'A', text: 'trong nông nghiệp.' },
      { key: 'B', text: 'trong thương mại.' },
      { key: 'C', text: 'trong lĩnh vực ngân hàng.' },
      { key: 'D', text: 'trong công nghiệp và tài chính.' },
    ],
    correctKey: 'D',
  },
  {
    id: 'ls-pa-q16',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 16',
    type: 'mcq',
    prompt: 'Đến những năm cuối thế kỉ XIX, điểm nổi bật nhất của nền công nghiệp Đức là',
    options: [
      { key: 'A', text: 'trở thành nước công nghiệp.' },
      { key: 'B', text: 'xuất khẩu các sản phẩm công nghiệp.' },
      { key: 'C', text: 'đạt tốc độ tăng trưởng cao nhất thế giới.' },
      { key: 'D', text: 'vươn lên đứng đầu châu Âu và thứ hai thế giới (sau Mỹ).' },
    ],
    correctKey: 'D',
  },
  {
    id: 'ls-pa-q17',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 17',
    type: 'mcq',
    prompt: 'Giai cấp công nhân ra đời là do hệ quả của cách mạng',
    options: [
      { key: 'A', text: 'tư sản.' },
      { key: 'B', text: 'vô sản.' },
      { key: 'C', text: 'công nghiệp.' },
      { key: 'D', text: 'nông nghiệp.' },
    ],
    correctKey: 'C',
  },
  {
    id: 'ls-pa-q18',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 18',
    type: 'mcq',
    prompt: 'Trong xã hội tư bản chủ nghĩa, giai cấp công nhân cùng với giai cấp nào trở thành hai giai cấp cơ bản?',
    options: [
      { key: 'A', text: 'Tư sản.' },
      { key: 'B', text: 'Nông dân.' },
      { key: 'C', text: 'Trí thức.' },
      { key: 'D', text: 'Địa chủ.' },
    ],
    correctKey: 'A',
  },
  {
    id: 'ls-pa-q19',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 19',
    type: 'mcq',
    prompt: 'Cơ quan quyền lực cao nhất của Công xã Pa-ri (1871) là',
    options: [
      { key: 'A', text: 'Ủy ban quân sự.' },
      { key: 'B', text: 'Ủy ban giáo dục.' },
      { key: 'C', text: 'Hội đồng công xã.' },
      { key: 'D', text: 'Ủy ban An ninh xã hội.' },
    ],
    correctKey: 'C',
  },
  {
    id: 'ls-pa-q20',
    subject: 'lich-su',
    sectionLabel: 'Phần A · Trắc nghiệm nhiều phương án lựa chọn',
    numberLabel: 'Câu 20',
    type: 'mcq',
    prompt: 'Cương lĩnh của Đồng minh những người cộng sản do ai soạn thảo?',
    options: [
      { key: 'A', text: 'C. Mác.' },
      { key: 'B', text: 'Ph. Ăng-ghen.' },
      { key: 'C', text: 'V.I. Lê-nin.' },
      { key: 'D', text: 'Mác và Ph. Ăng-ghen.' },
    ],
    correctKey: 'D',
  },

  // =========================================================================
  // LỊCH SỬ 8 — B. TRẮC NGHIỆM ĐÚNG – SAI (Tư liệu 1: 4 câu, Tư liệu 2: 4 câu)
  // =========================================================================
  {
    id: 'ls-pb-t1-q1',
    subject: 'lich-su',
    sectionLabel: 'Phần B · Đúng – Sai · Tư liệu 1',
    numberLabel: 'TL1 – Câu 1',
    type: 'true-false',
    prompt: 'Dựa vào Tư liệu 1 về phong trào Tây Sơn, chọn Đúng hoặc Sai cho mỗi ý a), b), c), d).',
    passageTitle: 'Tư liệu 1',
    passage: TAY_SON_PASSAGE,
    passageCitation: TAY_SON_CITATION,
    statements: [
      {
        key: 'a',
        text: 'Phong trào Tây Sơn bùng nổ vào năm 1771, xuất phát từ sự khủng hoảng sâu sắc của chế độ phong kiến ở Đàng Trong và đời sống cơ cực, bị áp bức của nhân dân.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Phong trào Tây Sơn đã lật đổ các chính quyền phong kiến Nguyễn, Trịnh, qua đó hoàn thành trọn vẹn việc thống nhất đất nước về mặt hành chính trên toàn lãnh thổ.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Nguyễn Huệ - Quang Trung là một nhà quân sự tài giỏi, lãnh đạo hai cuộc kháng chiến chống quân xâm lược Xiêm và thực dân Pháp, bảo vệ vững chắc nền độc lập dân tộc.',
        correct: false,
      },
      {
        key: 'd',
        text: 'Việc Nguyễn Huệ - Quang Trung thực hiện nhiều cải cách tiến bộ sau năm 1789 cho thấy tầm nhìn chính trị lỗi lạc, kết hợp chặt chẽ giữa nhiệm vụ giữ nước với dựng nước.',
        correct: true,
      },
    ],
  },
  {
    id: 'ls-pb-t1-q2',
    subject: 'lich-su',
    sectionLabel: 'Phần B · Đúng – Sai · Tư liệu 1',
    numberLabel: 'TL1 – Câu 2',
    type: 'true-false',
    prompt: 'Dựa vào Tư liệu 1 về phong trào Tây Sơn, chọn Đúng hoặc Sai cho mỗi ý a), b), c), d).',
    passageTitle: 'Tư liệu 1',
    passage: TAY_SON_PASSAGE,
    passageCitation: TAY_SON_CITATION,
    statements: [
      {
        key: 'a',
        text: 'Từ giữa thế kỉ XVIII, chính quyền phong kiến Đàng Trong rơi vào tình trạng suy yếu.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Sự đoàn kết của nhân dân và tài năng lãnh đạo của Nguyễn Huệ - Quang Trung là những yếu tố quan trọng tạo nên thắng lợi của phong trào Tây Sơn.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Nguyễn Huệ - Quang Trung không chỉ là nhà quân sự thiên tài mà còn biết kết hợp chặt chẽ giữa đấu tranh quân sự với ngoại giao mềm dẻo để giữ vững hòa bình sau cuộc kháng chiến.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Những cải cách của Quang Trung tuy diễn ra trong thời gian ngắn nhưng đã để lại dấu ấn về một nhà nước quân chủ biết chăm lo đến đời sống nhân dân và coi trọng bản sắc văn hóa dân tộc.',
        correct: true,
      },
    ],
  },
  {
    id: 'ls-pb-t1-q3',
    subject: 'lich-su',
    sectionLabel: 'Phần B · Đúng – Sai · Tư liệu 1',
    numberLabel: 'TL1 – Câu 3',
    type: 'true-false',
    prompt: 'Dựa vào Tư liệu 1 về phong trào Tây Sơn, chọn Đúng hoặc Sai cho mỗi ý a), b), c), d).',
    passageTitle: 'Tư liệu 1',
    passage: TAY_SON_PASSAGE,
    passageCitation: TAY_SON_CITATION,
    statements: [
      {
        key: 'a',
        text: 'Phong trào Tây Sơn bùng nổ vào năm 1775, xuất phát từ sự khủng hoảng sâu sắc của chế độ phong kiến ở Đàng Trong và đời sống cơ cực, bị áp bức của nhân dân.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Phong trào Tây Sơn đã đánh tan các cuộc xâm lược của quân Xiêm, quân Thanh, bảo vệ vững chắc nền độc lập và chủ quyền lãnh thổ của Tổ quốc.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Việc Nguyễn Huệ - Quang Trung thực hiện nhiều cải cách tiến bộ sau năm 1789 cho thấy tầm nhìn chính trị lỗi lạc, kết hợp chặt chẽ giữa nhiệm vụ giữ nước với dựng nước.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Nguyễn Huệ - Quang Trung là một nhà quân sự tài giỏi, đã lãnh đạo nhân dân đấu tranh, giành được nhiều thắng lợi quan trọng, đóng góp to lớn vào tiến trình lịch sử dân tộc.',
        correct: true,
      },
    ],
  },
  {
    id: 'ls-pb-t1-q4',
    subject: 'lich-su',
    sectionLabel: 'Phần B · Đúng – Sai · Tư liệu 1',
    numberLabel: 'TL1 – Câu 4',
    type: 'true-false',
    prompt: 'Dựa vào Tư liệu 1 về phong trào Tây Sơn, chọn Đúng hoặc Sai cho mỗi ý a), b), c), d).',
    passageTitle: 'Tư liệu 1',
    passage: TAY_SON_PASSAGE,
    passageCitation: TAY_SON_CITATION,
    statements: [
      {
        key: 'a',
        text: 'Từ giữa thế kỉ XVIII, chính quyền chúa Nguyễn ở Đàng Trong ngày càng suy yếu, bộ máy quan lại cồng kềnh và tham nhũng trầm trọng.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Phong trào Tây Sơn đã đánh tan các cuộc xâm lược của quân Thanh, quân Nguyên bảo vệ vững chắc nền độc lập và chủ quyền lãnh thổ của Tổ quốc.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Nguyễn Huệ là người trực tiếp chỉ huy các trận đánh quyết định, góp phần xóa bỏ sự chia cắt Đàng Trong - Đàng Ngoài và bảo vệ vững chắc nền độc lập dân tộc.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Từ vai trò của Nguyễn Huệ trong phong trào Tây Sơn, có thể rút ra bài học về tầm quan trọng của việc phát huy sức mạnh đại đoàn kết dân tộc và nắm bắt thời cơ trong sự nghiệp bảo vệ Tổ quốc.',
        correct: true,
      },
    ],
  },
  {
    id: 'ls-pb-t2-q1',
    subject: 'lich-su',
    sectionLabel: 'Phần B · Đúng – Sai · Tư liệu 2',
    numberLabel: 'TL2 – Câu 1',
    type: 'true-false',
    prompt: 'Dựa vào Tư liệu 2 (Bảng tóm tắt nét chính về kinh tế, văn hóa, tôn giáo ở Đại Việt trong các thế kỉ XVI - XVIII), chọn Đúng hoặc Sai.',
    passageTitle: 'Tư liệu 2: Bảng tóm tắt nét chính về kinh tế, văn hóa, tôn giáo ở Đại Việt trong các thế kỉ XVI - XVIII.',
    summaryTable: DAI_VIET_SUMMARY_TABLE,
    statements: [
      {
        key: 'a',
        text: 'Ở Đàng Ngoài trong các thế kỉ XVI - XVIII, tình trạng ruộng công biến thành ruộng tư ngày phổ biến.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Trong giai đoạn này, văn học chữ Hán bị thay thế hoàn toàn bởi văn học chữ Nôm và văn học dân gian.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Văn hóa, tôn giáo Đại Việt thế kỉ XVI - XVIII mang tính đa dạng, vừa kế thừa truyền thống dân tộc vừa tiếp nhận yếu tố mới, góp phần làm phong phú đời sống tinh thần của cư dân.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Sự ra đời của chữ Quốc ngữ phản ánh bước tiếp xúc, giao lưu bước đầu giữa văn hóa Đại Việt với văn hóa phương Tây, tạo tiền đề cho việc ghi chép và phổ biến tiếng Việt sau này.',
        correct: true,
      },
    ],
  },
  {
    id: 'ls-pb-t2-q2',
    subject: 'lich-su',
    sectionLabel: 'Phần B · Đúng – Sai · Tư liệu 2',
    numberLabel: 'TL2 – Câu 2',
    type: 'true-false',
    prompt: 'Dựa vào Tư liệu 2 (Bảng tóm tắt nét chính về kinh tế, văn hóa, tôn giáo ở Đại Việt trong các thế kỉ XVI - XVIII), chọn Đúng hoặc Sai.',
    passageTitle: 'Tư liệu 2: Bảng tóm tắt nét chính về kinh tế, văn hóa, tôn giáo ở Đại Việt trong các thế kỉ XVI - XVIII.',
    summaryTable: DAI_VIET_SUMMARY_TABLE,
    statements: [
      {
        key: 'a',
        text: 'Phố Hiến và Hội An là những đô thị hưng khởi rồi sau đó suy giảm do chính sách hạn chế ngoại thương.',
        correct: true,
      },
      {
        key: 'b',
        text: 'Chữ Quốc ngữ ra đời nhờ sử dụng chữ cái La-tinh để ghi âm tiếng Việt, góp phần tạo chuyển biến quan trọng về chữ viết.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Từ sự ra đời của chữ Quốc ngữ, có thể rút ra bài học: cần chủ động tiếp thu những thành tựu văn hóa tiến bộ của thế giới để làm phong phú và phát triển nền văn hóa dân tộc.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Sự tồn tại song song của nhiều tôn giáo trong các thế kỉ XVI – XVIII không có ảnh hưởng gì đến đời sống văn hóa, xã hội hiện nay.',
        correct: false,
      },
    ],
  },
  {
    id: 'ls-pb-t2-q3',
    subject: 'lich-su',
    sectionLabel: 'Phần B · Đúng – Sai · Tư liệu 2',
    numberLabel: 'TL2 – Câu 3',
    type: 'true-false',
    prompt: 'Dựa vào Tư liệu 2 (Bảng tóm tắt nét chính về kinh tế, văn hóa, tôn giáo ở Đại Việt trong các thế kỉ XVI - XVIII), chọn Đúng hoặc Sai.',
    passageTitle: 'Tư liệu 2: Bảng tóm tắt nét chính về kinh tế, văn hóa, tôn giáo ở Đại Việt trong các thế kỉ XVI - XVIII.',
    summaryTable: DAI_VIET_SUMMARY_TABLE,
    statements: [
      {
        key: 'a',
        text: 'Ở Đàng Ngoài trong các thế kỉ XVI - XVIII, tình trạng ruộng tư biến thành ruộng công ngày phổ biến.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Sự xuất hiện của Công giáo ở thế kỉ XVI đồng nghĩa với việc Nho giáo, Phật giáo và Đạo giáo bị thay thế hoàn toàn trong đời sống xã hội.',
        correct: false,
      },
      {
        key: 'c',
        text: 'Sự ra đời của chữ Quốc ngữ phản ánh bước tiếp xúc, giao lưu bước đầu giữa văn hóa Đại Việt với văn hóa phương Tây, tạo tiền đề cho việc ghi chép và phổ biến tiếng Việt sau này.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Sự tồn tại song song của nhiều tôn giáo trong các thế kỉ XVI - XVIII phản ánh đời sống tôn giáo ở Đại Việt ngày càng đa dạng, phong phú và ảnh hưởng đến đời sống văn hóa, xã hội hiện nay.',
        correct: true,
      },
    ],
  },
  {
    id: 'ls-pb-t2-q4',
    subject: 'lich-su',
    sectionLabel: 'Phần B · Đúng – Sai · Tư liệu 2',
    numberLabel: 'TL2 – Câu 4',
    type: 'true-false',
    prompt: 'Dựa vào Tư liệu 2 (Bảng tóm tắt nét chính về kinh tế, văn hóa, tôn giáo ở Đại Việt trong các thế kỉ XVI - XVIII), chọn Đúng hoặc Sai.',
    passageTitle: 'Tư liệu 2: Bảng tóm tắt nét chính về kinh tế, văn hóa, tôn giáo ở Đại Việt trong các thế kỉ XVI - XVIII.',
    summaryTable: DAI_VIET_SUMMARY_TABLE,
    statements: [
      {
        key: 'a',
        text: 'Nông nghiệp Đàng Trong kém phát triển hơn Đàng Ngoài do thiếu đất khai hoang.',
        correct: false,
      },
      {
        key: 'b',
        text: 'Sự hưng khởi của Phố Hiến và Hội An phản ánh bước phát triển sôi động của hoạt động buôn bán trong nước và ngoại thương.',
        correct: true,
      },
      {
        key: 'c',
        text: 'Sự ra đời của chữ Quốc ngữ phản ánh bước tiếp xúc, giao lưu bước đầu giữa văn hóa Đại Việt với văn hóa phương Tây, tạo tiền đề cho việc ghi chép và phổ biến tiếng Việt sau này.',
        correct: true,
      },
      {
        key: 'd',
        text: 'Mặc dù đất nước bị chia cắt thành Đàng Ngoài và Đàng Trong, văn hóa dân tộc vẫn duy trì được tính thống nhất và bản sắc thông qua sự phát triển của chữ viết, văn học và nghệ thuật dân gian.',
        correct: true,
      },
    ],
  },

  // =========================================================================
  // LỊCH SỬ 8 — C. TỰ LUẬN (5 câu)
  // =========================================================================
  {
    id: 'ls-pc-q1',
    subject: 'lich-su',
    sectionLabel: 'Phần C · Tự luận',
    numberLabel: 'Câu 1',
    type: 'essay',
    prompt: 'Trình bày nguyên nhân thắng lợi và ý nghĩa lịch sử của phong trào Tây Sơn.',
    sections: [
      {
        heading: '* Trình bày nguyên nhân thắng lợi của phong trào Tây Sơn:',
        bullets: [
          'Nhờ tinh thần yêu nước, sự đồng lòng và ý chí chiến đấu dũng cảm của quân dân ta.',
          'Sự lãnh đạo tài tình, sáng suốt của Nguyễn Huệ - Quang Trung và bộ chỉ huy nghĩa quân đã góp phần quan trọng vào thắng lợi.',
        ],
      },
      {
        heading: '* Trình bày ý nghĩa lịch sử của phong trào Tây Sơn:',
        bullets: [
          'Lật đổ các chính quyền phong kiến Nguyễn, Trịnh, xóa bỏ tình trạng chia cắt Đàng Trong - Đàng Ngoài, đặt cơ sở cho việc khôi phục nền độc lập, thống nhất quốc gia.',
          'Đánh tan các cuộc xâm lược của quân Xiêm, quân Thanh, bảo vệ vững chắc nền độc lập và chủ quyền lãnh thổ của Tổ quốc.',
        ],
      },
    ],
  },
  {
    id: 'ls-pc-q2',
    subject: 'lich-su',
    sectionLabel: 'Phần C · Tự luận',
    numberLabel: 'Câu 2',
    type: 'essay',
    prompt:
      'Bằng kiến thức lịch sử về phong trào Tây Sơn (cuối thế kỉ XVIII), em hãy đánh giá vai trò của Nguyễn Huệ - Quang Trung đối với thống nhất đất nước, chống xâm lược và bước đầu xây dựng đất nước?',
    sections: [
      {
        bullets: [
          'Nguyễn Huệ - Quang Trung là người trực tiếp lãnh đạo phong trào Tây Sơn, lần lượt lật đổ các chính quyền phong kiến Nguyễn, Trịnh, xoá bỏ tình trạng chia cắt Đàng Trong - Đàng Ngoài, đặt cơ sở cho việc khôi phục nền độc lập, thống nhất quốc gia.',
          'Ông là một nhà quân sự tài giỏi, lãnh đạo hai cuộc kháng chiến chống quân xâm lược Xiêm và Thanh, bảo vệ vững chắc nền độc lập dân tộc; sau khi lên ngôi Quang Trung bắt tay vào công cuộc xây dựng đất nước, ông đã ban hành hàng loạt chính sách cải cách tiến bộ về kinh tế, văn hóa, giáo dục, quốc phòng - ngoại giao,…',
        ],
      },
    ],
  },
  {
    id: 'ls-pc-q3',
    subject: 'lich-su',
    sectionLabel: 'Phần C · Tự luận',
    numberLabel: 'Câu 3',
    type: 'essay',
    prompt:
      'Để ghi nhớ công lao to lớn của Nguyễn Huệ - Quang Trung trong việc thống nhất đất nước, đánh tan giặc ngoại xâm và bước đầu xây dựng đất nước; nhân dân ta đã có những việc làm thiết thực nào thể hiện truyền thống “Uống nước nhớ nguồn”?',
    sections: [
      {
        bullets: [
          'Xây dựng đền thờ, tượng đài, bia tưởng niệm, đặt tên trường, tên đường,… để ghi nhớ công ơn của anh hùng dân tộc Nguyễn Huệ - Quang Trung. Giữ gìn và phát huy giá trị của các khu di tích lịch sử quốc gia đặc biệt như Gò Đống Đa (Hà Nội), Khu di tích Rạch Gầm - Xoài Mút (Tiền Giang nay là tỉnh Đồng Tháp),…',
          'Học tập, tìm hiểu lịch sử về phong trào Tây Sơn, luôn nhắc nhở con cháu về những công lao to lớn của anh hùng dân tộc Nguyễn Huệ - Quang Trung,…',
        ],
      },
    ],
  },
  {
    id: 'ls-pc-q4',
    subject: 'lich-su',
    sectionLabel: 'Phần C · Tự luận',
    numberLabel: 'Câu 4',
    type: 'essay',
    prompt:
      'Có ý kiến cho rằng: “Quyết định tiêu diệt quân Thanh vào dịp Tết Kỷ Dậu (1789) thể hiện thiên tài quân sự của vua Quang Trung”. Em có đồng ý với ý kiến đó không? Vì sao?',
    sections: [
      {
        bullets: [
          'Đồng ý với ý kiến đó. Vì quyết định tiêu diệt quân Thanh vào dịp tết Kỷ Dậu (1789) đã thể hiện thiên tài quân sự của vua Quang Trung: tấn công vào dịp Tết là lúc quân địch chủ quan, sơ hở trong phòng bị. Khi tấn công bất ngờ, chúng dễ hoảng sợ và nhanh chóng đầu hàng. (Dẫn chứng).',
        ],
      },
    ],
  },
  {
    id: 'ls-pc-q5',
    subject: 'lich-su',
    sectionLabel: 'Phần C · Tự luận',
    numberLabel: 'Câu 5',
    type: 'essay',
    prompt:
      'Viết đoạn văn ngắn (5-7 câu), giới thiệu về vị anh hùng dân tộc Quang Trung theo gợi ý sau: vai trò, điều khiến em ấn tượng nhất về ông, những con đường, ngôi trường, di tích lịch sử mang tên ông.',
    sections: [
      {
        bullets: [
          'Quang Trung - Nguyễn Huệ là vị anh hùng dân tộc kiệt xuất, người có công lớn trong việc thống nhất đất nước và đánh tan giặc ngoại xâm cuối thế kỷ XVIII. Điều khiến em ấn tượng nhất ở ông là tài năng quân sự thiên tài với những cuộc hành quân thần tốc, làm nên đại thắng Rạch Gầm - Xoài Mút và Ngọc Hồi - Đống Đa vang dội. Bên cạnh đó, ông còn có tầm nhìn xa trông rộng khi thực hiện nhiều chính sách canh tân tiến bộ để xây dựng đất nước. Để tri ân công lao của ông, nhân dân ta đã lấy tên Quang Trung - Nguyễn Huệ đặt cho nhiều con đường lớn và ngôi trường trên khắp cả nước. Nhiều khu di tích như Bảo tàng Quang Trung ở Tây Sơn hay gò Đống Đa cũng được xây dựng để lưu giữ chiến công của vị anh hùng áo vải này.',
        ],
      },
    ],
  },
];

export const COMMON_MISTAKES = [
  {
    topic: 'Địa lí 8 · Khoáng sản',
    mistake: 'Hai vành đai sinh khoáng lớn là Thái Bình Dương và Ấn Độ Dương.',
    correct: 'Hai vành đai sinh khoáng lớn là Thái Bình Dương và Địa Trung Hải.',
  },
  {
    topic: 'Địa lí 8 · Quy mô mỏ khoáng sản',
    mistake: 'Phần lớn các mỏ khoáng sản ở nước ta đều có trữ lượng rất lớn.',
    correct: 'Phần lớn các mỏ có quy mô vừa và nhỏ.',
  },
  {
    topic: 'Địa lí 8 · Nhiệt độ trung bình năm',
    mistake: 'Nhiệt độ trung bình năm trên toàn lãnh thổ nước ta đều vượt quá 25°C.',
    correct: 'Trên 20°C, trừ vùng núi cao (và tăng dần từ Bắc vào Nam).',
  },
  {
    topic: 'Địa lí 8 · Mùa lũ miền Bắc vs Trung Bộ',
    mistake: 'Nhầm lẫn thời gian mùa lũ giữa sông ngòi miền Bắc và Trung Bộ.',
    correct: 'Miền Bắc: tháng 6 – tháng 10 (Sông Hồng Sơn Tây lũ 5 tháng 6–10). Trung Bộ: tháng 9 – tháng 12.',
  },
  {
    topic: 'Địa lí 8 · Đáp án Câu 7 Phần I',
    mistake: 'Một số bản tóm tắt ghi nhầm 3 vùng (B).',
    correct: 'Theo đề cương đính kèm: C (4 vùng: Đông Bắc, Tây Bắc, Trường Sơn Bắc, Trường Sơn Nam).',
  },
  {
    topic: 'Lịch sử 8 · Mốc năm Tây Sơn',
    mistake: 'Phong trào Tây Sơn bùng nổ năm 1775.',
    correct: 'Bùng nổ năm 1771 tại Đàng Trong (ba anh em Tây Sơn dựng cờ khởi nghĩa).',
  },
  {
    topic: 'Lịch sử 8 · Kẻ thù xâm lược chống thời Tây Sơn',
    mistake: 'Đánh tan thực dân Pháp hoặc quân Nguyên.',
    correct: 'Đánh tan quân Xiêm và đại phá quân Thanh (không phải Pháp hay Nguyên).',
  },
  {
    topic: 'Lịch sử 8 · Đáp án Câu 6 Phần A',
    mistake: 'Nhầm tên Quận He sang Nguyễn Danh Phương.',
    correct: 'Theo đề cương đính kèm: A — Nguyễn Hữu Cầu được nhân dân gọi là Quận He.',
  },
  {
    topic: 'Lịch sử 8 · Ruộng đất Đàng Ngoài XVI – XVIII',
    mistake: 'Ruộng tư biến thành ruộng công.',
    correct: 'Ruộng công bị biến thành ruộng tư ngày càng phổ biến.',
  },
  {
    topic: 'Lịch sử 8 · Đô thị & Văn hóa Đại Việt XVI – XVIII',
    mistake: 'Văn học chữ Hán bị thay thế hoàn toàn; Công giáo thay thế các tôn giáo khác.',
    correct: 'Chữ Hán vẫn giữ ưu thế; Nho giáo vẫn đề cao trong thi cử, Phật – Đạo phục hồi, Công giáo du nhập năm 1533 (cùng tồn tại song song).',
  },
];

export const SUBJECT_LABELS = {
  'dia-li': 'Địa lí 8',
  'lich-su': 'Lịch sử 8',
} as const;

export const TYPE_LABELS = {
  mcq: 'Trắc nghiệm ABCD',
  'true-false': 'Đúng – Sai',
  'short-answer': 'Trả lời ngắn',
  essay: 'Tự luận',
} as const;
