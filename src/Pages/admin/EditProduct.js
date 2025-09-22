import { useLocation } from "react-router-dom"
import ProductForm from "../../components/forms/ProductForm"
import PageHeader from "../../components/globals/PageHeader"
import { useProducts } from "../../hooks";


const EditProduct = () => {
    const {state}=useLocation();
    const {handleEditProduct,isLoading}=useProducts();
  return (
    <div>
        <PageHeader
        title={"Edit product"}
        description={"Edit the product"}
    
        />

  <ProductForm isLoading={isLoading}
  onSubmit={handleEditProduct}
  prevState={state}
  />
    </div>
  )
}

export default EditProduct