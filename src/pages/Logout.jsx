import { useEffect } from 'react';
import toast from 'react-hot-toast';

function Logout() {
  useEffect(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    toast.success('Đăng xuất thành công');
    window.location.href = '/login';
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-gray-600">Đang đăng xuất...</div>
    </div>
  );
}

export default Logout;

