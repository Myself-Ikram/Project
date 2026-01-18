import React, { useState } from "react";

const CategoryManager = () => {
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([
    "Electronics",
    "Books",
    "Clothing",
    "Home Appliances",
    "Sports",
  ]);

  // Handle form submit to add category
  const handleSubmit = (e) => {
    e.preventDefault();
    if (category.trim() === "") return;

    setCategories((prev) => [...prev, category.trim()]);
    setCategory("");
  };

  // Handle delete category
  const handleDelete = (index) => {
    setCategories((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="p-6 ">
      <h2 className="text-lg font-medium mb-4">Add Category</h2>

      {/* Form to add category */}
      <form onSubmit={handleSubmit} className="flex gap-3 mb-6  max-w-xl">
        <input
          type="text"
          placeholder="Category"
          className="input input-bordered w-full"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <button type="submit" className="btn btn-primary shadow-lg">
          Submit
        </button>
      </form>

      {/* Categories Table */}
      <div className="overflow-x-auto shadow-md rounded-lg  max-w-xl">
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
                  No categories added.
                </td>
              </tr>
            ) : (
              categories.map((cat, idx) => (
                <tr key={idx}>
                  <td>{cat}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(idx)}
                      className="btn btn-sm btn-error gap-2"
                    >
                      Delete
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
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
