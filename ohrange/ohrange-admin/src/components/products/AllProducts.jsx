import React, { useEffect, useState } from "react";
import axios from "axios";
import { hosturl } from "../constants/constant";

const ProductTable = () => {
  const [products, setProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("pending");

  const token = localStorage.getItem("token");

  useEffect(() => {
    axios
      .get(`${hosturl}/vendor/product`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setProducts(res.data);
        applyFiltersAndSearch(res.data, "pending", search);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        showToast("Error fetching products", "error");
        setLoading(false);
      });
  }, []);

  const showToast = (message, type = "success") => {
    const toast = document.createElement("div");
    toast.className = `alert alert-${type === "error" ? "error" : "success"} shadow-lg mb-2`;
    toast.innerHTML = `<span>${message}</span>`;
    const container = document.getElementById("toast-container");
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  };

  const handleApprove = (id, adminPercentage, gstPercentage) => {
    if (adminPercentage === "") {
      showToast("Please enter a valid admin percentage.", "error");
      return;
    }

    axios
      .patch(
        `${hosturl}/vendor/product/${id}/admin`,
        { adminPercentage: Number(adminPercentage), 
          gstPercentage: Number(gstPercentage),adminAccepted: true },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then(() => {
        showToast("Product approved!");
        const updated = products.map((p) =>
          p._id === id
            ? { ...p, adminAccepted: true, adminPercentage: Number(adminPercentage),gstPercentage: Number(gstPercentage) }
            : p
        );
        setProducts(updated);
        applyFiltersAndSearch(updated, filter, search);
      })
      .catch((err) => {
        console.error("Approval failed", err);
        showToast("Approval failed!", "error");
      });
  };
const handlePercentageChange = (id, value, field) => {
  const updated = products.map((p) =>
    p._id === id
      ? { ...p, [field]: value === "" ? "" : Number(value) }
      : p
  );
  setProducts(updated);
  applyFiltersAndSearch(updated, filter, search);
};


  const applyFiltersAndSearch = (data = products, filterType = filter, searchText = search) => {
    let filtered = [...data];

    if (filterType === "approved") {
      filtered = filtered.filter((p) => p.adminAccepted);
    } else if (filterType === "pending") {
      filtered = filtered.filter((p) => !p.adminAccepted);
    }

    if (searchText.trim() !== "") {
      const lower = searchText.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.productName.toLowerCase().includes(lower) ||
          p.vendorId.username.toLowerCase().includes(lower) ||
          p.vendorId.email.toLowerCase().includes(lower)
      );
    }

    setDisplayedProducts(filtered);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    applyFiltersAndSearch(products, filter, value);
  };

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    applyFiltersAndSearch(products, newFilter, search);
  };

  if (loading) return <div className="text-center p-10">Loading...</div>;

  return (
    <div className="p-6 bg-base-200 min-h-screen">
      <h2 className="text-2xl font-bold mb-4">Product Approval Panel</h2>

      {/* Toast container */}
      <div id="toast-container" className="toast toast-top toast-end z-50 fixed"></div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by product, vendor name or email"
          className="input input-bordered w-full sm:w-1/2"
          value={search}
          onChange={handleSearchChange}
        />

        <div className="flex gap-2 mt-2 sm:mt-0">
          <button
            className={`btn btn-sm ${filter === "pending" ? "btn-active btn-warning" : ""}`}
            onClick={() => handleFilterChange("pending")}
          >
            Pending
          </button>
          <button
            className={`btn btn-sm ${filter === "approved" ? "btn-active btn-success" : ""}`}
            onClick={() => handleFilterChange("approved")}
          >
            Approved
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full rounded-lg shadow-md bg-base-100">
          <thead className="text-base font-semibold bg-neutral text-neutral-content">
            <tr>
              <th>#</th>
              <th>Image</th>
              <th>Product</th>
              <th>Category</th>
              <th>Vendor</th>
              <th>Unit</th>
              <th>Price (₹)</th>
              <th>MRP (₹)</th>
              <th>Stock</th>
              <th>Admin %</th>
              <th>Gst %</th>

              {filter === "pending" && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {displayedProducts.length > 0 ? (
              displayedProducts.map((prod, idx) => (
                <tr key={prod._id}>
                  <td>{idx + 1}</td>
                  <td>
                    <div className="avatar">
                      <div className="w-12 h-12 mask mask-squircle">
                        <img
                          src={`${hosturl}${prod.productImages[0]}`}
                          alt={prod.productName}
                        />
                      </div>
                    </div>
                  </td>
                  <td>{prod.productName}</td>
                  <td>{prod.categoryId?.title || "N/A"}</td>
                  <td>
                    {prod.vendorId?.username}
                    <br />
                    <span className="text-xs text-gray-500">{prod.vendorId?.email}</span>
                  </td>
                  <td>{prod.unit}</td>
                  <td>{prod.price}</td>
                  <td>{prod.mrp}</td>
                  <td>{prod.stockQuantity}</td>
                  <td>
                    {filter === "pending" ? (
                      <input
                    type="number"
                    min={0}
                    max={100}
                    className="input input-bordered input-sm w-20"
                    value={prod.adminPercentage === "" ? "" : prod.adminPercentage}
                    onChange={(e) => handlePercentageChange(prod._id, e.target.value, "adminPercentage")}
                    disabled={prod.adminAccepted}
                  />

                    ) : (
                      <span>{prod.adminPercentage}%</span>
                    )}
                  </td>
                  <td>
                    {filter === "pending" ? (
                    <input
                      type="number"
                      min={0}
                      max={100}
                      className="input input-bordered input-sm w-20"
                      value={prod.gstPercentage === "" ? "" : prod.gstPercentage}
                      onChange={(e) => handlePercentageChange(prod._id, e.target.value, "gstPercentage")}
                      disabled={prod.adminAccepted}
                    />

                    ) : (
                      <span>{prod.gstPercentage}%</span>
                    )}
                  </td>
                  {filter === "pending" && (
                    <td>
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => handleApprove(prod._id, prod.adminPercentage)}
                      >
                        Approve
                      </button>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={filter === "pending" ? 11 : 10} className="text-center py-4">
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductTable;
