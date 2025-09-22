import {Button, Badge } from 'reactstrap';
import { useState } from 'react';
import { FiEye, FiEdit, FiTrash2 } from 'react-icons/fi';

const ProductsList= ({ product, onView, onEdit, onDelete, variant = 'card', delayIndex = 0 }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <tr 
      className={`product-row ${isHovered ? 'hovered' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <td>
        <div className="d-flex align-items-center">
          <div className="product-image-placeholder small">
            {product?.photo ? (
              <img src={product?.photo} alt={product.title} />
            ) : (
              <div className="no-image">No Image</div>
            )}
          </div>
          <div className="product-info">
            <div className="fw-medium">{product?.title || 'Untitled Product'}</div>
            <div className="small text-muted">ID: {product?._id || 'N/A'}</div>
          </div>
        </div>
      </td>
      <td>
        <span className="text-capitalize">{product?.category || 'Uncategorized'}</span>
      </td>
      <td>
        <span className="price-tag">
           ${Number(product?.price) ? Number(product.price).toFixed(2) : '0.00'}
        </span>
      </td>
      <td>
        <Badge color="success" className="me-1 badge-success">
          {product?.quantity ? 'In Stock' : 'Out of Stock'}
        </Badge>
      </td>
      <td className="text-center">
        <div className="d-flex justify-content-center">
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
      </td>
    </tr>
  );
};
export default ProductsList