import ReactTagInput from "@pathofdev/react-tag-input";
import { Select, Input, } from "@windmill/react-ui";
import React, { useEffect, useState } from "react";
import { Scrollbars } from "react-custom-scrollbars-2";
import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";
import { FiX } from "react-icons/fi";
import Title from "@/components/form/others/Title";
import Error from "@/components/form/others/Error";
import LabelArea from "@/components/form/selectOption/LabelArea";
import DrawerButton from "@/components/form/button/DrawerButton";
import ActiveButton from "@/components/form/button/ActiveButton";
import UploaderThree from "@/components/image-uploader/UploaderThree";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import MultiUploader2 from "../image-uploader/MultiUploader2";
import useHospital from "@/hooks/useHospital";
import { statesList } from "@/pages/Cities";
import { config } from "@/App";
import { notifyError } from "@/utils/toast";


const HospitalDrawer = ({ id, data, fetchHospitals }) => {
    const [cities, setCities] = useState([])
    useEffect(() => {
        fetchCities()
    }, [])
    const fetchCities = async () => {
        try {
            const res = await axios.get(`${SERVER}/v1/admin/access-control/city`, config);
            if (res.data) {
                setCities(res.data.data?.cities);
            }
        } catch (err) {
            console.error(err.message);
        }
    };



    const {
        register,
        onSubmit,
        errors,
        openModal,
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
        handleSelectLanguage,
        handleSelectImage,
        selectedState,
        setSelectedState,
        setSelectedCity,
        selectedCity,
        setImagesRemove
    } = useHospital(id, data, fetchHospitals);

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
                        title={'Update Hospital'}
                    // description={t("UpdateProductDescription")}
                    />
                ) : (
                    <Title
                        register={register}
                        handleSelectLanguage={handleSelectLanguage}
                        title={"Add Hospital"}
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

                        {/* Hospital Name */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Name" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("hospitalName", { required: "Hospital Name is required" })} />
                                <Error errorName={errors.hospitalName} />
                            </div>
                        </div>



                        {/* Address */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Address" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("address", { required: "Address is required" })} />
                                <Error errorName={errors.address} />
                            </div>
                        </div>
                        {/* State DropDown */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="State" />
                            <div className="col-span-8 sm:col-span-4">
                                <Select
                                    value={selectedState}
                                    onChange={(e) => {
                                        console.log('hi')
                                        setSelectedState(e.target.value);
                                        setSelectedCity(cities?.find(i => i?.state === e.target.value)?._id)
                                        const d = cities?.filter((i) => i?.state === e.target.value);
                                        if (d?.length === 0) {
                                            notifyError("No cities found for this state, please add cities first!");
                                        }
                                    }}
                                >
                                    <option value="">Select any state</option>
                                    {statesList.map((s, i) => {
                                        const hasCities = cities.some((c) => c.state === s.name);
                                        return (
                                            <option key={i} value={s.name} disabled={!hasCities}>
                                                {s.name}
                                            </option>
                                        );
                                    })}
                                </Select>
                                <Error errorName={errors.state} />
                            </div>

                        </div>

                        {/* City Dropdown */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="City" />
                            <div className="col-span-8 sm:col-span-4">
                                <Select
                                    value={selectedCity}
                                    // disabled={!selectedState}
                                    onChange={(e) => {
                                        console.log('hi')
                                        console.log({ sds: e.target.value })
                                        setSelectedCity(e.target.value)
                                    }}
                                >
                                    {cities?.filter(i => i?.state === selectedState)?.map((city, i) => (
                                        <>
                                            <option key={i} value={city?._id}>{city?.name}</option>
                                        </>
                                    ))}
                                </Select>
                                <Error errorName={errors.cityId} />
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Phone" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input maxLength={10}
                                    {...register("phone", { required: "Number is required" })} />
                                <Error errorName={errors.phone} />
                            </div>
                        </div>

                        {/* Hospital Images (Add More) */}
                        <p className=" text-end text-emerald-400 " style={{ width: "100%" }}>*(Height: 135, Width: 285)</p>
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label={`Images`} />

                            <div className="col-span-8 sm:col-span-4">
                                <MultiUploader2
                                    folder="hospital"
                                    imageUrls={imageUrls}
                                    setImageUrls={setImageUrls}
                                    existingUrls={existingUrls}
                                    setExistingUrls={setExistingUrls}
                                    setImagesRemove={setImagesRemove}
                                />

                            </div>

                        </div>

                        {/* Email */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Email" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input type="email"
                                    {...register("email", { required: "Email is required" })} />

                                <Error errorName={errors.email} />
                            </div>
                        </div>

                        {/* Password */}
                        {!id && <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Password" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input type="password"
                                    {...register("password", { required: "Password is required" })}
                                />
                                <Error errorName={errors.password} />
                            </div>
                        </div>}

                        {/* Settlement Pin */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Settlement Pin" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input type="password"
                                    {...register("settlementPin", { required: "Pin is required" })} />
                                <Error errorName={errors.settlementPin} />
                            </div>
                        </div>
                        {/* Coordinator Pin */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Coordinator Password" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input type="password"
                                    {...register("coordinatorPassword", { required: "Password is required" })} />
                                <Error errorName={errors.coordinatorPassword} />
                            </div>
                        </div>{/* Receptionsit Pin */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Receptionist Password" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input type="password"
                                    {...register("receptionistPassword", { required: "Password is required" })} />
                                <Error errorName={errors.receptionistPassword} />
                            </div>
                        </div>
                        {/* Bank Details Section Title */}
                        <h2 className="text-lg font-semibold col-span-6 mt-4 mb-2 text-center py-5">Bank Details</h2>

                        {/* A/c Number */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="A/c Number" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("accountNumber")} />
                            </div>
                        </div>

                        {/* Account Holder Name */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Account Holder Name" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("accountHolderName")} />
                            </div>
                        </div>

                        {/* Bank Name */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="Name" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("bankName")} />
                            </div>
                        </div>

                        {/* IFSC Code */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="IFSC Code" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("ifscCode")} />
                            </div>
                        </div>

                        {/* Bank City */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="City" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("bankCity")} />
                            </div>
                        </div>

                        {/* UPI ID */}
                        <div className="grid grid-cols-6 gap-5 mb-6">
                            <LabelArea label="UPI ID" />
                            <div className="col-span-8 sm:col-span-4">
                                <Input {...register("upiId")} />
                            </div>
                        </div>

                    </div>

                    <DrawerButton id={id} title="Hospital" isSubmitting={isSubmitting} />
                </form>
            </Scrollbars>

        </>
    );
};

export default React.memo(HospitalDrawer);
