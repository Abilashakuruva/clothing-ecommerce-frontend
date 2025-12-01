import { Link } from "react-router-dom";
import api from "../services/api";


export default function ProductCard({ product }) {
    const baseURL = api.defaults.baseURL; // ✅ FIX HERE

  return (
    <Link to={`/product/${product._id}`} className="border p-3 rounded">
      <img src={`${baseURL}${product.image}`} alt="image" className="h-40 w-full object-cover rounded" />
      <h2 className="mt-2 font-semibold">{product.name}</h2>
      <p className="text-gray-600">₹{product.price}</p>

      {/* <img
  src={`http://localhost:4000${product.image}`}
  alt={product.name}
  className="w-full h-60 object-cover rounded"
/> */}

    </Link>
  );
}
