import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItem from "./ProductItem";
import { Link } from "react-router-dom";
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
const RelatedProducts = ({
  category,
  subCategory,
}: {
  category: string;
  subCategory: string;
}) => {
  const { products = [] } = useContext(ShopContext) ?? {};
  const [related, setRelated] = useState<Product[]>([]);
  useEffect(() => {
    if (products?.length > 0) {
      let productsCopy = [...products];
      productsCopy = productsCopy.filter((item) => item.category == category);
      productsCopy = productsCopy.filter(
        (item) => item.subCategory == subCategory
      );
      setRelated(productsCopy.slice(0, 5));
    }
  }, [products, category, subCategory]);
  return (
    <div className="mt-24">
      <div className="text-center text-3xl py-2">
        <Title text1="RELATED" text2="PRODUCTS" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6">
        {related?.map((item, index) => (
          <Link key={index} onClick={() => window.scrollTo({top: 0, behavior: "smooth"})} to={`/product/${item._id}`}>
            <ProductItem
              key={index}
              id={item._id}
              name={item.name}
              image={item.image}
              price={item.price}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
