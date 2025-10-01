
export default function TestimonialCard({ name, text }: { name: string; text: string }) {
  return (
    <div className="p-4 bg-white border rounded">
      <p className="italic">“{text}”</p>
      <div className="mt-2 font-semibold">— {name}</div>
    </div>
  );
}
