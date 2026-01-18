import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FiEdit, FiTrash2, FiZoomIn } from "react-icons/fi";

import Tooltip from "@/components/tooltip/Tooltip";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import { notifyError, notifySuccess } from "@/utils/toast";
import { config } from "@/App";
import { useState } from "react";
import { Modal, ModalBody, ModalFooter, Button } from "@windmill/react-ui"; // or your UI lib

const EditDeleteButtonStaff = ({
    id,
    handleModalOpen,
    isCheck,

    fetchBoys,

}) => {
    const { t } = useTranslation();
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    const handleDelete = async () => {
        try {
            const res = await axios.delete(`${SERVER}/v1/admin/access-control/city/${id}`, config)
            // Handle success
            notifySuccess(res.data.message);
            fetchBoys()
        } catch (err) {
            notifyError(err?.response?.data?.message || err?.message);
        }
    }
    return (
        <>
            <div className="flex justify-end text-right">

                <button
                    disabled={isCheck?.length > 0}
                    onClick={() => handleModalOpen()}
                    className="p-2 cursor-pointer text-gray-400 hover:text-emerald-600 focus:outline-none"
                >
                    <Tooltip
                        id="edit"
                        Icon={FiEdit}
                        title={t("Edit")}
                        bgColor="#10B981"
                    />
                </button>
                <button
                    disabled={isCheck?.length > 0}
                    onClick={() => setIsConfirmModalOpen(true)}
                    className="p-2 cursor-pointer text-gray-400 hover:text-red-600 focus:outline-none"
                >
                    <Tooltip
                        id="delete"
                        Icon={FiTrash2}
                        title={t("Delete")}
                        bgColor="#EF4444"
                    />
                </button>

            </div>
            <Modal isOpen={isConfirmModalOpen} onClose={() => setIsConfirmModalOpen(false)}>
                <ModalBody className="space-y-4">
                    <h2 className="text-lg font-semibold ">Confirm Deletion</h2>
                    <p className="text-sm text-gray-600">
                        Are you sure you want to delete this city? This action cannot be undone.
                    </p>
                </ModalBody>

                <ModalFooter className="flex justify-end space-x-3">
                    <Button layout="outline" onClick={() => setIsConfirmModalOpen(false)}>
                        Cancel
                    </Button>
                    <Button
                        className="bg-red-600 hover:bg-red-700"
                        onClick={() => {
                            handleDelete();
                            setIsConfirmModalOpen(false);
                        }}
                    >
                        Confirm
                    </Button>
                </ModalFooter>
            </Modal>


        </>
    );
};

export default EditDeleteButtonStaff;
