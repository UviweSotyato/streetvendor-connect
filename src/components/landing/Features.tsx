export default function Features() {
  return (
    <section className="px-6 py-20">

      <h3 className="text-4xl font-bold text-center mb-16">
        Built For Communities
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <div className="bg-[#1A1A1A] border border-zinc-800 rounded-3xl p-8 hover:border-orange-500 transition">

          <h4 className="text-2xl font-bold text-orange-500">
            Create Jobs
          </h4>

          <p className="text-zinc-400 mt-4 leading-relaxed">
            Empower local communities with digital opportunities.
          </p>
        </div>

        <div className="bg-[#1A1A1A] border border-zinc-800 rounded-3xl p-8 hover:border-orange-500 transition">

          <h4 className="text-2xl font-bold text-orange-500">
            Support Vendors
          </h4>

          <p className="text-zinc-400 mt-4 leading-relaxed">
            Help vendors reach more customers digitally.
          </p>
        </div>

        <div className="bg-[#1A1A1A] border border-zinc-800 rounded-3xl p-8 hover:border-orange-500 transition">

          <h4 className="text-2xl font-bold text-orange-500">
            Fast Deliveries
          </h4>

          <p className="text-zinc-400 mt-4 leading-relaxed">
            Connect communities with affordable local delivery.
          </p>
        </div>
      </div>
    </section>
  );
}