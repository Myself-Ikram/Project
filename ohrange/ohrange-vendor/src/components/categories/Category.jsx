import React, { useEffect, useState } from "react";
import axios from "axios";
import { hosturl } from "../constants/constant";
import { FiPlus, FiEdit2, FiTrash2, FiImage, FiX, FiChevronDown } from "react-icons/fi";

const token = localStorage.getItem("token");

const api = axios.create({
  baseURL: `${hosturl}`,
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState({ 
    title: "", 
    imageFile: null, 
    imagePreview: null 
  });
  const [editingCategory, setEditingCategory] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch categories on mount
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await api.get("/categories");
      setCategories(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Create category
  const handleCreate = async () => {
    try {
      if (!newCategory.title || !newCategory.imageFile) {
        alert("Please enter title and select an image.");
        return;
      }

      const formData = new FormData();
      formData.append("title", newCategory.title);
      formData.append("image", newCategory.imageFile);

      const res = await api.post("/categories", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setCategories([...categories, res.data]);
      setNewCategory({ title: "", imageFile: null, imagePreview: null });
      setShowCreateForm(false);
      
      if (newCategory.imagePreview) {
        URL.revokeObjectURL(newCategory.imagePreview);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Delete category
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    
    try {
      await api.delete(`/categories/${id}`);
      setCategories(categories.filter((cat) => cat._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // Update category
  const handleUpdate = async () => {
    try {
      if (!editingCategory.title) {
        alert("Title cannot be empty.");
        return;
      }

      const formData = new FormData();
      formData.append("title", editingCategory.title);
      if (editingCategory.imageFile) {
        formData.append("image", editingCategory.imageFile);
      }

      await api.put(`/categories/${editingCategory._id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      if (editingCategory.imageFilePreview) {
        URL.revokeObjectURL(editingCategory.imageFilePreview);
      }

      setEditingCategory(null);
      fetchCategories();
    } catch (err) {
      console.error(err);
    }
  };

  // Handle image changes
  const handleImageChange = (e, isEdit = false) => {
    const file = e.target.files[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    
    if (isEdit) {
      if (editingCategory.imageFilePreview) {
        URL.revokeObjectURL(editingCategory.imageFilePreview);
      }
      setEditingCategory({
        ...editingCategory,
        imageFile: file,
        imageFilePreview: previewUrl,
      });
    } else {
      if (newCategory.imagePreview) {
        URL.revokeObjectURL(newCategory.imagePreview);
      }
      setNewCategory({
        ...newCategory,
        imageFile: file,
        imagePreview: previewUrl,
      });
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Categories</h1>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="btn btn-primary gap-2"
        >
          {showCreateForm ? <FiX size={18} /> : <FiPlus size={18} />}
          {showCreateForm ? "Cancel" : "Add Category"}
        </button>
      </div>

      {/* Create Category - Collapsible Form */}
      {showCreateForm && (
        <div className="bg-white rounded-xl shadow-md p-6 mb-10 transition-all duration-300">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <FiChevronDown className="text-blue-500" />
            Create New Category
          </h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                className="input input-bordered w-full"
                placeholder="Enter category name"
                value={newCategory.title}
                onChange={(e) => setNewCategory({ ...newCategory, title: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
              <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition">
                {newCategory.imagePreview ? (
                  <img 
                    src={newCategory.imagePreview} 
                    alt="Preview" 
                    className="w-full h-full object-cover rounded"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-gray-500">
                    <FiImage size={24} className="mb-2" />
                    <p>Click to upload image</p>
                  </div>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={(e) => handleImageChange(e)}
                />
              </label>
            </div>
            
            <button 
              onClick={handleCreate}
              className="btn btn-primary w-full mt-4 gap-2"
              disabled={!newCategory.title || !newCategory.imageFile}
            >
              <FiPlus size={18} />
              Create Category
            </button>
          </div>
        </div>
      )}

      {/* Categories Grid */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="loading loading-spinner loading-lg text-primary"></div>
        </div>
      ) : categories.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl shadow-sm">
          <div className="text-gray-400 mb-4">
            <FiImage size={48} className="mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-700">No categories found</h3>
          <p className="text-gray-500 mt-2">Create your first category to get started</p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="btn btn-primary mt-4 gap-2"
          >
            <FiPlus size={18} />
            Create Category
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div key={cat._id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-48 w-full">
                <img
                  src={`${hosturl}${cat.image}`}
                  alt={cat.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-1">
                  <button 
                    onClick={() => setEditingCategory({ 
                      ...cat, 
                      imageFile: null, 
                      imageFilePreview: null 
                    })}
                    className="btn btn-sm btn-circle btn-outline bg-white/90 hover:bg-white"
                  >
                    <FiEdit2 size={14} />
                  </button>
                  <button 
                    onClick={() => handleDelete(cat._id)}
                    className="btn btn-sm btn-circle btn-outline bg-white/90 hover:bg-white"
                  >
                    <FiTrash2 size={14} className="text-red-500" />
                  </button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg text-gray-800 truncate">{cat.title}</h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editingCategory && (
        <div className="modal modal-open">
          <div className="modal-box max-w-2xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-xl">Edit Category</h3>
              <button 
                onClick={() => {
                  if (editingCategory.imageFilePreview) {
                    URL.revokeObjectURL(editingCategory.imageFilePreview);
                  }
                  setEditingCategory(null);
                }}
                className="btn btn-sm btn-circle"
              >
                <FiX size={18} />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  className="input input-bordered w-full"
                  value={editingCategory.title}
                  onChange={(e) => setEditingCategory({ ...editingCategory, title: e.target.value })}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                <label className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-blue-500 transition">
                  {editingCategory.imageFilePreview ? (
                    <img 
                      src={editingCategory.imageFilePreview} 
                      alt="Preview" 
                      className="w-full h-full object-cover rounded"
                    />
                  ) : (
                    <img 
                      src={`${hosturl}${editingCategory.image}`}
                      alt={editingCategory.title}
                      className="w-full h-full object-cover rounded"
                    />
                  )}
                  <input 
                    type="file" 
                    accept="image/*" 
                    className="hidden" 
                    onChange={(e) => handleImageChange(e, true)}
                  />
                </label>
              </div>
              
              <div className="modal-action">
                <button 
                  onClick={handleUpdate}
                  className="btn btn-primary gap-2"
                >
                  <FiEdit2 size={18} />
                  Update Category
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Categories;