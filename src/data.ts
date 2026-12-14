import { Mic, Languages, Trophy, GraduationCap, Instagram, Linkedin, Youtube, type LucideIcon } from 'lucide-react';

/* TOÀN BỘ NỘI DUNG DƯỚI ĐÂY LÀ NỘI DUNG MẪU — hãy thay bằng thông tin thật của bạn. */
export const img = (seed: string, w = 900, h = 1100) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const site = {
  name: 'MC Mộng Trâm', first: 'Mộng', last: 'Trâm',
  title: 'MC sự kiện chuyên nghiệp',
  intro: 'Tôi dẫn gala, hội nghị và team building đúng giờ, đúng kịch bản mà vẫn gần gũi. Hãy viết một câu cam kết của riêng bạn ở đây.',
  email: 'hello@tenmiencuaban.com', phone: '0000 000 000', location: 'TP Hồ Chí Minh, Việt Nam',
  socials: [
    { label: 'Instagram', href: '#', icon: Instagram },
    { label: 'LinkedIn', href: '#', icon: Linkedin },
    { label: 'YouTube', href: '#', icon: Youtube },
  ] as { label: string; href: string; icon: LucideIcon }[],
};

export const links = [
  { label: 'Giới thiệu', href: '#about' }, { label: 'Dịch vụ', href: '#services' },
  { label: 'Dự án', href: '#portfolio' }, { label: 'Thư viện', href: '#gallery' },
  { label: 'Phản hồi', href: '#testimonials' }, { label: 'Liên hệ', href: '#contact' },
];

export const stats = [
  { value: 8, suffix: '+', label: 'năm kinh nghiệm' },
  { value: 500, suffix: '+', label: 'sự kiện' },
  { value: 2, suffix: '', label: 'ngôn ngữ' },
];

export const about = {
  story: [
    'Viết hai đoạn ngắn về cách bạn bắt đầu, điều bạn tin là làm nên một sự kiện thành công, và những khách hàng bạn thường đồng hành.',
    'Hãy cụ thể: loại sân khấu bạn yêu thích, cách bạn chuẩn bị cùng ban tổ chức, và cảm xúc bạn muốn khách mời mang về sau chương trình.',
  ],
  strengths: ['Song ngữ Anh – Việt', 'Ít phụ thuộc kịch bản', 'Dẫn minigame', 'Điều phối hỏi đáp', 'Lên run-of-show', 'Phối hợp nhạc sống'],
  highlights: [
    'Họp trao đổi và rà soát kịch bản trước mỗi sự kiện',
    'Có phương án dự phòng cho từng phần chương trình',
    'Tổng duyệt cùng ekip kỹ thuật ngay tại hiện trường',
    'Gửi lại phản hồi và hình ảnh sau sự kiện',
  ],
  portrait: img('portrait-about', 900, 1100),
};

export interface Video { id: string; title: string; length: string; thumb: string; youtubeId: string }
const yt = 'aqz-KE-bpKQ'; // video mẫu — thay bằng ID YouTube của bạn
export const videos: Video[] = [
  { id: 'v1', title: 'Mở đầu lễ kỷ niệm thành lập', length: '1:16' },
  { id: 'v2', title: 'Khởi động team building', length: '0:48' },
  { id: 'v3', title: 'Công bố giải thưởng', length: '1:03' },
  { id: 'v4', title: 'Lời chào song ngữ', length: '0:31' },
  { id: 'v5', title: 'Bốc thăm trúng thưởng', length: '0:38' },
].map((v) => ({ ...v, thumb: img(v.id, 800, 450), youtubeId: yt }));

