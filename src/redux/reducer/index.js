import { DefaultSettings } from "../../config";
import { SET_CART, SET_PRODUCTS, SET_USER, SET_ORDERS, SET_CUSTOMERS, SET_SETTINGS } from "../types"



export const rootState = {
    user: null,
    customers: [],
    products: [],
    cart: { items: [] },
    orders: [],
    settings:DefaultSettings



}

export const dataReducer = (initialState = rootState, action) => {
    let type = action.type;
    switch (type) {
        case SET_PRODUCTS: return { ...initialState, products: action.payload }
        case SET_CART: return { ...initialState, cart: action.payload }
        case SET_USER: return { ...initialState, user: action.payload }
        case SET_ORDERS: return { ...initialState, orders: action.payload }
        case SET_CUSTOMERS: return { ...initialState, customers: action.payload }
        case SET_SETTINGS:return {...initialState,settings:action.payload}


        //create new state-handlers here

        default: return { ...initialState }


    }

}