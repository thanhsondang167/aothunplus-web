import { Facebook, Instagram, Twitter, MapPin, Phone, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

export default function Footer() {
  const settings = useSettings();
  return (
    <footer className="bg-zinc-900 text-zinc-300 py-16 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-bold tracking-tighter text-white">
                AOTHUN<span className="text-orange-500">PLUS</span>
              </span>
            </Link>
            <p className="text-zinc-400 leading-relaxed max-w-md mb-6">
              Xưởng in áo thun đồng phục, áo lớp, áo nhóm uy tín tại Phan Thiết. Cam kết chất lượng, giá cả cạnh tranh, thiết kế miễn phí và giao hàng nhanh chóng.
            </p>
            <div className="space-y-3 mb-8 text-zinc-400">
              <p className="flex items-start gap-3">
                <MapPin size={20} className="text-orange-500 shrink-0 mt-0.5" /> 
                <span>{settings.address}</span>
              </p>
              <p className="flex items-center gap-3">
                <Phone size={20} className="text-orange-500 shrink-0" /> 
                <span>Hotline / Zalo: {settings.phone}</span>
              </p>
              <p className="flex items-center gap-3">
                <Clock size={20} className="text-orange-500 shrink-0" /> 
                <span>Giờ làm việc: {settings.workingHours}</span>
              </p>
            </div>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center hover:bg-orange-500 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Dịch Vụ</h4>
            <ul className="space-y-4">
              <li><Link to="/danh-muc/polo-cong-ty" className="hover:text-orange-500 transition-colors">Áo Polo Công Ty</Link></li>
              <li><Link to="/danh-muc/polo-3d-hawaii" className="hover:text-orange-500 transition-colors">Áo Polo In 3D Hawaii</Link></li>
              <li><Link to="/danh-muc/polo-3d-doanh-nghiep" className="hover:text-orange-500 transition-colors">Áo Polo In 3D Doanh Nghiệp</Link></li>
              <li><Link to="/danh-muc/ao-thun-co-tron" className="hover:text-orange-500 transition-colors">Áo Thun Cổ Tròn</Link></li>
              <li><Link to="/danh-muc/ao-lop-nhom" className="hover:text-orange-500 transition-colors">Áo Lớp, Nhóm</Link></li>
              <li><Link to="/danh-muc/in-ao-khach-mang-den" className="hover:text-orange-500 transition-colors">In Áo Khách Mang Đến</Link></li>
              <li><Link to="/tin-tuc" className="hover:text-orange-500 transition-colors">Tin Tức & Kinh Nghiệm</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-6">Hỗ Trợ</h4>
            <ul className="space-y-4">
              <li><Link to="/gioi-thieu" className="hover:text-orange-500 transition-colors">Giới Thiệu</Link></li>
              <li><Link to="/quy-trinh" className="hover:text-orange-500 transition-colors">Quy Trình Làm Việc</Link></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Bảng Giá</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Hướng Dẫn Đặt Hàng</a></li>
              <li><Link to="/lien-he" className="hover:text-orange-500 transition-colors">Liên Hệ</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 text-center text-sm text-zinc-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Aothunplus. All rights reserved.</p>
          <p>
            Designed with <span className="text-orange-500 font-medium">React & Tailwind CSS</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
