import { TableBody, TableCell, TableRow, Modal } from "@windmill/react-ui";
import dayjs from "dayjs";
import { t } from "i18next";
import React, { useState } from "react";
import { FiZoomIn } from "react-icons/fi";
import { Link } from "react-router-dom";

//internal import
import Switch from "react-switch";
import MainDrawer from "@/components/drawer/MainDrawer";
import DeleteModal from "@/components/modal/DeleteModal";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import Tooltip from "@/components/tooltip/Tooltip";
import CustomerDrawer from "@/components/drawer/CustomerDrawer";
import EditDeleteButtonDoctor from "../table/EditDeleteButtonDoctor";
import useUtilsFunction from "@/hooks/useUtilsFunction";
import DoctorDrawer from "../drawer/DoctorDrawer";
import { SERVER } from "@/constant/constant";
import axios from "axios";
import { notifyError, notifySuccess } from "@/utils/toast";
import { config } from "@/App";
import { FiUser } from "react-icons/fi";

// internal imports

const UsersTable = ({ users, fetchUsers }) => {
    const { title, serviceId, handleModalOpen, handleUpdate } = useToggleDrawer();
    const [selectedUser, setSelectedUser] = useState(null);
    const [isViewModalOpen, setIsViewModalOpen] = useState(false);

    const handleViewUser = (user) => {
        setSelectedUser(user);
        setIsViewModalOpen(true);
    };

    const handleCloseViewModal = () => {
        setIsViewModalOpen(false);
        setSelectedUser(null);
    };

    const handleDelete = async (myId) => {
        try {
            const res = await axios.delete(
                `${SERVER}/v1/admin/access-control/users/${myId}`,
                config
            );
            notifySuccess(res.data.message);
            fetchUsers()
        } catch (err) {
            notifyError(err?.response?.data?.message || err?.message);
        }
    };

    return (
        <>
            <MainDrawer>
                <DoctorDrawer id={serviceId} data={users} fetchUsers={fetchUsers} />
            </MainDrawer>
            <TableBody>
                {users?.map((user) => (
                    <TableRow key={user._id}>
                        <TableCell>
                            <span className="text-sm">
                                {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : "-"}
                            </span>
                        </TableCell>

                        <TableCell>
                            <span className="text-sm">{user?.phoneNumber || "-"}</span>
                        </TableCell>

                        <TableCell>
                            <span className="text-sm">{user?.email || "-"}</span>
                        </TableCell>

                        <TableCell>
                            <span className="text-sm font-medium">{user?.city || "-"}</span>
                        </TableCell>

                        <TableCell>
                            <div className="flex text-right">
                                <div
                                    onClick={() => handleViewUser(user)}
                                    className="p-2 cursor-pointer text-gray-400 hover:text-emerald-600"
                                >
                                    <Tooltip
                                        id="view"
                                        Icon={FiZoomIn}
                                        title={t("ViewOrder")}
                                        bgColor="#34D399"
                                    />
                                </div>
                            </div>
                        </TableCell>

                        <TableCell>
                            <Switch
                                checked={user?.status || false}
                                onChange={() => handleDelete(user?._id)}
                                className={`${user?.status ? "bg-green-500" : "bg-gray-300"} border`}
                            />
                        </TableCell>
                    </TableRow>

                ))}
            </TableBody>
            <ViewUserModal
                isOpen={isViewModalOpen}
                onClose={handleCloseViewModal}
                user={selectedUser}
            />

        </>
    );
};

export default UsersTable;



const ViewUserModal = ({ isOpen, onClose, user }) => {
    if (!user) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden"
        >
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center">
                <div className="mr-3 text-blue-500">
                    <FiUser className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                    User Details
                </h2>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-1 gap-10 text-sm text-gray-700 dark:text-gray-300" style={{ minWidth: 400 }}>
                {[
                    { label: "First Name", value: user.firstName },
                    { label: "Last Name", value: user.lastName },
                    { label: "Email", value: user.email },
                    { label: "Phone", value: user.phoneNumber },
                    { label: "Gender", value: user.gender },
                    { label: "Age", value: user.age },
                    { label: "City", value: user.city },
                    { label: "State", value: user.state },
                ].map((item, index) => (
                    <div key={index} className="flex justify-between items-center">
                        <strong className="text-gray-600 dark:text-gray-400">
                            {item.label}:
                        </strong>
                        <span className="ml-2 text-gray-800 dark:text-gray-200">
                            {item.value || "-"}
                        </span>
                    </div>
                ))}
            </div>

        </Modal>
    );
};

