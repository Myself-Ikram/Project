import { TableBody, TableRow, TableCell, Modal, Button, Input } from '@windmill/react-ui';
import {
    FaUser,
    FaCalendarAlt,
    FaTransgender,
    FaMapMarkerAlt,
    FaPhone,
    FaFileAlt,
    FaClock,
    FaCreditCard,
    FaIdBadge,
    FaTimes
} from 'react-icons/fa';

import { t } from "i18next";
import React, { useState } from "react";
import { FiZoomIn } from "react-icons/fi";
//internal import

import MainDrawer from "@/components/drawer/MainDrawer";
import DeleteModal from "@/components/modal/DeleteModal";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import Tooltip from "@/components/tooltip/Tooltip";
import CustomerDrawer from "@/components/drawer/CustomerDrawer";
import Switch from 'react-switch';
import { notifyError, notifySuccess } from '@/utils/toast';
import { config } from '@/App';
import axios from 'axios';
import { SERVER } from '@/constant/constant';

// internal imports


const PatientsTable = ({ customers, fetchUsers, setIsCancel }) => {

    const { title, serviceId } = useToggleDrawer();
    const [isOpen, setIsOpen] = useState(false);
    const [approveModalOpen, setApproveModalOpen] = useState(false);
    const [transactionId, setTransactionId] = useState('');
    const [selectedPatient, setSelectedPatient] = useState(null);


    const openModal = (patient) => {
        setSelectedPatient(patient);
        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
        setSelectedPatient(null);
    };
    const openApproveModal = (patient) => {
        setSelectedPatient(patient);
        setApproveModalOpen(true);
    };

    const closeApproveModal = () => {
        setApproveModalOpen(false);
        setTransactionId('');
    };



    const handleUpdateRefund = async () => {
        if (!transactionId || transactionId === "") {
            notifyError("TransactionId is Required!")
            return
        }
        try {
            await axios.post(`${SERVER}/v1/admin/access-control/cancelled`, {
                patientId: selectedPatient._id,
                refundTransactionId: transactionId
            }, config);
            notifySuccess("Refund approved successfully!");
            fetchUsers()
            setIsCancel('false')
            closeApproveModal();
        } catch (error) {
            console.error("Error approving refund:", error.message);
            notifyError("Failed to approve refund");
        }
    };

    return (
        <>
            <DeleteModal id={serviceId} title={title} />
            <MainDrawer>
                <CustomerDrawer id={serviceId} />
            </MainDrawer>
            <TableBody>
                {customers?.map((user) => (
                    <TableRow key={user._id}>
                        <TableCell>
                            <span className="text-sm">{user.patientName}</span>
                        </TableCell>
                        <TableCell>
                            <span className="text-sm">{user.age}</span>
                        </TableCell>
                        <TableCell>
                            <span className="text-sm">{user.gender}</span>
                        </TableCell>
                        <TableCell>
                            <span className="text-sm">{user.villageName}</span>
                        </TableCell>
                        <TableCell>
                            <span className="text-sm font-medium">{user.phoneNumber}</span>
                        </TableCell>
                        <TableCell>
                            <span className="text-sm">{user.date}</span>
                        </TableCell>
                        {/* <TableCell>
                            <span className={`text-sm ${user.paymentStatus === 'SUCCESS' ? 'text-green-500' : 'text-red-500'}`}>
                                {user.paymentStatus}
                            </span>
                        </TableCell> */}
                        <TableCell className="text-sm">
                            {user?.refund?.refundStatus === "refunded" ? (
                                <span className="text-green-500">REFUNDED</span>
                            ) : user?.refund?.refundStatus === "generated" ?
                                <div>
                                    <p>Refund</p>
                                    <Button
                                        size="small"
                                        onClick={() => openApproveModal(user)}
                                        className="mt-1"
                                    >
                                        Approve
                                    </Button>
                                </div>
                                :
                                <span className='text-green-500'>{user.paymentStatus}</span>
                            }
                        </TableCell>


                        <TableCell>
                            <div className="flex justify-center">
                                <div className="p-2 cursor-pointer text-gray-400 hover:text-emerald-600">

                                    <button className='' onClick={() => openModal(user)} aria-label={t("View Details")}>
                                        <FiZoomIn className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
            <Modal isOpen={approveModalOpen} onClose={closeApproveModal}>
                <div className="px-6 py-4 bg-white rounded-lg shadow-xl dark:bg-gray-800">
                    <h2 className="text-lg font-semibold mb-4">Refund Details</h2>

                    {/* Amount Summary */}
                    <div className="mb-4">
                        <h3 className="text-md font-semibold mb-2">Amount Summary:</h3>
                        <div className="grid grid-cols-2 gap-2">

                            <p className="text-gray-600 dark:text-gray-300">Convenience Fee:</p>
                            <p className="font-medium text-gray-800 dark:text-white">₹{selectedPatient?.refund?.convenienceFee}</p>

                            <p className="text-gray-600 dark:text-gray-300">Cancellation Fee:</p>
                            <p className="font-medium text-gray-800 dark:text-white">₹{selectedPatient?.refund?.cancellationFee}</p>

                            <p className="text-gray-600 dark:text-gray-300">Refund Amount:</p>
                            <p className="font-medium text-gray-800 dark:text-white">₹{selectedPatient?.refund?.refundAmount}</p>
                            <p className="text-gray-600 dark:text-gray-300">Total Amount:</p>
                            <p className="font-medium text-gray-800 dark:text-white border-t-2">₹{selectedPatient?.refund?.totalAmount}</p>

                        </div>
                    </div>

                    {/* Payment Method Details */}
                    {selectedPatient?.refund?.refundMethod === 'UPI' ? (
                        <div className="mb-4">
                            <p className="text-gray-600 dark:text-gray-300">UPI ID:</p>
                            <p className="font-medium text-gray-800 dark:text-white">{selectedPatient?.refund?.upiId}</p>
                        </div>
                    ) : (
                        <div className="mb-4">
                            <p className="text-gray-600 dark:text-gray-300">Bank Holder Name:</p>
                            <p className="font-medium text-gray-800 dark:text-white">{selectedPatient?.refund?.bankDetails?.accountHolderName}</p>

                            <p className="text-gray-600 dark:text-gray-300">Account Number:</p>
                            <p className="font-medium text-gray-800 dark:text-white">{selectedPatient?.refund?.bankDetails?.accountNumber}</p>

                            <p className="text-gray-600 dark:text-gray-300">IFSC Code:</p>
                            <p className="font-medium text-gray-800 dark:text-white">{selectedPatient?.refund?.bankDetails?.ifscCode}</p>
                        </div>
                    )}

                    {/* Transaction ID Input */}
                    <Input
                        placeholder="Transaction ID"
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        className="mb-4"
                    />

                    {/* Confirm Button */}
                    <Button onClick={handleUpdateRefund} className="w-full">
                        Confirm Refund
                    </Button>
                </div>
            </Modal>

            {/* Modal for displaying full details */}
            <Modal isOpen={isOpen} onClose={closeModal}>
                <div className="px-6 py-4 bg-white rounded-lg shadow-xl dark:bg-gray-800">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-gray-700 dark:text-gray-200">
                            {selectedPatient?.patientName ? t("Patient Details") : t("Details")}
                        </h2>
                        <Button layout="link" onClick={closeModal}>
                            <FaTimes className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                        </Button>
                    </div>

                    {selectedPatient && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Personal Information Section */}
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <FaUser className="w-5 h-5 mr-2 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t("Patient Name")}</p>
                                        <p className="text-gray-800 dark:text-gray-200">{selectedPatient.patientName}</p>
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <FaCalendarAlt className="w-5 h-5 mr-2 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t("Age")}</p>
                                        <p className="text-gray-800 dark:text-gray-200">{selectedPatient.age}</p>
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <FaTransgender className="w-5 h-5 mr-2 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t("Gender")}</p>
                                        <p className="text-gray-800 dark:text-gray-200">{selectedPatient.gender}</p>
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <FaMapMarkerAlt className="w-5 h-5 mr-2 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t("Village Name")}</p>
                                        <p className="text-gray-800 dark:text-gray-200">{selectedPatient.villageName}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Medical Information Section */}
                            <div className="space-y-4">
                                <div className="flex items-center">
                                    <FaPhone className="w-5 h-5 mr-2 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t("Contact")}</p>
                                        <p className="text-gray-800 dark:text-gray-200">{selectedPatient.phoneNumber}</p>
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <FaFileAlt className="w-5 h-5 mr-2 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t("OP Number")}</p>
                                        <p className="text-gray-800 dark:text-gray-200">{selectedPatient.opNo}</p>
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <FaClock className="w-5 h-5 mr-2 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t("Date")}</p>
                                        <p className="text-gray-800 dark:text-gray-200">{selectedPatient.date}</p>
                                    </div>
                                </div>

                                <div className="flex items-center">
                                    <FaCreditCard className="w-5 h-5 mr-2 text-gray-500" />
                                    <div>
                                        <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{t("Payment Status")}</p>
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${selectedPatient.paymentStatus === 'SUCCESS' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {selectedPatient.paymentStatus}
                                        </span>
                                    </div>
                                </div>


                            </div>


                        </div>
                    )}

                </div>
                {selectedPatient?.refund &&
                    <div className="px-6 py-4 bg-white rounded-lg shadow-xl dark:bg-gray-800">
                        <h2 className="text-lg font-semibold mb-4">Refund Details</h2>

                        {/* Amount Summary */}
                        <div className="mb-4">
                            <div className="grid grid-cols-2 gap-2">

                                <p className="text-gray-600 dark:text-gray-300">Convenience Fee:</p>
                                <p className="font-medium text-gray-800 dark:text-white">₹{selectedPatient?.refund?.convenienceFee}</p>

                                <p className="text-gray-600 dark:text-gray-300">Cancellation Fee:</p>
                                <p className="font-medium text-gray-800 dark:text-white">₹{selectedPatient?.refund?.cancellationFee}</p>

                                <p className="text-gray-600 dark:text-gray-300">Refund Amount:</p>
                                <p className="font-medium text-gray-800 dark:text-white">₹{selectedPatient?.refund?.refundAmount}</p>
                                <p className="text-gray-600 dark:text-gray-300">Total Amount:</p>
                                <p className="font-medium text-gray-800 dark:text-white border-t-2">₹{selectedPatient?.refund?.totalAmount}</p>

                            </div>
                        </div>

                        {/* Payment Method Details */}
                        {selectedPatient?.refund?.refundMethod === 'UPI' ? (
                            <div className="mb-4">
                                <p className="text-gray-600 dark:text-gray-300">UPI ID:</p>
                                <p className="font-medium text-gray-800 dark:text-white  mb-2">{selectedPatient?.refund?.upiId}</p>
                                <p className="text-gray-600 dark:text-gray-300">Refund TransactionId:</p>
                                <p className="font-medium text-gray-800 dark:text-white">{selectedPatient?.refundTransactionId || 'N/A'}</p>

                            </div>
                        ) : (
                            <div className="mb-4">
                                <p className="text-gray-600 dark:text-gray-300">Bank Holder Name:</p>
                                <p className="font-medium text-gray-800 dark:text-white mb-2">{selectedPatient?.refund?.bankDetails?.accountHolderName}</p>

                                <p className="text-gray-600 dark:text-gray-300">Account Number:</p>
                                <p className="font-medium text-gray-800 dark:text-white  mb-2">{selectedPatient?.refund?.bankDetails?.accountNumber}</p>

                                <p className="text-gray-600 dark:text-gray-300">IFSC Code:</p>
                                <p className="font-medium text-gray-800 dark:text-white  mb-2">{selectedPatient?.refund?.bankDetails?.ifscCode}</p>
                                <p className="text-gray-600 dark:text-gray-300">Refund TransactionId:</p>
                                <p className="font-medium text-gray-800 dark:text-white  mb-2">{selectedPatient?.refundTransactionId || 'N/A'}</p>

                            </div>
                        )}


                    </div>}
            </Modal>
        </>
    );
};

export default PatientsTable;
