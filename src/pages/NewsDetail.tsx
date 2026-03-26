import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

interface NewsArticle {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  img: string;
  createdAt: string;
}

const defaultImages = [
  'https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1562157873-818bc0726f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
];

export default function NewsDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<NewsArticle | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (slug) {
      fetch(`/api/news/${slug}`)
        .then(res => {
          if (!res.ok) throw new Error('Not found');
          return res.json();
        })
        .then(data => {
          setArticle(data);
          setLoading(false);
        })
        .catch(err => {
          console.error('Failed to fetch article:', err);
          setLoading(false);
        });
    }
  }, [slug]);

  const sections = useMemo(() => {
    if (!article?.content) return [];
    
    try {
      const parsed = JSON.parse(article.content);
      if (Array.isArray(parsed)) {
        return parsed.map(section => ({
          title: section.title || '',
          contentHtml: section.content ? section.content.split('\n\n').map((p: string) => `<p>${p.replace(/\n/g, '<br/>')}</p>`).join('') : '',
          img: section.img || ''
        }));
      }
    } catch (e) {
      // Fallback to HTML parsing if not JSON
    }
    
    const parser = new DOMParser();
    const doc = parser.parseFromString(article.content, 'text/html');
    const parsedSections: { title: string; contentHtml: string; img?: string }[] = [];
    
    let currentSection: { title: string; contentHtml: string; img?: string } | null = null;
    
    Array.from(doc.body.children).forEach(child => {
      if (child.tagName.match(/^H[1-6]$/)) {
        if (currentSection && (currentSection.title || currentSection.contentHtml)) {
          parsedSections.push(currentSection);
        }
        currentSection = {
          title: child.textContent || '',
          contentHtml: ''
        };
      } else {
        if (!currentSection) {
          currentSection = {
            title: '',
            contentHtml: ''
          };
        }
        
        if (child.tagName === 'IMG') {
          if (!currentSection.img) {
            currentSection.img = (child as HTMLImageElement).src;
          } else {
            currentSection.contentHtml += child.outerHTML;
          }
        } else {
          const imgElement = child.querySelector('img');
          if (imgElement && !currentSection.img) {
            currentSection.img = imgElement.src;
            imgElement.remove();
          }
          if (child.textContent?.trim() || child.innerHTML.trim() || child.tagName === 'BR') {
             currentSection.contentHtml += child.outerHTML;
          }
        }
      }
    });
    
    if (currentSection && (currentSection.title || currentSection.contentHtml)) {
      parsedSections.push(currentSection);
    }
    
    return parsedSections;
  }, [article?.content]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-zinc-900 mb-4">Không tìm thấy bài viết</h1>
          <Link to="/tin-tuc" className="text-orange-500 hover:text-orange-600 font-medium flex items-center justify-center gap-2">
            <ArrowLeft size={20} />
            Quay lại trang tin tức
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO 
        title={article.title} 
        description={article.excerpt}
        image={article.img}
      />
      <div className="min-h-screen bg-zinc-50 pt-32 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/tin-tuc" className="inline-flex items-center gap-2 text-zinc-500 hover:text-orange-500 transition-colors mb-8 font-medium">
            <ArrowLeft size={20} />
            Tin tức
          </Link>
          
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-3xl shadow-sm overflow-hidden"
          >
            <div className="aspect-[21/9] w-full overflow-hidden">
              <img 
                src={article.img} 
                alt={article.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="p-8 md:p-12">
              <div className="text-sm text-zinc-500 mb-4">
                {new Date(article.createdAt.replace(' ', 'T')).toLocaleDateString('vi-VN')}
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-zinc-900 tracking-tight mb-12 leading-tight">
                {article.title}
              </h1>
              
              <div className="relative max-w-5xl mx-auto">
                {/* Vertical Line */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-zinc-200 -translate-x-1/2"></div>
                
                {sections.map((section, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative flex flex-col md:flex-row items-start md:items-center justify-between md:odd:flex-row-reverse group mb-16 last:mb-0"
                  >
                    {/* Content side */}
                    <div className="w-full md:w-[calc(50%-2.5rem)] pl-20 md:pl-0">
                      <div className="p-6 md:p-8 rounded-2xl bg-zinc-50 border border-zinc-100 shadow-sm hover:shadow-md transition-shadow">
                        {section.title && (
                          <h2 className="text-2xl font-bold text-zinc-900 mb-4">{section.title}</h2>
                        )}
                        <div 
                          className="prose prose-orange max-w-none text-zinc-700"
                          dangerouslySetInnerHTML={{ __html: section.contentHtml }}
                        />
                      </div>
                    </div>

                    {/* Center dot */}
                    <div className="absolute left-0 md:relative md:left-auto flex items-center justify-center w-16 h-16 rounded-full border-4 border-white bg-white shadow shrink-0 z-10">
                      <div className="w-4 h-4 rounded-full bg-orange-500"></div>
                    </div>

                    {/* Image side */}
                    <div className="w-full md:w-[calc(50%-2.5rem)] pl-20 md:pl-0 mt-6 md:mt-0">
                      <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
                        <img 
                          src={section.img || defaultImages[index % defaultImages.length]} 
                          alt={section.title || `Section ${index + 1}`} 
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </>
  );
}
