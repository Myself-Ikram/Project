import {
    Avatar,
    Badge,
    TableBody,
    TableCell,
    TableRow,
} from "@windmill/react-ui";
import Switch from "react-switch";
import { FiZoomIn } from "react-icons/fi";
// Internal imports
import MainDrawer from "@/components/drawer/MainDrawer";
import Tooltip from "@/components/tooltip/Tooltip";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import useUtilsFunction from "@/hooks/useUtilsFunction";
import EditDeleteButtonHospital from "../table/EditDeleteButtonHospital";
import HospitalDrawer from "../drawer/HospitalDrawer";
import { Modal, ModalHeader, ModalBody, Button, Label, Select } from "@windmill/react-ui";
import {
    FiMapPin, FiPhone, FiMail, FiUser, FiImage, FiHome, FiCreditCard,
    FiMap, FiUsers, FiPlus,
} from "react-icons/fi";
import { FiEdit, FiTrash2 } from 'react-icons/fi';
import React, { useEffect, useState } from "react";
import { SERVER } from "@/constant/constant";

import axios from "axios";
import { notifyError, notifySuccess } from "@/utils/toast";
import { config } from "@/App";

const HospitalTable = ({ data, fetchHospitals }) => {
    const { serviceId, handleModalOpen, handleUpdate } = useToggleDrawer();
    const { currency } = useUtilsFunction();


    // inside the component
    const [doctors, setdoctors] = useState([])
    const [isViewOpen, setIsViewOpen] = useState(false);
    const [isAssignDoc, setIsAssignDoc] = useState(false);
    const [selectedHospital, setSelectedHospital] = useState(null);

    const handleView = (hospital) => {
        setSelectedHospital(hospital);
        setIsViewOpen(true);
    };
    const handleAssignView = (hospital) => {
        setSelectedHospital(hospital);
        setIsAssignDoc(true);
    };

    const handleCloseView = () => {
        setIsViewOpen(false);
        setSelectedHospital(null);
    };


    const handleDelete = async (myId) => {
        try {
            const res = await axios.delete(
                `${SERVER}/v1/admin/access-control/hospital/${myId}`,
                config
            );
            notifySuccess(res.data.message);
            fetchHospitals();
        } catch (err) {
            notifyError(err?.response?.data?.message || err?.message);
        }
    };
    // 
    const fetchDoctors = async () => {

        await axios.get(`${SERVER}/v1/admin/access-control/doctors`, config).then(res => {
            if (res.data) {
                setdoctors(res.data?.doctors || [])

            }
        }).catch(err => {
            console.log(err?.message);

        })
    }
    useEffect(() => {
        fetchDoctors()
    }, [])

    return (
        <>
            <MainDrawer>
                <HospitalDrawer currency={currency} id={serviceId} data={data} fetchHospitals={fetchHospitals} />
            </MainDrawer>


            <TableBody>
                {data?.map((hospital, i) => (
                    <TableRow key={i}>
                        {/* <TableCell> */}
                        {/* {hospital?.hospitalName} */}
                        <TableCell>
                            <div
                                className="w-40 truncate  hover:bg-gray-100 hover:rounded p-1"
                                title={hospital?.hospitalName}
                            >
                                {hospital?.hospitalName}
                            </div>
                        </TableCell>

                        {/* </TableCell> */}

                        <TableCell>
                            <span className="text-sm">{hospital?.email}</span>
                        </TableCell>

                        <TableCell>
                            <span className="text-sm">{hospital?.phoneNumber}</span>
                        </TableCell>

                        <TableCell>
                            <button
                                onClick={() => handleAssignView(hospital)}
                                className="flex justify-center text-gray-400 hover:text-emerald-600"
                            >
                                <Tooltip
                                    id="view"
                                    Icon={FiZoomIn}
                                    title="View Details"
                                    bgColor="#10B981"
                                />
                                ({hospital?.doctorId?.length || "0"})
                            </button>

                        </TableCell>

                        <TableCell className="text-center">
                            <button
                                onClick={() => handleView(hospital)}
                                className="flex justify-center text-gray-400 hover:text-emerald-600"
                            >
                                <Tooltip
                                    id="view"
                                    Icon={FiZoomIn}
                                    title="View Details"
                                    bgColor="#10B981"
                                />
                            </button>
                        </TableCell>
                        <TableCell>

                            <Switch
                                checked={hospital.status}
                                onChange={() => handleDelete(hospital?._id)}
                                className={`${hospital?.status ? "bg-green-500" : "bg-gray-300"} border`}
                            />
                        </TableCell>

                        <TableCell className="text-right">
                            <EditDeleteButtonHospital
                                id={hospital._id}
                                product={hospital}
                                handleUpdate={handleUpdate}
                                handleModalOpen={handleModalOpen}
                                title={hospital?.hospitalName}
                                fetchHospitals={fetchHospitals}
                            />
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
            <HospitalViewModalG
                isOpen={isViewOpen}
                closeModal={handleCloseView}
                hospital={selectedHospital}

            />
            {selectedHospital && <HospitalViewModalD
                isOpen={isAssignDoc}
                closeModal={() => setIsAssignDoc(false)}
                hospital={selectedHospital}
                availableDoctors={doctors}
                onAddDoctor={() => {
                    fetchHospitals()
                }}
            />}

        </>
    );
};

export default HospitalTable;

const HospitalViewModalG = ({ isOpen, closeModal, hospital }) => {

    if (!hospital) return null;

    const { hospitalName, email, phoneNumber, address, cityId, state, doctorId, hospitalImages, bankDetails } = hospital;

    return (
        <>
            <Modal isOpen={isOpen} onClose={closeModal} className="w-full max-w-2xl p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
                <ModalHeader>
                    <div className="flex items-center justify-center space-x-2">
                        <FiHome className="text-2xl text-emerald-600" />
                        <span className="text-xl font-semibold text-center text-gray-900 dark:text-white">{hospitalName}</span>
                    </div>
                </ModalHeader>

                <ModalBody>
                    <div className="mb-6">
                        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3">Hospital Details</h2>
                        <div className="space-y-4 text-sm text-gray-700 dark:text-gray-300">
                            <div className="flex items-center space-x-2">
                                <FiMail className="text-gray-500 dark:text-gray-400" />
                                <span>{email}</span>
                            </div>

                            <div className="flex items-center space-x-2">
                                <FiPhone className="text-gray-500 dark:text-gray-400" />
                                <span>{phoneNumber}</span>
                            </div>

                            <div className="flex items-center space-x-2">
                                <FiMapPin className="text-gray-500 dark:text-gray-400" />
                                <span>{address}</span>
                            </div>

                            <div className="flex items-center space-x-2">
                                <FiMap className="text-gray-500 dark:text-gray-400" />
                                <span>{cityId?.name}, {state}</span>
                            </div>

                            <div className="flex items-center space-x-2">
                                <FiUser className="text-gray-500 dark:text-gray-400" />
                                <span>{doctorId?.length} Doctors Assigned</span>
                            </div>

                            {bankDetails && (
                                <div className="border-t border-gray-300 dark:border-gray-600 pt-4">
                                    <h3 className="text-sm font-semibold flex items-center space-x-1 text-gray-700 dark:text-gray-200">
                                        <FiCreditCard className="text-gray-500 dark:text-gray-400" />
                                        <span>Bank Details</span>
                                    </h3>
                                    <ul className="mt-2 pl-5 list-disc space-y-1 text-gray-600 dark:text-gray-300">
                                        <li>Account Holder: {bankDetails.accountHolderName}</li>
                                        <li>Account Number: {bankDetails.accountNumber}</li>
                                        <li>Bank Name: {bankDetails.bankName}</li>
                                        <li>IFSC Code: {bankDetails.ifscCode}</li>
                                        <li>Bank City: {bankDetails.bankCity}</li>
                                        <li>UPI ID: {bankDetails.upiId}</li>
                                    </ul>
                                </div>
                            )}

                            {hospitalImages?.length > 0 && (
                                <div className="pt-5">
                                    <h3 className="text-sm font-semibold flex items-center space-x-1 text-gray-700 dark:text-gray-200">
                                        <FiImage className="text-gray-500 dark:text-gray-400" />
                                        <span>Hospital Images</span>
                                    </h3>
                                    <div className="grid grid-cols-2 gap-3 mt-3">
                                        {hospitalImages.map((img, idx) => (
                                            <img
                                                key={idx}
                                                src={`${SERVER}/${img}`}
                                                alt="hospital"
                                                crossOrigin="anonymous"
                                                className="rounded-md border border-gray-300 dark:border-gray-600 shadow-sm w-full h-40 object-cover"
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </ModalBody>
            </Modal>



        </>
    );
};

const HospitalViewModalD = ({ isOpen, closeModal, hospital, availableDoctors = [], onAddDoctor }) => {
    const [startTime, setStartTime] = useState("11:00");
    const [endTime, setEndTime] = useState("");
    const [isAddDoctorModalOpen, setIsAddDoctorModalOpen] = useState(false);
    const [selectedShift, setSelectedShift] = useState('morning');
    const [selectedTime, setSelectedTime] = useState('');
    const [selectedDoctor, setSelectedDoctor] = useState('');
    const [confirmingDeleteId, setConfirmingDeleteId] = useState(null);
    const [dataIdStatus, setDataIdStatus] = useState(null)

    const { hospitalName } = hospital;

    const handleAddDoctor = async () => {
        if (selectedDoctor !== "" && selectedShift !== "" && selectedTime !== "") {
            await axios.patch(dataIdStatus ? `${SERVER}/v1/admin/access-control/hospital/${hospital?._id}/${dataIdStatus}` : `${SERVER}/v1/admin/access-control/hospital/update-doctors/${hospital?._id}`,
                dataIdStatus ?

                    {
                        "doctor": selectedDoctor,
                        "eveningSlots": selectedShift === 'evening' ? [selectedTime] : undefined,
                        "morningSlots": selectedShift === 'morning' ? [selectedTime] : undefined,
                    } : {
                        "doctors": [
                            {
                                '_id': dataIdStatus ? dataIdStatus : null,
                                "doctor": selectedDoctor,
                                "morningSlots": selectedShift === 'morning' ? [selectedTime] : undefined,
                                "eveningSlots": selectedShift === 'evening' ? [selectedTime] : undefined,
                            }
                        ]
                    }
                , config)

            // setIsAddDoctorModalOpen(false);
            setDataIdStatus(null)
            setSelectedDoctor('');
            setSelectedTime('')
            onAddDoctor()
            notifySuccess("Successfuly assigned doctor!")
        } else {
            notifyError("Enter all fields!")
        }


    };

    const handleEditDoctor = (doctorData, shift) => {
        setSelectedDoctor(doctorData?.doctorId); // assumes backend gives _id
        setSelectedShift(shift);
        setSelectedTime(shift === 'morning' ? doctorData.morningSlots?.[0]?.time : doctorData.eveningSlots?.[0]?.time);

        let startTime = "";
        let endTime = "";

        const convertTo24Hour = (timeStr) => {
            const [time, modifier] = timeStr.split(' ');
            let [hours, minutes] = time.split(':');

            hours = parseInt(hours, 10);
            if (modifier === 'PM' && hours !== 12) {
                hours += 12;
            }
            if (modifier === 'AM' && hours === 12) {
                hours = 0;
            }
            return `${hours.toString().padStart(2, '0')}:${minutes}`;
        };

        if (shift === 'morning' && doctorData.morningSlots?.length > 0) {
            const timeRange = doctorData.morningSlots[0].time; // e.g. "8:30 AM - 11:00 AM"
            const [start, end] = timeRange.split(" - ");
            startTime = convertTo24Hour(start.trim());
            endTime = convertTo24Hour(end.trim());
        } else if (shift === 'evening' && doctorData.eveningSlots?.length > 0) {
            const timeRange = doctorData.eveningSlots[0].time; // e.g. "5:30 PM - 9:00 PM"
            const [start, end] = timeRange.split(" - ");
            startTime = convertTo24Hour(start.trim());
            endTime = convertTo24Hour(end.trim());
        }

        console.log({ startTime, endTime });

        // Setting the start and end time states
        setStartTime(startTime); // will now be in "HH:mm" format
        setEndTime(endTime);
        setIsAddDoctorModalOpen(true);
        setDataIdStatus(doctorData?.id);
    };


    const handleDeleteDoctor = async (doctorId) => {
        try {
            await axios.delete(`${SERVER}/v1/admin/access-control/hospital/${hospital?._id}/${doctorId}`,
                config
            );
            onAddDoctor();
            notifySuccess("Doctor slot removed!");
        } catch (error) {
            notifyError("Failed to remove doctor!");
        }
    };
    // Function to format and update the selected time
    const handleTimeChange = (newStartTime, newEndTime) => {
        if (newStartTime && newEndTime) {
            const formattedStart = formatTime(newStartTime);
            const formattedEnd = formatTime(newEndTime);
            setSelectedTime(`${formattedStart} - ${formattedEnd}`);
        }
    };

    // Function to format "HH:MM" into "h:mm AM/PM"
    const formatTime = (timeStr) => {
        const [hourStr, minute] = timeStr.split(":");
        let hour = parseInt(hourStr);
        const ampm = hour >= 12 ? "PM" : "AM";
        hour = hour % 12 || 12; // Convert 0 to 12 for 12 AM
        return `${hour}:${minute} ${ampm}`;
    };
    return (
        <>
            <Modal isOpen={isOpen} onClose={closeModal} size="4xl" >
                <ModalHeader>
                    <div className="flex items-center space-x-2">
                        <FiHome className="text-2xl text-emerald-600" />
                        <span className="text-xl font-semibold">{hospitalName}</span>
                    </div>
                </ModalHeader>

                <ModalBody>
                    <div className="space-y-6">
                        {/* Doctors Section */}
                        <div className="border-t pt-4">
                            <h3 className="text-lg font-semibold flex items-center space-x-2 mb-4">
                                <FiUsers className="text-xl" />
                                <span>Doctors Management</span>
                            </h3>

                            {/* Morning Shift */}
                            <div className="mb-6">
                                <div className="flex justify-between items-center mb-3">
                                    <h4 className="font-medium text-gray-700 dark:text-white">Morning Shift</h4>
                                    <Button size="small" onClick={() => {
                                        setSelectedShift('morning');
                                        setIsAddDoctorModalOpen(true);
                                    }}>
                                        <FiPlus className="mr-2" /> Add Doctor
                                    </Button>
                                </div>
                                <div className="grid grid-cols-1 gap-2">
                                    {hospital?.doctorId
                                        ?.filter(doc => doc?.morningSlots && doc?.morningSlots?.length > 0)
                                        ?.map((doc, idx) => {
                                            return (
                                                <div key={idx} className="flex justify-between items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                                    <div className="flex items-center space-x-3">
                                                        <FiUser className="text-gray-500 shrink-0" />
                                                        <div>
                                                            <div className="font-medium">{doc?.name || 'Unknown Doctor'}</div>
                                                            <div className="text-sm text-gray-600">Slot: {doc?.morningSlots?.[0]?.time}</div>
                                                        </div>
                                                    </div>
                                                    <div className="flex space-x-2">
                                                        {/* Edit Button */}
                                                        <button
                                                            onClick={() => handleEditDoctor(doc, 'morning')}
                                                            className="p-2 rounded-md text-blue-600 hover:bg-blue-100 transition"
                                                            title="Edit"
                                                        >
                                                            <FiEdit className="text-lg" />
                                                        </button>

                                                        {/* Delete Button */}
                                                        <button
                                                            className="p-2 rounded-md text-red-600 hover:bg-red-100 transition"
                                                            title="Delete"
                                                        >
                                                            {confirmingDeleteId === doc.id ? (
                                                                <div className="relative flex items-center space-x-1">
                                                                    <button
                                                                        onClick={() => {
                                                                            handleDeleteDoctor(doc.id);
                                                                            setConfirmingDeleteId(null);
                                                                        }}
                                                                        className="text-red-600 px-2 py-1 rounded bg-red-100 text-xs hover:bg-red-200"
                                                                    >
                                                                        Confirm
                                                                    </button>
                                                                    <button
                                                                        onClick={() => setConfirmingDeleteId(null)}
                                                                        className="text-gray-600 px-2 py-1 rounded bg-gray-100 text-xs hover:bg-gray-200"
                                                                    >
                                                                        Cancel
                                                                    </button>
                                                                </div>
                                                            ) : (
                                                                <button
                                                                    onClick={() => setConfirmingDeleteId(doc.id)}
                                                                    className="p-2 rounded-md text-red-600 hover:bg-red-100 transition"
                                                                    title="Delete"
                                                                >
                                                                    <FiTrash2 className="text-lg" />
                                                                </button>
                                                            )}
                                                        </button>
                                                    </div>

                                                </div>

                                            );
                                        })}
                                    {/* Evening Shift */}
                                    <div className="mb-6">
                                        <div className="flex justify-between items-center mb-3">
                                            <h4 className="font-medium text-gray-700 dark:text-white">Evening Shift</h4>
                                            <Button size="small" onClick={() => {
                                                setSelectedShift('evening');
                                                setIsAddDoctorModalOpen(true);
                                            }}>
                                                <FiPlus className="mr-2" /> Add Doctor
                                            </Button>
                                        </div>
                                        <div className="grid grid-cols-1 gap-2">
                                            {hospital?.doctorId
                                                ?.filter(doc => doc?.eveningSlots && doc?.eveningSlots.length > 0)
                                                ?.map((doc, idx) => {
                                                    return (
                                                        <div key={idx} className="flex justify-between items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                                                            <div className="flex items-center space-x-3">
                                                                <FiUser className="text-gray-500 shrink-0" />
                                                                <div>
                                                                    <div className="font-medium">{doc?.name || 'Unknown Doctor'}</div>
                                                                    <div className="text-sm text-gray-600">Slot: {doc?.eveningSlots?.[0]?.time}</div>
                                                                </div>
                                                            </div>
                                                            <div className="flex space-x-2">
                                                                {/* Edit Button */}
                                                                <button
                                                                    onClick={() => handleEditDoctor(doc, 'evening')}
                                                                    className="p-2 rounded-md text-blue-600 hover:bg-blue-100 transition"
                                                                    title="Edit"
                                                                >
                                                                    <FiEdit className="text-lg" />
                                                                </button>

                                                                {/* Delete Button */}
                                                                <button
                                                                    className="p-2 rounded-md text-red-600 hover:bg-red-100 transition"
                                                                    title="Delete"
                                                                >
                                                                    {confirmingDeleteId === doc.id ? (
                                                                        <div className="relative flex items-center space-x-1">
                                                                            <button
                                                                                onClick={() => {
                                                                                    handleDeleteDoctor(doc.id);
                                                                                    setConfirmingDeleteId(null);
                                                                                }}
                                                                                className="text-red-600 px-2 py-1 rounded bg-red-100 text-xs hover:bg-red-200"
                                                                            >
                                                                                Confirm
                                                                            </button>
                                                                            <button
                                                                                onClick={() => setConfirmingDeleteId(null)}
                                                                                className="text-gray-600 px-2 py-1 rounded bg-gray-100 text-xs hover:bg-gray-200"
                                                                            >
                                                                                Cancel
                                                                            </button>
                                                                        </div>
                                                                    ) : (
                                                                        <button
                                                                            onClick={() => setConfirmingDeleteId(doc.id)}
                                                                            className="p-2 rounded-md text-red-600 hover:bg-red-100 transition"
                                                                            title="Delete"
                                                                        >
                                                                            <FiTrash2 className="text-lg" />
                                                                        </button>
                                                                    )}
                                                                </button>

                                                            </div>
                                                        </div>

                                                    );
                                                })}
                                        </div>
                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>
                </ModalBody>
            </Modal>

            {/* Add Doctor Modal */}
            <Modal isOpen={isAddDoctorModalOpen} onClose={() => setIsAddDoctorModalOpen(false)}>
                <ModalHeader>Add Doctor to Shift ({selectedShift})</ModalHeader>
                <ModalBody>
                    <div className="space-y-4">
                        {/* Doctor Selector */}
                        <Select
                            className="mt-1"
                            value={selectedDoctor}
                            onChange={(e) => setSelectedDoctor(e.target.value)}
                        >
                            <option value="">Select Doctor</option>
                            {availableDoctors?.map((doctor) => (
                                <option key={doctor._id} value={doctor._id}>
                                    {doctor.name}
                                </option>
                            ))}
                        </Select>

                        {/* Timing as Text Input */}
                        {/* <input
                            type="text"
                            className="w-full mt-1 px-3 py-2 border rounded-md text-sm"
                            placeholder="Enter timing (e.g., 10:30 AM)"
                            value={selectedTime}
                            onChange={(e) => setSelectedTime(e.target.value)}
                        /> */}
                        <div className="flex">
                            {/* Start Time Input */}
                            <div className="w-1/2 p-2">
                                <label className="block text-sm font-medium  mb-1">
                                    Start Time
                                </label>
                                <input
                                    type="time"
                                    className="w-full px-3 py-2 border rounded-md text-sm"
                                    value={startTime}
                                    onChange={(e) => {
                                        const newStart = e.target.value;
                                        console.log({ newStart })

                                        setStartTime(newStart);
                                        handleTimeChange(newStart, endTime);
                                    }}
                                />
                            </div>

                            {/* End Time Input */}
                            <div className=" w-1/2 p-2">
                                <label className="block text-sm font-medium  mb-1">
                                    End Time
                                </label>
                                <input
                                    type="time"
                                    className="w-full px-3 py-2 border rounded-md text-sm"
                                    value={endTime}
                                    onChange={(e) => {
                                        const newEnd = e.target.value;
                                        setEndTime(newEnd);
                                        handleTimeChange(startTime, newEnd);
                                    }}
                                />
                            </div>

                            {/* Combined Timing Output */}
                            {/* <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Timing
                                </label>
                                <input
                                    type="text"
                                    className="w-full px-3 py-2 border rounded-md text-sm bg-gray-100"
                                    value={selectedTime}
                                    readOnly
                                    placeholder="Timing will appear here"
                                />
                            </div> */}
                        </div>

                        {/* Modal Actions */}
                        <div className="mt-4 flex justify-end space-x-3">
                            <Button layout="outline" onClick={() => {
                                setIsAddDoctorModalOpen(false)
                                setSelectedDoctor('');
                                setSelectedTime('')
                                setSelectedShift('')
                            }}>
                                Cancel
                            </Button>
                            <Button onClick={handleAddDoctor}>Add</Button>
                        </div>
                    </div>
                </ModalBody>
            </Modal>


        </>
    );
};
