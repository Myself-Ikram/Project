import React, { useContext } from "react";
import { Select } from "@windmill/react-ui";

//internal import
import OrderServices from "@/services/OrderServices";
import { notifySuccess, notifyError } from "@/utils/toast";
import { SidebarContext } from "@/context/SidebarContext";
import axios from "axios";
import { SERVER } from "@/constant/constant";

const SelectStatus2 = ({ id, data, fetchFunction, defaultValue }) => {
    const handleChangeStatus = async (status) => {

        await axios.patch(`${SERVER}/update-status/${id}/${status}`).then(res => {
            if (res.data) {
                notifySuccess("Successfully updated status!")
                fetchFunction()

            }
        }).catch(err => {
            notifyError("Please try again!")
            console.log(data);

        })

    };

    return (
        <>
            <Select
                onChange={(e) => handleChangeStatus(e.target.value)}
                className="h-8"
                value={defaultValue || "Order Placed"}
            >
                {data?.map(i => (
                    <option value={i} disabled={i === "Order Placed"} >
                        {i}
                    </option>
                ))}
            </Select>
        </>
    );
};

export default SelectStatus2;
