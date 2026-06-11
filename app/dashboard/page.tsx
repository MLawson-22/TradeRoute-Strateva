'use client';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Partner Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <h3 className="text-lg font-medium mb-2">Active Matches</h3>
            <p className="text-4xl font-bold text-amber-400">12</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <h3 className="text-lg font-medium mb-2">Pending Requests</h3>
            <p className="text-4xl font-bold text-amber-400">3</p>
          </div>
          <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800">
            <h3 className="text-lg font-medium mb-2">Partnerships</h3>
            <p className="text-4xl font-bold text-amber-400">5</p>
          </div>
        </div>
        {/* Placeholder for matches list */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold mb-6">Recommended Partners</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[1,2,3].map(i => (
              <div key={i} className="bg-zinc-900 p-6 rounded-2xl border border-zinc-800 flex gap-6">
                <div className="w-16 h-16 bg-zinc-800 rounded-xl flex-shrink-0"></div>
                <div>
                  <h3 className="font-semibold">Local Coffee Roaster</h3>
                  <p className="text-sm text-zinc-400">Seeking marketing partner • Macon, GA</p>
                  <button className="mt-4 px-5 py-2 bg-amber-500 text-black rounded-lg text-sm font-medium">Send Partnership Request</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}