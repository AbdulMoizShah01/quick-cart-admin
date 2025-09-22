import { SET_CUSTOMERS, SET_ORDERS, SET_PRODUCTS, SET_SETTINGS} from "../types"

export const setProducts=(payload)=>{
return {type:SET_PRODUCTS,payload:payload}
}
export const setOrders=(payload)=>{
    return {type:SET_ORDERS,payload:payload}
}

export const setCustomers=(payload)=>{
    return{type: SET_CUSTOMERS,payload:payload}
}
export const setSettings=(payload)=>{
    return {type:SET_SETTINGS,payload:payload}
}