// pages/Products.js
import React, { useState } from 'react';
import { shallowEqual, useSelector } from 'react-redux';
import { Button, Card, CardBody, Table, Spinner } from 'reactstrap';
import PageHeader from '../../components/globals/PageHeader';
import { Link, useNavigate } from 'react-router-dom';
import { useProducts } from '../../hooks';
import ProductCard from '../../components/Cards/ProductCard';
import ProductsList from '../../components/list/ProductsList';
import { useSearch } from '../../utils';
import { CiGrid41 } from 'react-icons/ci';
import { FaList } from 'react-icons/fa';
import SearchBar from '../../components/inputs/SearchBar';


const Products = () => {
  const state = useSelector((s) => s, shallowEqual);
  const { currentItems, setValue, value } = useSearch(state?.products, (item) => {
    return `${item?.title} ${item?.description} ${item?.price}`
  })
  const ProductList = currentItems || [];
  const { handleDeleteProduct } = useProducts();
  const [viewMode, setViewMode] = useState('card');
  const navigateTo = useNavigate();

  const handleViewProduct = (product) => {
    navigateTo((`/products/${product?._id}`))
  };

  const handleEditProduct = (product) => {
    navigateTo("/edit-product", { state: product });
  };

  return (
    <>
      <PageHeader title="Products" description="Add, delete or edit products here" />
      <div className="products-page-container">


        <div className="view-controls-container">
          <div className="view-toggle-group">
            <button
              className={`view-toggle-btn ${viewMode === 'table' ? 'active' : ''}`}
              onClick={() => setViewMode('table')}
            >
              <FaList className="toggle-icon" />
              
            </button>
            <button
              className={`view-toggle-btn ${viewMode === 'card' ? 'active' : ''}`}
              onClick={() => setViewMode('card')}
            >
              <CiGrid41 className="toggle-icon" />
            </button>
          </div>
          <SearchBar

            placeholder={"Search product by name ,description or price"}
            setValue={setValue}
            value={value}

          />
          <Link to={"/add-product"} className="add-product-btn">
            <i className="fas fa-plus me-2"></i>Add Product
          </Link>
        </div>

        {ProductList?.length > 0 ? (
          <div className="products-content">
            {viewMode === 'table' ? (
              <div className="table-responsive">
                <Table hover className="products-table">
                  <thead>
                    <tr>
                      <th width="40%">Product</th>
                      <th width="15%">Category</th>
                      <th width="10%">Price</th>
                      <th width="15%">Status</th>
                      <th width="10%" className="text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ProductList?.map((product) => (
                      <ProductsList
                        key={product.id}
                        product={product}
                        variant="table"
                        onView={handleViewProduct}
                        onEdit={handleEditProduct}
                        onDelete={handleDeleteProduct}
                      />
                    ))}
                  </tbody>
                </Table>
              </div>
            ) : (
              <div className="products-grid">
                {ProductList?.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    variant="card"
                    onView={handleViewProduct}
                    onEdit={handleEditProduct}
                    onDelete={handleDeleteProduct}
                    delayIndex={index}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <Card className="no-products-card">
            <CardBody className="text-center py-5">
              <Spinner color="primary" />
              <p className="mt-3">Loading products...</p>
            </CardBody>
          </Card>
        )}
      </div>
    </>
  );
};

export default Products;