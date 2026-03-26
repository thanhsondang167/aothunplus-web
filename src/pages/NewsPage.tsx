import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  img: string;
  createdAt: string;
}

export default function NewsPage() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    fetch('/api/news')
      .then(res => res.json())
      .then(data => {
        setNews(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch news:', err);
        setLoading(false);
      });
  }, []);

  return (
    <>
      <SEO 
        title="Tin tức & Kinh nghiệm in áo thun đồng phục" 
        description="Cập nhật những tin tức mới nhất, kinh nghiệm chọn vải, thiết kế và in ấn áo thun đồng phục công ty, áo lớp, áo nhóm từ Aothunplus."
        keywords="tin tức áo thun, kinh nghiệm in áo, xưởng in áo thun, áo đồng phục"
      />
      <div className="min-h-screen bg-zinc-50 pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight mb-4">
              Tin Tức & Kinh Nghiệm
            </h1>
            <p className="text-lg text-zinc-600">
              Chia sẻ những kiến thức hữu ích về thiết kế, chất liệu và xu hướng áo thun đồng phục mới nhất.
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            </div>
          ) : news.length === 0 ? (
            <div className="text-center py-12 text-zinc-500">
              Chưa có bài viết nào.
            </div>
          ) : (
            <div className="space-y-16 relative before:absolute before:inset-0 before:ml-8 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-200 before:to-transparent">
              {news.map((article, index) => (
                <motion.div
                  key={article.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="relative flex flex-col md:flex-row items-start md:items-center justify-between md:odd:flex-row-reverse group"
                >
                  {/* Content side */}
                  <div className="w-full md:w-[calc(50%-2.5rem)] pl-20 md:pl-0">
                    <div className="p-6 md:p-8 rounded-3xl bg-white border border-zinc-100 shadow-sm hover:shadow-xl transition-shadow duration-300">
                      <div className="text-sm text-orange-500 font-medium mb-3">
                        {new Date(article.createdAt.replace(' ', 'T')).toLocaleDateString('vi-VN')}
                      </div>
                      <Link to={`/tin-tuc/${article.slug}`}>
                        <h2 className="text-2xl font-bold text-zinc-900 mb-4 hover:text-orange-500 transition-colors">
                          {article.title}
                        </h2>
                      </Link>
                      <p className="text-zinc-600 leading-relaxed mb-6">
                        {article.excerpt}
                      </p>
                      <Link 
                        to={`/tin-tuc/${article.slug}`}
                        className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-orange-500 hover:bg-orange-600 transition-colors"
                      >
                        Đọc tiếp
                      </Link>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="absolute left-0 md:relative md:left-auto flex items-center justify-center w-16 h-16 rounded-full border-4 border-white bg-white shadow shrink-0 z-10">
                    <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                  </div>

                  {/* Image side */}
                  <div className="w-full md:w-[calc(50%-2.5rem)] mt-6 md:mt-0 pl-20 md:pl-0 md:px-6">
                    <Link to={`/tin-tuc/${article.slug}`} className="block aspect-[16/9] md:aspect-[4/3] overflow-hidden rounded-3xl shadow-sm hover:shadow-md transition-shadow">
                      <img 
                        src={article.img} 
                        alt={article.title} 
                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
