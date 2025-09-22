import { Component } from "react";
import Dashboard from "./Pages/admin/Dashboard";
import Login from "./Pages/auth/Login";
import Products from "./Pages/admin/Products";
import Orders from "./Pages/admin/Orders";
import Customers from "./Pages/admin/Customers";
import AddProduct from "./Pages/admin/AddProduct";
import EditProduct from "./Pages/admin/EditProduct";
import ProductDetails from "./Pages/admin/ProductDetails";
import CustomerDetails from "./Pages/admin/CustomerDetails";
import OrderDetails from "./Pages/admin/OrderDetails";

export const routes = {
    adminRoutes: [
        { path: "/", Component: Dashboard },
        { path: "/dashboard", Component: Dashboard},
        { path: "/products", Component: Products},
        { path: "/orders", Component: Orders},
        { path: "/customers", Component: Customers},
        {path:"/add-product",Component:AddProduct},
        {path:"/edit-product",Component:EditProduct},
        { path: "/products/:id", Component: ProductDetails},
        {path: "/customers/:id", Component: CustomerDetails },
        {path: "/orders/:id", Component: OrderDetails}


    ],
    authRoutes: [
        { path: "/", Component: Login }
    ]
}
