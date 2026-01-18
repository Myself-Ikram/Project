import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";

//internal import
import { SidebarContext } from "@/context/SidebarContext";
import AttributeServices from "@/services/AttributeServices";
import { notifyError, notifySuccess } from "@/utils/toast";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import { SERVER_URL } from "@/constant/constant";
import axios from "axios";
// import useTranslationValue from "./useTranslationValue";

const useAttributeSubmit = (id, fetchBoys, data) => {
  const location = useLocation();
  const { isDrawerOpen, closeDrawer, setIsUpdate, lang } =
    useContext(SidebarContext);
  const [variants, setVariants] = useState([]);
  const [language, setLanguage] = useState(lang);
  const [resData, setResData] = useState({});
  const [published, setPublished] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { setServiceId } = useToggleDrawer();
  // const { handlerTextTranslateHandler } = useTranslationValue();


  const {
    handleSubmit,
    register,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm();

  // const onSubmit = async ({ title, name, option }) => {
  //   try {
  //     setIsSubmitting(true);
  //     if (!id) {
  //       if (variants.length === 0) {
  //         notifyError("Minimum one value is required for add attribute!");
  //         return;
  //       }
  //     }

  //     // const titleTranslates = await handlerTextTranslateHandler(
  //     //   title,
  //     //   language
  //     // );
  //     // const nameTranslates = await handlerTextTranslateHandler(name, language);

  //     const attributeData = {
  //       title: {
  //         [language]: title,
  //         // ...titleTranslates,
  //       },
  //       name: {
  //         [language]: name,
  //         // ...nameTranslates,
  //       },
  //       variants: variantArrayOfObject,
  //       option: option,
  //       type: "attribute",
  //       lang: language,
  //     };

  //     // console.log("attributeData", attributeData);

  //     if (id) {
  //       const res = await AttributeServices.updateAttributes(id, attributeData);
  //       setIsUpdate(true);
  //       setIsSubmitting(false);
  //       notifySuccess(res.message);
  //       closeDrawer();
  //       setServiceId();
  //     } else {
  //       const res = await AttributeServices.addAttribute(attributeData);
  //       setIsUpdate(true);
  //       setIsSubmitting(false);
  //       notifySuccess(res.message);
  //       closeDrawer();
  //       setServiceId();
  //     }
  //   } catch (err) {
  //     notifyError(err ? err.response.data.message : err.message);
  //     closeDrawer();
  //     setIsSubmitting(false);
  //     setServiceId();
  //   }
  // };

  // child attribute


  const onSubmit = async (data) => {

    try {
      setIsSubmitting(true)
      const adminData = {
        email: data.email,
        password: data.password,
        phoneNumber: data.phoneNumber,
        username: data.username,
        role: data?.option
      };
      let res
      if (id) {
        res = await axios.put(`${SERVER_URL}/adminupdate/${id}`, adminData,
        );
        notifySuccess("Edited Successfully!");
        setIsSubmitting(false);

      } else {
        res = await axios.post(`${SERVER_URL}/adminregister`, adminData);
        notifySuccess("Added Successfully!");
        setIsSubmitting(false);
      }
      fetchBoys()

    } catch (err) {
      notifyError(err ? err?.response?.data?.message : err?.message);
      setIsSubmitting(false);
    }
    finally {
      closeDrawer()
    }
  };
  const onSubmits = async ({ name }) => {
    try {
      setIsSubmitting(true);
      if (id) {
        const res = await AttributeServices.updateChildAttributes(
          { ids: location.pathname.split("/")[2], id },
          {
            name: {
              [language]: name,
            },
            status: published ? "show" : "hide",
          }
        );
        setIsUpdate(true);
        setIsSubmitting(false);
        notifySuccess(res.message);
        closeDrawer();
      } else {
        const res = await AttributeServices.addChildAttribute(
          location.pathname.split("/")[2],
          {
            name: {
              [language]: name,
            },
            status: published ? "show" : "hide",
          }
        );
        setIsUpdate(true);
        setIsSubmitting(false);
        notifySuccess(res.message);
        closeDrawer();
      }
    } catch (err) {
      notifyError(err ? err.response.data.message : err.message);
      closeDrawer();
      setIsSubmitting(false);
      setServiceId();
    }
  };

  // const handleSelectLanguage = (lang) => {
  //   setLanguage(lang);
  // };

  const handleSelectLanguage = (lang) => {
    setLanguage(lang);
    if (Object.keys(resData).length > 0) {
      setValue("title", resData.title[lang ? lang : "en"]);
      setValue("name", resData.name[lang ? lang : "en"]);
      // console.log('change lang', lang);
    }
  };

  const removeVariant = (indexToRemove) => {
    setVariants([...variants.filter((_, index) => index !== indexToRemove)]);
  };

  const addVariant = (e) => {
    e.preventDefault();
    if (e.target.value !== "") {
      setVariants([...variants, e.target.value]);
      e.target.value = "";
    }
  };

  useEffect(() => {
    console.log({ id, data });

    if (!isDrawerOpen) {
      setResData({});
      setValue("username");
      setValue("email");
      setValue("option", 'admin');
      setValue("phoneNumber");
      setValue("password");

      clearErrors("email");
      clearErrors("phoneNumber");
      clearErrors("username");
      clearErrors("option");
      setValue("password");
      setVariants([]);
      setLanguage(lang);
      setValue("language", language);
      return;
    }

    if (id) {
      const res = data?.find(i => i?._id === id)
      if (res) {
        setResData(res);
        setValue("username", res.username);
        setValue("email", res?.email)
        setValue("password", res?.password)
        setValue("phoneNumber", res?.phoneNumber)
        setValue("option", res?.role);

      }
    }
  }, [clearErrors, id, isDrawerOpen, setValue, location, language, lang]);

  return {
    handleSubmit,
    onSubmits,
    onSubmit,
    register,
    errors,
    variants,
    setVariants,
    addVariant,
    removeVariant,
    published,
    setPublished,
    isSubmitting,
    handleSelectLanguage,
  };
};

export default useAttributeSubmit;
