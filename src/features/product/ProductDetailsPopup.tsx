/* eslint-disable @typescript-eslint/no-explicit-any */
import { FaRegHeart } from "react-icons/fa";
import type { IProduct } from "./data";
import { IoMdHeart } from "react-icons/io";
import type { HandleSetProducCart } from "./ProductList";

function ProductDetailsPopup({
  onClose,
  product,
  setCarts,
  setProducs,
}: {
  onClose: () => void;
  product: IProduct;
  setCarts: any;
  setProducs: HandleSetProducCart;
}) {
  return (
    <div className="w-full h-screen fixed top-0 left-0 bg-white/5 backdrop-blur-md flex z-10 justify-center items-center ">
      <div className="w-[620px] overflow-hidden  bg-white/70 rounded-md -mt-[150px] border border-theme flex gap-x-5">
        <div className="w-[calc(100%-160px)] p-4">
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <span className="text-[12px]">{product.category}</span>
          <p className="text-sm mt-2 mb-3 text-gray-600">
            {product.description}
          </p>
          <div className="flex ">
            <button
              onClick={() => setCarts(product)}
              className="bg-theme cursor-pointer  h-[35px] mr-2 w-[160px] rounded-md text-sm"
            >
              {product.price}| Add to cart
            </button>
            <button
              onClick={() => setProducs(product.id)}
              className=" cursor-pointer w-[48px] h-[38px] border border-theme  rounded-md flex items-center justify-center dark:text-white"
            >
              {product.isFavorite ? (
                <IoMdHeart className="text-theme" />
              ) : (
                <FaRegHeart className="dark:text-white" />
              )}
            </button>
            <button
              onClick={() => onClose()}
              className="cursor-pointer h-[35px] px-5 bg-theme rounded-md ml-4"
            >
              Close
            </button>
          </div>
        </div>
        <div className="w-[160px]">
          <img className="w-full" src={product.image} alt="img" />
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPopup;
