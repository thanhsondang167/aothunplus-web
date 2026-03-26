import { MapPin, Clock, Phone, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { useSettings } from '../context/SettingsContext';

export default function Contact() {
  const settings = useSettings();
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-orange-500 uppercase mb-3">
            Liên Hệ Với Chúng Tôi
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-zinc-900 tracking-tight">
            Sẵn Sàng Hỗ Trợ 24/7
          </h3>
          <p className="mt-4 text-lg text-zinc-600">
            Kết nối qua Zalo, gọi điện trực tiếp hoặc ghé thăm cửa hàng của chúng tôi để được tư vấn và báo giá nhanh nhất.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
          >
            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 shrink-0 shadow-sm">
                <MapPin size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-zinc-900 mb-2">Địa Chỉ</h4>
                <p className="text-zinc-600 leading-relaxed">
                  {settings.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 shrink-0 shadow-sm">
                <Clock size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-zinc-900 mb-2">Giờ Mở Cửa</h4>
                <p className="text-zinc-600 leading-relaxed">
                  {settings.workingHours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 shrink-0 shadow-sm">
                <Phone size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-zinc-900 mb-2">Liên Hệ Trực Tiếp</h4>
                <p className="text-zinc-600 leading-relaxed mb-4">
                  Gọi điện để được tư vấn nhanh chóng:
                </p>
                <a 
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`} 
                  className="inline-flex items-center gap-2 bg-zinc-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-500 transition-colors shadow-md"
                >
                  <Phone size={20} />
                  {settings.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 shrink-0 shadow-sm">
                <MessageCircle size={28} />
              </div>
              <div>
                <h4 className="text-xl font-bold text-zinc-900 mb-2">Chat Qua Zalo</h4>
                <p className="text-zinc-600 leading-relaxed mb-4">
                  Gửi mẫu thiết kế và nhận báo giá chi tiết qua Zalo:
                </p>
                <a 
                  href={`https://zalo.me/${settings.phone.replace(/\s+/g, '')}`} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors shadow-md"
                >
                  <MessageCircle size={20} />
                  Chat Zalo Ngay
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-full min-h-[400px] rounded-3xl overflow-hidden shadow-lg border border-zinc-200"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3920.023530635172!2d108.10098411533446!3d10.932025292215982!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31768f5f6b268f59%3A0x6b4a2d3b2b2b2b2b!2s92%20Tuy%C3%AAn%20Quang%2C%20Ph%C3%BA%20Th%E1%BB%A7y%2C%20Th%C3%A0nh%20ph%E1%BB%91%20Phan%20Thi%E1%BA%BFt%2C%20B%C3%ACnh%20Thu%E1%BA%ADn%2C%20Vietnam!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '400px' }} 
              allowFullScreen={true} 
              loading="lazy"
              title="Bản đồ địa chỉ Aothunplus"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
