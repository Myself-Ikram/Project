import { useState, useEffect } from 'react';
import { useParams,useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { axiosRequest } from '../utlis/axiosconfig';
import { hosturl } from '../components/constants/constant';
import { FaArrowLeft } from 'react-icons/fa'; // FontAwesome back arrow

const FaqManagement = () => {
    const { ventureId } = useParams();
    const navigate = useNavigate()
    const [ventureFaqs, setVentureFaqs] = useState(null);
    const [loading, setLoading] = useState(true);
    const [newFaq, setNewFaq] = useState({ question: '', answer: '' });
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({ question: '', answer: '' });

    const [gallery, setGallery] = useState([]);
    const [imagesToUpload, setImagesToUpload] = useState([]);

    // Fetch FAQs
    useEffect(() => {
        const fetchFaqs = async () => {
            try {
                const res = await axiosRequest({ url: `/admin/faqs/${ventureId}` });
                setVentureFaqs(res || []);
            } catch (err) {
                toast.error(`Failed to fetch FAQs`);
            } finally {
                setLoading(false);
            }
        };

        const fetchGallery = async () => {
            try {
                const res = await axiosRequest({ url: `/admin/ventures/gallery/${ventureId}` });
                setGallery(res.gallery || []);
            } catch (err) {
                toast.error(`Failed to fetch gallery`);
            }
        };

        fetchFaqs();
        fetchGallery();
    }, [ventureId]);

    // FAQ handlers
    const handleAddFaq = async (e) => {
        e.preventDefault();
        try {
            const res = await axiosRequest({
                url: `/admin/faqs/${ventureId}`,
                method: 'POST',
                data: newFaq
            });
            setVentureFaqs(res);
            setNewFaq({ question: '', answer: '' });
            toast.success('FAQ added');
        } catch (err) {
            toast.error('Failed to add FAQ');
        }
    };

    const handleUpdateFaq = async (faqId) => {
        try {
            const res = await axiosRequest({
                url: `/admin/faqs/${ventureId}/${faqId}`,
                method: 'PUT',
                data: editData
            });
            setVentureFaqs(res);
            setEditingId(null);
            toast.success('FAQ updated');
        } catch (err) {
            toast.error('Failed to update FAQ');
        }
    };

    const handleDeleteFaq = async (faqId) => {
        try {
            const res = await axiosRequest({
                url: `/admin/faqs/${ventureId}/${faqId}`,
                method: 'DELETE'
            });
            setVentureFaqs(res);
            toast.success('FAQ deleted');
        } catch (err) {
            toast.error('Failed to delete FAQ');
        }
    };

    // Gallery handlers
    const handleGalleryUpload = async (e) => {
        e.preventDefault();

        if (imagesToUpload.length === 0) return toast.error("Select image(s) to upload");
        if (gallery.length + imagesToUpload.length > 5) return toast.error("Max 5 images allowed");

        const formData = new FormData();
        imagesToUpload.forEach(file => formData.append('images', file));

        try {
            const res = await axiosRequest({
                url: `/admin/ventures/gallery/${ventureId}`,
                method: 'POST',
                data: formData,
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setGallery(res.gallery);
            setImagesToUpload([]);
            toast.success("Images uploaded");
        } catch (err) {
            toast.error("Failed to upload images");
        }
    };

    const handleDeleteImage = async (imageUrl) => {
        const imageName = imageUrl.split('/').pop();
        try {
            const res = await axiosRequest({
                url: `/admin/ventures/gallery/${ventureId}/${imageName}`,
                method: 'DELETE'
            });
            setGallery(res.gallery);
            toast.success("Image deleted");
        } catch (err) {
            toast.error("Failed to delete image");
        }
    };

    if (loading) return <div className="text-center py-8">Loading FAQs...</div>;

    return (
        <>
            <div className="flex items-center gap-2 px-4 py-2 bg-white shadow-sm border-b">
                <button
                    onClick={() => navigate(-1)}
                    className="p-2 rounded hover:bg-gray-100 transition"
                >
                    <FaArrowLeft className="w-4 h-4 text-gray-600" />
                </button>
                <span className="text-sm text-gray-700">Back to Ventures</span>
                <span className="ml-auto text-xs text-gray-400">Venture ID: {ventureId}</span>

            </div>
            <div className="container mx-auto px-4 py-8">
                <Toaster position="top-right" />
                <h1 className="text-3xl font-bold text-center mb-8">FAQ & Gallery Management</h1>

                {/* Gallery Section */}
                <div className="bg-base-200 p-6 rounded-lg shadow-md mb-8">
                    <h2 className="text-2xl font-semibold mb-4">Venture Gallery</h2>

                    <form onSubmit={handleGalleryUpload} className="space-y-4">
                        <input
                            type="file"
                            className="file-input file-input-bordered w-full"
                            multiple
                            accept="image/*"
                            onChange={(e) => setImagesToUpload([...e.target.files])}
                        />
                        <button type="submit" className="btn btn-primary">Upload Images</button>
                    </form>

                    <div className="flex  gap-10 mt-6">
                        {gallery.map(img => (
                            <div key={img} className="relative group" style={{ height: 100, width: 100 }}>
                                <img src={`${hosturl}${img}`} style={{ height: 100, width: 100 }} alt="Gallery" className="rounded shadow" />
                                <button
                                    onClick={() => handleDeleteImage(img)}
                                    className="absolute top-1 right-1 btn btn-xs btn-error opacity-90 group-hover:opacity-100"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>

                    {gallery.length >= 5 && (
                        <div className="alert alert-warning mt-4">
                            Maximum 5 images allowed in the gallery.
                        </div>
                    )}
                </div>
                {/* FAQ Form */}
                <div className="bg-base-200 p-6 rounded-lg shadow-md mb-8">
                    <h2 className="text-xl font-semibold mb-4">Add New FAQ</h2>
                    <form onSubmit={handleAddFaq} className="space-y-4">
                        <input
                            type="text"
                            className="input input-bordered w-full"
                            placeholder="Question"
                            value={newFaq.question}
                            onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                            required
                        />
                        <textarea
                            className="textarea textarea-bordered w-full"
                            placeholder="Answer"
                            value={newFaq.answer}
                            onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                            rows={3}
                            required
                        />
                        <button type="submit" className="btn btn-primary">Add FAQ</button>
                    </form>
                </div>

                {/* FAQ List */}
                <div className="mb-12">
                    <h2 className="text-2xl font-semibold mb-4">Current FAQs</h2>
                    {(!ventureFaqs || ventureFaqs.length === 0) ? (
                        <div className="alert alert-info">No FAQs available.</div>
                    ) : (
                        ventureFaqs.map(faq => (
                            <div key={faq._id} className="card bg-base-100 shadow-md mb-4">
                                <div className="card-body">
                                    {editingId === faq._id ? (
                                        <>
                                            <input
                                                type="text"
                                                className="input input-bordered w-full mb-2"
                                                value={editData.question}
                                                onChange={(e) => setEditData({ ...editData, question: e.target.value })}
                                            />
                                            <textarea
                                                className="textarea textarea-bordered w-full"
                                                rows="3"
                                                value={editData.answer}
                                                onChange={(e) => setEditData({ ...editData, answer: e.target.value })}
                                            />
                                            <div className="flex gap-2 mt-2">
                                                <button className="btn btn-success btn-sm" onClick={() => handleUpdateFaq(faq._id)}>Save</button>
                                                <button className="btn btn-outline btn-sm" onClick={() => setEditingId(null)}>Cancel</button>
                                            </div>
                                        </>
                                    ) : (
                                        <>
                                            <h3 className="card-title">{faq.question}</h3>
                                            <p>{faq.answer}</p>
                                            <div className="card-actions justify-end">
                                                <button className="btn btn-sm btn-outline btn-primary" onClick={() => {
                                                    setEditingId(faq._id);
                                                    setEditData({ question: faq.question, answer: faq.answer });
                                                }}>Edit</button>
                                                <button className="btn btn-sm btn-outline btn-error" onClick={() => handleDeleteFaq(faq._id)}>Delete</button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>


            </div>
        </>
    );
};

export default FaqManagement;
