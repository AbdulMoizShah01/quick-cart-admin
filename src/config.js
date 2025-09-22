import { BiCart } from "react-icons/bi";
import { FaUser } from "react-icons/fa6";
import { IoMdDocument } from "react-icons/io";
import { MdDashboard } from "react-icons/md";

export const sidebarLinks = [
    { title: "Dashboard", path: "/",icon:MdDashboard },
    { title: "Products", path: "/products",icon:BiCart },
    { title: "Customers", path: "/customers",icon:FaUser },
    { title: "Orders", path: "/orders",icon:IoMdDocument },


]

export const defaultThemes=[
    {sidebarColor:"primary-gradient",
        bodyColor:"bs-body-bg",
        headerColor:"primary-gradient",
        id:1
    },
     {sidebarColor:"primary-gradient-2",
        bodyColor:"bs-body-bg",
        headerColor:"primary-gradient-2",
          id:2
    },
     {sidebarColor:"primary-gradient-3",
        bodyColor:"bs-body-bg",
        headerColor:"primary-gradient-3",
          id:3
    },
     {sidebarColor:"primary-gradient-3",
        bodyColor:"primary-grey",
        headerColor:"primary-gradient-3",
          id:4
    }
]

export const DefaultSettings={
    theme:defaultThemes[0]

}