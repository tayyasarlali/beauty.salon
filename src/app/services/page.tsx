


import ServiceCard from "../components/serviceCard";
import { services } from "../lib/data";

export default function ServicesPage() {
  return (
    <div>
      <h2 className="text-3xl font-bold">Service Menu</h2>
      <p className="mt-2 text-sm text-gray-600">Choose from our range of professional services.</p>

      <div className="grid gap-4 mt-6 md:grid-cols-3">
        {services.map(s => (
          <ServiceCard key={s.id} service={s} />
        ))}
      </div>
    </div>
  );
}
