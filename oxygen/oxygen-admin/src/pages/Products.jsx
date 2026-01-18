import React, { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast'; // Import toast
import { axiosRequest } from '../utlis/axiosconfig';
import { hosturl } from '../components/constants/constant';
import ProductModal from '../components/Modal/ProductModal'; // Assuming ProductModal is in this path

export default function Products() {
    const vendorId = localStorage.getItem('vendorId');

    const [products, setProducts] = useState([]);
    const [brands, setBrands] = useState([]);
    const [loading, setLoading] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const res = await axiosRequest({ url: `/vendor/product/${vendorId}` });
            setProducts(res || []);
        } catch (err) {
            toast.error(`Failed to fetch products: ${err.message || 'Unknown error'}`);
        } finally {
            setLoading(false);
        }
    };
    const fetchBrands = async () => {
        try {
            const res = await axiosRequest({ url: `/brands` });
            setBrands(res || []);
        } catch (err) {
            toast.error(`Failed to fetch products: ${err.message || 'Unknown error'}`);
        } setLoading(false);
    }


    const handleAddProduct = () => {
        setEditingProduct(null);
        setIsModalOpen(true);
    };

    const handleEditProduct = (product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleModalSubmit = async (formData, categories, subcategories) => {
        const method = editingProduct ? 'PATCH' : 'POST';
        const url = editingProduct ? `/vendor/product/${editingProduct._id}` : '/vendor/product';

        const dataToSend = new FormData();
        // Iterate over all keys in the formData received from the modal
        for (const key in formData) {
            // Handle new product images (File objects)
            if (key === 'newProductImages' && Array.isArray(formData[key])) {
                formData[key].forEach(file => {
                    if (file instanceof File) { // Ensure it's a File object
                        dataToSend.append('productImages', file); // Use 'productImages' as the key for files
                    }
                });
            }
            // Handle existing product images (URLs that were kept)
            else if (key === 'existingImages' && Array.isArray(formData[key])) {
                // Stringify the array of existing image URLs and append it
                // Your backend will need to parse this JSON string
                dataToSend.append('existingImages', JSON.stringify(formData[key]));
            }
            // Handle tags (array of strings)
            else if (key === 'tags' && Array.isArray(formData[key])) {
                // Stringify the array of tags
                formData[key].forEach(file => {
                    dataToSend.append('tags', file); // Use 'productImages' as the key for files

                });
            }
            // Handle categoryName and subcategoryName
            // else if (key === 'categoryName') {
            //     // Find the category object based on the name and append its ID
            //     const category = categories.find(cat => cat.title === formData[key]);
            //     if (category) {
            //         dataToSend.append('categoryId', category._id);
            //     } else {
            //         toast.error('Selected category not found.');
            //         return; // Stop submission if category is not found
            //     }
            // }
            // else if (key === 'subcategoryName') {
            //     // Find the subcategory object based on the name and append its ID
            //     const subcategory = subcategories.find(sub => sub.name === formData[key]);
            //     if (subcategory) {
            //         dataToSend.append('subcategoryItem', subcategory._id);
            //     } else {
            //         toast.error('Selected subcategory not found.');
            //         return; // Stop submission if subcategory is not found
            //     }
            // }
            // Handle other simple string/number fields
            else if (formData[key] !== null && formData[key] !== undefined && typeof formData[key] !== 'object') {
                dataToSend.append(key, formData[key]);
            }
        }

        // Remove the placeholder append if not needed
        // dataToSend.append("productDetails", "details");

        try {
            await toast.promise(
                axiosRequest({
                    url,
                    method,
                    data: dataToSend,
                    headers: { 'Content-Type': 'multipart/form-data' }
                }),
                {
                    loading: editingProduct ? 'Updating product...' : 'Adding product...',
                    success: <b>{editingProduct ? 'Product updated successfully!' : 'Product added successfully!'}</b>,
                    error: <b>{err => `Failed: ${err.message || 'Unknown error'}`}</b>,
                }
            );
            fetchProducts(); // Refresh products after successful operation
            fetchBrands()
            setIsModalOpen(false); // Close modal on success
        } catch (err) {
            // Error is already handled by toast.promise
            console.error("Submission error:", err); // Log for debugging
        }
    };

    const handleDelete = async (id) => {
        try {
            await toast.promise(
                axiosRequest({ url: `/vendor/product/soft/${id}/delete`, method: 'PATCH' }),
                {
                    loading: 'Deleting product...',
                    success: <b>Product deleted successfully!</b>,
                    error: <b>{err => `Failed: ${err.message || 'Unknown error'}`}</b>,
                }
            );
            fetchProducts(); // Refresh products after successful deletion
        } catch (err) {
            // Error is already handled by toast.promise
            console.error("Deletion error:", err); // Log for debugging
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchBrands()
    }, []);

    const filteredProducts = products.filter((p) =>
        p.productName?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="p-6 bg-gray-100 min-h-screen">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
                <h2 className="text-3xl font-extrabold text-gray-800">My Products</h2>
                <div className="flex gap-3 w-full md:w-auto">
                    <input
                        type="text"
                        placeholder="Search by product name"
                        className="input input-bordered w-full md:w-64 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button className="btn btn-primary shadow-lg transform transition-transform duration-200 hover:scale-105" onClick={handleAddProduct}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                        Add Product
                    </button>
                </div>
            </div>

            {loading && (
                <div className="flex justify-center items-center h-64">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            )}

            {!loading && filteredProducts.length === 0 && (
                <div className="text-center py-12 bg-white rounded-lg shadow-md">
                    <p className="text-gray-600 text-lg mb-4">
                        {searchQuery ? `No products found matching "${searchQuery}".` : "No products added yet. Add your first product!"}
                    </p>
                    {!searchQuery && (
                        <button className="btn btn-primary" onClick={handleAddProduct}>
                            Add Your First Product
                        </button>
                    )}
                </div>
            )}

            {!loading && filteredProducts.length > 0 && (
                <div className="overflow-x-auto bg-white rounded-lg shadow-md p-4">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr className="bg-gray-200 text-gray-700">
                                <th>#</th>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Subcategory</th>
                                <th>Price</th>
                                <th>MRP</th>
                                <th>Stock</th>
                                <th>Unit</th>
                                <th>Admin</th>
                                <th>GST</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.map((p, i) => (
                                <tr key={p._id} className="hover:bg-gray-50">
                                    <td>{i + 1}</td>
                                    <td>
                                        {p.productImages && p.productImages.length > 0 && (
                                            <img
                                                src={`${hosturl}${p.productImages[0]}`}
                                                alt={p.productName}
                                                className="w-16 h-16 object-cover rounded-md shadow-sm"
                                            />
                                        )}
                                    </td>
                                    <td>{p.productName}</td>
                                    <td>{p.categoryId?.title}</td>
                                    <td>{p.subcategoryItem?.name}</td>
                                    <td className="font-semibold text-green-600">₹{p.price}</td>
                                    <td className="line-through text-gray-500">₹{p.mrp}</td>
                                    <td>{p.stockQuantity}</td>
                                    <td>{p.unit}</td>
                                    <td>{p?.adminPercentage}%</td>
                                    <td>{p?.gstPercentage}%</td>

                                    <td className="flex gap-2 items-center h-full">
                                        <button className="btn btn-xs btn-warning text-white tooltip tooltip-top" data-tip="Edit Product" onClick={() => handleEditProduct(p)}>
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                            </svg>
                                        </button>
                                        <button className="btn btn-xs btn-error text-white tooltip tooltip-top" data-tip="Delete Product" onClick={() => handleDelete(p._id)}>
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <ProductModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSubmit={handleModalSubmit}
                brands={brands}
                initialData={editingProduct}
            />
            <Toaster position="top-right" reverseOrder={false} />

        </div>
    );
}