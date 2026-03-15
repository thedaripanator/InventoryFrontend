import React, { useEffect, useState } from "react";
import productService from "../services/productService";
import billingService from "../services/billingService";

/* Icons */

const IconSearch = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

export default function Billing() {

  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");

  const [cart, setCart] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await productService.getAllProducts();
    setProducts(data);
    setFiltered(data);
  };

  /* Search */

  const handleSearch = (value) => {

    setSearch(value);

    if (!value) {
      setFiltered(products);
      return;
    }

    const result = products.filter(p =>
      p.name.toLowerCase().includes(value.toLowerCase()) ||
      p.category?.name?.toLowerCase().includes(value.toLowerCase())
    );

    setFiltered(result);
  };

  /* Add to bill */

  const addToBill = (product) => {

    const exist = cart.find(i => i.productId === product.id);

    if (exist) {

      setCart(cart.map(i =>
        i.productId === product.id
          ? { ...i, quantity: i.quantity + 1 }
          : i
      ));

    } else {

      setCart([
        ...cart,
        {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: 1
        }
      ]);

    }
  };

  const changeQty = (id, qty) => {
    setCart(cart.map(i =>
      i.productId === id ? { ...i, quantity: qty } : i
    ));
  };

  const removeItem = (id) => {
    setCart(cart.filter(i => i.productId !== id));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  /* Create Bill */

  const createBill = async () => {

    const request = {
      customerName: name,
      phoneNumber: phone,
      items: cart.map(c => ({
        productId: c.productId,
        quantity: c.quantity
      }))
    };

    try {

      await billingService.createBill(request);

      alert("Bill Generated Successfully");

      setCart([]);
      setName("");
      setPhone("");

      loadProducts();

    } catch {
      alert("Billing Failed");
    }
  };

  return (

    <div>

      {/* Page Header */}

      <div className="page-header">
        <div className="page-header-text">
          <h1>Billing</h1>
          <p>Create customer bill and manage purchases</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: 20 }}>

        {/* LEFT SIDE PRODUCTS */}

        <div className="card" style={{ flex: 1 }}>

          <div className="card-header">
            <span className="card-title">Products</span>
          </div>

          <div className="card-body">

            {/* Search */}

            <div className="form-group">

              <label>Search Product / Category</label>

              <div style={{ position: "relative" }}>
                <span style={{
                  position: "absolute",
                  left: 10,
                  top: "50%",
                  transform: "translateY(-50%)"
                }}>
                  <IconSearch/>
                </span>

                <input
                  style={{ paddingLeft: 35 }}
                  value={search}
                  onChange={(e) => handleSearch(e.target.value)}
                  placeholder="Search product..."
                />
              </div>

            </div>

            {/* Product Table */}

            <div className="table-wrapper">

              <table>

                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th></th>
                  </tr>
                </thead>

                <tbody>

                  {filtered.map(p => (

                    <tr key={p.id}>

                      <td>{p.name}</td>

                      <td>
                        <span className="badge badge-yellow">
                          {p.category?.name}
                        </span>
                      </td>

                      <td>₹{p.price}</td>

                      <td style={{ textAlign: "right" }}>

                        <button
                          className="btn btn-primary btn-sm"
                          onClick={() => addToBill(p)}
                        >
                          Add
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE BILL */}

        <div className="card" style={{ flex: 1 }}>

          <div className="card-header">
            <span className="card-title">Bill</span>
          </div>

          <div className="card-body">

            {/* Customer */}

            <div className="form-group">
              <label>Customer Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            {/* Bill Items */}

            <div className="table-wrapper">

              <table>

                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th></th>
                  </tr>
                </thead>

                <tbody>

                  {cart.map(item => (

                    <tr key={item.productId}>

                      <td>{item.name}</td>

                      <td>

                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          style={{ width: 60 }}
                          onChange={(e) =>
                            changeQty(item.productId, Number(e.target.value))
                          }
                        />

                      </td>

                      <td>₹{item.price * item.quantity}</td>

                      <td>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => removeItem(item.productId)}
                        >
                          Remove
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

            {/* Total */}

            <h2 style={{ marginTop: 20 }}>
              Total: ₹{total}
            </h2>

            <button
              className="btn btn-primary"
              style={{ width: "100%", marginTop: 10 }}
              onClick={createBill}
            >
              Generate Bill
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}