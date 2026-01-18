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
import LabelArea from "@/components/form/selectOption/LabelArea";
import DrawerButton from "@/components/form/button/DrawerButton";
import ActiveButton from "@/components/form/button/ActiveButton";
import UploaderThree from "@/components/image-uploader/UploaderThree";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import useDoctor from "@/hooks/useDoctor";
import Uploader2 from "../image-uploader/Uploader2";
import InputValue from "../form/input/InputValue";

const indianStates = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
    "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
    "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
    "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim",
    "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand",
    "West Bengal", "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
];
const DoctorDrawer = ({ id, data, fetchDoctors }) => {
    const [categories, setCategories] = useState([])
    const fetchCategories = async () => {

        await axios.get(`${SERVER}/v1/admin/access-control/specialization`).then(res => {
            setCategories(res.data?.data?.specializations)
        }).catch(err => {
            console.log(err.message);
        })
    }
    useEffect(() => {
        fetchCategories()
    }, [])
    const {
        register,
        onSubmit,
        errors,
        openModal,
        imageUrl,
        setImageUrl,
        setImageUrl2,

        handleSubmit,
        onCloseModal,
        isSubmitting,
        tapValue,
        handleSelectLanguage,
        handleSelectImage,

    } = useDoctor(id, data, fetchDoctors);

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
                        title={'Update Doctor'}
                    />
                ) : (
                    <Title
                        register={register}
                        handleSelectLanguage={handleSelectLanguage}
                        title={"Add Doctor"}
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
                        <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
                            <LabelArea label={"Profile"} />
                            <div className="col-span-8 sm:col-span-4">
                                <Uploader2
                                    imageUrl={imageUrl}
                                    setImageUrl2={setImageUrl2}
                                    setImageUrl={setImageUrl}
                                    folder="category"
                                />
                            </div>
                        </div>
                        {/* Doctor Name */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Name" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("doctorName", { required: "Doctor Name is required" })} />
                                <Error errorName={errors.doctorName} />
                            </div>
                        </div>
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Email" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("email", { required: "Email is required" })} />
                                <Error errorName={errors.email} />

                            </div>
                        </div>
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Number" />
                            <div className="col-span-8 sm:col-span-4">

                                <Input maxLength={10} {...register("phoneNumber", { required: "Number is required" })} />
                                <Error errorName={errors.phoneNumber} />

                            </div>
                        </div>
                        {/* State Dropdown */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="State" />
                            <div className="col-span-8 sm:col-span-4">
                                <Select {...register("state", { required: "State is required" })}>
                                    <option value="">Select State</option>
                                    {indianStates.map((state, idx) => (
                                        <option key={idx} value={state}>
                                            {state}
                                        </option>
                                    ))}
                                </Select>
                                <Error errorName={errors.state} />
                            </div>
                        </div>
                        {/* City Dropdown */}
                        {/* <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="City" />
                            <div className="col-span-8 sm:col-span-4">
                                <Select {...register("city", { required: "State is required" })}>
                                    <option value="">Select City</option>
                                    {indianStates.map((state, idx) => (
                                        <option key={idx} value={state}>
                                            {state}
                                        </option>
                                    ))}
                                </Select>
                                <Error errorName={errors.city} />
                            </div>
                        </div> */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="City" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("city", { required: "City is required" })} />
                                <Error errorName={errors.city} />

                            </div>
                        </div>

                        {/* Specialization Dropdown */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Specialization" />
                            <div className="col-span-8 sm:col-span-4">
                                <Select
                                    {...register("specialization", { required: "Specialization is required" })}>
                                    <option value="">Select any specialization</option>
                                    {categories?.map((state, idx) => (
                                        <option key={idx} value={state?._id}>
                                            {state?.name}
                                        </option>
                                    ))}
                                </Select>
                                <Error errorName={errors.specialization} />
                            </div>
                        </div>
                        <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
                            <LabelArea label="OP Amount" />
                            <div className="col-span-8 sm:col-span-4">
                                <InputValue
                                    register={register}
                                    maxValue={2000000}
                                    minValue={1}
                                    label="Op Amount"
                                    name="opAmount"
                                    type="number"
                                    placeholder="Enter OP amount"
                                    defaultValue={100}
                                    required={true}
                                    product
                                    currency={'₹'}
                                />
                                <Error errorName={errors.opAmount} />
                            </div>
                        </div>
                        {/* City Dropdown (already present, keep it) */}

                        {/* Specialty Tags */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Specialty" />
                            <div className="col-span-8 sm:col-span-4">
                                <Textarea
                                    {...register("specialty", { required: "Specialty is required" })}

                                    rows="4" />
                                <Error errorName={errors.specialty} />

                            </div>
                        </div>

                        {/* Professional Bio */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Professional Bio" />
                            <div className="col-span-8 sm:col-span-4">
                                <Textarea {...register("bio")} rows="4" />
                            </div>
                        </div>

                        {/* Specialised Treatment (String Textarea) */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Specialised Treatment" />
                            <div className="col-span-8 sm:col-span-4">
                                <Textarea
                                    {...register("specialisedTreatment")}
                                    rows="3"
                                    placeholder="e.g. Angioplasty, Bypass Surgery"
                                />
                                <Error errorName={errors.specialisedTreatment} />
                            </div>
                        </div>


                        {/* Academic Qualification */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Academic Qualification" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("qualification")} />
                            </div>
                        </div>

                        {/* Industry Experience */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Industry Experience (in years)" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input  {...register("experience")} />
                            </div>
                        </div>

                        {/* Basic Surgical Training */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Basic Surgical Training" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("surgicalTraining")} />
                            </div>
                        </div>

                        {/* Awards and Publications (String Textarea) */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Awards & Publications" />
                            <div className="col-span-8 sm:col-span-4">
                                <Textarea
                                    {...register("awardsAndPublications")}
                                    rows="3"
                                    placeholder="e.g. Best Cardiologist Award 2020, Published in Journal of Medicine"
                                />
                                <Error errorName={errors.awardsAndPublications} />
                            </div>
                        </div>

                        {/* Medical License Number */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Medical License Number" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("licenseNumber")} />
                            </div>
                        </div>

                    </div>

                    <DrawerButton id={id} title="Doctor" isSubmitting={isSubmitting} />
                </form>
            </Scrollbars>

        </>
    );
};

export default React.memo(DoctorDrawer);
