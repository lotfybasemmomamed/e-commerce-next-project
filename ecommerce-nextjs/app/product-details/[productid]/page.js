"use client";
import React, { use, useEffect, useState } from "react";
import productsApi from "../../_utils/productsApi";
import ProductDetailsCard from "../_component/productDetailsCard";
import ProductsList from "../../_components/productsList";
import BreadCrumb from "../../_components/breadCrumb";
import { usePathname } from "next/navigation";

function ProductDetails({ params }) {
  const [productDetails, setProductDetails] = useState({});
  const [productListByCatogory, setProductListByCatogory] = useState([]);

  const getProductById_ = () => {
    productsApi.getProductById(params.productid).then((res) => {
      setProductDetails(res.data.data);
      //   console.log("==================", res.data.data);
    });
  };

  const getProductByCatogory_ = () => {
    productsApi.getProductByCatogory(productDetails.catogory).then((res) => {
      setProductListByCatogory(res.data.data);
      //   console.log("==================", res.data.data);
    });
  };

  useEffect(() => {
    getProductById_();
    getProductByCatogory_();
  }, []);

  useEffect(() => {
    if (productDetails?.catogory) {
    }
  }, [productDetails]);

  useEffect(() => {
    if (productDetails?.catogory) {
      getProductByCatogory_();
    }
  }, [productDetails]);

  return (
    <div>
        <BreadCrumb path={productDetails}/>
      <ProductDetailsCard item={productDetails} />
      <div
        style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.1)",borderRadius:"10px", width: "95%", margin: "auto",marginBottom:"20px" }}
      >
        <div className="ps-5 pt-5">
          <h2
            className="w-47 text-2xl font-bold text-teal-700 mb-4 border-b border-teal-300 pb-2"
          >
            Similar Product
          </h2>
        </div>

        <ProductsList products={productListByCatogory} />
      </div>
    </div>
  );


}

export default ProductDetails;
