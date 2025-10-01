

import ProductCard from "../components/productCard";
import { products } from "../lib/data";

export default function Shop() {
  return (
    <div>
      <h2 className="text-3xl font-bold">Product Shop</h2>
      <div className="grid gap-4 mt-4 md:grid-cols-3">
        {products.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
