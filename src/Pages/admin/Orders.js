// pages/Orders.js
import React from "react";
import { shallowEqual, useSelector } from "react-redux";
import { Table } from "reactstrap";
import OrdersList from "../../components/list/OrdersList";
import PageHeader from "../../components/globals/PageHeader";
import { useSearch } from "../../utils";
import SearchBar from "../../components/inputs/SearchBar";

const Orders = () => {
  const state = useSelector((state) => state, shallowEqual);

  const users = useSelector((state) => state?.customers || []);
  // Search across _id, user, and email
  const { currentItems, setValue, value } = useSearch(
    state?.orders,
    (item) => {
       const user = users?.find((u) => u._id === item?.user);
       const userName= `${user?.firstName} ${user?.lastName} `;
      return `${item?._id ?? ""} ${userName ?? ""} ${user?.email ?? ""}`}
  );

  const orders = currentItems || [];

  return (
    <>
       <PageHeader title="Orders" description="Maintain your Orders here" />
    <div className="orders-container">
   

      <SearchBar
        placeholder={"Search Orders by Id, name or email"}
        setValue={setValue}
        value={value}
        className="m-3"
      />

      {orders.length === 0 ? (
        <p className="no-orders">No orders found</p>
      ) : (
        <div className="orders-table-container">
          <Table bordered hover className="orders-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Total</th>
                <th>Items</th>
                <th>Created At</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <OrdersList
                  key={order._id}
                  order={order}
                  index={index}
                  users={users}
                />
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </div>
    </>
  );
};

export default Orders;
