import { useEffect, useState } from "react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);

   useEffect(() => {
    api.get("/product")        // ✅ correct endpoint
      .then(res => {
        console.log("API Data:", res.data);
        setProducts(res.data.products); // if backend sends array directly
      })
      .catch(err => console.error("API ERROR:", err));
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
}
