import { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';
import { useSettings } from '../context/SettingsContext';
import { CATEGORIES } from '../constants';

interface Product {
  id: number;
  title: string;
  desc: string;
  img: string;
  category: string;
}

export default function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const settings = useSettings();
  
  const categoriesData = useMemo(() => {
    try {
      return JSON.parse(settings.categorySeo || '{}');
    } catch (e) {
      return {};
    }
  }, [settings.categorySeo]);

  const defaultCategory = CATEGORIES.find(c => c.id === categoryId);
  const category = (categoryId && defaultCategory) ? {
    title: categoriesData[categoryId]?.title || defaultCategory.name,
    description: categoriesData[categoryId]?.description || '',
    seoContent: categoriesData[categoryId]?.seoContent || ''
  } : null;

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (categoryId) {
      setLoading(true);
      fetch(`/api/products?category=${categoryId}`)
        .then(res => res.json())
        .then(data => {
          setProducts(data);
          setLoading(false);
        })
        .catch(err => {
          console.error('Failed to fetch products:', err);
          setLoading(false);
        });
    }
  }, [categoryId]);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-zinc-900 mb-4">Không tìm thấy danh mục</h1>
          <Link to="/" className="text-orange-500 hover:text-orange-600 font-medium flex items-center justify-center gap-2">
            <ArrowLeft size={20} />
            Quay lại trang chủ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={`${category.title} | Xưởng In Áo Đồng Phục`} 
        description={category.description}
        keywords={`${category.title.toLowerCase()}, in áo thun, xưởng in áo, áo đồng phục`}
      />
      <div className="min-h-screen bg-zinc-50 pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <Link to="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-orange-500 transition-colors mb-6 font-medium">
              <ArrowLeft size={20} />
              Trang chủ
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl md:text-5xl font-extrabold text-zinc-900 tracking-tight mb-4">
                {category.title}
              </h1>
              <p className="text-lg text-zinc-600 max-w-3xl">
                {category.description}
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {loading ? (
              <div className="col-span-full flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
              </div>
            ) : products.length > 0 ? (
              products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 bg-white"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-50 flex items-center justify-center p-6">
                    <img
                      src={product.img}
                      alt={product.title}
                      className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700 drop-shadow-md"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold text-zinc-900 mb-2 group-hover:text-orange-500 transition-colors">
                      {product.title}
                    </h4>
                    <p className="text-zinc-600 text-sm">
                      {product.desc}
                    </p>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12 text-zinc-500">
                Chưa có sản phẩm nào trong danh mục này.
              </div>
            )}
          </div>

          {category.seoContent && (
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-10 rounded-3xl shadow-sm text-zinc-700"
            >
              {(() => {
                try {
                  const sections = JSON.parse(category.seoContent);
                  if (Array.isArray(sections)) {
                    return (
                      <div className="space-y-12">
                        {sections.map((section, index) => (
                          <div key={index} className={`flex flex-col gap-8 ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center`}>
                            <div className="flex-1 space-y-4">
                              {section.title && <h3 className="text-2xl font-bold text-zinc-900">{section.title}</h3>}
                              {section.content && <p className="text-lg text-zinc-600 leading-relaxed whitespace-pre-wrap">{section.content}</p>}
                            </div>
                            {section.img && (
                              <div className="flex-1 w-full">
                                <img src={section.img} alt={section.title || 'Category image'} className="w-full h-auto rounded-2xl shadow-md object-cover" referrerPolicy="no-referrer" />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    );
                  }
                } catch (e) {
                  // Fallback to raw HTML
                }
                return (
                  <div 
                    className="prose prose-orange max-w-none"
                    dangerouslySetInnerHTML={{ __html: category.seoContent }}
                  />
                );
              })()}
            </motion.div>
          )}
        </div>
      </div>
    </>
  );
}
