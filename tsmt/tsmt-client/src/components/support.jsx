import React, { useState, useEffect } from "react";
import { FiMail, FiPhone, FiMapPin, FiSend } from "react-icons/fi";
import { axiosRequest } from "../utlis/axiosConfig";

const SupportPage = () => {
    const [supportDetails, setSupportDetails] = useState(null);
    const [message, setMessage] = useState('');
    const [loading, setLoading] = useState(true);
    const [formLoading, setFormLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchSupportDetails = async () => {
            setLoading(true);
            try {
                const response = await axiosRequest({
                    url: "/client/support/details",
                    method: 'GET'
                });
                setSupportDetails(response.data);
            } catch (err) {
                console.error("Failed to fetch support details:", err);
                setError("Could not load support information. Please try again later.");
            } finally {
                setLoading(false);
            }
        };

        fetchSupportDetails();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!message.trim()) {
            alert("Please type a message before sending.");
            return;
        }
        setFormLoading(true);
        try {
            // Hit the POST endpoint to send the message
            await axiosRequest({
                url: '/client/support/message',
                method: 'POST',
                data: { message }
            });

            alert("Your message has been sent successfully!");
            setMessage(''); // Clear the form on success
        } catch (err) {
            console.error("Failed to send message:", err);
            alert("Failed to send your message. Please try again.");
        } finally {
            setFormLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8 flex flex-col items-center">
            <h1 className="text-3xl font-semibold text-black mb-8 self-start ml-4 md:ml-0">Support</h1>

            {loading && <p>Loading support details...</p>}
            {error && <p className="text-red-500">{error}</p>}

            {!loading && !error && supportDetails && (
                <div className="flex flex-col md:flex-row w-full max-w-4xl gap-8">
                    {/* Contact Information Section */}
                    <div className="flex flex-col space-y-6 w-full md:w-1/3">
                        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center">
                            <FiMail className="text-blue-600 text-3xl mb-3" />
                            <h3 className="text-lg font-semibold text-gray-800 mb-1">Email us on</h3>
                            <a href={`mailto:${supportDetails.email}`} className="text-sm text-blue-600 hover:underline">{supportDetails.email}</a>
                        </div>
                        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center">
                            <FiPhone className="text-blue-600 text-3xl mb-3" />
                            <h3 className="text-lg font-semibold text-gray-800 mb-1">Call us on</h3>
                            <a href={`tel:${supportDetails.callusOn}`} className="text-sm text-blue-600 hover:underline">{`+91 ${supportDetails.callusOn}`}</a>
                        </div>
                        <div className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center text-center">
                            <FiMapPin className="text-blue-600 text-3xl mb-3" />
                            <h3 className="text-lg font-semibold text-gray-800 mb-1">Our Office Address</h3>
                            <p className="text-sm text-gray-600 whitespace-pre-line">{supportDetails.address}</p>
                        </div>
                    </div>

                    {/* Send us a Message Form */}
                    <div className="bg-white shadow-lg rounded-lg p-6 w-full md:w-2/3 flex flex-col">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center md:text-left">Send us a Message</h3>
                        <form onSubmit={handleSubmit} className="flex flex-col h-full">
                            <textarea
                                placeholder="Type your message here..."
                                rows="8"
                                className="w-full flex-grow border border-gray-300 rounded-md p-3 text-sm focus:outline-none focus:border-blue-500 resize-y"
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                            ></textarea>
                            <button
                                type="submit"
                                className="mt-4 bg-blue-600 text-white py-2 px-6 rounded-md text-sm hover:bg-blue-700 transition flex justify-center items-center gap-2 self-end disabled:bg-gray-400"
                                disabled={formLoading}
                            >
                                <FiSend className="text-base" />
                                {formLoading ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SupportPage;
