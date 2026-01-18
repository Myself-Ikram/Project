import React, { useEffect, useState } from "react";
import axios from "axios";
import { hosturl } from "../constants/constant";
import {
  FiPlus,
  FiTrash2,
  FiEdit2,
  FiX,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

const api = axios.create({
  baseURL: hosturl,
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

const SubcategoryManager = () => {
  const [subcategories, setSubcategories] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    categoryId: "",
    subcategoryName: [{ name: "", image: null, preview: null }],
  });
  const [editId, setEditId] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [subRes, catRes] = await Promise.all([
        api.get("/subcategories"),
        api.get("/categories"),
      ]);
      setSubcategories(subRes.data);
      setCategories(catRes.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubcategoryChange = (index, value) => {
    const newSubs = [...formData.subcategoryName];
    newSubs[index].name = value;
    setFormData({ ...formData, subcategoryName: newSubs });
  };

  const handleImageChange = (index, file) => {
    const newSubs = [...formData.subcategoryName];
    newSubs[index].image = file;
    newSubs[index].preview = file ? URL.createObjectURL(file) : null;
    setFormData({ ...formData, subcategoryName: newSubs });
  };

  const addSubcategoryField = () => {
    setFormData({
      ...formData,
      subcategoryName: [...formData.subcategoryName, { name: "", image: null, preview: null }],
    });
  };

  const removeSubcategoryField = (index) => {
    const updated = formData.subcategoryName.filter((_, i) => i !== index);
    setFormData({ ...formData, subcategoryName: updated });
  };

  const handleSubmit = async () => {
    if (!formData.categoryId) return alert("Please select a category.");

    for (const item of formData.subcategoryName) {
      if (!item.name.trim()) {
        alert("Subcategory names cannot be empty.");
        return;
      }
    }

    const form = new FormData();
    form.append("categoryId", formData.categoryId);

    formData.subcategoryName.forEach((item, index) => {
      form.append(`subcategoryName[${index}][name]`, item.name);
      if (item.image) {
        form.append(`subcategoryName[${index}][image]`, item.image);
      }
    });

    try {
      setLoading(true);
      if (editId) {
        await api.put(`/subcategories/${editId}`, form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await api.post("/subcategories", form, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      setFormData({ categoryId: "", subcategoryName: [{ name: "", image: null, preview: null }] });
      setEditId(null);
      setShowCreateForm(false);
      await fetchData();
    } catch (error) {
      console.error(error);
      alert("Error saving subcategories.");
    } finally {
      setLoading(false);
    }
  };

const handleEdit = (sub) => {
  const editableData = sub.subcategoryName.map((item) => ({
    name: item.name,
    image: item.image, // ✅ Keep the DB path here
    preview: item.image ? `${hosturl}${item.image}` : null,
  }));

  setFormData({
    categoryId: sub.categoryId._id || sub.categoryId,
    subcategoryName: editableData,
  });

  setEditId(sub._id);
  setShowCreateForm(true);
  window.scrollTo({ top: 0, behavior: "smooth" });
};


  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this subcategory group?")) {
      try {
        setLoading(true);
        await api.delete(`/subcategories/${id}`);
        await fetchData();
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCancel = () => {
    setFormData({ categoryId: "", subcategoryName: [{ name: "", image: null, preview: null }] });
    setEditId(null);
    setShowCreateForm(false);
  };

  const toggleExpandCategory = (id) => {
    setExpandedCategory(expandedCategory === id ? null : id);
  };

  return (
    <div className="p-4 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h4 className="text-2xl font-bold text-gray-800">Subcategory</h4>
        <button
          onClick={() => {
            setShowCreateForm(!showCreateForm);
            if (editId) handleCancel();
          }}
          className="btn btn-primary gap-2"
        >
          {showCreateForm ? <FiX size={18} /> : <FiPlus size={18} />}
          {showCreateForm ? "Cancel" : "Create Subcategory Group"}
        </button>
      </div>

      {showCreateForm && (
        <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-100 transition-all duration-300">
          <h3 className="text-xl font-semibold mb-4">
            {editId ? "Edit Subcategory Group" : "Create New Subcategory Group"}
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                className="select select-bordered w-full"
                value={formData.categoryId}
                onChange={(e) =>
                  setFormData({ ...formData, categoryId: e.target.value })
                }
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat._id} value={cat._id}>
                    {cat.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subcategories</label>
              <div className="space-y-3">
                {formData.subcategoryName.map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-2 border p-3 rounded-md bg-gray-50">
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        placeholder="Enter subcategory name"
                        value={item.name}
                        onChange={(e) => handleSubcategoryChange(idx, e.target.value)}
                        className="input input-bordered flex-grow"
                      />
                      {formData.subcategoryName.length > 1 && (
                        <button
                          className="btn btn-sm btn-circle btn-error"
                          onClick={() => removeSubcategoryField(idx)}
                          type="button"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      )}
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageChange(idx, e.target.files[0])}
                      className="file-input file-input-bordered w-full"
                    />
                    {/* Preview Image */}
                    {item.preview && (
                      <img
                        src={item.preview}
                        alt={`Preview ${item.name || idx}`}
                        className="w-20 h-20 object-cover rounded border mt-1"
                      />
                    )}
                  </div>
                ))}
              </div>

              <button
                className="btn btn-sm btn-outline mt-3 gap-2"
                onClick={addSubcategoryField}
                type="button"
              >
                <FiPlus size={16} />
                Add Subcategory
              </button>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                className={`btn btn-primary flex-grow gap-2 ${loading ? "loading" : ""}`}
                onClick={handleSubmit}
                disabled={loading}
              >
                {editId ? "Update Group" : "Create Group"}
              </button>
              <button className="btn btn-outline flex-grow" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subcategory Listing */}
      {loading && subcategories.length === 0 ? (
        <div className="flex justify-center items-center h-64">
          <div className="loading loading-spinner loading-lg text-primary"></div>
        </div>
      ) : subcategories.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl shadow-sm">
          <div className="text-gray-400 mb-4">
            <FiChevronDown size={48} className="mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-700">No subcategory groups found</h3>
          <p className="text-gray-500 mt-2">
            Click "Create Subcategory Group" to add your first one
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Existing Subcategory Groups
          </h3>
          {subcategories.map((sub) => (
            <div
              key={sub._id}
              className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100"
            >
              <div
                className="flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50"
                onClick={() => toggleExpandCategory(sub._id)}
              >
                <div>
                  <h4 className="font-semibold text-gray-800">
                    {sub.categoryId?.title || "Uncategorized"}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {sub.subcategoryName.length} subcategories
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    className="btn btn-sm btn-circle btn-outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEdit(sub);
                    }}
                  >
                    <FiEdit2 size={14} />
                  </button>
                  <button
                    className="btn btn-sm btn-circle btn-outline btn-error"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(sub._id);
                    }}
                  >
                    <FiTrash2 size={14} />
                  </button>
                  {expandedCategory === sub._id ? (
                    <FiChevronUp size={18} className="text-gray-500" />
                  ) : (
                    <FiChevronDown size={18} className="text-gray-500" />
                  )}
                </div>
              </div>

              {expandedCategory === sub._id && (
                <div className="p-4 pt-0 border-t border-gray-100">
                  <ul className="space-y-2">
                    {sub.subcategoryName.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded"
                      >
                        <span className="text-gray-700">{item.name}</span>
                        {item.image && (
                          <img
                            src={`${hosturl}${item.image}`}
                            alt={item.name}
                            className="w-12 h-12 object-cover rounded border"
                          />
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SubcategoryManager;
