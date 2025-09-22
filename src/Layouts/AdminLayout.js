import { Outlet } from "react-router-dom"
import Sidebar from "../components/globals/Sidebar"
import { useEffect, useState } from "react"
import getInitialStates from "../initialStates";
import { shallowEqual, useDispatch, useSelector } from "react-redux";


const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const dispatch=useDispatch();
    const reduxState=useSelector((s)=>s,shallowEqual)
    console.log("redux-state",reduxState)

useEffect(()=>{
    getInitialStates(dispatch);
},[])


    return (
        <div className="d-flex  ">
            <Sidebar isOpen={sidebarOpen} setisOpen={setSidebarOpen} />
            <div className="flex-1 p-3 p-md-4 full-width">
                <Outlet />
            </div>
        </div>
    )
}

export default AdminLayout