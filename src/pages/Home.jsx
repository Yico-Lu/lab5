import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-6 text-center">Chào mừng đến với Quản lý Tour</h1>
        
        <div className="bg-white border rounded-lg p-8 shadow mb-6">
          <h2 className="text-2xl font-semibold mb-4">Giới thiệu</h2>
          <p className="text-gray-700 mb-4">
            Hệ thống quản lý tour du lịch giúp bạn dễ dàng quản lý các tour, thông tin khách hàng và đặt chỗ.
          </p>
          <p className="text-gray-700">
            Với giao diện thân thiện và dễ sử dụng, bạn có thể thêm, sửa, xóa và tìm kiếm tour một cách nhanh chóng.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2 text-blue-800">Quản lý Tour</h3>
            <p className="text-gray-700 mb-4">
              Thêm mới, chỉnh sửa và xóa các tour du lịch một cách dễ dàng.
            </p>
            <Link
              to="/list"
              className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
              Xem danh sách
            </Link>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-2 text-green-800">Thêm Tour Mới</h3>
            <p className="text-gray-700 mb-4">
              Tạo tour mới với đầy đủ thông tin về điểm đến, giá cả và mô tả.
            </p>
            <Link
              to="/add"
              className="inline-block bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
            >
              Thêm mới
            </Link>
          </div>
        </div>

        <div className="bg-gray-50 border rounded-lg p-6 text-center">
          <h3 className="text-xl font-semibold mb-4">Bắt đầu ngay</h3>
          <div className="flex gap-4 justify-center">
            <Link
              to="/register"
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
            >
              Đăng ký
            </Link>
            <Link
              to="/login"
              className="bg-gray-600 text-white px-6 py-2 rounded hover:bg-gray-700 transition"
            >
              Đăng nhập
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
