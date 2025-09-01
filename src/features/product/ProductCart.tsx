/* eslint-disable @typescript-eslint/no-explicit-any */
import { FaStar } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import ProductDetailsPopup from "./ProductDetailsPopup";
import { useState } from "react";
import type { IProduct } from "./data";
import type { HandleSetProducCart } from "./ProductList";
import { IoMdHeart } from "react-icons/io";

const ProductCart = ({
  product,
  setCarts,
  setProducs,
}: {
  product: IProduct;
  setCarts: any;
  setProducs: HandleSetProducCart;
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-300 p-1">
      <img
        onClick={() => setIsOpen(!isOpen)}
        className="w-full cursor-pointer"
        src={product.image}
        alt="img"
      />
      <h4
        onClick={() => setIsOpen(!isOpen)}
        className="text-[14px] dark:text-white cursor-pointer hover: text-theme"
      >
        {product.name}
      </h4>
      <span className="text-[12px] dark:text-white">{product.category}</span>
      <div className="flex gap-x-1 my-3">
        {Array(product.rating)
          .fill(null)
          .map((_, i) => (
            <FaStar key={i} className="text-[10px] text-yellow-500" />
          ))}
      </div>
      <div className="flex ">
        <button
          onClick={() => setCarts(product)}
          className="bg-theme cursor-pointer  h-[38px] mr-2 w-[calc(100%-58px)] rounded-md text-sm"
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
      </div>

      {isOpen && (
        <ProductDetailsPopup
          setProducs={setProducs}
          setCarts={setCarts}
          product={product}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};

export default ProductCart;
