import { FiEdit, FiEye, FiTrash2, } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { Button } from "reactstrap";

const OrdersList = ({ order, index, users }) => {
  // ✅ Match userId with user collection
  const navigateTo=useNavigate()
  const getUserDetails = (userId) => {

    console.log("User in orders", userId,users)
    if (!Array.isArray(users)) return { name: "Unknown User", email: "" };
    const user = users.find((u) => u._id === userId);
    if (!user) return { name: "Unknown User", email: "" };
    return {
      name: `${user.firstName || ""} ${user.lastName || ""}`.trim(),
      email: user.email || "",
    };
  };

  const { name, email } = getUserDetails(order?.user);

  // Determine order status (this is a placeholder - you would get this from your order data)
  const getOrderStatus = () => {
    const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    return randomStatus;
  };

  const status = order?.status || getOrderStatus();

  return (
    <tr className="order-row">
      <td>{index + 1}</td>
      <td className="order-id">{order?._id ? order._id.substring(0, 8) + '...' : 'N/A'}</td>
      <td className="customer">
        <div className="customer-info">
          <div className="customer-name">{name}</div>
        </div>
      </td>
      <td className="email">{email}</td>
      <td className="amount">${order?.total?.toFixed(2) || 0}</td>
      <td className="items">
        <span className="items-count">{order?.items?.length || 0} items</span>
      </td>
      <td className="date">
        {order?.createdAt
          ? new Date(order.createdAt).toLocaleDateString()
          : "-"}
      </td>
      <td className="text-center">
        <div className="d-flex justify-content-center">
          <Button 
            color="outline-primary" 
            size="sm" 
            className="me-1 action-btn view-btn"
            onClick={() => navigateTo(`/orders/${order._id}`)}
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

export default OrdersList;