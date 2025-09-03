"use client";
import React, { use, useEffect, useState } from "react";
import ProductsList from "./productsList";
import productsApi from "../_utils/productsApi";

function ProductsSection() {
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    getLatestProducts_();
  }, []);
  const getLatestProducts_ = () => {
    productsApi.getLatestProduct().then((res) => {
      setProductList(res.data.data);
    });
  };
  return (
    <div style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.1)",borderRadius:"10px", width: "95%", margin: "auto",marginBottom:"20px" }}>
      <h2 className="ms-10 pt-10 w-62 text-2xl font-bold text-teal-700 mb-4 border-b border-teal-300 pb-2">Our Latest Products</h2>
      <ProductsList products={productList} />
    </div>
  );
}

export default ProductsSection;
