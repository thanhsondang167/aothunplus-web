import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';
import SEO from '../components/SEO';

export default function Home() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <>
      <SEO 
        title="Xưởng In Áo Thun Đồng Phục, Áo Lớp, Áo Công Ty Giá Rẻ" 
        description="Aothunplus chuyên cung cấp dịch vụ in áo thun đồng phục công ty, áo lớp, áo nhóm, áo polo in 3D lấy ngay. Chất lượng cao, giá xưởng, thiết kế miễn phí."
        keywords="in áo thun, xưởng in áo thun, áo đồng phục công ty, áo lớp đẹp, áo polo in 3D, in áo lấy ngay, áo thun đồng phục"
      />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Testimonials />
        <Contact />
      </main>
    </>
  );
}
