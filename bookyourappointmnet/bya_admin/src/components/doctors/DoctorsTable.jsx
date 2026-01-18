import { TableBody, TableCell, TableRow } from "@windmill/react-ui";
import dayjs from "dayjs";
import { t } from "i18next";
import React, { useState } from "react";
import { FiZoomIn } from "react-icons/fi";
import { Link } from "react-router-dom";
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from '@windmill/react-ui';

//internal import
import Switch from "react-switch";
import MainDrawer from "@/components/drawer/MainDrawer";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import Tooltip from "@/components/tooltip/Tooltip";
import EditDeleteButtonDoctor from "../table/EditDeleteButtonDoctor";
import useUtilsFunction from "@/hooks/useUtilsFunction";
import DoctorDrawer from "../drawer/DoctorDrawer";
import { SERVER } from "@/constant/constant";
import axios from "axios";
import { notifyError, notifySuccess } from "@/utils/toast";
import { config } from "@/App";
import { FaUserMd, FaPhone, FaEnvelope, FaMapMarkerAlt, FaAward, FaCalendarAlt } from "react-icons/fa";
// internal imports

const DoctorTable = ({ doctors, fetchDoctors }) => {
    const { title, serviceId, handleModalOpen, handleUpdate } = useToggleDrawer();
    const { showingTranslateValue } = useUtilsFunction();

    const [isViewModalOpen, setIsViewModalOpen] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState(null);

    const openViewModal = (doctor) => {
        setSelectedDoctor(doctor);
        setIsViewModalOpen(true);
    };

    const closeViewModal = () => {
        setIsViewModalOpen(false);
        setSelectedDoctor(null);
    };

    const handleDelete = async (myId) => {
        try {
            const res = await axios.delete(
                `${SERVER}/v1/admin/access-control/doctors/${myId}`,
                config
            );
            notifySuccess(res.data.message);
            fetchDoctors()
        } catch (err) {
            notifyError(err?.response?.data?.message || err?.message);
        }
    };
    return (
        <>
            <MainDrawer>
                <DoctorDrawer id={serviceId} data={doctors} fetchDoctors={fetchDoctors} />
            </MainDrawer>

            <ViewDoctorModal
                isOpen={isViewModalOpen}
                onClose={closeViewModal}
                doctor={selectedDoctor}
            />

            <TableBody>
                {doctors?.map((user) => (
                    <TableRow key={user._id}>
                        <TableCell>
                            <span className="text-sm">
                                {user?.name}
                            </span>
                        </TableCell>
                        <TableCell>
                            <span className="text-sm">{user.phoneNumber}</span>
                        </TableCell>
                        <TableCell>
                            <span className="text-sm">{user?.specializationId?.name}</span>{" "}
                        </TableCell>
                        <TableCell>
                            <span className="text-sm font-medium">{user.opAmount}</span>
                        </TableCell>
                        <TableCell>
                            <div className="flex text-right">
                                <div
                                    className="p-2 cursor-pointer text-gray-400 hover:text-emerald-600"
                                    onClick={() => openViewModal(user)} // Open modal on click
                                >
                                    <Tooltip
                                        id="view"
                                        Icon={FiZoomIn}
                                        title={t("ViewDetails")}
                                        bgColor="#34D399"
                                    />
                                </div>
                            </div>
                        </TableCell>
                        <TableCell>
                            <Switch
                                checked={user.status}
                                onChange={() => handleDelete(user?._id)}
                                className={`${user?.status ? "bg-green-500" : "bg-gray-300"} border`}
                            />
                        </TableCell>
                        <TableCell className="text-center" style={{ display: 'flex', justifyContent: 'center' }}>
                            <EditDeleteButtonDoctor
                                id={user._id}
                                parent={user}
                                isCheck={false}
                                children={user.children}
                                handleUpdate={handleUpdate}
                                handleModalOpen={handleModalOpen}
                                title={showingTranslateValue(user.title)}
                                fetchCategories={fetchDoctors}
                            />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </>
    );
};

export default DoctorTable;




const ViewDoctorModal = ({ isOpen, onClose, doctor }) => {
    if (!doctor) return null;

    return (
        <Modal isOpen={isOpen} onClose={onClose} style={{ maxWidth: "90%" }}>
            <ModalHeader className="text-lg font-semibold text-gray-800 dark:text-gray-200">
                Doctor Details
            </ModalHeader>

            <ModalBody className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    {/* 👨‍⚕️ Name */}
                    <div>
                        <FaUserMd className="inline-block mr-2 text-primary dark:text-yellow-500" />
                        <strong>Name:</strong> {doctor.name}
                    </div>

                    {/* ✉️ Email */}
                    <div>
                        <FaEnvelope className="inline-block mr-2 text-primary dark:text-yellow-500" />
                        <strong>Email:</strong> {doctor.email}
                    </div>

                    {/* 📞 Phone */}
                    <div>
                        <FaPhone className="inline-block mr-2 text-primary dark:text-yellow-500" />
                        <strong>Phone:</strong> {doctor.phoneNumber}
                    </div>

                    {/* 📍 Location */}
                    <div>
                        <FaMapMarkerAlt className="inline-block mr-2 text-primary dark:text-yellow-500" />
                        <strong>Location:</strong> {doctor.city}, {doctor.state}
                    </div>

                    {/* 🏷️ Other Details */}
                    <div>
                        <strong>Specialization:</strong> {doctor.specializationId?.name}
                    </div>
                    <div>
                        <strong>OP Amount:</strong> ₹{doctor.opAmount}
                    </div>
                    <div>
                        <strong>Specialty:</strong> {doctor.specialty}
                    </div>
                    <div>
                        <strong>Industry Experience:</strong> {doctor.industryExperience}
                    </div>
                    <div>
                        <strong>Basic Surgical Training:</strong>{" "}
                        {doctor.basicSurgicalTraining ? "Yes" : "No"}
                    </div>
                    <div>
                        <strong>Medical License Number:</strong> {doctor.medicalLicenseNumber}
                    </div>
                    <div>
                        <strong>On Holiday:</strong> {doctor.on_holiday ? "Yes" : "No"}
                    </div>
                    <div>
                        <strong>Status:</strong> {doctor.status ? "Active" : "Inactive"}
                    </div>
                    <div>
                        <strong>Professional Bio:</strong> {doctor.professionalBio}
                    </div>
                    <div>
                        <strong>Specialised Treatment:</strong> {doctor.specialisedTreatment}
                    </div>
                    <div>
                        <strong>Academic Qualification:</strong> {doctor.academicQualification}
                    </div>

                    {/* 🏆 Awards & Publications */}
                    <div>
                        <FaAward className="inline-block mr-2 text-primary dark:text-yellow-500" />
                        <strong>Awards & Publications:</strong> {doctor.awardsAndPublications}
                    </div>

                    {/* 🚨 Emergency Info */}
                    {doctor.emergencyInfo && (
                        <div>
                            <strong>Emergency Info:</strong> {doctor.emergencyInfo}
                        </div>
                    )}

                    {/* 📅 Holiday Details */}
                    {doctor.date_from && (
                        <div>
                            <FaCalendarAlt className="inline-block mr-2 text-primary dark:text-yellow-500" />
                            <strong>Holiday From:</strong>{" "}
                            {new Date(doctor.date_from).toLocaleDateString()}
                        </div>
                    )}
                    {doctor.date_to && (
                        <div>
                            <FaCalendarAlt className="inline-block mr-2 text-primary dark:text-yellow-500" />
                            <strong>Holiday To:</strong>{" "}
                            {new Date(doctor.date_to).toLocaleDateString()}
                        </div>
                    )}
                    {doctor.holiday_reason && (
                        <div>
                            <strong>Holiday Reason:</strong> {doctor.holiday_reason}
                        </div>
                    )}
                </div>
            </ModalBody>
        </Modal>
    );
};

