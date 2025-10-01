
type Event = {
  id: string;
  title: string;
  date: string;
  description: string;
};

export default function EventCard({ ev }: { ev: Event }) {
  return (
    <div className="p-4 bg-white border rounded">
      <h3 className="font-semibold">{ev.title}</h3>
      <p className="text-sm text-gray-600">{ev.description}</p>
      <div className="mt-2 text-sm font-bold">{ev.date}</div>
    </div>
  );
}
