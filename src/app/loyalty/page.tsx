
export default function Loyalty() {
  // simple demo UI
  return (
    <div>
      <h2 className="text-3xl font-bold">Loyalty & Packages</h2>
      <p className="mt-2 text-sm text-gray-600">Earn points for every booking.</p>

      <div className="grid gap-4 mt-4 md:grid-cols-2">
        <div className="p-4 bg-white border rounded">
          <h4 className="font-semibold">Your Points</h4>
          <div className="mt-2 text-2xl font-bold">120</div>
          <p className="text-sm text-gray-600">Points can be redeemed for discounts.</p>
        </div>

        <div className="p-4 bg-white border rounded">
          <h4 className="font-semibold">Redeem Packages</h4>
          <p className="text-sm text-gray-600">Use your points to book packages.</p>
        </div>
      </div>
    </div>
  );
}
