// pages/OrderDetails.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector, shallowEqual } from "react-redux";
import { Table, Card, CardBody, Button } from "reactstrap";
import PageHeader from "../../components/globals/PageHeader";

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const orders = useSelector((state) => state?.orders || [], shallowEqual);
  const customers = useSelector((state) => state?.customers || [], shallowEqual);
  const products = useSelector((state) => state?.products || [], shallowEqual);

  // Find the order
  const order = orders.find((o) => o._id === id);

  if (!order) {
    return <p>Order not found.</p>;
  }

  // Find the customer for this order
  const customer = customers.find((c) => c._id === order.user);





  return (
    <div className="order-details-container">
      <PageHeader title="Order Details" description="View complete order information" />

      {/* Order Info */}
      <Card className="mb-4">
        <CardBody>
          <h5>Order Info</h5>
          <p><strong>Order ID:</strong> {order._id}</p>
          <p><strong>Total:</strong> ${order.total}</p>
          <p><strong>Created At:</strong> {new Date(order.createdAt).toLocaleString()}</p>
        </CardBody>
      </Card>

      {/* Customer Info */}
      {customer && (
        <Card className="mb-4">
          <CardBody>
            <h5>Customer Info</h5>
            <p><strong>First Name:</strong> {customer.firstName}</p>
            <p><strong>Last Name:</strong> {customer.lastName}</p>
            <p><strong>Email:</strong> {customer.email}</p>
            <p><strong>Role:</strong> {customer.role}</p>
          </CardBody>
        </Card>
      )}

      {/* Items */}
      <div className="orders-table-container">
        <h5>Items in Order</h5>
        <Table bordered hover className="orders-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Product</th>
              <th>Price</th>
            </tr>
          </thead>
            <tbody>
      {order.items?.map((id, index) => {
        // Find product in products array
        const product = products.find((p) => p._id === id);
        console.log("produts.............................",product)
        return (
          <tr key={index}>
            <td>{index + 1}</td>
            <td>{product ? product.title : "Unknown Product"}</td>
            <td>${product ? product.price.toFixed(2) : "0.00"}</td>
          </tr>
        );
      })}
      <tr>
      <th>Sub Total</th>
      <td>{order?.total}</td>
      </tr>
    </tbody>
    
        </Table>
        
      </div>

      {/* Back button */}
      <Button color="secondary" onClick={() => navigate("/orders")} className="mt-3">
        ← Back to Orders
      </Button>
    </div>
  );
};

export default OrderDetails;
