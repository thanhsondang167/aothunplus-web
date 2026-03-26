import { useState, useEffect } from 'react';
import { Menu, X, Phone, Clock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const settings = useSettings();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const topLinks = [
    { name: 'Giới thiệu', href: '/gioi-thieu' },
    { name: 'Quy trình làm việc', href: '/quy-trinh' },
    { name: 'Tin tức', href: '/tin-tuc' },
    { name: 'Liên hệ', href: '/lien-he' },
  ];

  const mainLinks = [
    { name: 'Trang chủ', href: '/' },
    { name: 'Áo Polo Công Ty', href: '/danh-muc/polo-cong-ty' },
    { name: 'Áo Polo In 3D Hawaii', href: '/danh-muc/polo-3d-hawaii' },
    { name: 'Áo Polo In 3D Doanh Nghiệp', href: '/danh-muc/polo-3d-doanh-nghiep' },
    { name: 'Áo Cổ Tròn', href: '/danh-muc/ao-thun-co-tron' },
    { name: 'Áo Lớp', href: '/danh-muc/ao-lop-nhom' },
    { name: 'In Áo Khách Mang Đến', href: '/danh-muc/in-ao-khach-mang-den' },
  ];

  const isHome = location.pathname === '/';
  const textColor = isScrolled || !isHome ? 'text-zinc-600' : 'text-zinc-200';
  const logoColor = isScrolled || !isHome ? 'text-zinc-900' : 'text-white';
  const topBarBg = isScrolled || !isHome ? 'bg-zinc-100' : 'bg-black/20';
  const topBarText = isScrolled || !isHome ? 'text-zinc-600' : 'text-zinc-200';

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || !isHome ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      {/* Top Bar */}
      <div className={`hidden lg:block ${topBarBg} transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between items-center h-10 text-sm ${topBarText}`}>
            <div className="flex items-center space-x-6">
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>{settings.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>{settings.workingHours}</span>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              {topLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="hover:text-orange-500 transition-colors font-medium"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className={`transition-all duration-300 ${isScrolled || !isHome ? 'py-3' : 'py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center relative">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2">
                <span className={`text-2xl font-bold tracking-tighter ${logoColor}`}>
                  AOTHUN<span className="text-orange-500">PLUS</span>
                </span>
              </Link>
            </div>

            {/* Desktop Menu - Centered */}
            <div className="hidden lg:flex flex-1 items-center justify-center space-x-4 lg:space-x-6 px-4">
              {mainLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium transition-colors hover:text-orange-500 whitespace-nowrap ${textColor}`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center">
              <a
                href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 bg-orange-500 text-white px-4 py-2 rounded-full font-medium hover:bg-orange-600 transition-colors whitespace-nowrap"
              >
                <Phone size={16} />
                <span>Gọi ngay</span>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={logoColor}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white shadow-xl absolute top-full left-0 w-full max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="px-4 pt-2 pb-6 space-y-1">
            <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 mt-4 px-3">Danh mục sản phẩm</div>
            {mainLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block px-3 py-3 text-base font-medium text-zinc-800 hover:bg-orange-50 hover:text-orange-500 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2 mt-6 px-3">Thông tin</div>
            {topLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block px-3 py-3 text-base font-medium text-zinc-800 hover:bg-orange-50 hover:text-orange-500 rounded-md"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <a
              href={`tel:${settings.phone.replace(/\s+/g, '')}`}
              className="mt-6 flex items-center justify-center gap-2 bg-orange-500 text-white px-4 py-3 rounded-md font-medium"
            >
              <Phone size={18} />
              <span>{settings.phone}</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
