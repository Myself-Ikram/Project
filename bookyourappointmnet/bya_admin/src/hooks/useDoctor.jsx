import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

//internal import
import { SidebarContext } from "@/context/SidebarContext";
import CustomerServices from "@/services/CustomerServices";
import { notifyError, notifySuccess } from "@/utils/toast";
import { SERVER } from "@/constant/constant";
import axios from "axios";
import { mulConfig } from "@/App";

const useDoctor = (id, data, fetchDoctors) => {

    const [resData, setResData] = useState({});
    const [show, setShow] = useState(false)

    const [imageUrl, setImageUrl] = useState("");
    const [imageUrl2, setImageUrl2] = useState("");

    const [isSubmitting, setIsSubmitting] = useState(false);
    const { closeDrawer, setIsUpdate, isDrawerOpen, lang } = useContext(SidebarContext);
    const [language, setLanguage] = useState(lang);

    const {
        register,
        handleSubmit,
        setValue,
        clearErrors,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {

        try {
            const formData = new FormData();
            formData.append("name", data?.doctorName);
            formData.append("email", data?.email);
            formData.append("phoneNumber", data?.phoneNumber);
            formData.append("state", data?.state);
            formData.append("city", data?.city);
            formData.append("specializationId", data?.specialization);
            formData.append("specialty", data?.specialty);
            formData.append("professionalBio", data?.bio);
            formData.append("specialisedTreatment", data?.specialisedTreatment);
            formData.append("academicQualification", data?.qualification);
            formData.append("industryExperience", data?.experience);
            formData.append("basicSurgicalTraining", data?.surgicalTraining);
            formData.append("awardsAndPublications", data?.awardsAndPublications);
            formData.append("medicalLicenseNumber", data?.licenseNumber);
            formData.append("opAmount", data?.opAmount);

            if (id) {
                console.log({ imageUrl, imageUrl2 });
                if (imageUrl === null) {
                    formData.append('profilePic', "")
                }
                if (imageUrl) {
                    formData.append(`profilePic`, imageUrl2);
                }
            } else {
                if (imageUrl) {
                    formData.append(`profilePic`, imageUrl2);
                }
            }

            if (id) {
                const response = await axios.patch(`${SERVER}/v1/admin/access-control/doctors/${id}`, formData,
                    mulConfig
                );
                notifySuccess("Doctor Edited Successfully!");

            } else {
                // Send the POST request
                const response = await axios.post(`${SERVER}/v1/admin/access-control/doctors`, formData,
                    mulConfig
                );
                notifySuccess("Doctor Added Successfully!");

            }
            fetchDoctors()
            setIsSubmitting(false)
            closeDrawer()
        } catch (err) {
            notifyError(err?.response?.data?.message || err?.message);
            closeDrawer();
        }
    };

    useEffect(() => {
        if (!isDrawerOpen) {
            setLanguage(lang);
            setValue("language", language);
            setResData({});
            setShow(false)
            setImageUrl("");
            clearErrors("show");
            setIsSubmitting(false);
            setValue("doctorName");
            setValue("email");
            setValue("phoneNumber");
            setValue("state");
            setValue("city");
            setValue("specialization");
            setValue("specialty");
            setValue("bio");
            setValue("specialisedTreatment");
            setValue("qualification");
            setValue("experience");
            setValue("surgicalTraining");
            setValue("awardsAndPublications");
            setValue("licenseNumber");
            setValue("opAmount");


            clearErrors("doctorName");
            clearErrors("email");
            clearErrors("phoneNumber");
            clearErrors("state");
            clearErrors("city");
            clearErrors("specialization");
            clearErrors("specialty");
            clearErrors("bio");
            clearErrors("specialisedTreatment");
            clearErrors("qualification");
            clearErrors("experience");
            clearErrors("surgicalTraining");
            clearErrors("awardsAndPublications");
            clearErrors("licenseNumber");
            clearErrors("opAmount");
            return;
        }

        if (id) {
            (async () => {
                try {
                    const res = data?.find(i => i?._id === id)

                    if (res) {
                        setResData(res);
                        setValue("doctorName", res?.name);
                        setValue("email", res?.email);
                        setValue("phoneNumber", res?.phoneNumber);
                        setValue("state", res?.state);
                        setValue("city", res?.city);
                        setValue("specialization", res?.specializationId?.id);
                        setValue("specialty", res?.specialty);
                        setValue("bio", res?.professionalBio);
                        setValue("specialisedTreatment", res?.specialisedTreatment);
                        setValue("qualification", res?.academicQualification);
                        setValue("experience", res?.industryExperience);
                        setValue("surgicalTraining", res?.basicSurgicalTraining);
                        setValue("awardsAndPublications", res?.awardsAndPublications);
                        setValue("licenseNumber", res?.medicalLicenseNumber);
                        setValue("opAmount", res?.opAmount);
                        setImageUrl(res?.profilePic)
                        console.log({ profo: res?.profilePic });

                    }
                } catch (err) {
                    notifyError(err ? err.response?.data?.message : err.message);
                }
            })();
        }
    }, [
        id,
        data,
        isDrawerOpen,
        clearErrors,
    ]);


    // useEffect(() => {
    //     if (id) {
    //         (async () => {
    //             try {
    //                 const res = await CustomerServices.getCustomerById(id);
    //                 if (res) {
    //                     setValue("name", res.name);
    //                     setValue("phone", res.phone);
    //                     setValue("email", res.email);
    //                     setValue("address", res.address);
    //                 }
    //             } catch (err) {
    //                 notifyError(err?.response?.data?.message || err?.message);
    //             }
    //         })();
    //     }
    // }, [id, setValue]);

    return {
        register,
        handleSubmit,
        onSubmit,
        errors,
        setImageUrl,
        imageUrl,
        imageUrl2,
        setImageUrl2,
        isSubmitting,
    };
};

export default useDoctor;
