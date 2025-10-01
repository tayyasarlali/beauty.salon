
export default function Packages() {
  const packages = [
    { id: "p1", title: "Basic Package", desc: "Hair + Nails — 2 services" },
    { id: "p2", title: "Deluxe Package", desc: "Full day beauty — includes facial & massage" }
  ];

  return (
    <div>
      <h2 className="text-3xl font-bold">Packages & Offers</h2>
      <div className="grid gap-4 mt-4 md:grid-cols-2">
        {packages.map(p => (
          <div key={p.id} className="p-4 bg-white border rounded">
            <h3 className="font-semibold">{p.title}</h3>
            <p className="text-sm text-gray-600">{p.desc}</p>
            <div className="mt-3">
              <button className="px-3 py-2 text-white bg-black rounded">Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
