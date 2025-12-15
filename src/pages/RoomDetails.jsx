import { useDispatch } from "react-redux";
import { addRoom } from "../redux/cartSlice";
import { useNavigate, useParams } from "react-router-dom";

export default function RoomDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const addToCart = () => {
    dispatch(
      addRoom({
        id,
        name: "Deluxe Room",
        price: 3000
      })
    );
    navigate("/cart");
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Deluxe Room</h2>
      <p className="mb-4">₹3000 / night</p>

      <button
        onClick={addToCart}
        className="bg-green-600 text-white px-6 py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}
