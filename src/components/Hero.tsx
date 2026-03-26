import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

export default function Hero() {
  const settings = useSettings();
  let heroData = {
    badge: 'Xưởng In Áo Phan Thiết',
    title1: 'In Áo Thun Đẹp',
    title2: 'Chất Lượng Cao',
    description: 'Chuyên cung cấp và in ấn áo thun đồng phục, áo lớp, áo nhóm, áo sự kiện với công nghệ in hiện đại, lấy ngay tại Phan Thiết.',
    backgroundImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
  };

  try {
    if (settings.heroSettings) {
      heroData = { ...heroData, ...JSON.parse(settings.heroSettings) };
    }
  } catch (e) {}

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-32 pb-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroData.backgroundImage}
          alt="T-shirt printing"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-zinc-900/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto space-y-8"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-orange-500/20 text-orange-400 text-sm font-semibold tracking-wider uppercase border border-orange-500/30">
            {heroData.badge}
          </span>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            {heroData.title1} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              {heroData.title2}
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            {heroData.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30"
            >
              Xem Dịch Vụ
              <ArrowRight size={20} />
            </a>
            <Link
              to="/lien-he"
              className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 border border-white/20"
            >
              Liên Hệ Ngay
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 pt-12 text-sm font-medium text-zinc-300">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-orange-500" size={18} />
              <span>In Lấy Ngay</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-orange-500" size={18} />
              <span>Thiết Kế Miễn Phí</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="text-orange-500" size={18} />
              <span>Chất Vải Cao Cấp</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
