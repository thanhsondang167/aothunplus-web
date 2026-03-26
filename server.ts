import express from 'express';
import { createServer as createViteServer } from 'vite';
import cors from 'cors';
import multer from 'multer';
import { Readable } from 'stream';
import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// --- Database Setup ---
const dbDir = path.join(__dirname, 'data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir);
}

let db: Database.Database;
try {
  db = new Database(path.join(dbDir, 'products.db'));
  db.pragma('journal_mode = WAL');
  // Test if it's readable
  db.prepare('SELECT 1').get();
} catch (error) {
  console.error('Database is corrupted or failed to open, creating a new one...', error);
  const corruptedPath = path.join(dbDir, `products_corrupted_${Date.now()}.db`);
  if (fs.existsSync(path.join(dbDir, 'products.db'))) {
    fs.renameSync(path.join(dbDir, 'products.db'), corruptedPath);
  }
  db = new Database(path.join(dbDir, 'products.db'));
  db.pragma('journal_mode = WAL');
}

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    desc TEXT NOT NULL,
    img TEXT NOT NULL,
    category TEXT NOT NULL,
    isFeatured BOOLEAN DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS news (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    img TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed initial settings if empty
const settingsCount = db.prepare('SELECT COUNT(*) as count FROM settings').get() as { count: number };
if (settingsCount.count === 0) {
  const initialSettings = [
    { key: 'address', value: '92 Tuyên Quang, Phú Thủy, Phan Thiết, Bình Thuận' },
    { key: 'phone', value: '0988 682 850' },
    { key: 'workingHours', value: '8h30 – 20h00 tất cả các ngày trong tuần' },
    { key: 'categorySeo', value: JSON.stringify({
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
    }) },
    { key: 'workflowSteps', value: JSON.stringify([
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
    ])}
  ];
  const insertSetting = db.prepare('INSERT INTO settings (key, value) VALUES (@key, @value)');
  const insertManySettings = db.transaction((settings) => {
    for (const s of settings) insertSetting.run(s);
  });
  insertManySettings(initialSettings);
}

// Seed initial data if empty
const count = db.prepare('SELECT COUNT(*) as count FROM products').get() as { count: number };
if (count.count === 0) {
  const initialProducts = [
    { title: 'Trung tâm anh ngữ ETOP', desc: 'Áo polo màu vàng cúc, cổ màu thiên thanh', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'polo-cong-ty' },
    { title: 'Trà sữa 157', desc: 'Áo polo màu cà phê, cổ màu nâu', img: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'polo-cong-ty' },
    { title: 'Áo Polo Hawaii', desc: 'Mẫu trái cây vàng', img: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'polo-3d-hawaii' },
    { title: 'Áo Lớp A27', desc: 'Kèm chữ ký cả lớp', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'ao-lop-nhom' },
    { title: 'Team Mãi Đỉnh', desc: 'Áo nhóm teambuilding', img: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'ao-lop-nhom' },
    { title: 'CP Studio', desc: 'Áo polo màu đen cổ đen', img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'polo-cong-ty' },
    { title: 'Áo Du Lịch', desc: 'LET’S GO TRAVEL', img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'ao-thun-co-tron' },
    { title: 'Áo Gia Đình', desc: 'CHÚNG TA LÀ MỘT GIA ĐÌNH', img: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'ao-thun-co-tron' },
    { title: 'Áo Cặp Đôi', desc: 'ĐI ĐÂU CŨNG ĐƯỢC – ĐI CÙNG NHAU LÀ ĐƯỢC', img: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', category: 'ao-thun-co-tron' },
  ];
  
  const insert = db.prepare('INSERT INTO products (title, desc, img, category, isFeatured) VALUES (@title, @desc, @img, @category, 1)');
  const insertMany = db.transaction((products) => {
    for (const p of products) insert.run(p);
  });
  insertMany(initialProducts);
}

// Seed initial news if empty
const newsCount = db.prepare('SELECT COUNT(*) as count FROM news').get() as { count: number };
if (newsCount.count === 0) {
  const initialNews = [
    {
      title: 'Kinh nghiệm chọn vải may áo thun đồng phục công ty',
      slug: 'kinh-nghiem-chon-vai-may-ao-thun-dong-phuc-cong-ty',
      excerpt: 'Lựa chọn chất liệu vải phù hợp là yếu tố quan trọng nhất để có được chiếc áo đồng phục đẹp, bền và thoải mái.',
      content: JSON.stringify([
        {
          title: "1. Tại sao việc chọn vải lại quan trọng đến vậy?",
          content: "Áo đồng phục không chỉ là trang phục mặc đi làm mỗi ngày mà còn là bộ mặt của công ty. Một chiếc áo với chất liệu tốt sẽ giúp nhân viên cảm thấy thoải mái, tự tin giao tiếp với khách hàng, đồng thời tăng độ bền của áo, tiết kiệm chi phí cho doanh nghiệp.\n\nNgược lại, nếu chọn sai chất liệu, áo có thể bị xù lông, phai màu nhanh chóng, hoặc gây bí bách, khó chịu cho người mặc trong những ngày thời tiết oi bức.",
          img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "2. Các loại vải phổ biến nhất hiện nay",
          content: "2.1. Vải Cá Sấu Cotton 100% (Lacoste Cotton)\nĐây là dòng vải cao cấp nhất trong phân khúc áo thun cổ trụ (áo polo). Vải được dệt từ 100% sợi bông tự nhiên, mang lại những ưu điểm vượt trội:\n- Ưu điểm: Thấm hút mồ hôi cực tốt, mềm mại, an toàn cho da, mang lại cảm giác sang trọng và đẳng cấp.\n- Nhược điểm: Giá thành cao, dễ bị nhăn nếu không giặt ủi đúng cách, có thể co rút nhẹ sau lần giặt đầu tiên.\n- Phù hợp cho: Nhân viên văn phòng, cấp quản lý, áo quà tặng đối tác cao cấp.\n\n2.2. Vải Cá Sấu Poly (Lacoste Poly)\nĐược dệt từ sợi tổng hợp Polyester, đây là loại vải được các quán ăn, nhà hàng và doanh nghiệp ưa chuộng nhất hiện nay nhờ tính thực dụng cao.\n- Ưu điểm: Bề mặt vải trơn láng, không xù lông, không nhăn, giữ form áo cực chuẩn, giá thành hợp lý và độ bền màu rất cao.\n- Nhược điểm: Khả năng thấm hút mồ hôi kém hơn so với cotton 100%.\n- Phù hợp cho: Nhân viên phục vụ nhà hàng, quán cafe, nhân viên giao hàng, sự kiện ngoài trời ngắn ngày.\n\n2.3. Vải Thun Lạnh (Cold Spandex)\nĐúng như tên gọi, vải thun lạnh mang lại cảm giác mát mẻ ngay khi chạm vào. Bề mặt vải láng mịn, trơn bóng.\n- Ưu điểm: Siêu nhẹ, siêu mát, giặt mau khô, không bao giờ bị nhăn hay xù lông. Đặc biệt phù hợp để in chuyển nhiệt 3D.\n- Nhược điểm: Độ co giãn không bằng vải cá sấu, form áo rũ, không đứng dáng bằng áo polo.\n- Phù hợp cho: Áo thun cổ tròn, áo teambuilding, áo thể thao, áo sự kiện.",
          img: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "3. Lời khuyên từ chuyên gia Aothunplus",
          content: "Để chọn được loại vải ưng ý nhất, bạn cần xác định rõ môi trường làm việc và ngân sách của doanh nghiệp:\n\nNếu nhân viên của bạn chủ yếu làm việc trong văn phòng máy lạnh, hãy ưu tiên Cá sấu Cotton 65/35 hoặc Cotton 100% để đảm bảo sự thoải mái và sang trọng.\n\nNếu nhân viên thường xuyên phải di chuyển ngoài trời hoặc làm việc trong môi trường F&B (nhà hàng, quán ăn), Cá sấu Poly hoặc Thun lạnh sẽ là lựa chọn tối ưu nhất về độ bền và tính thẩm mỹ lâu dài.\n\nĐừng ngần ngại liên hệ với đội ngũ tư vấn của Aothunplus để được sờ tận tay, xem tận mắt các mẫu vải thực tế trước khi ra quyết định nhé!",
          img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
      ]),
      img: 'https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    },
    {
      title: 'Xu hướng thiết kế áo lớp hot nhất năm nay',
      slug: 'xu-huong-thiet-ke-ao-lop-hot-nhat-nam-nay',
      excerpt: 'Cùng khám phá những mẫu áo lớp đang làm mưa làm gió trong cộng đồng học sinh, sinh viên hiện nay.',
      content: JSON.stringify([
        {
          title: "1. Sự lên ngôi của phong cách Oversize và Streetwear",
          content: "Đã qua rồi cái thời áo lớp phải vừa vặn, ôm sát cơ thể. Năm nay, xu hướng áo lớp form rộng (Oversize) mang đậm hơi thở đường phố (Streetwear) đang chiếm lĩnh hoàn toàn thị hiếu của các bạn học sinh, sinh viên Gen Z.\n\nÁo oversize không chỉ giúp che khuyết điểm cơ thể hoàn hảo mà còn mang lại sự thoải mái tuyệt đối trong mọi hoạt động học tập, vui chơi. Kết hợp cùng những câu slogan cực chất, áo lớp oversize thể hiện rõ cá tính mạnh mẽ và sự phá cách của tập thể.",
          img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "2. Áo lớp phản quang - Tỏa sáng trong đêm",
          content: "Nếu bạn muốn lớp mình luôn là tâm điểm của sự chú ý, đặc biệt là trong các buổi cắm trại, hội diễn văn nghệ buổi tối, thì áo lớp phản quang chính là chân ái.\n\nCông nghệ in phản quang sử dụng loại mực đặc biệt, có khả năng phát sáng rực rỡ khi có ánh sáng chiếu vào (như đèn flash điện thoại, đèn sân khấu).\n\nHình in thường là những nét vẽ typography đơn giản nhưng sắc nét, kết hợp trên nền áo tối màu (đen, xanh đen) để tạo hiệu ứng thị giác mạnh nhất.",
          img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "3. Áo lớp Tie-dye - Bản giao hưởng của màu sắc",
          content: "Tie-dye (nhuộm loang màu) không phải là xu hướng mới, nhưng nó chưa bao giờ có dấu hiệu hạ nhiệt. Mỗi chiếc áo Tie-dye là một tác phẩm nghệ thuật độc bản, không có chiếc nào giống chiếc nào 100%.\n\nSự pha trộn màu sắc ngẫu hứng, phá vỡ mọi quy tắc phối màu truyền thống giúp chiếc áo lớp trở nên vô cùng nổi bật, trẻ trung và tràn đầy năng lượng. Đây là lựa chọn số 1 cho các chuyến đi biển, dã ngoại mùa hè.",
          img: "https://images.unsplash.com/photo-1626785774573-4b799315345d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "4. Áo lớp in 3D toàn thân - Sáng tạo không giới hạn",
          content: "Với sự phát triển của công nghệ in chuyển nhiệt, giới hạn về thiết kế áo lớp đã bị phá vỡ. Áo lớp in 3D cho phép in tràn viền toàn bộ thân áo với những hình ảnh chân thực, sống động như một bức tranh.\n\nTừ họa tiết dải ngân hà (Galaxy), phong cảnh thiên nhiên, cho đến những nhân vật hoạt hình, game yêu thích... tất cả đều có thể được tái hiện sắc nét trên chiếc áo lớp của bạn.",
          img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
          title: "5. Kết luận",
          content: "Một chiếc áo lớp đẹp không chỉ nằm ở thiết kế bắt mắt mà còn phải thể hiện được \"chất\" riêng của tập thể. Tại Aothunplus, chúng tôi có đội ngũ Designer trẻ trung, luôn sẵn sàng lắng nghe và biến mọi ý tưởng điên rồ nhất của các bạn thành hiện thực.\n\nHãy inbox ngay cho Aothunplus để nhận trọn bộ sưu tập mẫu áo lớp hot nhất năm nay nhé!",
          img: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
      ]),
      img: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
    }
  ];
  const insertNews = db.prepare('INSERT INTO news (title, slug, excerpt, content, img) VALUES (@title, @slug, @excerpt, @content, @img)');
  const insertManyNews = db.transaction((news) => {
    for (const n of news) insertNews.run(n);
  });
  insertManyNews(initialNews);
}

// --- Upload Setup ---
const upload = multer({ storage: multer.memoryStorage() });

// --- API Routes ---

// Get settings
app.get('/api/settings', (req, res) => {
  const settings = db.prepare('SELECT * FROM settings').all() as { key: string, value: string }[];
  const settingsObj = settings.reduce((acc, curr) => {
    acc[curr.key] = curr.value;
    return acc;
  }, {} as Record<string, string>);
  res.json(settingsObj);
});

// Update settings
app.put('/api/settings', (req, res) => {
  const settings = req.body;
  const update = db.prepare('UPDATE settings SET value = ? WHERE key = ?');
  const insert = db.prepare('INSERT INTO settings (key, value) VALUES (?, ?)');
  
  db.transaction(() => {
    for (const [key, value] of Object.entries(settings)) {
      const result = update.run(value, key);
      if (result.changes === 0) {
        insert.run(key, value);
      }
    }
  })();
  
  res.json({ success: true });
});

// Get all products
app.get('/api/products', (req, res) => {
  const category = req.query.category;
  const isFeatured = req.query.isFeatured;
  let products;
  if (category) {
    products = db.prepare('SELECT * FROM products WHERE category = ? ORDER BY id DESC').all(category);
  } else if (isFeatured === 'true') {
    products = db.prepare('SELECT * FROM products WHERE isFeatured = 1 ORDER BY id DESC').all();
  } else {
    products = db.prepare('SELECT * FROM products ORDER BY id DESC').all();
  }
  res.json(products);
});

// Create product
app.post('/api/products', (req, res) => {
  const { title, desc, img, category, isFeatured } = req.body;
  if (!title || !desc || !img || !category) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  const result = db.prepare('INSERT INTO products (title, desc, img, category, isFeatured) VALUES (?, ?, ?, ?, ?)').run(title, desc, img, category, isFeatured ? 1 : 0);
  res.json({ id: result.lastInsertRowid, title, desc, img, category, isFeatured });
});

// Update product
app.put('/api/products/:id', (req, res) => {
  const { title, desc, img, category, isFeatured } = req.body;
  const { id } = req.params;
  db.prepare('UPDATE products SET title = ?, desc = ?, img = ?, category = ?, isFeatured = ? WHERE id = ?').run(title, desc, img, category, isFeatured ? 1 : 0, id);
  res.json({ success: true });
});

// Delete product
app.delete('/api/products/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM products WHERE id = ?').run(id);
  res.json({ success: true });
});

// --- News Routes ---

// Get all news
app.get('/api/news', (req, res) => {
  const news = db.prepare('SELECT * FROM news ORDER BY createdAt DESC').all();
  res.json(news);
});

// Get single news by slug
app.get('/api/news/:slug', (req, res) => {
  const { slug } = req.params;
  const article = db.prepare('SELECT * FROM news WHERE slug = ?').get(slug);
  if (!article) {
    return res.status(404).json({ error: 'News not found' });
  }
  res.json(article);
});

// Create news
app.post('/api/news', (req, res) => {
  const { title, slug, excerpt, content, img } = req.body;
  if (!title || !slug || !excerpt || !content || !img) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    const result = db.prepare('INSERT INTO news (title, slug, excerpt, content, img) VALUES (?, ?, ?, ?, ?)').run(title, slug, excerpt, content, img);
    res.json({ id: result.lastInsertRowid, title, slug, excerpt, content, img });
  } catch (err: any) {
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    res.status(500).json({ error: err.message });
  }
});

// Update news
app.put('/api/news/:id', (req, res) => {
  const { title, slug, excerpt, content, img } = req.body;
  const { id } = req.params;
  try {
    db.prepare('UPDATE news SET title = ?, slug = ?, excerpt = ?, content = ?, img = ? WHERE id = ?').run(title, slug, excerpt, content, img, id);
    res.json({ success: true });
  } catch (err: any) {
    if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
      return res.status(400).json({ error: 'Slug already exists' });
    }
    res.status(500).json({ error: err.message });
  }
});

// Delete news
app.delete('/api/news/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM news WHERE id = ?').run(id);
  res.json({ success: true });
});

// Upload image (Convert to Base64)
app.post('/api/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image provided' });
    }

    // Convert image to base64
    const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`;

    res.json({ url: base64Image, id: Date.now().toString() });
  } catch (error: any) {
    console.error('Upload error:', error);
    res.status(500).json({ error: error.message || 'Failed to process image' });
  }
});

// --- Vite Middleware ---
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
