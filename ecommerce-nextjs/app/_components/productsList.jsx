import React from "react";
import ProductItem from "./productItem";

function ProductsList({ products }) {
  // console.log(products)
  const ProductList = products.map((item) => (
    <div key={item.id} >
      <ProductItem item={item} />
    </div>
  ));
  return (
    <div  className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3" style={{width:"90%",margin:"auto",borderRadius:"10px"}}>
    {ProductList}
    </div>
  )
}

export default ProductsList;
