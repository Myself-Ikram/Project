import ReactTagInput from "@pathofdev/react-tag-input";
import { Select } from "@windmill/react-ui";
import {
    Button,
    Input,
    TableCell,
    TableContainer,
    TableHeader,
    Textarea,
    Table,
} from "@windmill/react-ui";
import Multiselect from "multiselect-react-dropdown";
import React, { useEffect, useState } from "react";
import { Scrollbars } from "react-custom-scrollbars-2";
import { MultiSelect } from "react-multi-select-component";
import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";
import { useTranslation } from "react-i18next";
import { FiX } from "react-icons/fi";

//internal import

import Title from "@/components/form/others/Title";
import Error from "@/components/form/others/Error";
import InputArea from "@/components/form/input/InputArea";
import LabelArea from "@/components/form/selectOption/LabelArea";
import DrawerButton from "@/components/form/button/DrawerButton";
import ActiveButton from "@/components/form/button/ActiveButton";
import UploaderThree from "@/components/image-uploader/UploaderThree";
import axios from "axios";
import { SERVER_URL } from "@/constant/constant";
import MultiUploader2 from "../image-uploader/MultiUploader2";
import useHospital from "@/hooks/useHospital";
import useDoctor from "@/hooks/useDoctor";
import useUser from "@/hooks/useUser";

const indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
    "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
    "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
    "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];
const UserDrawer = ({ id, cat, data, fetchProducts }) => {
    const [categories, setCategories] = useState([])
    const [doctors, setDoctors] = useState([]);
    const cities = ["Hyderabad", "Delhi", "Mumbai", "Bangalore"]; // or fetch from API

    const fetchCategories = async () => {

        await axios.get(`${SERVER_URL}/categories`).then(res => {
            const categoryData = Array.isArray(res.data) ? res.data : []; // Ensure it's an array
            setCategories(categoryData.map(i => ({ id: i?._id, name: i?.title })));
            setTimeout(() => {
                console.log(res.data, 'sdsd');
            }, 2000)

        }).catch(err => {
            console.log(err.message);
            setTimeout(() => {
                console.log(err.message);

            }, 2000)

        })

    }
    useEffect(() => {
        fetchCategories()
    }, [])

    const { t } = useTranslation();

    const {
        tag,
        setTag,
        relTag,
        setRelTag,
        values,
        language,
        register,
        onSubmit,
        errors,
        slug,
        // show, setShow,
        openModal,
        attribue,
        setValues,
        variants,
        imageUrl,
        setImageUrl,
        imageUrls,
        setImageUrls,
        existingUrls,
        setExistingUrls,
        handleSubmit,
        onCloseModal,
        isSubmitting,
        tapValue,
        handleProductSlug,
        handleSelectLanguage,
        handleSelectImage,

    } = useUser(id, data, fetchProducts);

    const [show, setShow] = useState(false)
    useEffect(() => {

        if (id) {
            const res = data?.find(i => i?._id === id);
            setShow(false)
        }
    }, [id])



    return (
        <>
            <Modal
                open={openModal}
                onClose={onCloseModal}
                center
                closeIcon={
                    <div className="absolute top-0 right-0 text-red-500  active:outline-none text-xl border-0">
                        <FiX className="text-3xl" />
                    </div>
                }
            >
                <div className="cursor-pointer">
                    <UploaderThree
                        imageUrl={imageUrl}
                        setImageUrl={setImageUrl}
                        handleSelectImage={handleSelectImage}
                    />
                </div>
            </Modal>

            <div className="w-full relative p-6 border-b border-gray-100 bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
                {id ? (
                    <Title
                        register={register}
                        handleSelectLanguage={handleSelectLanguage}
                        title={'Update User'}
                    // description={t("UpdateProductDescription")}
                    />
                ) : (
                    <Title
                        register={register}
                        handleSelectLanguage={handleSelectLanguage}
                        title={"Add User"}
                    // description={t("AddProductDescription")}
                    />
                )}
            </div>

            <div className="text-sm font-medium text-center text-gray-500 border-b border-gray-200 dark:text-gray-400 dark:border-gray-600 dark:bg-gray-700">

                <ul className="flex flex-wrap -mb-px">
                    <li className="mr-2">
                        <ActiveButton
                            tapValue={tapValue}
                            activeValue="Basic Info"
                        />
                    </li>


                </ul>
            </div>

            <Scrollbars className="track-horizontal thumb-horizontal w-full md:w-7/12 lg:w-8/12 xl:w-8/12 relative dark:bg-gray-700 dark:text-gray-200">
                <form onSubmit={handleSubmit(onSubmit)} className="block" id="block">
                    <div className="px-6 pt-8 flex-grow w-full h-full max-h-full pb-40 md:pb-32 lg:pb-32 xl:pb-32">

                        {/* Name */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Name" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("name", { required: "Name is required" })} />
                                <Error errorName={errors.name} />
                            </div>
                        </div>

                        {/* Mobile Number */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Mobile Number" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input type="tel" {...register("mobile", { required: "Mobile number is required" })} />
                                <Error errorName={errors.mobile} />
                            </div>
                        </div>

                        {/* City */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="City" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("city", { required: "City is required" })} />
                                <Error errorName={errors.city} />
                            </div>
                        </div>

                        {/* Village */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Village" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("village", { required: "Village is required" })} />
                                <Error errorName={errors.village} />
                            </div>
                        </div>

                        {/* Mail Id */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Mail Id" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input type="email" {...register("email", { required: "Email is required" })} />
                                <Error errorName={errors.email} />
                            </div>
                        </div>

                    </div>

                    <DrawerButton id={id} title="User" isSubmitting={isSubmitting} />
                </form>
            </Scrollbars>


        </>
    );
};

export default React.memo(UserDrawer);
