import { useState } from "react";
import { shallowEqual, useDispatch, useSelector } from "react-redux"
import { createUniqueId, deleteData, saveData, useNavigations } from "../utils";
import { setProducts } from "../redux/actions";

export const useProducts = () => {
    const reduxProducts = useSelector((s) => s?.products ?? [], shallowEqual);
    const [isLoading, setisLoading] = useState(false);
    const dispatch = useDispatch();
    const {goBack}=useNavigations()

    const handleAddProduct = async (data) => {
        setisLoading(true);
        let obj = { ...data, _id: createUniqueId(), price: Number(data?.price), quantity: Number(data?.quantity) }
        try {
            await saveData("Products", obj);
            let array = [obj, ...reduxProducts];
            dispatch(setProducts(array));
            setisLoading(false);
             goBack()
        }
        catch (e) {
            console.error(e);
            setisLoading(false);
        }

    }


    const handleEditProduct = async (data) => {
        setisLoading(true);
        let obj = { ...data, price: Number(data?.price), quantity: Number(data?.quantity) }
        try {
            await saveData("Products", obj);
            let array = [...reduxProducts];
            let index=array?.findIndex((item)=>item?._id===obj?._id);
            array[index]=obj;
            dispatch(setProducts(array));
            setisLoading(false);
            goBack()
        
        }
        catch (e) {
            console.error(e);
            setisLoading(false);
        }
    }

    const handleDeleteProduct=async(obj)=>{
          await  deleteData("Products",obj);
          let array=[...reduxProducts]?.filter((item)=>item?._id!==obj?._id);
          dispatch(setProducts(array));

          
    }

    return { products: reduxProducts, handleAddProduct,handleEditProduct, isLoading,handleDeleteProduct }
}