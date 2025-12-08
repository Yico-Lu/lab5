import axios from 'axios';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useParams, useNavigate } from 'react-router-dom';

function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [destination, setDestination] = useState('');
  const [duration, setDuration] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [available, setAvailable] = useState('');
  const [active, setActive] = useState(true);

  useEffect(() => {
    const getTour = async () => {
      try {
        const { data } = await axios.get(`http://localhost:3000/tours/${id}`);
        setName(data.name || '');
        setDestination(data.destination || '');
        setDuration(data.duration || '');
        setPrice(data.price || '');
        setImage(data.image || '');
        setDescription(data.description || '');
        setAvailable(data.available || '');
        setActive(data.active !== undefined ? data.active : true);
      } catch (error) {
        toast.error('Không thể tải thông tin tour');
      }
    };
    getTour();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name || name.length < 5 || name.length > 100) {
      toast.error('Tên tour phải có từ 5 đến 100 ký tự');
      return;
    }

    if (!destination || destination.length < 2 || destination.length > 50) {
      toast.error('Điểm đến phải có từ 2 đến 50 ký tự');
      return;
    }

    if (!duration) {
      toast.error('Vui lòng nhập thời gian tour');
      return;
    }

    if (!price || isNaN(price) || Number(price) <= 0) {
      toast.error('Giá tour phải là số lớn hơn 0');
      return;
    }

    if (!image) {
      toast.error('Vui lòng nhập link hình ảnh');
      return;
    }
    try {
      new URL(image);
    } catch {
      toast.error('Link hình ảnh không hợp lệ');
      return;
    }

    if (!description || description.length < 10 || description.length > 1000) {
      toast.error('Mô tả phải có từ 10 đến 1000 ký tự');
      return;
    }

    if (available === '' || isNaN(available) || Number(available) < 0) {
      toast.error('Số lượng chỗ trống phải là số lớn hơn hoặc bằng 0');
      return;
    }

    try {
      await axios.put(`http://localhost:3000/tours/${id}`, {
        name,
        destination,
        duration,
        price: Number(price),
        image,
        description,
        available: Number(available),
        active
      });
      toast.success('Cập nhật tour thành công');
      navigate('/list');
    } catch (error) {
      toast.error('Lỗi: ' + error.message);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Chỉnh sửa tour</h1>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div>
          <label className="block font-medium mb-1">Tên tour (5-100 ký tự)</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Điểm đến (2-50 ký tự)</label>
          <input
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Thời gian tour</label>
          <input
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Giá tour (VNĐ) - Phải lớn hơn 0</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Link hình ảnh (URL hợp lệ)</label>
          <input
            type="url"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Mô tả tour (10-1000 ký tự)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows="3"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block font-medium mb-1">Số lượng chỗ trống (≥ 0)</label>
          <input
            type="number"
            value={available}
            onChange={(e) => setAvailable(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div className="flex items-center">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="w-4 h-4"
          />
          <label className="ml-2">Tour đang hoạt động</label>
        </div>

        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Cập nhật tour
        </button>
      </form>
    </div>
  );
}

export default Edit;
