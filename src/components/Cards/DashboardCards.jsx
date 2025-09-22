// components/DashboardCards.js
import React from "react";
import { Card, CardBody, Row, Col } from "reactstrap";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaUsers, FaBox, FaArrowUp, FaArrowDown } from "react-icons/fa";

const DashboardCards = ({ stats }) => {
  return (
    <Row className="dashboard-cards overflow-auto">
      {/* Orders */}
      <Col lg="4" md="6" className="mb-4">
        <Link to="/orders" className="dashboard-card-link">
          <Card className="dashboard-card h-100">
            <CardBody className="p-4">
              <div className="card-icon orders"><FaShoppingCart /></div>
              <h3 className="card-title">Orders</h3>
              <div className="card-value">${stats.orders.value.toLocaleString()}</div>
              <div className="card-count">{stats.orders.count} Orders</div>
              <div className={`card-trend ${stats.orders.trend}`}>
                {stats.orders.trend === "up" ? <FaArrowUp /> : <FaArrowDown />}
                <span>{stats.orders.percentage}%</span>
              </div>
            </CardBody>
          </Card>
        </Link>
      </Col>

      {/* Customers */}
      <Col lg="4" md="6" className="mb-4">
        <Link to="/customers" className="dashboard-card-link">
          <Card className="dashboard-card h-100">
            <CardBody className="p-4">
              <div className="card-icon customers"><FaUsers /></div>
              <h3 className="card-title">Customers</h3>
              <div className="card-value">{stats.customers.value.toLocaleString()}</div>
              <div className="card-count">{stats.customers.count} Customers</div>
              <div className={`card-trend ${stats.customers.trend}`}>
                {stats.customers.trend === "up" ? <FaArrowUp /> : <FaArrowDown />}
                <span>{stats.customers.percentage}%</span>
              </div>
            </CardBody>
          </Card>
        </Link>
      </Col>

      {/* Products */}
      <Col lg="4" md="6" className="mb-4">
        <Link to="/products" className="dashboard-card-link">
          <Card className="dashboard-card h-100">
            <CardBody className="p-4">
              <div className="card-icon products"><FaBox /></div>
              <h3 className="card-title">Products</h3>
              <div className="card-value">{stats.products.value.toLocaleString()}</div>
              <div className="card-count">{stats.products.count} Products</div>
              <div className={`card-trend ${stats.products.trend}`}>
                {stats.products.trend === "up" ? <FaArrowUp /> : <FaArrowDown />}
                <span>{stats.products.percentage}%</span>
              </div>
            </CardBody>
          </Card>
        </Link>
      </Col>
    </Row>
  );
};

export default DashboardCards;
