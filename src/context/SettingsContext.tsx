import React, { createContext, useContext, useState, useEffect } from 'react';

interface WorkflowStep {
  icon: string;
  title: string;
  description: string;
  color: string;
  img?: string;
}

interface Settings {
  address: string;
  phone: string;
  workingHours: string;
  workflowSteps: string; // JSON string
  categorySeo: string; // JSON string
  heroSettings: string; // JSON string
}

export const defaultSettings: Settings = {
  address: '92 Tuyên Quang, Phú Thủy, Phan Thiết, Bình Thuận',
  phone: '0988 682 850',
  workingHours: '8h30 – 20h00 tất cả các ngày trong tuần',
  heroSettings: JSON.stringify({
    badge: 'Xưởng In Áo Phan Thiết',
    title1: 'In Áo Thun Đẹp',
    title2: 'Chất Lượng Cao',
    description: 'Chuyên cung cấp và in ấn áo thun đồng phục, áo lớp, áo nhóm, áo sự kiện với công nghệ in hiện đại, lấy ngay tại Phan Thiết.',
    backgroundImage: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80'
  }),
  categorySeo: JSON.stringify({
    'polo-cong-ty': {
      title: 'Áo Polo Công Ty, Quán Ăn',
      description: 'Mang trong mình vẻ lịch lãm và chuyên nghiệp, áo polo đồng phục là sự lựa chọn hoàn hảo cho các doanh nghiệp, quán ăn, cửa hàng.',
      seoContent: `
        <h2>Tại sao nên chọn áo polo đồng phục công ty?</h2>
        <p>Áo polo đồng phục công ty không chỉ giúp xây dựng hình ảnh chuyên nghiệp, đồng bộ cho doanh nghiệp mà còn mang lại sự thoải mái cho nhân viên trong suốt quá trình làm việc. Với các chất liệu vải cao cấp, thấm hút mồ hôi tốt, áo polo là lựa chọn hàng đầu cho các quán ăn, nhà hàng, quán cafe và doanh nghiệp. Việc trang bị đồng phục áo polo giúp tăng tính nhận diện thương hiệu, tạo ấn tượng tốt với khách hàng ngay từ cái nhìn đầu tiên.</p>
        <h3>Ưu điểm khi in áo polo tại Aothunplus</h3>
        <ul>
          <li><strong>Chất liệu vải chuyên dụng:</strong> Chúng tôi sử dụng các dòng vải tối ưu nhất cho đồng phục bao gồm <strong>Thun cá sấu Thái</strong> (sang trọng, đứng form), <strong>Thun lạnh</strong> (mát mẻ, mượt mà) và <strong>Thun mè kim cương</strong> (thể thao, thoáng khí, thấm hút cực tốt).</li>
          <li><strong>Công nghệ in hiện đại, không thêu:</strong> Chuyên sâu vào công nghệ in ấn để mang lại hình ảnh sắc nét, bền màu nhất. Áp dụng các công nghệ tiên tiến như <strong>In PET kỹ thuật số</strong>, <strong>In decal</strong>, và <strong>In nhiệt</strong>, đảm bảo logo và hoạ tiết không bong tróc.</li>
          <li><strong>Thiết kế miễn phí:</strong> Đội ngũ designer chuyên nghiệp hỗ trợ lên ý tưởng, thiết kế mẫu áo và logo theo yêu cầu riêng của từng doanh nghiệp.</li>
          <li><strong>Sản xuất nhanh chóng:</strong> Xưởng in trực tiếp không qua trung gian, đáp ứng mọi số lượng từ nhỏ đến lớn với thời gian tối ưu nhất.</li>
        </ul>
        <p>Hãy liên hệ ngay với Aothunplus để nhận báo giá in áo polo đồng phục công ty, quán ăn với mức giá ưu đãi nhất thị trường.</p>
      `
    },
    'polo-3d-hawaii': {
      title: 'Áo Polo In 3D Hawaii',
      description: 'Khám phá sự mới mẻ và độc đáo với mẫu áo polo in 3D theo phong cách Hawaii – một sự kết hợp đầy màu sắc giữa phóng khoáng và hiện đại.',
      seoContent: `
        <h2>Áo Polo In 3D Hawaii - Lựa chọn hoàn hảo cho Teambuilding và Du lịch</h2>
        <p>Áo polo in 3D Hawaii mang đến làn gió mới cho trang phục tập thể với những họa tiết rực rỡ, bắt mắt, in tràn thân áo. Đây là lựa chọn tuyệt vời cho các chuyến du lịch biển, sự kiện teambuilding, hay các hoạt động dã ngoại ngoài trời của công ty và nhóm bạn.</p>
        <h3>Điểm nổi bật của áo Polo 3D Hawaii tại Aothunplus</h3>
        <ul>
          <li><strong>Công nghệ in chuyển nhiệt khổ lớn:</strong> Cho phép in tràn viền 3D toàn bộ thân áo. Hình in chìm hẳn vào sợi vải, cực kỳ sắc nét, màu sắc sống động và cam kết 100% không bao giờ phai màu hay bong tróc.</li>
          <li><strong>Chất liệu vải phù hợp in 3D:</strong> Sử dụng <strong>Thun lạnh</strong> và <strong>Thun mè kim cương</strong> để đảm bảo hình in chuyển nhiệt lên màu chuẩn xác nhất, đồng thời mang lại cảm giác mát mẻ, nhẹ nhàng khi mặc vận động ngoài trời.</li>
          <li><strong>Thiết kế độc quyền:</strong> Hỗ trợ thiết kế họa tiết Hawaii độc bản, lồng ghép logo công ty một cách tinh tế và sáng tạo.</li>
        </ul>
        <p>Biến chuyến đi của tập thể thêm phần đáng nhớ với những chiếc áo Hawaii rực rỡ từ Aothunplus!</p>
      `
    },
    'polo-3d-doanh-nghiep': {
      title: 'Áo Polo In 3D Doanh Nghiệp',
      description: 'Sự kết hợp hoàn hảo giữa form dáng polo thanh lịch và công nghệ in 3D tràn viền hiện đại, tạo nên dấu ấn thương hiệu mạnh mẽ.',
      seoContent: `
        <h2>Đột phá nhận diện thương hiệu với Áo Polo In 3D Doanh Nghiệp</h2>
        <p>Nếu những mẫu áo polo in logo nhỏ ở ngực đã trở nên quá quen thuộc, áo polo in 3D doanh nghiệp chính là giải pháp đột phá giúp thương hiệu của bạn nổi bật giữa đám đông. Bằng cách in họa tiết, mảng màu thương hiệu tràn toàn bộ thân áo, doanh nghiệp có thể truyền tải thông điệp một cách mạnh mẽ và ấn tượng nhất.</p>
        <h3>Tại sao nên chọn in 3D cho áo doanh nghiệp tại Aothunplus?</h3>
        <ul>
          <li><strong>Công nghệ in chuyển nhiệt khổ lớn đỉnh cao:</strong> Aothunplus tự hào sở hữu hệ thống máy in chuyển nhiệt khổ lớn, cho phép in tràn viền 3D sắc nét trên mọi vị trí của áo. Mực in thấm sâu vào sợi vải, không gây cộm, không bong tróc.</li>
          <li><strong>Chất liệu vải cao cấp:</strong> Khuyên dùng <strong>Thun mè kim cương</strong> hoặc <strong>Thun lạnh</strong> cho dòng áo in 3D để đảm bảo màu sắc hiển thị rực rỡ nhất, đồng thời giữ được sự thoáng mát, thoải mái cho người mặc.</li>
          <li><strong>Không giới hạn màu sắc và ý tưởng:</strong> Bạn có thể in bất kỳ hình ảnh, dải màu gradient, hay họa tiết phức tạp nào mà các phương pháp in truyền thống không làm được.</li>
        </ul>
        <p>Liên hệ Aothunplus ngay hôm nay để được tư vấn và thiết kế mẫu áo polo 3D mang đậm bản sắc doanh nghiệp của bạn.</p>
      `
    },
    'ao-thun-co-tron': {
      title: 'Áo Cổ Tròn',
      description: 'Năng động, trẻ trung và dễ phối đồ. Áo thun cổ tròn là lựa chọn quốc dân cho áo lớp, áo nhóm, sự kiện và quà tặng.',
      seoContent: `
        <h2>Áo thun cổ tròn - Sự lựa chọn năng động và đa dụng</h2>
        <p>Áo thun cổ tròn (T-shirt) luôn là item không thể thiếu trong tủ đồ của mọi người. Với thiết kế đơn giản, trẻ trung, áo cổ tròn cực kỳ phù hợp để làm áo lớp, áo nhóm, áo sự kiện, áo quà tặng quảng cáo hoặc đồng phục cho các chiến dịch marketing.</p>
        <h3>Chất lượng áo thun cổ tròn tại Aothunplus</h3>
        <ul>
          <li><strong>Chất liệu vải tối ưu:</strong> Khác với các xưởng khác, áo cổ tròn tại Aothunplus được may từ các dòng vải cao cấp như <strong>Thun cá sấu Thái</strong> (lên form cực đẹp), <strong>Thun lạnh</strong> (mát mẻ, trơn láng) và <strong>Thun mè kim cương</strong> (thấm hút mồ hôi tuyệt đối). Chúng tôi không sử dụng cotton 100% để đảm bảo áo không bị nhăn, xù lông và giữ form lâu dài.</li>
          <li><strong>Đa dạng công nghệ in:</strong> Tùy thuộc vào hình in và chất liệu vải, chúng tôi sẽ tư vấn áp dụng công nghệ <strong>In PET kỹ thuật số</strong> (cho hình nhiều màu, chi tiết nhỏ), <strong>In decal</strong> (cho chữ, số, logo đơn sắc nổi bật), hoặc <strong>In nhiệt</strong>.</li>
          <li><strong>Form dáng chuẩn:</strong> Form áo suông rộng rãi (unisex), phù hợp cho cả nam và nữ, nhiều size lựa chọn từ trẻ em đến người lớn ngoại cỡ.</li>
        </ul>
        <p>Đặt in áo thun cổ tròn tại Aothunplus để trải nghiệm chất lượng dịch vụ chuyên nghiệp và sản phẩm hoàn hảo nhất.</p>
      `
    },
    'ao-lop-nhom': {
      title: 'Áo Lớp, Áo Nhóm',
      description: 'Lưu giữ những kỷ niệm thanh xuân rực rỡ với những mẫu áo lớp, áo nhóm thiết kế độc quyền, đậm chất riêng.',
      seoContent: `
        <h2>Áo Lớp, Áo Nhóm - Thể hiện cá tính, gắn kết tập thể</h2>
        <p>Thời học sinh, sinh viên hay những chuyến đi chơi cùng hội bạn thân sẽ thiếu đi sự trọn vẹn nếu không có những chiếc áo lớp, áo nhóm đồng điệu. Một chiếc áo nhóm đẹp không chỉ là trang phục mà còn là kỷ vật lưu giữ những khoảnh khắc thanh xuân tươi đẹp nhất.</p>
        <h3>Lý do các bạn trẻ luôn chọn Aothunplus làm áo lớp, áo nhóm</h3>
        <ul>
          <li><strong>Thiết kế "Trendy" và Độc quyền:</strong> Đội ngũ designer trẻ trung của Aothunplus luôn cập nhật những xu hướng thiết kế mới nhất (Oversize, Streetwear, Typography, Y2K...) để tạo ra những mẫu áo "chất lừ", không đụng hàng.</li>
          <li><strong>Công nghệ in hiện đại, bền bỉ:</strong> Sử dụng công nghệ <strong>In PET kỹ thuật số</strong> tiên tiến nhất hiện nay, cho phép in mọi hình ảnh phức tạp, màu sắc rực rỡ lên áo mà không lo bong tróc hay phai màu sau nhiều lần giặt. Ngoài ra còn có <strong>In chuyển nhiệt khổ lớn</strong> cho các mẫu áo 3D Galaxy, Tie-dye.</li>
          <li><strong>Chất liệu vải mát mẻ, năng động:</strong> Ưu tiên sử dụng <strong>Thun lạnh</strong> và <strong>Thun mè kim cương</strong> giúp các bạn thoải mái vận động, vui chơi đổ mồ hôi mà không lo bí bách. <strong>Thun cá sấu Thái</strong> cũng là lựa chọn tuyệt vời cho các lớp thích sự đứng đắn, thanh lịch.</li>
          <li><strong>Giá cả học sinh - sinh viên:</strong> Xưởng in trực tiếp với mức giá cực kỳ ưu đãi cho các bạn học sinh, sinh viên, kèm theo nhiều quà tặng hấp dẫn cho người đại diện đặt hàng.</li>
        </ul>
        <p>Nhanh tay gửi ý tưởng của lớp bạn cho Aothunplus để chúng tôi biến nó thành chiếc áo siêu phẩm nhé!</p>
      `
    },
    'in-ao-khach-mang-den': {
      title: 'Nhận In Áo Khách Mang Đến',
      description: 'Dịch vụ in gia công lên áo có sẵn của khách hàng. Chỉ từ 1 áo cũng nhận in, áp dụng mọi công nghệ in hiện đại.',
      seoContent: `
        <h2>Dịch vụ in áo khách mang đến - Nhanh chóng, chất lượng, chỉ từ 1 áo</h2>
        <p>Bạn đã có sẵn áo trơn và chỉ muốn in thêm logo, hình ảnh, hoặc slogan theo ý thích? Aothunplus cung cấp dịch vụ <strong>nhận in áo khách mang đến</strong> chuyên nghiệp, đáp ứng mọi nhu cầu cá nhân hóa trang phục của bạn.</p>
        <h3>Ưu điểm của dịch vụ in gia công tại Aothunplus</h3>
        <ul>
          <li><strong>Không giới hạn số lượng:</strong> Dù bạn chỉ có 1 chiếc áo cần in để mặc đi chơi, hay hàng trăm chiếc áo cần in logo cho sự kiện, chúng tôi đều sẵn sàng phục vụ với sự tận tâm cao nhất.</li>
          <li><strong>In được trên mọi loại vải:</strong> Chúng tôi nhận in trên mọi chất liệu vải (thun cá sấu, thun lạnh, thun mè, cotton, kaki, nỉ...). Tùy vào đặc tính của vải, kỹ thuật viên sẽ tư vấn công nghệ in phù hợp nhất (In PET, in decal, in nhiệt) để đảm bảo hình in bám chắc, không bong tróc.</li>
          <li><strong>Chỉ in, không thêu:</strong> Để đảm bảo thời gian nhanh chóng và chi phí tối ưu, chúng tôi tập trung chuyên sâu vào các công nghệ in ấn hiện đại, không nhận thêu vi tính.</li>
          <li><strong>Hỗ trợ chỉnh sửa file in:</strong> Nếu bạn chỉ có hình ảnh chất lượng thấp, đội ngũ thiết kế của chúng tôi sẽ hỗ trợ vẽ lại (re-draw) hoặc chỉnh sửa file in sắc nét trước khi tiến hành in ấn.</li>
        </ul>
        <p>Mang ngay chiếc áo yêu thích của bạn đến Aothunplus để chúng tôi khoác lên nó một diện mạo hoàn toàn mới!</p>
      `
    }
  }),
  workflowSteps: JSON.stringify([
    {
      icon: 'Users',
      title: "1. LIÊN HỆ & TƯ VẤN CHUYÊN SÂU",
      description: "Khách hàng liên hệ qua Hotline/Zalo. Chuyên viên tư vấn của Aothunplus sẽ tiếp nhận yêu cầu, phân tích nhu cầu sử dụng để tư vấn chính xác chất liệu vải (Cá sấu Thái, Thun lạnh, Thun mè...) và công nghệ in phù hợp nhất, kèm báo giá tối ưu.",
      color: 'bg-blue-500',
      img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: 'Palette',
      title: "2. THIẾT KẾ ĐỘC QUYỀN 3D",
      description: "Dựa trên ý tưởng và bộ nhận diện thương hiệu của khách hàng, đội ngũ Designer chuyên nghiệp sẽ phác thảo thiết kế 3D trực quan. Chúng tôi hỗ trợ chỉnh sửa thiết kế không giới hạn số lần cho đến khi khách hàng hoàn toàn ưng ý.",
      color: 'bg-orange-500',
      img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: 'Shirt',
      title: "3. CHỐT MẪU & KÝ HỢP ĐỒNG",
      description: "Sau khi chốt thiết kế cuối cùng và bảng size chi tiết, hai bên tiến hành ký kết hợp đồng để đảm bảo quyền lợi. Khách hàng tạm ứng 50% giá trị đơn hàng để xưởng chính thức đưa vào lệnh sản xuất.",
      color: 'bg-emerald-500',
      img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    },
    {
      icon: 'Truck',
      title: "4. SẢN XUẤT & KIỂM ĐỊNH (KCS)",
      description: "Đơn hàng được đưa vào dây chuyền khép kín: Cắt vải -> In ấn công nghệ cao -> May ráp -> Kiểm định chất lượng (KCS) nghiêm ngặt. Sản phẩm hoàn thiện được đóng gói cẩn thận và giao tận tay khách hàng đúng tiến độ cam kết.",
      color: 'bg-rose-500',
      img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
    }
  ]),
};

const SettingsContext = createContext<Settings>(defaultSettings);

export const useSettings = () => useContext(SettingsContext);

export const SettingsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);

  useEffect(() => {
    fetch('/api/settings')
      .then(res => res.json())
      .then((data: any) => {
        if (data && Object.keys(data).length > 0) {
          setSettings(prev => ({ ...prev, ...data }));
        }
      })
      .catch(err => console.error('Failed to fetch settings:', err));
  }, []);

  return (
    <SettingsContext.Provider value={settings}>
      {children}
    </SettingsContext.Provider>
  );
};
