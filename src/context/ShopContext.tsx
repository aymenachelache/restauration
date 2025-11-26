import { createContext, ReactNode, useEffect, useState } from "react";
import { Dispatch, SetStateAction } from "react";
import { useNavigate } from "react-router-dom";
import axios, { AxiosError } from "axios";
import cookie from "js-cookie";
import { toast } from "react-toastify";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  image: string[];
  category: string;
  subCategory: string;
  sizes: string[];
  date: number;
  bestSeller: boolean;
}

type CartItem = {
  [size: string]: number;
};

type CartData = {
  [itemId: string]: CartItem;
};

interface ShopContextType {
  products: Product[];
  currency: string;
  delivry_fee: number;
  search: string;
  // setSearch: (value: string) => void; // Add setSearch
  setSearch: Dispatch<SetStateAction<string>>;
  showSearch: boolean;
  setShowSearch: Dispatch<SetStateAction<boolean>>;
  cartItems: CartData;
  setCartItems: Dispatch<SetStateAction<CartData>>; // Added setCartItems
  addToCart: (itemId: string, size: string) => void;
  getCartCount: () => number;
  updateQuantiy: (itemId: string, size: string, quantity: number) => void;
  getCartAmount: () => number; // Add this line
  navigate: ReturnType<typeof useNavigate>;
  backendUrl: string;
  token: string | undefined;
  setToken: Dispatch<SetStateAction<string | undefined>>;
}

const defaultShopContext = {
  products: [],
  currency: "USD",
  delivry_fee: 10,
  search: "",
  showSearch: false,
  setSearch: () => {},
  setShowSearch: () => {},
  cartItems: {}, // Initialize cartItems as an empty object
  addToCart: () => {}, // This will be set by the provider
  getCartCount: () => 0,
  setCartItems: () => {},
  updateQuantiy: () => {},
  getCartAmount: () => 0,
  navigate: () => {},
  backendUrl: import.meta.env.VITE_BACKEND_URL,
  token: "",
  setToken: () => {},
};

// Create the context with a default value (empty or null, since it will be provided later)
export const ShopContext = createContext<ShopContextType>(defaultShopContext);

const ShopContextProvider = ({ children }: { children: ReactNode }) => {
  const currency = "$";
  const delivry_fee = 10;
  const backendUrl = import.meta.env.VITE_BACKEND_URL;
  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [cartItems, setCartItems] = useState<CartData>({});
  const [products, setProducts] = useState<Product[]>([]);
  const [token, setToken] = useState<string | undefined>(cookie.get("token"));
  const navigate = useNavigate();

  const addToCart = async (itemId: string, size: string) => {
    const cartData: CartData = structuredClone(cartItems);

    if (cartData[itemId]) {
      if (cartData[itemId][size]) {
        cartData[itemId][size] += 1;
      } else {
        cartData[itemId][size] = 1;
      }
    } else {
      cartData[itemId] = {};
      cartData[itemId][size] = 1;
    }
    setCartItems(cartData);

    if (token) {
      try {
        await axios.post(
          `${backendUrl}/api/cart/add`,
          { itemId, size },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        toast.success("Cart Added Successfuly");
      } catch (error) {
        console.log(error);
        // Vérifier si l'erreur est une instance d'Error (générique JavaScript)
        if (error instanceof Error) {
          toast.error(error.message || "An unexpected error occurred.");
        }
        // Vérifier si l'erreur est une instance d'AxiosError (Erreur liée à Axios)
        else if (error instanceof AxiosError) {
          toast.error(
            error.response?.data?.message ||
              "An error occurred while making the request."
          );
        } else {
          toast.error("An error occurred. Please try again later.");
        }
      }
    }
  };

  const getCartCount = (): number => {
    let totalCount = 0;
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalCount += cartItems[items][item];
          }
        } catch (err) {
          console.log(err);
        }
      }
    }
    return totalCount;
  };

  const updateQuantiy = async (
    itemId: string,
    size: string,
    quantity: number
  ) => {
    const cartData = structuredClone(cartItems);
    cartData[itemId][size] = quantity;
    setCartItems(cartData);
    if (token) {
      try {
        await axios.post(
          `${backendUrl}/api/cart/update`,
          { itemId, size, quantity },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        toast.dismiss();
        toast.success("Cart Updated Successfuly");
      } catch (error) {
        console.log(error);
        // Vérifier si l'erreur est une instance d'Error (générique JavaScript)
        if (error instanceof Error) {
          toast.error(error.message || "An unexpected error occurred.");
        }
        // Vérifier si l'erreur est une instance d'AxiosError (Erreur liée à Axios)
        else if (error instanceof AxiosError) {
          toast.error(
            error.response?.data?.message ||
              "An error occurred while making the request."
          );
        } else {
          toast.error("An error occurred. Please try again later.");
        }
      }
    }
  };

  const getUserCart = async () => {
    try {
      const response = await axios.get(
        `${backendUrl}/api/cart/get`,{
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if(response.data.success) {
        setCartItems(response.data.cartData);
      }
    } catch (error) {
        console.log(error);
    }
  };

  const getCartAmount = (): number => {
    let totalAmount = 0;
    for (const items in cartItems) {
      const itemInfo = products.find((product) => product._id === items);
      if (!itemInfo) {
        console.warn(`Product with ID ${items} not found.`);
        continue; // Skip this item if the product doesn't exist
      }
      for (const item in cartItems[items]) {
        try {
          if (cartItems[items][item] > 0) {
            totalAmount += itemInfo.price * cartItems[items][item];
          }
        } catch (error) {
          console.log(error);
        }
      }
    }
    return totalAmount;
  };

  const getProductData = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`);
      if (response.data.success) {
        setProducts(response.data.products);
        console.log(response.data.products);
        console.log(products);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getProductData();
  }, []);
  useEffect(() => {
    if(cookie.get("token")) {
      setToken(cookie.get("token"));
      getUserCart();
    }
  }, []);
  useEffect(() => {
    console.log("Updated products:", products);
  }, [products]);

  const value: ShopContextType = {
    products,
    currency,
    delivry_fee,
    search,
    showSearch,
    setSearch,
    setShowSearch,
    cartItems,
    setCartItems,
    addToCart,
    getCartCount,
    updateQuantiy,
    getCartAmount,
    navigate,
    backendUrl,
    token,
    setToken,
  };
  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
