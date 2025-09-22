// pages/ProductDetails.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, shallowEqual } from "react-redux";
import { Button, Card, CardBody, CardTitle, CardText, Badge } from "reactstrap";
import PageHeader from "../../components/globals/PageHeader";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const products = useSelector((state) => state.products, shallowEqual);
  const product = products.find((p) => p._id === id);

  if (!product) {
    return (
      <div className="prod-details-not-found">
        <h4>Product not found</h4>
        <Button color="primary" onClick={() => navigate(-1)}>
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="prod-details-container">
         <PageHeader title={product?.title} description={product._id} />
      <Card className="prod-details-card">
        <CardBody className="prod-details-card-body">
          <div className="prod-details-content">
            <div className="prod-details-image-section">
              {product.photo ? (
                <img
                  src={product.photo}
                  alt={product.title}
                  className="prod-details-image"
                />
              ) : (
                <div className="prod-details-no-image">
                  No Image
                </div>
              )}
            </div>
            <div className="prod-details-info">
              <CardTitle className="prod-details-title">{product.title}</CardTitle>
              <CardText className="prod-details-category">
                Category: {product.category}
              </CardText>
              <Badge 
                color={product.quantity ? "success" : "danger"} 
                className="prod-details-badge"
              >
                {product.quantity ? "In Stock" : "Out of Stock"}
              </Badge>
              <h5 className="prod-details-price">${Number(product.price).toFixed(2)}</h5>
              <p className="prod-details-description">
                {product.description || "No description available."}
              </p>
              <Button 
                color="secondary" 
                onClick={() => navigate(-1)}
                className="prod-details-back-btn"
              >
                Back
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default ProductDetails;