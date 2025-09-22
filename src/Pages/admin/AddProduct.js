import React from 'react'
import PageHeader from '../../components/globals/PageHeader'
import ProductForm from '../../components/forms/ProductForm'
import { useProducts } from '../../hooks'

const AddProduct = () => {

  const { handleAddProduct,isLoading } = useProducts();

  return (
    <div>
      <PageHeader
        description={"Add product"}
        title={'Add Products'}
      />
      <ProductForm
      isLoading={isLoading}
      onSubmit={handleAddProduct}
        prevState={{}}
      />
    </div>
  )
}

export default AddProduct