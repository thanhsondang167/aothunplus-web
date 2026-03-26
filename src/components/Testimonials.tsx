import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'DochoiHaoHao',
    username: '@haohao',
    text: 'Áo polo của cửa hàng rất vừa vặn và thoải mái. Đường may chắc chắn và tỉ mỉ. Mình đã đặt cho toàn bộ nhân viên quán ăn của mình và mọi người đều rất thích.',
    rating: 5,
  },
  {
    name: 'TM Entertainment',
    username: '@tm',
    text: 'Chất lượng in ấn tuyệt vời, màu sắc sắc nét và không bị phai sau nhiều lần giặt. Dịch vụ tư vấn nhiệt tình và giao hàng đúng hẹn.',
    rating: 5,
  },
  {
    name: 'Trung tâm anh ngữ ETOP',
    username: '@etop',
    text: 'Form áo đẹp, chất vải mát mẻ phù hợp cho giáo viên và học viên. Sẽ tiếp tục ủng hộ Aothunplus trong những sự kiện tới.',
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-zinc-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-48 -left-24 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-orange-500 uppercase mb-3">
            Đánh Giá Từ Khách Hàng
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-zinc-900 tracking-tight">
            Khách Hàng Nói Gì Về Chúng Tôi
          </h3>
          <p className="mt-4 text-lg text-zinc-600">
            Sự hài lòng của khách hàng là thước đo thành công của Aothunplus.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.username}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-zinc-100 relative"
            >
              <Quote className="absolute top-6 right-6 text-orange-100 w-12 h-12" />
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-orange-400 text-orange-400" />
                ))}
              </div>
              <p className="text-zinc-700 leading-relaxed mb-8 relative z-10 italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-inner">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-zinc-900">{testimonial.name}</h4>
                  <span className="text-sm text-zinc-500">{testimonial.username}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
