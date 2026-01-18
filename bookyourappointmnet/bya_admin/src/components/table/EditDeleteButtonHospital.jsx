import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FiEdit, FiTrash2, FiZoomIn } from "react-icons/fi";
import axios from "axios";

import Tooltip from "@/components/tooltip/Tooltip";
import { SERVER } from "@/constant/constant";
import { notifyError, notifySuccess } from "@/utils/toast";
import { config } from "@/App";

// Optional: Use your existing modal component instead of this
const ConfirmModal = ({ open, onConfirm, onCancel }) => {
    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-lg p-6 shadow-lg max-w-sm w-full">
                <h2 className="text-lg font-semibold mb-4 text-center">Confirm Deletion</h2>
                <p className="text-sm text-gray-600 mb-6 text-start">
                    Are you sure you want to delete this hospital?
                </p>
                <div className="flex justify-end gap-4">
                    <button
                        onClick={onCancel}
                        className="px-4 py-2 text-sm bg-gray-300 rounded hover:bg-gray-400"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={onConfirm}
                        className="px-4 py-2 text-sm bg-red-600 text-white rounded hover:bg-red-700"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};

const EditDeleteButtonHospital = ({
    id,
    handleUpdate,
    isCheck,
    parent,
    children,
    fetchHospitals,
}) => {
    const { t } = useTranslation();
    const [showModal, setShowModal] = useState(false);

    const handleDelete = async () => {
        try {
            const res = await axios.delete(
                `${SERVER}/v1/admin/access-control/hospital/${id}`,
                config
            );
            notifySuccess(res.data.message);
            fetchHospitals();
        } catch (err) {
            notifyError(err?.response?.data?.message || err?.message);
        } finally {
            setShowModal(false);
        }
    };

    return (
        <>
            <div className="flex justify-end text-right">

                <button
                    disabled={isCheck?.length > 0}
                    onClick={() => handleUpdate(id)}
                    className="p-2 cursor-pointer text-gray-400 hover:text-emerald-600 focus:outline-none"
                >
                    <Tooltip
                        id="edit"
                        Icon={FiEdit}
                        title={t("Edit")}
                        bgColor="#10B981"
                    />
                </button>
                {/* <button
                    disabled={isCheck?.length > 0}
                    onClick={() => setShowModal(true)}
                    className="p-2 cursor-pointer text-gray-400 hover:text-red-600 focus:outline-none"
                >
                    <Tooltip
                        id="delete"
                        Icon={FiTrash2}
                        title={t("Delete")}
                        bgColor="#EF4444"
                    />
                </button> */}
            </div>

            {/* Confirm Modal */}
            <ConfirmModal
                open={showModal}
                onCancel={() => setShowModal(false)}
                onConfirm={handleDelete}
            />
        </>
    );
};

export default EditDeleteButtonHospital;
