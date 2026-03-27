import React from "react";
import { useParams, Link, Outlet } from "react-router-dom";

function ProductDetails() {

  const { id } = useParams();

  const image = `https://picsum.photos/400?random=${id}`;

  return (
    <div className="card">

      <h2>Product Details</h2>

      <img className="product-detail-img" src={image} alt="product" />

      <p>Product ID: {id}</p>

      <Link to="reviews">
        <button className="btn">View Reviews</button>
      </Link>

      <Outlet />

    </div>
  );
}

export default ProductDetails;