import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-100 py-20 text-center">
        <h1 className="text-4xl font-bold mb-4">
          Welcome to TecchoHotel
        </h1>
        <p className="text-gray-600 mb-6">
          Book luxury rooms at affordable prices
        </p>
        <Link
          to="/rooms"
          className="bg-blue-600 text-white px-6 py-3 rounded"
        >
          Explore Rooms
        </Link>
      </section>

      {/* Featured Rooms */}
      <section className="py-12 px-8">
        <h2 className="text-2xl font-bold mb-6">Featured Rooms</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["Deluxe", "Premium", "Suite"].map((room, i) => (
            <div
              key={i}
              className="border rounded shadow p-4"
            >
              <h3 className="text-lg font-semibold">{room} Room</h3>
              <p className="text-gray-500">Starting from ₹3000/night</p>
              <Link
                to="/rooms"
                className="text-blue-600 mt-2 inline-block"
              >
                View Details →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
