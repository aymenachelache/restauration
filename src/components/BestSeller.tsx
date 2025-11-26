import { useContext, useEffect, useState } from "react"
import { ShopContext } from "../context/ShopContext"
import ProductItem from "./ProductItem";
import Title from "./Title";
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

function BestSeller() {
    const {products} = useContext(ShopContext) ?? {};
    const [bestSeller, setBestSeller] = useState<Product[]>([]);
    useEffect(() => {
        setBestSeller(products?.filter((item:Product) => item.bestSeller).slice(0,5) || []);
    }, [products]);

  return (
    <div className="my-10">
        <div className="text-center py-8 text-3xl">
            <Title text1="BEST" text2="SELLER" />
            <p className="w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">Shop our top-rated bestsellers, loved for their quality and style. Don’t miss out—see why they’re so popular!</p>
        </div>

        {/* Rendring Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
            {bestSeller?.map((item,index) => (
                <ProductItem key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
            )
            )}
        </div>


    </div>
  )
}

export default BestSeller