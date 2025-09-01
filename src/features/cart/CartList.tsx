import type { ISetCartQuantity } from "../../components/layout/MainLayout";
import type { ICart } from "../../interfaces/interfaces";
import CartItem from "./CartItem";

function CartList({
  Carts,
  setCarts,
}: {
  Carts: ICart[];
  setCarts: ISetCartQuantity;
}) {
  return (
    <>
      {Carts.map((Cart) => (
        <CartItem setCarts={setCarts} key={Cart.id} cart={Cart} />
      ))}
    </>
  );
}

export default CartList;
