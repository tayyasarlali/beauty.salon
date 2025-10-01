
type Product = {
  id: string;
  title: string;
  description: string;
  price: string;
  image?: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="p-4 bg-white border rounded">
      <div className="flex items-center justify-center mb-2 h-32 bg-gray-100 rounded">
        {product.image ? <img src={product.image} alt={product.title} /> : "Image"}
      </div>
      <h3 className="font-semibold">{product.title}</h3>
      <p className="text-sm text-gray-600">{product.description}</p>
      <div className="mt-2 font-bold">{product.price}</div>
      <button className="mt-3 px-3 py-1 text-white text-sm bg-black rounded">
        Add to Cart
      </button>
    </div>
  );
}
