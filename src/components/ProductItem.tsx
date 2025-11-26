import { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import { Link } from "react-router-dom";

interface ProductItemProps {
    id: string;
    name: string;
    price: number;
    image: string[];
}

function ProductItem({ id, name, price, image }: ProductItemProps) {
    const {currency = "$"} = useContext(ShopContext) ?? {};   // Providing a default value in case context is undefined
    return (
        <Link to={`/product/${id}`} className="text-gray-700 cursor-pointer">
            <div className="overflow-hidden">
                <img src={image[0]} alt='' className="hover:scale-110 transition ease-in-out" />
                <p className="pt-3 pb-1 text-sm">{name}</p>
                <p className="text-sm font-medium">{currency}{price}</p>
            </div>
        </Link>
    );
}

export default ProductItem;
