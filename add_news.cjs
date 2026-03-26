const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, 'data', 'products.db'));

const newArticles = [
  {
    title: 'Công nghệ in áo thun hiện đại nhất 2024: In PET, In Decal, In Nhiệt',
    slug: 'cong-nghe-in-ao-thun-hien-dai-nhat-2024',
    excerpt: 'Tìm hiểu chi tiết về các công nghệ in áo thun phổ biến và tiên tiến nhất hiện nay để lựa chọn phương pháp phù hợp cho đồng phục của bạn.',
    content: JSON.stringify([
      {
        title: "1. Công nghệ In PET Kỹ Thuật Số (DTF)",
        content: "In PET kỹ thuật số (Direct to Film) đang là xu hướng thống trị ngành in ấn áo thun hiện nay. Phương pháp này in hình ảnh lên một màng PET chuyên dụng, sau đó dùng máy ép nhiệt để chuyển hình ảnh từ màng PET sang áo.\\n\\n**Ưu điểm:** In được mọi hình ảnh phức tạp, nhiều màu sắc, hiệu ứng chuyển màu (gradient) cực kỳ sắc nét. Hình in mỏng, nhẹ, độ bền màu cao, không bị nứt gãy khi kéo giãn. Đặc biệt, in PET có thể áp dụng trên mọi chất liệu vải (cotton, poly, thun lạnh...) và mọi màu áo (sáng, tối).\\n\\n**Nhược điểm:** Giá thành có thể cao hơn một chút so với in lụa truyền thống nếu in số lượng cực lớn, tuy nhiên với số lượng vừa và nhỏ thì đây là lựa chọn tối ưu nhất.",
        img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        title: "2. Công nghệ In Decal (Vinyl Printing)",
        content: "In decal là phương pháp cắt các tấm decal màu theo hình dạng thiết kế, sau đó ép nhiệt lên áo. Thường được sử dụng để in tên, số áo thể thao, hoặc các logo đơn sắc, chữ nổi bật.\\n\\n**Ưu điểm:** Màu sắc decal cực kỳ tươi sáng, sắc nét và có độ che phủ tuyệt đối (không bị nhiễm màu vải nền). Độ bền cực cao, hầu như không bao giờ bong tróc nếu ép đúng kỹ thuật. Có nhiều hiệu ứng độc đáo như decal phản quang, decal dạ quang, decal kim loại.\\n\\n**Nhược điểm:** Không in được các hình ảnh có màu sắc phức tạp, chuyển màu. Nếu hình in quá lớn sẽ gây cảm giác cộm và bí bách cho người mặc.",
        img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        title: "3. Công nghệ In Chuyển Nhiệt Khổ Lớn (In 3D)",
        content: "Đây là công nghệ sinh ra dành riêng cho các loại vải có thành phần Polyester cao (như Thun lạnh, Thun mè, Cá sấu Thái). Mực in sẽ được in lên giấy chuyển nhiệt, sau đó ép ở nhiệt độ cao để mực bốc hơi và thấm sâu vào từng sợi vải.\\n\\n**Ưu điểm:** In được tràn viền toàn bộ thân áo (in 3D), màu sắc rực rỡ, chân thực. Hình in chìm hoàn toàn vào vải nên áo rất mềm mại, thoáng mát, không có cảm giác cộm. Cam kết 100% không bao giờ bong tróc hay phai màu.\\n\\n**Nhược điểm:** Chỉ in được trên vải sáng màu (trắng, vàng nhạt, xanh nhạt...) và vải có thành phần Poly cao. Không in được trên vải cotton 100% hoặc áo màu tối (đen, xanh đen).",
        img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      }
    ]),
    img: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    title: 'Phân biệt các loại vải may đồng phục: Cá sấu Thái, Thun Lạnh, Thun Mè',
    slug: 'phan-biet-cac-loai-vai-may-dong-phuc-ca-sau-thai-thun-lanh-thun-me',
    excerpt: 'Aothunplus chuyên sử dụng 3 dòng vải cao cấp nhất cho đồng phục. Cùng tìm hiểu đặc tính của từng loại để có lựa chọn chính xác nhất.',
    content: JSON.stringify([
      {
        title: "1. Vải Thun Cá Sấu Thái (Cá sấu Poly cao cấp)",
        content: "Khác với cá sấu cotton truyền thống dễ bị nhăn và xù lông, Thun Cá Sấu Thái (hay còn gọi là cá sấu Poly) là bản nâng cấp hoàn hảo cho áo polo đồng phục.\\n\\n**Đặc điểm:** Bề mặt vải dệt mắt cáo to, tạo cảm giác sang trọng, đứng form áo. Thành phần chủ yếu là sợi Polyester cao cấp pha Spandex giúp vải có độ co giãn 4 chiều, bề mặt trơn láng, không đổ lông, không nhăn nhúm sau khi giặt.\\n\\n**Ứng dụng:** Là lựa chọn số 1 cho áo polo đồng phục công ty, quán ăn, nhà hàng, nhân viên sale... mang lại vẻ ngoài lịch sự, chuyên nghiệp và độ bền cực cao.",
        img: "https://images.unsplash.com/photo-1582719188393-bb71ca45dbb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        title: "2. Vải Thun Lạnh (Interlock)",
        content: "Đúng như tên gọi, Thun Lạnh mang lại cảm giác mát mẻ ngay khi chạm vào.\\n\\n**Đặc điểm:** Bề mặt vải trơn láng, mịn màng, không có nếp nhăn. Vải rất nhẹ, mỏng vừa phải, khả năng thoát ẩm cực tốt, giặt rất nhanh khô.\\n\\n**Ứng dụng:** Rất được ưa chuộng để may áo thun cổ tròn, áo sự kiện, áo teambuilding, áo thể thao. Đặc biệt, thun lạnh là chất liệu tuyệt vời nhất để áp dụng công nghệ in chuyển nhiệt 3D (áo Hawaii, áo Galaxy) vì cho ra màu sắc rực rỡ và sắc nét nhất.",
        img: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      },
      {
        title: "3. Vải Thun Mè Kim Cương",
        content: "Thun mè là dòng vải thể thao chuyên dụng, được dệt với những lỗ nhỏ li ti trên bề mặt trông như hạt mè.\\n\\n**Đặc điểm:** Cấu trúc lỗ dệt giúp vải có độ thoáng khí tối đa, thấm hút mồ hôi và tản nhiệt cực nhanh. Vải có độ rũ tốt, chống nhăn hiệu quả và độ bền màu cao. Dòng 'Mè Kim Cương' là phiên bản cao cấp với các lỗ dệt hình thoi lấp lánh nhẹ, tạo hiệu ứng thị giác bắt mắt.\\n\\n**Ứng dụng:** Lựa chọn hoàn hảo cho áo thể thao, áo lớp năng động, áo đồng phục cho nhân viên giao hàng, nhân viên làm việc ngoài trời cần sự thoáng mát tối đa.",
        img: "https://images.unsplash.com/photo-1556761175-5973dc0f32d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      }
    ]),
    img: 'https://images.unsplash.com/photo-1582719188393-bb71ca45dbb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

const insertNews = db.prepare('INSERT INTO news (title, slug, excerpt, content, img) VALUES (@title, @slug, @excerpt, @content, @img)');
const checkNews = db.prepare('SELECT id FROM news WHERE slug = ?');

let added = 0;
for (const article of newArticles) {
  const exists = checkNews.get(article.slug);
  if (!exists) {
    insertNews.run(article);
    added++;
  }
}

console.log(`Added ${added} new articles.`);
