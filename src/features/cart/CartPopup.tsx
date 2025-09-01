import { IoClose } from "react-icons/io5";
import CartList from "./CartList";
import type { ICart } from "../../interfaces/interfaces";
import type { ISetCartQuantity } from "../../components/layout/MainLayout";

function CartPopup({
  isOpen,
  Carts,
  setCarts,
}: {
  isOpen: () => void;
  Carts: ICart[];
  setCarts: ISetCartQuantity;
}) {
  const isCartExist = Carts.length > 0 ? true : false;

  return (
    <div className="w-full h-screen fixed top-0 left-0 bg-white/2 backdrop-blur-md flex z-10 justify-center items-start ">
      <div className="w-[620px] overflow-hidden  bg-white/60 rounded-md mt-[60px] border border-theme relative">
        <IoClose
          onClick={() => isOpen()}
          className="absolute top-1 right-1 text-xl cursor-pointer"
        />
        <h2 className="text-center text-2xl font-bold py-3">Your Carts</h2>

        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
          {!isCartExist && (
            <div className="h-[120px] flex items-center justify-center">
              <p>No item found</p>
            </div>
          )}

          {isCartExist && (
            <div className="overflow-y-scroll h-[220px]">
              <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                  <tr>
                    <th scope="col" className="px-6 py-3">
                      Product Name
                    </th>
                    <th scope="col" className="px-6 py-3">
                      price
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Quantity
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Total
                    </th>
                    <th scope="col" className="px-6 py-3">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <CartList setCarts={setCarts} Carts={Carts} />
                </tbody>
              </table>
            </div>
          )}

          <div className="px-3 py-5 boder-t border-gray-300 flex justify-between items-center">
            <button
              type="button"
              className="focus:outline-none text-white bg-red-700 cursor-pointer hover:bg-red-800 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-red-600 dark:hover:bg-red-700 dark:focus:ring-red-900"
            >
              Total: $500
            </button>

            <button
              type="button"
              className="focus:outline-none text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-green-600 dark:hover:bg-green-700 cursor-pointer dark:focus:ring-green-800"
            >
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPopup;
