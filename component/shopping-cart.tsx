"use client";

import { useReducer, useState } from "react";
import ShoppingCartListItem from "./shopping-cart-list-item";

type ShoppingCartState = {
    items: string[]
}

type AddItemAction = { type: 'add', value: string}
type RemoveItemAction = {type: 'remove', value: string}
type EmptyItemsAction = { type: 'empty'}
export type StateAction = AddItemAction | RemoveItemAction | EmptyItemsAction;

const shoppingCartReducer = (state: ShoppingCartState, action: StateAction) => {

    /*
    const handleRemove = (item: string) => {
        setCart(() => {
            cart.filter(x => x !== item)
        })
    }
    */
    console.log("STATE:", JSON.stringify(state), "ACTION:", JSON.stringify(action));

    if (action.type === "add") {
        return {
            items: [
                ...state.items,
                action.value
            ]
        }
    } else if (action.type === "remove") {
        return {
            items: [
                ...state.items.filter(x => x !== action.value)
            ]
        }
    } else if (action.type === "empty") {
        return {
            //empty so theres no value to return
            items: []
        }
    } else {
        throw new Error("Not a valid type");
    }
};

const ShoppingCart = () => {
    //reducer
    const [state, dispatch] = useReducer(shoppingCartReducer, { items: [] })
    const [input, setInput] = useState("");

    const handleAdd = () => {
        dispatch ({
            type: "add",
            value: "input"
        });

        setInput("");
    }

    return (
        <div className="max-w-lg mx-auto py-5">
            <h1 className="text-2xl font-bold my-3">
                Shopping Cart
            </h1>
            <div className="flex flex-col">
                <label className="text-sm">Enter your item</label>
                <input type="text" className="border border-white" value={input} onChange={(e) => setInput(e.target.value)}></input>
                <button type="button" className="bg-blue-500" onClick={handleAdd}>Add</button>
            </div>
            <h2 className="text-lg font-bold my-3">Items</h2>
            {state.items.length === 0 ? (
                <p>No items in cart</p>
            ) : (
                <ul>
                    {state.items.map((x, index) => {
                        <ShoppingCartListItem 
                            key={`${x}${index}`}
                            item = {x}
                            dispatch={dispatch}
                        />
                    })}
                </ul>
            )}
            <button type="button" onClick={() => dispatch{}}>Clear Cart</button>
        </div>
    );
}

export default ShoppingCart;