import { motion } from 'motion/react';
import { Palette, Users, Shirt, Building2, Heart, Gift, Sparkles, Target, Award } from 'lucide-react';

export default function AboutPage() {
  const features = [
    {
      icon: Palette,
      title: 'Áo Thun Du Lịch In 3D',
      description: 'Mỗi chiếc áo là một tác phẩm nghệ thuật di động. Hình ảnh sống động và chi tiết tinh tế, kể một câu chuyện du lịch riêng của bạn.',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Users,
      title: 'Áo Đồng Phục Lớp',
      description: 'Lựa chọn hoàn hảo cho đội ngũ lớp học, các câu lạc bộ hoặc đội thể thao. Chất liệu thoáng khí và thiết kế phong cách.',
      color: 'text-orange-500',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Sparkles,
      title: 'Áo Lớp In 3D',
      description: 'Sự kết hợp giữa tính thực tế và phá cách trong thiết kế. Mỗi hình ảnh là một cách thể hiện độ độc đáo của lớp bạn.',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50',
    },
    {
      icon: Building2,
      title: 'Áo Đồng Phục Doanh Nghiệp',
      description: 'Chất lượng và chuyên nghiệp, phản ánh hình ảnh uy tín của doanh nghiệp. Thiết kế độc quyền, tạo nên sự chuyên nghiệp và nổi bật.',
      color: 'text-emerald-500',
      bgColor: 'bg-emerald-50',
    },
    {
      icon: Heart,
      title: 'Áo Thun Gia Đình',
      description: 'Gia đình là một đội, và chúng tôi có áo thun phản ánh sự đồng đội và tình cảm gia đình.',
      color: 'text-rose-500',
      bgColor: 'bg-rose-50',
    },
    {
      icon: Shirt,
      title: 'Áo Thun Cặp Đôi',
      description: 'Chia sẻ tình cảm và đồng điệu với người yêu qua bộ áo thun cặp đôi độc đáo của chúng tôi.',
      color: 'text-pink-500',
      bgColor: 'bg-pink-50',
    },
    {
      icon: Gift,
      title: 'Áo Lưu Niệm',
      description: 'Những chiếc áo thun lưu niệm với hình ảnh độc đáo, là quà tặng ý nghĩa cho những chuyến hành trình.',
      color: 'text-amber-500',
      bgColor: 'bg-amber-50',
    },
  ];

  const values = [
    {
      icon: Target,
      title: 'Tầm nhìn',
      description: 'Trở thành thương hiệu in áo thun đồng phục hàng đầu tại khu vực, mang đến những sản phẩm chất lượng cao và dịch vụ tận tâm nhất.',
    },
    {
      icon: Award,
      title: 'Sứ mệnh',
      description: 'Giúp mỗi cá nhân, tập thể và doanh nghiệp tự tin thể hiện cá tính, tinh thần đoàn kết và hình ảnh chuyên nghiệp thông qua những chiếc áo đồng phục mang đậm dấu ấn riêng.',
    }
  ];

  return (
    <div className="pt-32 pb-16 min-h-screen bg-zinc-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-sm border border-zinc-100 p-8 md:p-12"
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight mb-6">
              Về Chúng Tôi
            </h1>
            <p className="text-xl text-orange-500 font-medium mb-6">
              Aothunplus - In áo Phan Thiết siêu tốc
            </p>
            <p className="text-lg leading-relaxed text-zinc-600 max-w-3xl mx-auto">
              🌟 <strong>Khám Phá Sự Đa Dạng Trong Thế Giới Áo Thun</strong> 🌟<br/><br/>
              Chúng tôi là điểm đến thú vị cho những người đam mê thời trang độc đáo và không ngừng khám phá. Với hơn 7 năm kinh nghiệm, Aothunplus tự hào giới thiệu đến bạn một loạt sản phẩm đa dạng, phản ánh cái mới và sáng tạo trong thế giới áo thun.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {values.map((value, index) => (
              <motion.div 
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-zinc-50 rounded-2xl p-8 border border-zinc-100 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-orange-500 mb-6">
                  <value.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-zinc-900 mb-4">{value.title}</h3>
                <p className="text-zinc-600 text-lg">{value.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="mb-16">
            <h2 className="text-3xl font-bold text-zinc-900 text-center mb-12">Sản Phẩm & Dịch Vụ Nổi Bật</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-8 border border-zinc-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
                >
                  <div className={`w-14 h-14 rounded-xl ${feature.bgColor} ${feature.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 mb-4 group-hover:text-orange-500 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-600 leading-relaxed">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="mt-12 text-center bg-gradient-to-br from-orange-50 to-orange-100/50 rounded-3xl p-10 border border-orange-100">
            <p className="text-xl text-zinc-800 font-medium leading-relaxed max-w-4xl mx-auto">
              Chúng tôi không chỉ mang đến sản phẩm, mà còn là nguồn cảm hứng để bạn thể hiện chính mình. Hãy cùng Aothunplus thổi bùng lên phong cách và chia sẻ câu chuyện của bạn qua những chiếc áo thun độc đáo ngay hôm nay!
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm text-orange-600 font-semibold">
              {['#Aothunplus', '#ThờiTrangĐộcĐáo', '#ÁoThunDuLịch', '#ÁoĐồngPhục', '#SảnPhẩmÁoThun', '#ÁoThunGiaĐình', '#ÁoCặpĐôi'].map((tag) => (
                <span key={tag} className="bg-white px-4 py-2 rounded-full shadow-sm border border-orange-100">{tag}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
