
import axios from "axios";

const API = "https://inventorybackend-09du.onrender.com/billing";

const createBill = (data) => {
  return axios.post(`${API}/create`, data);
};

const getAllBills = () => {
  return axios.get(`${API}/allbills`);
};

const billingService = {
  createBill,
  getAllBills
};

export default billingService;
