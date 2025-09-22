import React, { useEffect, useState } from 'react'
import { Button, Card, CardBody, Col, Row, Spinner } from 'reactstrap'
import NormalInput from '../inputs/NormalInput';

const ProductForm = ({onSubmit,prevState,isLoading}) => {

const categories=["Cosmetics","Essentials","HouseHolds"];

const [productData,setProductData]=useState({title:"",
  description:"",
  price:"",
  quantity:"",
  photo:"",
  category:""
})


useEffect(()=>{
  if(prevState?._id){
    setProductData({...prevState})
  }
},[prevState])

  return (
    <Card>
      <CardBody>
       <Row className='g-3 justify-content-center'>
        <Col md={12} className='d-flex flex-direction-row flex-wrap flex-md-nowrap gap-2 align-items-center'>
        <img src={productData?.photo} height={150} width={200} className=' object-fit-contain '  alt='product-picture'/>
        <NormalInput 
        className={"full-width"}
        label={"Enter Image URL"}
        placeholder={'Write the url of the image for the product'}
        type={"text"}
        value={productData?.photo}
        setValue={(v)=>setProductData((prev)=>({...prev,photo:v}))}
        />
        
        </Col>
        <Col md={6}>
        <NormalInput type={"text"}
        label={"Product title"}
        value={productData?.title}
        setValue={(v)=>setProductData((prev)=>({...prev,title:v}))}
        />
        </Col>
         <Col md={6}>
         <NormalInput type={"select"}
        label={"Product category"}
        options={categories}
        value={productData?.category}
        setValue={(v)=>setProductData((prev)=>({...prev,category:v}))}
        />
         </Col>
           <Col md={6}>
        <NormalInput type={"number"}
        label={"Product price"}
        value={productData?.price}
        setValue={(v)=>setProductData((prev)=>({...prev,price:v}))}
        />

        </Col>
          <Col md={6}>
        <NormalInput type={"number"}
        label={"Stock quantity"}
        value={productData?.quantity}
        setValue={(v)=>setProductData((prev)=>({...prev,quantity:v}))}
        />
        </Col>
        <Col md={12}>
        <NormalInput
        label={"Product description"}
        type={"text"}
        value={productData?.description}
        setValue={(v)=>setProductData((prev)=>({...prev,description:v}))}
        />
        </Col>
        <Col md={12}>
        <Button
        disabled={isLoading}
        onClick={()=>onSubmit(productData)}
        className='primary-gradient px-3 py-2'>{isLoading?<Spinner/>:"Submit"}</Button>
        </Col>
       </Row>

      </CardBody>
    </Card>
  )
}

export default ProductForm