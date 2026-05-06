import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Product() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:9999/Product")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Lỗi gọi API:", err));
  }, []);

  return (
    <div className="container mt-4">
      
      {/* 1. Thanh điều hướng Breadcrumb màu xám nhạt */}
      <div className="bg-light p-2 mb-3 rounded" style={{ fontSize: '14px', color: '#0d6efd' }}>
        Trang chủ /
      </div>

      {/* 2. Tiêu đề và Tổng số lượng sản phẩm (Lấy tự động từ mảng products) */}
      <h4 className="fw-bold mb-1" style={{ color: '#333' }}>Điện thoại</h4>
      <p className="text-muted mb-4" style={{ fontSize: '14px' }}>
        ({products.length} sản phẩm)
      </p>
      
      {/* 3. Khung lưới hiển thị sản phẩm */}
      <div className="row">
        {products.map((item) => (
          <div className="col-md-3 mb-4" key={item.id}>
            
            {/* Card bọc ngoài: bỏ viền đậm, thêm shadow nhẹ */}
            <div className="card h-100 shadow-sm border-light">
              
              {/* Ảnh sản phẩm */}
              <img 
                src={item.Images} 
                className="card-img-top p-2" 
                alt={item.Name} 
                style={{ height: '220px', objectFit: 'contain' }}
                onError={(e) => { e.target.src = 'https://via.placeholder.com/200?text=No+Image' }} 
              />
              
              {/* Nội dung Card: Căn giữa mọi thứ bằng text-center và align-items-center */}
              <div className="card-body d-flex flex-column align-items-center text-center">
                
                {/* Tên sản phẩm */}
                <h6 className="card-title text-dark mb-2" style={{ fontSize: '15px', lineHeight: '1.4' }}>
                  {item.Name}
                </h6>
                
                {/* Giá tiền */}
                <p className="card-text text-secondary mb-3" style={{ fontSize: '14px' }}>
                  {item.Price.toLocaleString('vi-VN')} đ
                </p>
                
                {/* Nút Chi tiết: Dùng btn-primary để có màu xanh dương giống ảnh, mt-auto để ép nút luôn nằm dưới đáy thẻ */}
                <button 
                  className="btn btn-primary btn-sm mt-auto" 
                  style={{ width: '100px', borderRadius: '4px' }}
                >
                  Chi tiết
                </button>

              </div>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
}