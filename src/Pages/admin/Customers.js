// pages/Customers.js
import React from "react";
import { shallowEqual, useSelector } from "react-redux";
import { Table } from "reactstrap";
import CustomerList from "../../components/list/CustomerList";
import PageHeader from "../../components/globals/PageHeader";
import { useSearch } from "../../utils";
import SearchBar from "../../components/inputs/SearchBar";

const Customers = () => {

  const state = useSelector((s) => s, shallowEqual);
  const { currentItems, setValue, value } = useSearch(state?.customers, (item) => {
    const userName= `${item?.firstName} ${item?.lastName} `;
    return `${item?._id} ${userName} ${item?.email}`
  })
  const users = currentItems || [];
  console.log("Customer list from customer page",users)

  return (
    <>
    <PageHeader title="Customers" description="View your customers here" />
    <div className="orders-container">
      
       <SearchBar
        placeholder={"Search Orders by Id, name or email"}
        setValue={setValue}
        value={value}
        className="m-3"
      />

      {users.length === 0 ? (
        
        <p>No customers found</p>
      ) : (
          <div className="orders-table-container">
        <Table bordered hover className="orders-table">
          <thead>
            <tr>
              <th>#</th>
              <th>User ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Created At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <CustomerList key={user._id} user={user} index={index} />
            ))}
          </tbody>
        </Table>
        </div>
      )}
    </div>
    </>
  );
};

export default Customers;
