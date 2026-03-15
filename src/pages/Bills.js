import React, { useEffect, useState } from "react";
import billingService from "../services/billingService";

export default function Bills() {

  const [bills, setBills] = useState([]);

  useEffect(() => {
    loadBills();
  }, []);

  const loadBills = async () => {
    try {
      const res = await billingService.getAllBills();
      setBills(res.data);
    } catch {
      alert("Failed to load bills");
    }
  };

  return (

    <div>

      <div className="page-header">
        <div className="page-header-text">
          <h1>Invoices</h1>
          <p>View all generated bills</p>
        </div>
      </div>

      <div className="card">

        <div className="card-header">
          <span className="card-title">All Bills</span>
        </div>

        <div className="card-body">

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Total</th>
                </tr>
              </thead>

              <tbody>

                {bills.map(bill => (

                  <tr key={bill.id}>

                    <td>{bill.id}</td>

                    <td>{bill.customerName}</td>

                    <td>{bill.phoneNumber}</td>

                    <td>₹{bill.totalAmount}</td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>

  );
}