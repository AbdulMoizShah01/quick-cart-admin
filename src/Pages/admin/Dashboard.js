// Dashboard.js
import React, { useMemo } from "react";
import PageHeader from "../../components/globals/PageHeader";
import { Card, CardBody, Row, Col } from "reactstrap";
import { shallowEqual, useSelector } from "react-redux";
import DashboardCards from "../../components/Cards/DashboardCards";

// Recharts
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  Legend,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const { orders, products, customers } = useSelector((state) => state, shallowEqual);

  // Compute stats
  const stats = useMemo(() => {
    const ordersCount = orders?.length || 0;
    const totalRevenue = orders.reduce((acc, order) => acc + (order?.total || 0), 0);
    const productsCount = products?.length || 0;
    const customersCount = customers?.length || 0;

    const getTrend = (value) => (value % 2 === 0 ? "up" : "down");

    return {
      orders: {
        count: ordersCount,
        value: totalRevenue,
        percentage: 12.5,
        trend: getTrend(ordersCount),
      },
      customers: {
        count: customersCount,
        value: customersCount,
        percentage: 8.2,
        trend: getTrend(customersCount),
      },
      products: {
        count: productsCount,
        value: productsCount,
        percentage: 3.2,
        trend: getTrend(productsCount),
      },
    };
  }, [orders, products, customers]);

  // Generate mock analytics data (group orders by month for charts)
  const chartData = useMemo(() => {
    if (!orders || orders.length === 0) return [];

    // Group orders by month (assuming order.date exists)
    const grouped = {};
    orders.forEach((order) => {
      const date = new Date(order.date || Date.now());
      const month = date.toLocaleString("default", { month: "short" });
      if (!grouped[month]) grouped[month] = { month, revenue: 0, orders: 0 };
      grouped[month].revenue += order.total || 0;
      grouped[month].orders += 1;
    });

    return Object.values(grouped);
  }, [orders]);

  return (
    <div>
      <PageHeader title="Dashboard" description="Your daily analytics" />

      <div className="dashboard-container">
        <DashboardCards stats={stats} />

        <Row className="mt-5">
          <Col md="12">
            <Card className="analytics-card">
              <CardBody>
                <h4 className="mb-4">Revenue Growth (Line Chart)</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="revenue" stroke="#8884d8" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardBody>
            </Card>
          </Col>

          <Col md="12" className="mt-4">
            <Card className="analytics-card">
              <CardBody>
                <h4 className="mb-4">Orders Growth (Bar Chart)</h4>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="orders" fill="#82ca9d" />
                  </BarChart>
                </ResponsiveContainer>
              </CardBody>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default Dashboard;
