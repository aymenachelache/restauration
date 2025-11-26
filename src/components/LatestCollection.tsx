import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext"
import Title from "./Title";
import ProductItem from "./ProductItem";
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


function LatestCollection() {
    const {products} = useContext(ShopContext) ?? {}; // Fallback to an empty object if context is undefined
    const [latestProducts, setLatestProducts] = useState<Product[]>([]);

    useEffect(() => {
        setLatestProducts(products?.slice(0, 10) || []);
    }, [products]);

  return (
    <div className="my-10">
        <div className="text-center py-8 text-3xl">
            <Title text1="LATEST" text2="COLLECSTION" />
            <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">Discover our latest arrivals and stay ahead with the freshest trends of the season. Shop exclusive styles and find your next favorite piece today</p>
        </div>

        {/* Rendring Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
            {latestProducts?.map((item,index) => (
                <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
            )
            )}
        </div>


    </div>
  )
}

export default LatestCollection