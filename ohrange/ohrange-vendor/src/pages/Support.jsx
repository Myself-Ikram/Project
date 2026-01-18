import React, { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { axiosRequest } from '../utlis/axiosconfig';


const Support = () => {
    const vendorEmail = localStorage.getItem('vendorEmail'); 
        const vendorName = localStorage.getItem('vendorName'); 

    const [formData, setFormData] = useState({
        name: vendorName,
        email: vendorEmail,
        message: '',
    });

    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);


    try {
        
        await axiosRequest({
            url: '/vendor/support', 
            method: 'POST',
            data: {
                name: formData.name, 
                email: formData.email, 
                message: formData.message,
                vendorId: localStorage.getItem('vendorId'), 
            },
        });
        toast.success('Your message has been sent successfully!');
        setFormData((prev) => ({...prev ,message: '' })); 
    } catch (error) {
        toast.error('Failed to send your message.');
        console.error(error);
    } finally {
        setLoading(false);
    }
};


    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <Toaster position="top-right" reverseOrder={false} />

            <div className="w-full max-w-3xl bg-white rounded-xl shadow-xl p-8">
                <h2 className="text-3xl font-bold mb-6 text-center">Vendor Support</h2>

                <form onSubmit={handleSubmit} className="space-y-4 mb-8">
                    <div>
                        <label className="label"><span className="label-text">Name</span></label>
                        <input
                            name="name"
                            type="text"
                            className="input input-bordered w-full"
                            value={formData.name}
                            disabled
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Email</span></label>
                        <input
                            name="email"
                            type="email"
                            className="input input-bordered w-full"
                            value={formData.email}
                            disabled
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Message</span></label>
                        <textarea
                            name="message"
                            className="textarea textarea-bordered w-full"
                            onChange={handleChange}
                            value={formData.message}
                            required
                        />
                    </div>

                    <div className="mt-6 flex justify-center">
                        <button className="btn btn-success w-1/2" type="submit" disabled={loading}>
                            {loading ? 'Sending...' : 'Send Message'}
                        </button>
                    </div>
                </form>

                <div className="mt-6">
                    <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
                    <p>If you need further assistance, please reach out to our support team:</p>
                    <p>Email: support@ohrange.com</p>
                    <p>Phone: +91 9876543210</p>
                </div>
            </div>
        </div>
    );
};

export default Support;


