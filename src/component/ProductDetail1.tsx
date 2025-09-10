import { useParams } from 'react-router-dom';

const ProductDetail = () => {
  // Sử dụng useParams để lấy giá trị 'id' từ URL
  const { id } = useParams();

  return (
    <div>
      <h1>Trang Chi Tiết Sản Phẩm</h1>
      <p>ID của sản phẩm là: {id}</p>
    </div>
  );
};

export default ProductDetail;