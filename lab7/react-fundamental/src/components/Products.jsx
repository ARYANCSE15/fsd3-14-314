
import { useEffect, useState } from "react";
import "./Products.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);

  const loadProducts = async () => {
    try {
      const res = await fetch("https://dummyjson.com/products");

      if (!res.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await res.json();

      setProducts(data.products ?? []);
      setTotal(data.total ?? 0);

    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="products-container">

      <h1 className="products-heading">
        Our Products <span>({total})</span>
      </h1>

      <div className="products-grid">

        {products.map((item) => (
          <div className="product-card" key={item.id}>

            <img
              className="product-image"
              src={item.thumbnail}
              alt={item.title}
            />

            <h2 className="product-title">
              {item.title}
            </h2>

            <p className="product-description">
              {item.description}
            </p>

            <p className="product-price">
              ${item.price}
            </p>

            <p className="product-rating">
              ⭐ {item.rating} / 5
            </p>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Products;
