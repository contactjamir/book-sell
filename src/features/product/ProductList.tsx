/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { products as productsData } from "./data";
import ProductCart from "./ProductCart";

export type HandleSetProducCart = (prop1: number) => void;

const ProductList = ({ setCarts }: { setCarts: any }) => {
  const menupulatedProducs = productsData.map((product) => {
    return {
      ...product,
      isFavorite: false,
    };
  });

  const [products, setProducs] = useState(menupulatedProducs);

  const handleSetProducCart: HandleSetProducCart = (prop1: number) => {
    const isProductExist = products.find((product) => product.id === prop1);

    if (!isProductExist) return;

    const updateProducts = products.map((product) => {
      if (product.id === isProductExist.id) {
        return {
          ...product,
          // isFavorite: product.isFavorite ? false : true,
          isFavorite: !product.isFavorite,
        };
      } else {
        return product;
      }
    });

    setProducs(updateProducts);
  };

  return (
    <div className=" ml-auto  w-[calc(100%-220px)] grid grid-cols-5 gap-2 overflow-y-scroll p-2">
      {products.map((product) => (
        <ProductCart
          setProducs={handleSetProducCart}
          key={product.id}
          product={product}
          setCarts={setCarts}
        />
      ))}
    </div>
  );
};

export default ProductList;
