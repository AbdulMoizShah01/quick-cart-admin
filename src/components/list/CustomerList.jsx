// components/CustomerCard.js
import React from "react";
import { FiEye, FiTrash2 } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { Button } from "reactstrap";


const CustomerList = ({ user, index }) => {

  const navigateTo=useNavigate();
  
  return (
    <tr className="order-row" key={user._id}>
      <td>{index + 1}</td>
      <td>{user._id}</td>
      <td>{user.firstName} {user.lastName}</td>
      <td>{user.email}</td>
      <td>{user.role}</td>
      <td>
        {user.createdAt
          ? new Date(user.createdAt).toLocaleDateString()
          : "-"}
      </td>

   <td className="text-center">
           <div className="d-flex justify-content-center">
             <Button 
               color="outline-primary" 
               size="sm" 
               className="me-1 action-btn view-btn"
                onClick={() => navigateTo(`/customers/${user._id}`)}
             >
               <FiEye size={14} />
             </Button>
        
            
             <Button 
               color="outline-danger" 
               size="sm" 
               className="action-btn delete-btn"
               
             >
               <FiTrash2 size={14} />
             </Button>
           </div>
      </td>
    </tr>
  );
};

export default CustomerList;
