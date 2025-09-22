// pages/CustomerDetails.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useSelector, shallowEqual } from "react-redux";
import { Table, Card, CardBody } from "reactstrap";
import PageHeader from "../../components/globals/PageHeader";

const CustomerDetails = () => {
  const { id } = useParams();

  // Get customers + orders from Redux
  const customers = useSelector((state) => state?.customers || [], shallowEqual);
  const orders = useSelector((state) => state?.orders?.items || [], shallowEqual);

  // Find the customer
  const customer = customers.find((c) => c._id === id);

  // Get all orders placed by this customer
  const customerOrders = orders.filter((o) => o.user === id);

  if (!customer) {
    return <p>Customer not found.</p>;
  }

  return (
    <div className="customer-details-container">
      <PageHeader title="Customer Details" description="View customer profile and purchase history" />

      {/* Customer Info */}
      <Card className="mb-4">
        <CardBody>
          <h5>Customer Info</h5>
          <p><strong>User ID:</strong> {customer?._id}</p>
          <p><strong>First Name:</strong> {customer?.firstName}</p>
          <p><strong>Last Name:</strong> {customer?.lastName}</p>
          <p><strong>Email:</strong> {customer?.email}</p>
          <p><strong>Role:</strong> {customer?.role}</p>
          <p><strong>Created At:</strong> {new Date(customer.createdAt).toLocaleString()}</p>
        </CardBody>
      </Card>

     

      {/* Back link */}
      <Link to="/customers" className="btn btn-secondary mt-3">← Back to Customers</Link>
    </div>
  );
};

export default CustomerDetails;
