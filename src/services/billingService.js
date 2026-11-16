
import axios from "axios";

const API = "http://localhost:8081/billing";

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
