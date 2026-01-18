import React, { useState, useEffect } from "react";
import axios from "axios";
import { hosturl } from "../constants/constant";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CategoryManager = () => {
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const token = localStorage.getItem("token");

  const fetchCategories = async () => {
    try {
      const res = await axios.get(`${hosturl}/categories`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCategories(res.data);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
      toast.error("Failed to load categories");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (category.trim() === "") {
      toast.warn("Category name cannot be empty");
      return;
    }

    try {
      if (editMode) {
        await axios.patch(
          `${hosturl}/categories/${editingId}`,
          { name: category },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        toast.success("Category updated successfully");
      } else {
        await axios.post(
          `${hosturl}/categories`,
          { name: category },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        toast.success("Category added successfully");
      }

      setCategory("");
      setEditMode(false);
      setEditingId(null);
      fetchCategories();
    } catch (err) {
      console.error("Error saving category:", err);
      toast.error("Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`${hosturl}/categories/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.info("Category deleted");
      fetchCategories();
    } catch (err) {
      console.error("Delete failed:", err);
      toast.error("Failed to delete category");
    }
  };

  const handleEdit = (id, name) => {
    setEditMode(true);
    setEditingId(id);
    setCategory(name);
  };

  return (
    <div className="p-6">
      <ToastContainer position="top-right" autoClose={3000} hideProgressBar />

      <h2 className="text-lg font-medium mb-4">
        {editMode ? "Edit Category" : "Add Category"}
      </h2>

      <form onSubmit={handleSubmit} className="flex gap-3 mb-6 max-w-xl">
        <input
          type="text"
          placeholder="Category"
          className="input input-bordered w-full"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <button type="submit" className="btn btn-primary shadow-lg">
          {editMode ? "Update" : "Submit"}
        </button>
      </form>

      <div className="overflow-x-auto shadow-md rounded-lg max-w-xl">
        <table className="table w-full table-zebra">
          <thead className="bg-base-200">
            <tr>
              <th>Category</th>
              <th>Operations</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td colSpan={2} className="text-center italic text-gray-500">
                  No categories found.
                </td>
              </tr>
            ) : (
              categories.map((cat) => (
                <tr key={cat._id}>
                  <td>{cat.name}</td>
                  <td className="flex gap-2">
                    <button
                      onClick={() => handleEdit(cat._id, cat.name)}
                      className="btn btn-sm btn-info"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(cat._id)}
                      className="btn btn-sm btn-error"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CategoryManager;
