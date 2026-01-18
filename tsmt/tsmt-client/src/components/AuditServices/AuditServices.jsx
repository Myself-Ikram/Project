import React, { useState } from 'react';
import { axiosRequest } from '../../utlis/axiosConfig';

const AuditServices = () => {
    const [modalType, setModalType] = useState(null);
    const [modalLoading, setModalLoading] = useState(false);
    const [modalError, setModalError] = useState("");
    const [modalSuccess, setModalSuccess] = useState("");
    const [modalForm, setModalForm] = useState({
        Name: "",
        "Number of cars": "",
        "Number of Assets": "",
        "Number of Places": "",
    });

    const openModal = (type) => {
        setModalType(type);
        setModalForm({
            Name: "",
            "Number of cars": "",
            "Number of Assets": "",
            "Number of Places": "",
        });
        setModalError("");
        setModalSuccess("");
    };

    const closeModal = () => setModalType(null);

    // Handle Submit
    const handleModalSubmit = async (e) => {
        e.preventDefault();
        setModalLoading(true);
        setModalError("");
        setModalSuccess("");

        try {
            let payload = {
                name: modalForm.Name,
                total: modalType === "inventory" ? modalForm["Number of cars"] : modalForm["Number of Assets"],
                totalPlaces: modalForm["Number of Places"],
                type: modalType === "inventory" ? "vehicles" : "assets",
            };

            await axiosRequest({
                url: "/project",
                method: "POST",
                data: payload,
            });

            setModalSuccess("Project created successfully!");
            setTimeout(() => {
                closeModal();
            }, 1200);
        } catch (err) {
            setModalError("Failed to create project. Please try again.");
        } finally {
            setModalLoading(false);
        }
    };

    const services = [
        {
            type: 'inventory',
            title: 'Inventory Audit Services',
            items: [
                'Comprehensive Stock Verification',
                'Batch-wise & Location-wise Audits',
                'Detailed Audit Reports',
            ],
            borderColor: 'border-orange-400',
        },
        {
            type: 'asset',
            title: 'Assets Audit Services',
            items: [
                'Physical Asset Verification',
                'Asset Tagging & Tracking',
                'Audit Trail & Reporting',
                'Asset Movement Monitoring',
                'Risk Mitigation & Fraud Prevention',
            ],
            borderColor: 'border-green-500',
        },
        {
            type: 'depreciation',
            title: 'Asset Depreciation Services',
            items: [
                'Accurate Depreciation Calculations',
                'Automated Reports',
                'Customizable Depreciation Policies',
                'Regulatory & Tax Compliance',
            ],
            borderColor: 'border-purple-500',
        },
    ];

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h2 className="text-lg font-semibold mb-1">Welcome, Rajashekar!</h2>
            <p className="text-sm text-gray-600 mb-6">
                You've successfully registered. Unlock full audit access by completing your payment
            </p>

            <h3 className="text-md font-semibold mb-4 text-left">Service Overview</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className={`border ${service.borderColor} rounded-xl p-4 shadow-sm flex flex-col justify-between min-h-[280px]`}
                    >
                        <div className="text-left">
                            <h4 className="text-sm font-semibold mb-2">
                                {service.title} <span className="ml-1">🔒</span>
                            </h4>
                            <ul className="text-sm text-gray-700 list-disc list-inside space-y-1">
                                {service.items.map((item, i) => (
                                    <li key={i}>✓ {item}</li>
                                ))}
                            </ul>
                        </div>
                        <button
                            onClick={() => openModal(service?.type)}
                            className="mt-4 bg-blue-600 text-white text-sm px-3 py-1.5 rounded-lg hover:bg-blue-700 transition"
                        >
                            Request New
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-10 text-center">
                <h4 className="text-md font-medium">Plan Features Price + Inventory + Assets Audit</h4>
                <p className="text-sm text-gray-500 mt-1">“Unlock by upgrading your plan”</p>
            </div>

            {/* MODALS */}
            {(modalType === 'inventory' || modalType === 'asset') && (
                <ServiceModal
                    title={modalType === "inventory" ? "Inventory Audit Services" : "Assets Audit Services"}
                    onClose={closeModal}
                >
                    <form onSubmit={handleModalSubmit} className="space-y-4">
                        <div>
                            <label className="block mb-1 font-medium">Name</label>
                            <input
                                type="text"
                                className="input input-bordered w-full"
                                value={modalForm.Name}
                                onChange={e => setModalForm(f => ({ ...f, Name: e.target.value }))}
                                required
                            />
                        </div>
                        {modalType === "inventory" ? (
                            <div>
                                <label className="block mb-1 font-medium">Number of cars</label>
                                <input
                                    type="number"
                                    className="input input-bordered w-full"
                                    value={modalForm["Number of cars"]}
                                    onChange={e => setModalForm(f => ({ ...f, "Number of cars": e.target.value }))}
                                    required
                                />
                            </div>
                        ) : (
                            <div>
                                <label className="block mb-1 font-medium">Number of Assets</label>
                                <input
                                    type="number"
                                    className="input input-bordered w-full"
                                    value={modalForm["Number of Assets"]}
                                    onChange={e => setModalForm(f => ({ ...f, "Number of Assets": e.target.value }))}
                                    required
                                />
                            </div>
                        )}
                        <div>
                            <label className="block mb-1 font-medium">Number of Places</label>
                            <input
                                type="number"
                                className="input input-bordered w-full"
                                value={modalForm["Number of Places"]}
                                onChange={e => setModalForm(f => ({ ...f, "Number of Places": e.target.value }))}
                                required
                            />
                        </div>
                        {modalError && <div className="text-red-600">{modalError}</div>}
                        {modalSuccess && <div className="text-green-600">{modalSuccess}</div>}
                        <button
                            type="submit"
                            className="btn bg-blue-600 text-white w-full mt-2"
                            disabled={modalLoading}
                        >
                            {modalLoading ? "Submitting..." : "Submit"}
                        </button>
                    </form>
                </ServiceModal>
            )}

            {modalType === 'depreciation' && (
                <ServiceModal title="Coming Soon" onClose={closeModal}>
                    <p className="text-center text-gray-600">This feature is coming soon.</p>
                </ServiceModal>
            )}
        </div>
    );
};

export default AuditServices;

// Modal Reusable Component
export const ServiceModal = ({ title, children, onClose }) => (
    <div className="fixed inset-3.5 flex justify-center items-center z-50">
        <div className="bg-white rounded-2xl p-6 w-96 shadow-lg relative text-black">
            <h2 className="text-xl font-bold mb-4">{title}</h2>
            {children}
            <button onClick={onClose} className="absolute top-2 right-3 text-xl font-bold">×</button>
        </div>
    </div>
);
// Form Reusable Component
export const InputForm = ({ fields }) => (
    <form className="flex flex-col gap-4">
        {fields.map((label) => (
            <div key={label}>
                <label className="block text-sm mb-1">{label}</label>
                <input
                    type="text"
                    className="w-full border border-gray-300 rounded px-2 py-1"
                />
            </div>
        ))}
        <button type="submit" className="bg-blue-500 text-white rounded-full py-1.5 shadow mt-2">
            Submit
        </button>
    </form>
);