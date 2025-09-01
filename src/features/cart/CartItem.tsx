import { MdDeleteForever } from "react-icons/md";
import type { ICart } from "../../interfaces/interfaces";
import type { ISetCartQuantity } from "../../components/layout/MainLayout";

const CartItem = ({
  cart,
  setCarts,
}: {
  cart: ICart;
  setCarts: ISetCartQuantity;
}) => {
  return (
    <tr className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
      <td
        scope="row"
        className="px-6 py-4  text-gray-900 whitespace-nowrap dark:text-white"
      >
        {cart.name}
      </td>
      <td className="px-6 py-4">{cart.price}</td>
      <td className="px-6 py-4">
        <button
          onClick={() => setCarts(cart.quantity - 1, cart.id)}
          type="button"
          className="cursor-pointer text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-full text-sm px-1.5 py-1 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700"
        >
          -
        </button>

        {cart.quantity}
        <button
          onClick={() => setCarts(cart.quantity + 1, cart.id)}
          type="button"
          className="cursor-pointer ml-1 text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-full text-sm px-1.5 py-1 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700"
        >
          +
        </button>
      </td>
      <td className="px-6 py-4">{cart.total()}</td>
      <td className="px-6 py-4">
        <MdDeleteForever className="text-2xl text-red-500 cursor-pointer" />
      </td>
    </tr>
  );
};

export default CartItem;
