import { motion } from 'motion/react';
import { Briefcase, Users, Shirt, Image as ImageIcon, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

const defaultServices = [
  {
    id: 'polo-cong-ty',
    title: 'Áo Polo Công Ty, Quán Ăn',
    description: 'Mang trong mình vẻ lịch lãm và chuyên nghiệp, áo polo đồng phục là sự lựa chọn hoàn hảo cho các doanh nghiệp, quán ăn, cửa hàng.',
    icon: Briefcase,
    color: 'bg-blue-500',
    link: '/danh-muc/polo-cong-ty',
    image: 'https://images.unsplash.com/photo-1582719188393-bb71ca45dbb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'polo-3d-hawaii',
    title: 'Áo Polo In 3D Hawaii',
    description: 'Khám phá sự mới mẻ và độc đáo với mẫu áo polo in 3D theo phong cách Hawaii – một sự kết hợp đầy màu sắc giữa phóng khoáng và hiện đại.',
    icon: ImageIcon,
    color: 'bg-orange-500',
    link: '/danh-muc/polo-3d-hawaii',
    image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'polo-3d-doanh-nghiep',
    title: 'Áo Polo In 3D Doanh Nghiệp',
    description: 'Sự lựa chọn đẳng cấp và hiện đại cho doanh nghiệp, công ty và sự kiện. Mỗi chiếc áo trở thành một tác phẩm nghệ thuật độc đáo.',
    icon: Shirt,
    color: 'bg-emerald-500',
    link: '/danh-muc/polo-3d-doanh-nghiep',
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ao-thun-co-tron',
    title: 'Áo Thun Cổ Tròn In Lấy Ngay',
    description: 'Áo du lịch, gia đình, cặp đôi. In nhanh chóng, chất lượng sắc nét, đáp ứng nhu cầu cần gấp của bạn.',
    icon: Zap,
    color: 'bg-purple-500',
    link: '/danh-muc/ao-thun-co-tron',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ao-lop-nhom',
    title: 'Áo Lớp, Nhóm, Teambuilding',
    description: 'Thiết kế trẻ trung, năng động, thể hiện tinh thần đoàn kết của tập thể. Chất vải thoáng mát, thoải mái vận động.',
    icon: Users,
    color: 'bg-rose-500',
    link: '/danh-muc/ao-lop-nhom',
    image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'in-ao-khach-mang-den',
    title: 'Nhận In Áo Khách Mang Đến',
    description: 'Nhận in gia công lên mọi loại áo khách hàng mang đến. Chỉ từ 1 áo cũng nhận in, áp dụng mọi công nghệ in hiện đại.',
    icon: Shirt,
    color: 'bg-indigo-500',
    link: '/danh-muc/in-ao-khach-mang-den',
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },
];

export default function Services() {
  const settings = useSettings();
  
  const services = defaultServices.map(service => {
    try {
      const catData = JSON.parse(settings.categorySeo || '{}')[service.id];
      if (catData) {
        return {
          ...service,
          title: catData.title || service.title,
          description: catData.description || service.description,
          image: catData.image || service.image
        };
      }
    } catch (e) {}
    return service;
  });

  return (
    <section id="services" className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-orange-500 uppercase mb-3">
            Dịch Vụ Của Chúng Tôi
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-zinc-900 tracking-tight">
            Giải Pháp In Áo Toàn Diện
          </h3>
          <p className="mt-4 text-lg text-zinc-600">
            Từ áo thun đồng phục công ty đến áo lớp, áo nhóm cá tính. Chúng tôi mang đến những sản phẩm chất lượng với công nghệ in ấn tiên tiến nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link 
                to={service.link}
                className="block bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-zinc-100 group h-full flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"></div>
                  <div className={`absolute bottom-4 left-4 w-12 h-12 rounded-xl ${service.color} flex items-center justify-center text-white shadow-lg transform group-hover:-translate-y-2 transition-transform duration-300`}>
                    <service.icon size={24} />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h4 className="text-xl font-bold text-zinc-900 mb-3 group-hover:text-orange-500 transition-colors">
                    {service.title}
                  </h4>
                  <p className="text-zinc-600 leading-relaxed flex-1">
                    {service.description}
                  </p>
                  <div className="mt-4 flex items-center text-orange-500 font-semibold text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform duration-300">
                    Xem chi tiết <span className="ml-2">→</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
