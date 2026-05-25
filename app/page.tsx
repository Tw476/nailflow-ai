export default function Home() {
  return (
    <main className="min-h-screen bg-pink-50">
      {/* HERO SECTION */}
      <section className="px-6 py-16">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-5xl font-bold text-pink-600 leading-tight">
            NailFlow AI
          </h1>

          <p className="mt-6 text-gray-700 text-lg">
            AI Instagram DM assistant for nail technicians.
          </p>

          <p className="mt-4 text-gray-500">
            Automate bookings, manage clients, and never miss appointments again.
          </p>

          <button className="mt-8 bg-pink-600 text-white px-6 py-3 rounded-2xl w-full text-lg font-medium hover:bg-pink-700 transition">
            Start Free Trial
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 pb-16">
        <div className="max-w-md mx-auto space-y-4">

          <div className="bg-white p-5 rounded-2xl shadow-sm">
            <h2 className="font-semibold text-lg">
              AI DM Replies
            </h2>

            <p className="text-gray-500 mt-2">
              Automatically respond to customer inquiries on Instagram.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm">
            <h2 className="font-semibold text-lg">
              Smart Appointment Booking
            </h2>

            <p className="text-gray-500 mt-2">
              Let customers book nail appointments easily.
            </p>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm">
            <h2 className="font-semibold text-lg">
              Client Management
            </h2>

            <p className="text-gray-500 mt-2">
              Keep track of customers, appointments, and follow-ups.
            </p>
          </div>

        </div>
      </section>
    </main>
  );
}