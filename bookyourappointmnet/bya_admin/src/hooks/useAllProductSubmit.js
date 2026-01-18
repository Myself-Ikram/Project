import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios"
//internal import
import { SidebarContext } from "@/context/SidebarContext";
import CategoryServices from "@/services/CategoryServices";
import { notifyError, notifySuccess } from "@/utils/toast";
import { SERVER_URL } from "@/constant/constant";
// import useTranslationValue from "./useTranslationValue";

const useAllProductSubmit = (id, data, fetchCategories) => {
    const { isDrawerOpen, closeDrawer, setIsUpdate, lang } =
        useContext(SidebarContext);
    const [resData, setResData] = useState({});
    const [checked, setChecked] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [imageUrl2, setImageUrl2] = useState("");
    const [children, setChildren] = useState([]);
    const [language, setLanguage] = useState(lang);
    const [published, setPublished] = useState(true);
    const [selectCategoryName, setSelectCategoryName] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const {
        register,
        handleSubmit,
        setValue,
        clearErrors,
        reset,
        formState: { errors },
    } = useForm();

    const handleRemoveEmptyKey = (obj) => {
        for (const key in obj) {
            if (obj[key].trim() === "") {
                delete obj[key];
            }
        }
        // console.log("obj", obj);
        return obj;
    };

    // console.log("lang", lang, language);

    // console.log("resData", resData);

    const onSubmit = async ({ name, description }) => {
        try {
            const formData = new FormData()
            formData.append("title", name)
            formData.append("description", description)
            formData.append("category_image", imageUrl2)
            // Send POST request to /categories endpoint
            let res
            if (id) {
                res = await axios.put(`${SERVER_URL}/categories/${id}`, formData);
            } else {
                res = await axios.post(`${SERVER_URL}/categories`, formData);
            }

            // Handle success
            notifySuccess(res.data.message);
            fetchCategories()
            closeDrawer();

        } catch (err) {
            setIsSubmitting(false);
            notifyError(err?.response?.data?.message || err?.message);
            // closeDrawer();
        }
    };



    const handleSelectLanguage = (lang) => {
        setLanguage(lang);
        if (Object.keys(resData).length > 0) {
            setValue("name", resData.name[lang ? lang : "en"]);
            setValue("description", resData.description[lang ? lang : "en"]);
        }
    };

    useEffect(() => {
        if (!isDrawerOpen) {
            setResData({});
            setValue("name");
            setValue("parentId");
            setValue("parentName");
            setValue("description");
            setValue("icon");
            setImageUrl("");
            setPublished(true);
            clearErrors("name");
            clearErrors("parentId");
            clearErrors("parentName");
            clearErrors("description");
            setSelectCategoryName("Home");
            setLanguage(lang);
            setValue("language", language);

            if (data !== undefined && data[0]?._id !== undefined) {
                setChecked(data[0]._id);
            }
            return;
        }
        if (id) {
            (async () => {
                try {
                    const res = data?.find(i => i?._id === id)
                    if (res) {
                        setResData(res);
                        setValue("name", res.title);
                        setValue(
                            "description",
                            res.description
                        );
                        // setValue("language", language);
                        // setValue("parentId", res.parentId);
                        // setValue("parentName", res.parentName);
                        // setSelectCategoryName(res.parentName);
                        setChecked(res.parentId);
                        setImageUrl(res?.category_image);
                        setPublished(res.status === "show" ? true : false);
                    }
                } catch (err) {
                    notifyError(err ? err.response.data.message : err.message);
                }
            })();
        }
    }, [id, setValue, isDrawerOpen, language, clearErrors, data, lang]);

    return {
        register,
        handleSubmit,
        onSubmit,
        errors,
        imageUrl,
        setImageUrl,
        setImageUrl2,
        imageUrl2,
        children,
        setChildren,
        published,
        setPublished,
        checked,
        setChecked,
        isSubmitting,
        selectCategoryName,
        setSelectCategoryName,
        handleSelectLanguage,
    };
};

export default useAllProductSubmit;

