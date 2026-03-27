import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: "$999",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8"
  },
  {
    id: 2,
    name: "Smartphone",
    price: "$699",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
  },
  {
    id: 3,
    name: "Headphones",
    price: "$199",
    image: "https://images.unsplash.com/photo-1518443895914-6c1b8e9a8a7b"
  },
  {
    id: 4,
    name: "Smart Watch",
    price: "$249",
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b"
  },
  {
    id: 5,
    name: "Tablet",
    price: "$499",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e"
  },
  {
    id: 6,
    name: "Gaming Mouse",
    price: "$79",
    image: "https://images.unsplash.com/photo-1587202372775-9897f5c0c8b7"
  },
  {
    id: 7,
    name: "Keyboard",
    price: "$129",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c"
  },
  {
    id: 8,
    name: "Monitor",
    price: "$349",
    image: "https://images.unsplash.com/photo-1527443224154-8f7b5c0d0c89"
  },
  {
    id: 9,
    name: "Camera",
    price: "$899",
    image: "https://images.unsplash.com/photo-1519183071298-a2962e402c7e"
  },
  {
    id: 10,
    name: "Bluetooth Speaker",
    price: "$149",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  },
  {
    id: 11,
    name: "External SSD",
    price: "$179",
    image: "https://images.unsplash.com/photo-1587202372634-32705e3bf49c"
  },
  {
    id: 12,
    name: "VR Headset",
    price: "$399",
    image: "https://images.unsplash.com/photo-1593508512255-86ab42a8e620"
  }
];

function Products() {
  return (
    <div className="products-container">

      <h2 className="products-title">Our Products</h2>

      <div className="products-grid">

        {products.map((product) => (
          <div className="product-card" key={product.id}>

            <img src={product.image} alt={product.name} />

            <h3>{product.name}</h3>

            <p className="price">{product.price}</p>

            <Link to={`/products/${product.id}`}>
              <button className="btn">View Details</button>
            </Link>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Products;