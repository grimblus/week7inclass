import { ActionDispatch } from "react";
import { StateAction } from "./shopping-cart";

interface ShoppingCartListItemProps {
    item: string;
    value: string;
    dispatch: ActionDispatch<[action: StateAction]>
}

const ShoppingCartListItem = ({ item, value }: ShoppingCartListItemProps) => {
    const handleRemove = () => {
        dispatchEvent({
            type: "remove",
            value: item
        })
    }

    return (
        <li className="flex flex-row gap-4 my-2">
            <span>{item}</span>
            <button type="button" className="bg-red-500 rounded-md w-10 h-10">-</button>
        </li>
    )
}

export default ShoppingCartListItem;