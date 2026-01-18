import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { axiosRequest } from '../../utlis/axiosconfig';

// Import TipTap
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Link from '@tiptap/extension-link';
import Bold from '@tiptap/extension-bold';
import Italic from '@tiptap/extension-italic';
import Underline from '@tiptap/extension-underline';
import Paragraph from '@tiptap/extension-paragraph';
import Text from '@tiptap/extension-text';
import Heading from '@tiptap/extension-heading';
import { hosturl } from '../constants/constant';

// TiptapEditor component for rich text description
const TiptapEditor = ({ description, onChange }) => {
    const editor = useEditor({
        extensions: [
            StarterKit,
            Link,
            Bold,
            Italic,
            Underline,
            Paragraph,
            Text,
            Heading.configure({
                levels: [1, 2, 3],
            }),
        ],
        content: description,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        editorProps: {
            attributes: {
                class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-xl focus:outline-none max-w-none border border-gray-300 rounded-md p-3 min-h-[150px]',
            },
        },
    });

    useEffect(() => {
        // Update editor content when description prop changes, but only if different
        // This prevents infinite loops and unnecessary re-renders
        if (editor && description !== editor.getHTML()) {
            editor.commands.setContent(description, false); // false to prevent dispatching a new transaction
        }
    }, [description, editor]);

    return (
        <div className="border border-gray-300 rounded-md">
            {editor && (
                <div className="flex flex-wrap gap-1 p-2 border-b border-gray-300">
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().toggleBold().run()}
                        className={`p-1 rounded ${editor.isActive('bold') ? 'bg-blue-200' : 'hover:bg-gray-200'}`}
                        title="Bold"
                    >
                        B
                    </button>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                        className={`p-1 rounded ${editor.isActive('italic') ? 'bg-blue-200' : 'hover:bg-gray-200'}`}
                        title="Italic"
                    >
                        I
                    </button>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().toggleUnderline().run()}
                        className={`p-1 rounded ${editor.isActive('underline') ? 'bg-blue-200' : 'hover:bg-gray-200'}`}
                        title="Underline"
                    >
                        U
                    </button>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                        className={`p-1 rounded ${editor.isActive('heading', { level: 1 }) ? 'bg-blue-200' : 'hover:bg-gray-200'}`}
                        title="Heading 1"
                    >
                        H1
                    </button>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                        className={`p-1 rounded ${editor.isActive('heading', { level: 2 }) ? 'bg-blue-200' : 'hover:bg-gray-200'}`}
                        title="Heading 2"
                    >
                        H2
                    </button>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().toggleBulletList().run()}
                        className={`p-1 rounded ${editor.isActive('bulletList') ? 'bg-blue-200' : 'hover:bg-gray-200'}`}
                        title="Bullet List"
                    >
                        UL
                    </button>
                    <button
                        type="button"
                        onClick={() => editor.chain().focus().toggleOrderedList().run()}
                        className={`p-1 rounded ${editor.isActive('orderedList') ? 'bg-blue-200' : 'hover:bg-gray-200'}`}
                        title="Ordered List"
                    >
                        OL
                    </button>
                </div>
            )}
            <EditorContent editor={editor} />
        </div>
    );
};

