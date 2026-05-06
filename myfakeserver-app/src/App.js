import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Menu from './components/menu'; 
import Product from './components/Product';
import Category from './components/Category'; 

export default function App() {
  return (
    <BrowserRouter>
      <Menu />

      <div className="container">
        <Routes>
          <Route path="/product" element={<Product />} />
          <Route path="/category" element={<Category />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
