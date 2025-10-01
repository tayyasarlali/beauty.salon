
type Service = {
  id: string;
  title: string;
  description: string;
  price: string;
};

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="p-4 bg-white border rounded">
      <h3 className="font-semibold">{service.title}</h3>
      <p className="text-sm text-gray-600">{service.description}</p>
      <div className="mt-2 font-bold">{service.price}</div>
    </div>
  );
}
