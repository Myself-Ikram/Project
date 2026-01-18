import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios"
//internal import
import { SidebarContext } from "@/context/SidebarContext";
import CategoryServices from "@/services/CategoryServices";
import { notifyError, notifySuccess } from "@/utils/toast";
import { SERVER } from "@/constant/constant";
import { config, mulConfig } from "@/App";
// import useTranslationValue from "./useTranslationValue";



const useCategorySubmit = (id, data, fetchCategories) => {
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
      formData.append("name", name)
      formData.append("description", description)
      formData.append("icon", imageUrl2)
      // Send POST request to /categories endpoint
      let res
      if (id) {
        res = await axios.patch(`${SERVER}/v1/admin/access-control/specialization/${id}`, formData, mulConfig);
      } else {
        res = await axios.post(`${SERVER}/v1/admin/access-control/specialization`, formData, mulConfig);
      }
      // Handle success
      notifySuccess(res.data.message);
      fetchCategories()
      closeDrawer();

    } catch (err) {
      setIsSubmitting(false);
      notifyError(err?.response?.data?.message || err?.message);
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
      setValue("description");
      setValue("icon");
      setImageUrl("");
      setPublished(true);
      clearErrors("name");
      clearErrors("description");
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
            setValue("name", res.name);
            setValue(
              "description",
              res.description
            );
            setImageUrl(res?.icon);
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

export default useCategorySubmit;



// OLD CODE
// const onSubmit = async ({ name, description }) => {
//   try {
//     // setIsSubmitting(true);
//     console.log({ name, description, imageUrl });
//     // const data = {
//     //   title,
//     //   description,
//     //   title_image
//     // }


//     // const categoryData = {
//     //   name: handleRemoveEmptyKey({
//     //     [language]: name,
//     //   }),
//     //   description: handleRemoveEmptyKey({
//     //     [language]: description || "",
//     //   }),
//     //   parentId: checked ? checked : undefined,
//     //   parentName: selectCategoryName ? selectCategoryName : "Home",
//     //   // parentName: selectCategoryName ? selectCategoryName : 'Home',

//     //   icon: imageUrl,
//     //   status: published ? "show" : "hide",
//     //   lang: language,
//     // };

//     // console.log("category submit", categoryData);
//     // setIsSubmitting(false);
//     // return;

//     // if (id) {
//     //   const res = await CategoryServices.updateCategory(id, categoryData);
//     //   setIsUpdate(true);
//     //   setIsSubmitting(false);
//     //   notifySuccess(res.message);
//     //   closeDrawer();
//     //   reset();
//     // } else {
//     //   const res = await CategoryServices.addCategory(categoryData);
//     //   setIsUpdate(true);
//     //   setIsSubmitting(false);
//     //   notifySuccess(res.message);
//     //   closeDrawer();
//     // }
//   } catch (err) {
//     setIsSubmitting(false);
//     notifyError(err ? err?.response?.data?.message : err?.message);
//     closeDrawer();
//   }
// };