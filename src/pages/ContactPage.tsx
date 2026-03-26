import { motion } from 'motion/react';
import { MapPin, Clock, Phone, Mail, FileText, Send } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export default function ContactPage() {
  const settings = useSettings();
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
              Liên Hệ Với Chúng Tôi
            </h1>
            <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
              AOTHUNPLUS - IN ÁO PHAN THIẾT SIÊU TỐC. Chúng tôi luôn sẵn sàng lắng nghe và giải đáp mọi thắc mắc của bạn.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-zinc-900 mb-8">Thông tin liên hệ</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-100">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 mb-1">Địa chỉ</h3>
                      <p className="text-zinc-600 leading-relaxed">{settings.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-100">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0">
                      <Clock size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 mb-1">Giờ làm việc</h3>
                      <p className="text-zinc-600 leading-relaxed">{settings.workingHours}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-100">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 mb-1">Hotline / Zalo</h3>
                      <a href={`tel:${settings.phone.replace(/\\s+/g, '')}`} className="text-orange-500 font-medium hover:text-orange-600 transition-colors text-lg">
                        {settings.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-100">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 mb-1">Email</h3>
                      <a href="mailto:hieutrannghia@gmail.com" className="text-orange-500 font-medium hover:text-orange-600 transition-colors">
                        hieutrannghia@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 p-4 rounded-2xl hover:bg-zinc-50 transition-colors border border-transparent hover:border-zinc-100">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-500 shrink-0">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-zinc-900 mb-1">Mã số thuế</h3>
                      <p className="text-zinc-600">3401170526</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-zinc-50 rounded-3xl p-8 border border-zinc-100">
                <h2 className="text-2xl font-bold text-zinc-900 mb-6">Gửi tin nhắn cho chúng tôi</h2>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-zinc-700 mb-1">Họ và tên</label>
                    <input type="text" id="name" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="Nhập họ và tên của bạn" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-zinc-700 mb-1">Số điện thoại</label>
                    <input type="tel" id="phone" className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" placeholder="Nhập số điện thoại" />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-zinc-700 mb-1">Nội dung tin nhắn</label>
                    <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-zinc-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none" placeholder="Bạn cần chúng tôi hỗ trợ gì?"></textarea>
                  </div>
                  <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-xl transition-colors flex items-center justify-center gap-2">
                    <Send size={20} />
                    <span>Gửi Tin Nhắn</span>
                  </button>
                </form>
              </div>

              <div className="bg-zinc-50 rounded-3xl p-2 h-[300px] overflow-hidden border border-zinc-100">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3924.978187834226!2d108.10682281533555!3d10.932338592215886!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31768f51ab0b8893%3A0xe7261541c96e3828!2s92%20Tuy%C3%AAn%20Quang%2C%20Ph%C3%BA%20Thu%E1%BB%B7%2C%20Th%C3%A0nh%20ph%E1%BB%91%20Phan%20Thi%E1%BA%BFt%2C%20B%C3%ACnh%20Thu%E1%BA%ADn%2C%20Vietnam!5e0!3m2!1sen!2s!4v1645000000000!5m2!1sen!2s" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, borderRadius: '1.5rem' }} 
                  allowFullScreen={true} 
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
