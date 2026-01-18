import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { FiEdit, FiTrash2, FiZoomIn } from "react-icons/fi";

import Tooltip from "@/components/tooltip/Tooltip";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import { notifyError, notifySuccess } from "@/utils/toast";

const EditDeleteButtonPro = ({
    id,
    title,
    handleUpdate,
    isCheck,
    product,
    parent,
    children,
    fetchProducts
}) => {
    const { t } = useTranslation();
    // console.log('edite delet button')

    const handleDelete = async () => {
        try {
            const res = await axios.delete(`${SERVER}/delete-product/${id}`);
            // Handle success
            notifySuccess(res.data.message);
            fetchProducts()
        } catch (err) {
            notifyError(err?.response?.data?.message || err?.message);
        }
    }
    return (
        <>
            <div className="flex justify-end text-right">
                {children?.length > 0 ? (
                    <>
                        <Link
                            to={`/categories/${parent?._id}`}
                            className="p-2 cursor-pointer text-gray-400 hover:text-emerald-600 focus:outline-none"
                        >
                            <Tooltip
                                id="view"
                                Icon={FiZoomIn}
                                title={t("View")}
                                bgColor="#10B981"
                            />
                        </Link>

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
                    </>
                ) : (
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
                )}

                <button
                    disabled={isCheck?.length > 0}
                    onClick={handleDelete}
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
        </>
    );
};

export default EditDeleteButtonPro;