export default function ProductModal({ isOpen, onClose, onSubmit, initialData, brands }) {
    const vendorId = localStorage.getItem('vendorId');

    // Initial state for the form fields
    const initialFormState = {
        categoryName: '',
        subcategoryName: '',
        productName: '',
        price: '',
        mrp: '',
        unit: '',
        stockQuantity: '',
        minQtyPerOrder: '',
        maxQtyPerOrder: '',
        productImages: null, // Will hold FileList for new uploads
        tags: [],
        productDetails: '',
        brandName: '',
    };

    const [form, setForm] = useState(initialFormState);
    const [tagInput, setTagInput] = useState('');
    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState('');
    const [newImagePreviews, setNewImagePreviews] = useState([]); // For displaying newly selected images
    const [existingImages, setExistingImages] = useState([]); // For displaying images already on the product

    // Effect to populate form and image states when initialData or modal visibility changes
    useEffect(() => {
        if (initialData) {
            setForm({
                ...initialFormState, // Start with initial state to clear previous values
                ...initialData, // Overlay initialData
                categoryName: initialData.categoryId?.title || '',
                subcategoryName: initialData.subcategoryItem?.name || '',
                productImages: null, // Ensure productImages is null for new uploads when editing
                vendorId, // Ensure vendorId is set
                tags: initialData.tags || [],
                productDetails: initialData.productDetails || '',
                brandName: initialData.brandId?.brandName || '',
            });
            setSelectedCategory(initialData.categoryId?.title || '');
            setExistingImages(initialData.productImages || []); // Set existing images for display
            setNewImagePreviews([]); // Clear any previous new image previews
        } else {
            // Reset form and image states when adding a new product
            setForm(initialFormState);
            setSelectedCategory('');
            setExistingImages([]);
            setNewImagePreviews([]);
        }
    }, [initialData, isOpen]); // Depend on initialData and isOpen to reset when modal opens/closes or data changes

    // Effect to fetch categories on component mount
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await axiosRequest({ url: '/categories' });
                setCategories(res || []);
            } catch (err) {
                toast.error('Failed to fetch categories: ' + err.message);
            }
        };
        fetchCategories();
    }, []);

    // Effect to fetch subcategories when selectedCategory or categories change
    useEffect(() => {
        const fetchSubcategories = async () => {
            if (selectedCategory) {
                try {
                    const category = categories.find((cat) => cat.title === selectedCategory);
                    if (category) {
                        const res = await axiosRequest({ url: `/subcategories/${category._id}` });
                        setSubcategories(res || []);
                    }
                } catch (err) {
                    toast.error('Failed to fetch subcategories: ' + err.message);
                }
            } else {
                setSubcategories([]);
            }
        };
        fetchSubcategories();
    }, [selectedCategory, categories]);

    // Handles changes for text inputs and file inputs
    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'productImages') {
            // Handle multiple file selection
            const selectedFiles = Array.from(files);
            setForm({ ...form, [name]: selectedFiles }); // Store File objects
            // Generate previews for the selected files
            const previews = selectedFiles.map(file => ({
                file,
                url: URL.createObjectURL(file)
            }));
            setNewImagePreviews(previews);
        } else {
            setForm({ ...form, [name]: value });
        }
    };

    // Handles category selection, updates form and resets subcategory
    const handleCategoryChange = (e) => {
        const categoryName = e.target.value;
        setSelectedCategory(categoryName);
        setForm({ ...form, categoryName, subcategoryName: '' });
    };
    const handleBrandChange = (e) => {
        const selectedId = e.target.value;
        setForm({
            ...form,
            brandName: selectedId || '',
        });
    };
    // Handles tag input, adding new tags on Enter or comma
    const handleTagInput = (e) => {
        const value = e.target.value;
        if (value.endsWith(',') || e.key === 'Enter') {
            e.preventDefault();
            const newTag = value.replace(',', '').trim();
            if (newTag && !form.tags.includes(newTag)) {
                setForm({ ...form, tags: [...form.tags, newTag] });
            }
            setTagInput('');
        } else {
            setTagInput(value);
        }
    };

    // Removes a tag from the form's tags array
    const removeTag = (tagToRemove) => {
        setForm({
            ...form,
            tags: form.tags.filter((tag) => tag !== tagToRemove),
        });
    };

    // Removes a newly selected image preview and its corresponding file
    const removeNewImage = (indexToRemove) => {
        setNewImagePreviews(prev => {
            const updatedPreviews = prev.filter((_, index) => index !== indexToRemove);
            // Update the form's productImages FileList
            const updatedFiles = updatedPreviews.map(p => p.file);
            setForm(prevForm => ({ ...prevForm, productImages: updatedFiles }));
            return updatedPreviews;
        });
    };

    // Removes an existing image from the product (visually and for submission)
    const removeExistingImage = (imageUrlToRemove) => {
        setExistingImages(prev => prev.filter(url => url !== imageUrlToRemove));
    };


    // Handles form submission
    const handleSubmit = (e) => {
        e.preventDefault();
        // Combine existing images and new files for submission
        const dataToSubmit = {
            ...form,
            existingImages: existingImages, // Pass existing images that are still present
            newProductImages: form.productImages, // Pass the new File objects
            vendorId, // Ensure vendorId is part of the submitted data
        };
        onSubmit(dataToSubmit, categories, subcategories); // Pass the combined data to the parent onSubmit handler
        // onClose(); // Close the modal after submission
    };

    // If modal is not open, return null to render nothing
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/30">
            <div className="bg-white max-w-2xl w-full mx-4 md:mx-auto rounded-xl shadow-xl p-6 relative overflow-y-auto max-h-[95vh]">
                <h2 className="text-2xl font-semibold mb-4 text-center">
                    {initialData ? 'Edit Product' : 'Add New Product'}
                </h2>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Category Dropdown */}
                    <div>
                        <label className="label-text font-medium">Category</label>
                        <select
                            name="categoryName"
                            value={form.categoryName}
                            onChange={handleCategoryChange}
                            className="select select-bordered w-full"
                            required
                        >
                            <option value="">Select Category</option>
                            {categories.map((cat) => (
                                <option key={cat._id} value={cat.title}>
                                    {cat.title}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Subcategory Dropdown */}
                    <div>
                        <label className="label-text font-medium">Subcategory</label>
                        <select
                            name="subcategoryName"
                            value={form.subcategoryName}
                            onChange={handleChange}
                            className="select select-bordered w-full"
                            required
                            disabled={!selectedCategory || subcategories.length === 0}
                        >
                            <option value="">Select Subcategory</option>
                            {subcategories.map((sub) => (
                                <option key={sub._id} value={sub.name}>
                                    {sub.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="md:col-span-2">
                        <label className="label-text font-medium">Brand</label>
                        <select
                            name="brandName"
                            value={form.brandName}
                            onChange={handleBrandChange}
                            className="select select-bordered w-full"
                            required
                        >
                            <option value="">Select Brand</option>
                            {brands.map((brand) => (
                                <option key={brand._id} value={brand.brandName}>
                                    {brand.brandName}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Product Details Inputs */}
                    <Input label="Product Name" name="productName" value={form.productName} onChange={handleChange} />
                    <Input label="Price" type="number" name="price" value={form.price} onChange={handleChange} />
                    <Input label="MRP" type="number" name="mrp" value={form.mrp} onChange={handleChange} />
                    <Input label="Unit (e.g. kg, liter)" name="unit" value={form.unit} onChange={handleChange} />
                    <Input label="Stock Quantity" type="number" name="stockQuantity" value={form.stockQuantity} onChange={handleChange} />
                    <Input label="Min Qty Per Order" type="number" name="minQtyPerOrder" value={form.minQtyPerOrder} onChange={handleChange} />
                    <Input label="Max Qty Per Order" type="number" name="maxQtyPerOrder" value={form.maxQtyPerOrder} onChange={handleChange} />

                    {/* Tags Input Section */}
                    <div className="col-span-full">
                        <label className="label-text font-medium">Tags</label>
                        <input
                            type="text"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={handleTagInput}
                            placeholder="Type and press Enter or comma"
                            className="input input-bordered w-full"
                        />
                        <div className="flex flex-wrap mt-2 gap-2">
                            {form.tags.map((tag, idx) => (
                                <span key={idx} className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm flex items-center gap-1">
                                    {tag}
                                    <button
                                        type="button"
                                        className="text-red-500 hover:text-red-700 ml-1"
                                        onClick={() => removeTag(tag)}
                                    >
                                        ×
                                    </button>
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Product Description with TipTap Editor */}
                    <div className="col-span-full">
                        <label className="label-text font-medium">Product Description</label>
                        <TiptapEditor
                            description={form.productDetails}
                            onChange={(content) => setForm({ ...form, productDetails: content })}
                        />
                    </div>

                    {/* Product Images Upload Section */}
                    <div className="col-span-full">
                        <label className="label-text font-medium">Product Images</label>
                        <input
                            type="file"
                            name="productImages"
                            onChange={handleChange}
                            className="file-input file-input-bordered w-full"
                            multiple // Allows multiple file selection
                            accept="image/*" // Restrict to image files
                        />
                        <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
                            {/* Display Existing Images */}
                            {existingImages.map((imageUrl, idx) => (
                                <div key={`existing-${idx}`} className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-300">
                                    <img
                                        src={`${hosturl}${imageUrl}`}
                                        alt={`Product Image ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                        onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/96x96/e0e0e0/000000?text=No+Image"; }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeExistingImage(imageUrl)}
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold hover:bg-red-700 transition-colors"
                                        title="Remove existing image"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                            {/* Display New Image Previews */}
                            {newImagePreviews.map((preview, idx) => (
                                <div key={`new-${idx}`} className="relative w-24 h-24 rounded-lg overflow-hidden border border-blue-400 border-2">
                                    <img
                                        src={preview.url}
                                        alt={`New Image ${idx + 1}`}
                                        className="w-full h-full object-cover"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => removeNewImage(idx)}
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold hover:bg-red-700 transition-colors"
                                        title="Remove new image"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                        {(existingImages.length > 0 || newImagePreviews.length > 0) && (
                            <p className="text-sm text-gray-500 mt-2">
                                {existingImages.length + newImagePreviews.length} image(s) currently selected.
                            </p>
                        )}
                    </div>

                    {/* Action Buttons */}
                    <div className="col-span-full flex justify-end gap-3 mt-4">
                        <button type="button" onClick={onClose} className="btn btn-ghost">
                            Cancel
                        </button>
                        <button type="submit" className="btn btn-primary">
                            {initialData ? 'Update Product' : 'Add Product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

// Simple Input component for reusability
const Input = ({ label, name, value, onChange, type = 'text', required = true }) => (
    <div>
        <label className="label-text font-medium">{label}</label>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            className="input input-bordered w-full"
            required={required}
        />
    </div>
);