export interface Project { id: string; title: string; cat: string; client: string; date: string; desc: string; cover: string; images: string[] }
const mk = (id: string, title: string, cat: string, client: string, date: string, desc: string): Project => ({
  id, title, cat, client, date, desc, cover: img(id, 1200, 900),
  images: [1, 2, 3, 4, 5, 6].map((n) => img(`${id}-${n}`, 1200, 800)),
});
export const categories = ['Tất cả', 'Gala', 'Doanh nghiệp', 'Team building'];
const kh = 'Tên khách hàng', t25 = 'Tháng/2025', t24 = 'Tháng/2024';
export const projects: Project[] = [
  mk('p-gala-1', 'Gala dinner kỷ niệm thành lập', 'Gala', kh, t25, 'Mô tả mẫu: bữa tiệc 300 khách với trao giải, nhạc sống và màn kết bất ngờ. Hãy thay bằng nội dung thật.'),
  mk('p-corp-1', 'Hội nghị khách hàng khu vực', 'Doanh nghiệp', kh, t25, 'Mô tả mẫu: hai ngày keynote và thảo luận, điều phối song ngữ.'),
  mk('p-team-1', 'Hội thao bãi biển', 'Team building', kh, t25, 'Mô tả mẫu: trò chơi đồng đội, tiếp sức và lễ trao giải cho đông đảo người tham gia ngoài trời.'),
  mk('p-gala-2', 'Tiệc tất niên', 'Gala', kh, t24, 'Mô tả mẫu: tiệc cuối năm với tiết mục biểu diễn, minigame và bốc thăm trúng thưởng.'),
  mk('p-corp-2', 'Lễ ra mắt thương hiệu', 'Doanh nghiệp', kh, t24, 'Mô tả mẫu: lễ công bố sản phẩm và nhận diện, khớp từng giây cùng ekip sản xuất.'),
  mk('p-team-2', 'Chuyến du lịch gắn kết', 'Team building', kh, t24, 'Mô tả mẫu: chuyến đi hai ngày với thử thách đồng đội và đêm gala trao giải.'),
];

export const services: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Mic, title: 'MC sự kiện', text: 'Gala, lễ ra mắt, kỷ niệm thành lập, đêm trao giải — nhịp chương trình bám sát kịch bản của bạn.' },
  { icon: Languages, title: 'MC song ngữ', text: 'Một MC cho khán giả đa ngôn ngữ, chuyển đổi tiếng Việt – Anh mượt mà, không đứt mạch.' },
  { icon: Trophy, title: 'Team building & hội thao', text: 'Khởi động, chia đội và dẫn trò chơi giữ nhiệt cho đám đông lớn.' },
  { icon: GraduationCap, title: 'Đào tạo MC', text: 'Phong thái sân khấu, giọng nói và xử lý tình huống cho MC và diễn giả mới.' },
];

export const gallery = [
  ['g1', 800, 1100], ['g2', 800, 800], ['g3', 800, 1000], ['g4', 800, 700], ['g5', 800, 1200],
  ['g6', 800, 900], ['g7', 800, 1100], ['g8', 800, 800], ['g9', 800, 1000],
].map(([s, w, h]) => ({ src: img(String(s), Number(w), Number(h)), ratio: `${w} / ${h}` }));

export const testimonials = [
  { quote: '[Nội dung mẫu] Dán lời nhận xét thật của khách hàng hoặc ban tổ chức (đã được cho phép) vào đây.', name: 'Tên khách hàng', role: 'Chức danh, Công ty' },
  { quote: '[Nội dung mẫu] Nhận xét ngắn về sự chuẩn bị và bình tĩnh khi có sự cố sẽ thuyết phục nhất.', name: 'Tên khách hàng', role: 'Chức danh, Công ty' },
  { quote: '[Nội dung mẫu] Nêu loại sự kiện để người xem tìm thấy mình trong câu chuyện.', name: 'Tên khách hàng', role: 'Chức danh, Công ty' },
  { quote: '[Nội dung mẫu] Luôn xin phép bằng văn bản trước khi đăng nhận xét của khách hàng.', name: 'Tên khách hàng', role: 'Chức danh, Công ty' },
];

export const clients = ['Đơn vị 01', 'Đơn vị 02', 'Đơn vị 03', 'Đơn vị 04', 'Đơn vị 05', 'Đơn vị 06', 'Đơn vị 07', 'Đơn vị 08'];
