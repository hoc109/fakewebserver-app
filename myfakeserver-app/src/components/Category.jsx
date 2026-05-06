import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Category() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    
    axios.get("http://localhost:9999/Category")
      .then((res) => setCategories(res.data))
      .catch((err) => console.error("Lỗi gọi API Category:", err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-success border-bottom pb-2">Các Hãng Điện Thoại</h2>
      
      <div className="row">
        {categories.map((cat) => (
          
          <div className="col-md-4 col-lg-2 mb-4" key={cat.id}>
            
            
            <div className="card h-100 shadow-sm text-center py-3">
              <div className="card-body d-flex flex-column align-items-center justify-content-center">
                
                <img 
                  src={cat.Logo} 
                  alt={cat.Category_Name} 
                  style={{ width: '80px', height: '80px', objectFit: 'contain' }} 
                />
                
                <h5 className="card-title mt-3 fw-bold text-secondary">
                  {cat.Category_Name}
                </h5>
                
              </div>
            </div>
            
          </div>
        ))}
      </div>
    </div>
  );
}