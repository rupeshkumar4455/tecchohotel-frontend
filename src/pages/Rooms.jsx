import { addToCart } from "../utils/cart";

const rooms = [
  { id: 1, name: "Deluxe Room", price: 3000 },
  { id: 2, name: "Premium Room", price: 4500 },
  { id: 3, name: "Suite Room", price: 6500 },
];

export default function Rooms() {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Available Rooms</h1>

      <div className="grid md:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div key={room.id} className="border p-4 rounded shadow">
            <h2 className="text-xl font-semibold">{room.name}</h2>
            <p className="text-gray-600">₹{room.price} / night</p>

            <button
              onClick={() => {
                addToCart(room);
                alert("Room added to cart");
              }}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
