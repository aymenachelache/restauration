import { useContext, useState } from "react";
import { assets } from "../assets/assets";
import CartTotal from "../components/CartTotal";
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

function PlaceOrder() {
  const [method, setMethod] = useState("cod");
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    getCartAmount,
    setCartItems,
    delivry_fee,
    products,
  } = useContext(ShopContext);
  const [formData, setFomData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFomData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const orderItems = []; // Add appropriate types if possible
  
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            );
            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }
  
      const orderData = {
        address: formData,
        items: orderItems,
        amount: getCartAmount() + delivry_fee,
      };
  
      switch (method) {
        case "cod": {
          const response = await axios.post(
            `${backendUrl}/api/order/place`,
            orderData,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
  
          if (response.data.success) {
            setCartItems({});
            toast.success(response.data.message)
            navigate("/orders");
          }
          break;
        }
        case "stripe": {
          const responseStripe = await axios.post(
            `${backendUrl}/api/order/stripe`,
            orderData,
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
  
          if (responseStripe.data.success) {
            const {session_url} = responseStripe.data
            window.location.replace(session_url)
          } else {
            toast.error(responseStripe.data.message)
          }
          break;
        }
        default:
          break;
      }
  
      console.log(orderItems);
    } catch (error) {
      console.error(error);
    }
  };
  
  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row justify-between gap-4 pt-4 sm:pt-14 min-h-[80vh] border-t"
    >
      {/* Left Side */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-xl sm:text-2xl my-3">
          <Title text1="DELIVERY" text2="INFORMATION" />
        </div>
        <div className="flex gap-3">
          <input
            onChange={onChangeHandler}
            type="text"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-none"
            placeholder="First name"
            name="firstName"
            value={formData.firstName}
            id=""
            required
          />
          <input
            onChange={onChangeHandler}
            type="text"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-none"
            placeholder="Last name"
            name="lastName"
            value={formData.lastName}
            id=""
            required
          />
        </div>
        <input
          onChange={onChangeHandler}
          type="email"
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-none"
          placeholder="Email"
          name="email"
          value={formData.email}
          id=""
          required
        />
        <input
          onChange={onChangeHandler}
          type="text"
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-none"
          placeholder="Street"
          name="street"
          value={formData.street}
          id=""
          required
        />
        <div className="flex gap-3">
          <input
            onChange={onChangeHandler}
            type="text"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-none"
            placeholder="City"
            name="city"
            value={formData.city}
            id=""
            required
          />
          <input
            onChange={onChangeHandler}
            type="text"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-none"
            placeholder="State"
            name="state"
            value={formData.state}
            id=""
            required
          />
        </div>
        <div className="flex gap-3">
          <input
            onChange={onChangeHandler}
            type="text"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-none"
            placeholder="ZipCode"
            name="zipcode"
            value={formData.zipcode}
            id=""
            required
          />
          <input
            onChange={onChangeHandler}
            type="text"
            className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-none"
            placeholder="Country"
            name="country"
            value={formData.country}
            id=""
            required
          />
        </div>
        <input
          onChange={onChangeHandler}
          type="number"
          className="border border-gray-300 rounded py-1.5 px-3.5 w-full outline-none"
          placeholder="Phone Number"
          name="phone"
          value={formData.phone}
          id=""
          required
        />
      </div>
      {/* Right side */}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>
        <div className="mt-12">
          <Title text1="PAYMENT" text2="METHOD" />
          {/* Payment Method */}
          <div className="flex flex-col lg:flex-row gap-3">
            <div
              onClick={() => setMethod("stripe")}
              className="flex items-center gap-3 border p-2 px-4 cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "stripe" ? "bg-green-400" : ""
                }`}
              ></p>
              <img className="h-4 mx-4" src={assets.stripe_logo} alt="" />
            </div>
            <div
              onClick={() => setMethod("razorpay")}
              className="flex items-center gap-3 border p-2 px-4 cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "razorpay" ? "bg-green-400" : ""
                }`}
              ></p>
              <img className="h-4 mx-4" src={assets.razorpay_logo} alt="" />
            </div>
            <div
              onClick={() => setMethod("cod")}
              className="flex items-center gap-3 border p-2 px-4 cursor-pointer"
            >
              <p
                className={`min-w-3.5 h-3.5 border rounded-full ${
                  method === "cod" ? "bg-green-400" : ""
                }`}
              ></p>
              <p className="text-gray-500 text-sm font-medium mx-4">
                CASH ON DELIVERY
              </p>
            </div>
          </div>
          <div className="w-full text-end mt-8">
            <button
              type="submit"
              className="bg-black text-white px-16 py-3 text-sm"
            >
              PLACE ORDER
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default PlaceOrder;
