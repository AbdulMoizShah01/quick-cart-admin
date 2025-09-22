import { setCustomers, setOrders, setProducts } from "./redux/actions"
import { getAllOfCollection } from "./utils";

const initialFetches = [

    {
        name: "Products", fetcher: async () => {

            let products = await getAllOfCollection("Products");
            console.log("products",products)
            return products;


        }
        , reduxAction: setProducts
    },
      {
        name: "Orders", fetcher: async () => {

            let products = await getAllOfCollection("Orders");
            console.log("orders",products)
            return products;


        }
        , reduxAction: setOrders
    },

    {
        name: "Users", fetcher: async()=> {
            let users = await getAllOfCollection("Users")
            return users;
        },
        reduxAction: setCustomers
    }


]





export default async function getInitialStates(reduxDispatchHook) {
    initialFetches?.forEach((obj) => {
        obj?.fetcher()?.then((data) => reduxDispatchHook(obj?.reduxAction(data)));
    })
}