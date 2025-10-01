import { team } from "../lib/data";


export default function Team() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold">Team</h2>
      <div className="grid gap-4 md:grid-cols-3">
        {team.map(m => (
          <div key={m.id} className="p-4 bg-white border rounded">
            <div className="mb-3 h-32 bg-gray-100 rounded" />
            <div className="font-semibold">{m.name}</div>
            <div className="text-sm text-gray-600">{m.role}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
