const Database = require('better-sqlite3');
const path = require('path');
const db = new Database(path.join(__dirname, 'data', 'products.db'));

const workflowSteps = [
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
];

db.prepare('UPDATE settings SET value = ? WHERE key = ?').run(JSON.stringify(workflowSteps), 'workflowSteps');
console.log('Updated workflowSteps');
