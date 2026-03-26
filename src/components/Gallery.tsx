import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface Product {
  id: number;
  title: string;
  desc: string;
  img: string;
  category: string;
}

const categoriesData: Record<string, string> = {
  'polo-cong-ty': 'Áo Polo Công Ty, Quán Ăn',
  'polo-3d-hawaii': 'Áo Polo In 3D Hawaii',
  'polo-3d-doanh-nghiep': 'Áo Polo In 3D Doanh Nghiệp',
  'ao-thun-co-tron': 'Áo Thun Cổ Tròn In Lấy Ngay',
  'ao-lop-nhom': 'Áo Lớp, Nhóm, Teambuilding',
  'in-ao-khach-mang-den': 'Nhận In Áo Khách Mang Đến'
};

export default function Gallery() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products?isFeatured=true');
        const data = await res.json();
        // Show up to 18 products on the homepage
        setProducts(data.slice(0, 18));
      } catch (error) {
        console.error('Failed to fetch products:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-orange-500 uppercase mb-3">
            Sản Phẩm Nổi Bật
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-zinc-900 tracking-tight">
            Dự Án Đã Thực Hiện
          </h3>
          <p className="mt-4 text-lg text-zinc-600">
            Khám phá những mẫu áo thun đồng phục, áo lớp, áo nhóm được thiết kế và in ấn bởi Aothunplus.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12 text-zinc-500">Đang tải sản phẩm...</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 bg-zinc-100"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-white flex items-center justify-center p-6">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-700 drop-shadow-md"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/90 via-zinc-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-orange-400 text-sm font-bold tracking-wider uppercase mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    {categoriesData[product.category] || product.category}
                  </span>
                  <h4 className="text-2xl font-bold text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                    {product.title}
                  </h4>
                  <p className="text-zinc-300 text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100">
                    {product.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
        
        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-8 py-4 bg-zinc-900 hover:bg-orange-500 text-white rounded-full font-bold text-lg transition-colors shadow-lg"
          >
            Đặt In Ngay
          </a>
        </div>
      </div>
    </section>
  );
}
