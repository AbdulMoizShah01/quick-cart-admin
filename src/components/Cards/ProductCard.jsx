// components/Cards/ListCard.js
import React, { useState } from "react";
import { Card, CardBody, CardTitle, CardText, Button, Badge } from "reactstrap";
import { FiEye, FiEdit, FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product, onEdit, onDelete, onView, variant = "card", delayIndex = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  // Card view
  if (variant === "card") {
    return (
      <Card
        className={`mb-4 product-card ${isHovered ? "hovered" : ""}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ animationDelay: `${delayIndex * 0.1}s` }}
      >
        <CardBody className="p-0">
          <div className="product-image-placeholder large">
            {product?.photo ? (
              <img src={product?.photo} alt={product?.title} />
            ) : (
              <div className="no-image d-flex align-items-center justify-content-center">
                No Image
              </div>
            )}
          </div>
          <div className="p-3">
            <CardTitle tag="h6" className="mb-1 fw-medium text-truncate">
              {product?.title || "Untitled Product"}
            </CardTitle>
            <CardText className="mb-2 small text-muted">
              Category: {product?.category || "Uncategorized"}
            </CardText>
            <div className="d-flex mb-2">
              <Badge color="success" className="me-1 badge-success">
                {product?.quantity ? "In Stock" : "Out of Stock"}
              </Badge>
            </div>
            <div className="d-flex justify-content-between align-items-center">
              <span className="price-tag">
                ${Number(product?.price) ? Number(product.price).toFixed(2) : "0.00"}
              </span>
              <div className="d-flex">
                <Button
                  color="outline-primary"
                  size="sm"
                  className="me-1 action-btn view-btn"
                  onClick={() => onView && onView(product)}
                >
                  <FiEye size={14} />
                </Button>
                <Button
                  color="outline-success"
                  size="sm"
                  className="me-1 action-btn edit-btn"
                  onClick={() => onEdit && onEdit(product)}
                >
                  <FiEdit size={14} />
                </Button>
                <Button
                  color="outline-danger"
                  size="sm"
                  className="action-btn delete-btn"
                  onClick={() => onDelete && onDelete(product)}
                >
                  <FiTrash2 size={14} />
                </Button>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>
    );
  }

  return null;
};

export default ProductCard;
