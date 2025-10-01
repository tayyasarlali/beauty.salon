import { faqs } from "../lib/data";

export default function FAQ() {
  return (
    <div>
      <h2 className="text-3xl font-bold">FAQ</h2>
      <div className="mt-4 space-y-3">
        {faqs.map((f: any, idx: number) => (
          <div key={idx} className="p-3 bg-white border rounded">
            <div className="font-semibold">{f.q}</div>
            <div className="text-sm text-gray-600">{f.a}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
