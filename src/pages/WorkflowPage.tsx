import { useMemo } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export default function WorkflowPage() {
  const settings = useSettings();
  
  const steps = useMemo(() => {
    try {
      return JSON.parse(settings.workflowSteps || '[]');
    } catch (e) {
      return [];
    }
  }, [settings.workflowSteps]);

  return (
    <div className="pt-32 pb-16 min-h-screen bg-zinc-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-3xl shadow-sm border border-zinc-100 p-8 md:p-12"
        >
          <div className="text-center mb-16">
            <h1 className="text-4xl font-extrabold text-zinc-900 tracking-tight mb-4">
              Quy Trình Làm Việc
            </h1>
            <p className="text-xl text-orange-500 font-medium max-w-2xl mx-auto">
              🌟 Chia Sẻ Quy Trình Làm Việc Tại Aothunplus – Nơi Tạo Nên Phong Cách Riêng
            </p>
            <p className="mt-4 text-zinc-600 max-w-3xl mx-auto">
              Chào mừng đến với Aothunplus, thiên đường của những chiếc áo thun in độc đáo và chất lượng cao! 🎨✨ Hãy cùng nhau khám phá quy trình tạo nên những kiệt tác thời trang của bạn. 👕🌈
            </p>
          </div>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-8 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-200 before:to-transparent">
            {steps.map((step: any, index: number) => {
              const Icon = (Icons as any)[step.icon] || Icons.CheckCircle;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex flex-col md:flex-row items-start md:items-center justify-between md:odd:flex-row-reverse group is-active"
                >
                  <div className="w-full md:w-[calc(50%-2.5rem)] pl-20 md:pl-0">
                    <div className="p-6 rounded-2xl bg-zinc-50 border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
                      <h3 className="font-bold text-xl text-zinc-900 mb-2">{step.title}</h3>
                      <p className="text-zinc-600 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-0 md:relative md:left-auto flex items-center justify-center w-16 h-16 rounded-full border-4 border-white bg-white shadow shrink-0 z-10">
                    <div className={`w-12 h-12 rounded-full ${step.color} flex items-center justify-center text-white`}>
                      <Icon size={24} />
                    </div>
                  </div>
                  <div className="w-full md:w-[calc(50%-2.5rem)] mt-6 md:mt-0 pl-20 md:pl-0 md:px-6">
                    {step.img && (
                      <img src={step.img} alt={step.title} className="w-full h-48 md:h-64 object-cover rounded-2xl shadow-sm" referrerPolicy="no-referrer" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-20 bg-orange-50 rounded-2xl p-8 border border-orange-100 text-center">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-orange-500">
                <Icons.Clock size={32} />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-zinc-900 mb-4">Thời Gian Hoàn Thiện</h3>
            <p className="text-lg text-zinc-700 max-w-2xl mx-auto mb-6">
              Chúng tôi cam kết hoàn thành mỗi đơn hàng trong khoảng <strong>5-7 ngày</strong>, như đã thông báo trước đó. Điều này đảm bảo rằng bạn sẽ nhận được sản phẩm của mình một cách nhanh chóng, mà không làm giảm đi chất lượng.
            </p>
            <p className="text-zinc-600 italic">
              🛍️ Chúng Tôi Tin Rằng: Mỗi chiếc áo không chỉ là sản phẩm, mà còn là một câu chuyện được thể hiện qua sự tận tâm và kỹ thuật của chúng tôi tại Aothunplus. Hãy để chúng tôi tạo nên phong cách riêng của bạn!
            </p>
          </div>

          <div className="mt-12 text-center">
            <h3 className="text-xl font-bold text-zinc-900 mb-6">💬 Thông Tin Liên Hệ:</h3>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
              <div className="flex items-center gap-2 text-zinc-600">
                <Icons.MapPin className="text-orange-500" size={20} />
                <span>{settings.address}</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-600">
                <Icons.Phone className="text-orange-500" size={20} />
                <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="hover:text-orange-500 transition-colors">{settings.phone}</a>
              </div>
              <div className="flex items-center gap-2 text-zinc-600">
                <Icons.MessageCircle className="text-orange-500" size={20} />
                <a href={`https://zalo.me/${settings.phone.replace(/\s+/g, '')}`} target="_blank" rel="noreferrer" className="hover:text-orange-500 transition-colors">Zalo: {settings.phone}</a>
              </div>
            </div>
            <p className="mt-8 text-orange-500 font-bold text-lg">
              Cảm ơn bạn đã tin tưởng và chọn Aothunplus! 🌈💖
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
