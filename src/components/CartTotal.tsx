import { useContext } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "./Title";

const CartTotal = () => {
    const {currency,delivry_fee,getCartAmount} = useContext(ShopContext);

  return (
    <div className="full">
        <div className="text-2xl">
            <Title text1="CART" text2="TOTALE" />
        </div>
        <div className="flex flex-col gap-2 mt-2 text-sm">
            <div className="flex justify-between">
                <p>Subtotal</p>
                <p>{currency}{getCartAmount()}.00</p>
            </div>
            <div className="flex justify-between">
                <p>Shipping Fee</p>
                <p>{currency}{delivry_fee}.00</p>
            </div>
            <div className="flex justify-between">
                <p>Total</p>
                <p>{currency}{getCartAmount() === 0 ? 0 : getCartAmount() + delivry_fee}.00</p>
            </div>
        </div>
    </div>
  )
}

export default CartTotal