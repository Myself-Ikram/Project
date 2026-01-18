import dayjs from "dayjs";
import Cookies from "js-cookie";
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router";

//internal import
import { AdminContext } from "@/context/AdminContext";
import { SidebarContext } from "@/context/SidebarContext";
import AdminServices from "@/services/AdminServices";
import { notifyError, notifySuccess } from "@/utils/toast";
import { SERVER } from "@/constant/constant";
import axios from "axios";
// import useTranslationValue from "./useTranslationValue";

const useAdminSubmit = (id, fetchBoys, data) => {
  const { state } = useContext(AdminContext);
  const { adminInfo } = state;
  const { isDrawerOpen, closeDrawer, setIsUpdate, lang } =
    useContext(SidebarContext);
  const [imageUrl, setImageUrl] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    dayjs(new Date()).format("YYYY-MM-DD")
  );
  const [language, setLanguage] = useState(lang || "en");
  const [resData, setResData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const location = useLocation();
  // const { handlerTextTranslateHandler } = useTranslationValue();

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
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

  // const onSubmit = async (data) => {
  //   try {
  //     setIsSubmitting(true);

  //     // const nameTranslates = await handlerTextTranslateHandler(
  //     //   data.name,
  //     //   language
  //     // );

  //     const staffData = {
  //       name: handleRemoveEmptyKey({
  //         [language]: data.name,
  //         // ...nameTranslates,
  //       }),
  //       email: data.email,
  //       password: data.password,
  //       phone: data.phone,
  //       role: data.role,
  //       joiningDate: selectedDate
  //         ? selectedDate
  //         : dayjs(new Date()).format("YYYY-MM-DD"),
  //       image: imageUrl,
  //       lang: language,
  //     };

  //     if (id) {
  //       // console.log('id is ',id)
  //       const res = await AdminServices.updateStaff(id, staffData);
  //       setIsUpdate(true);
  //       setIsSubmitting(false);
  //       notifySuccess(res.message);
  //       closeDrawer();
  //     } else {
  //       const res = await AdminServices.addStaff(staffData);
  //       setIsUpdate(true);
  //       setIsSubmitting(false);
  //       notifySuccess(res.message);
  //       closeDrawer();
  //     }
  //   } catch (err) {
  //     notifyError(err ? err?.response?.data?.message : err?.message);
  //     setIsSubmitting(false);
  //     closeDrawer();
  //   }
  // };

  const onSubmit = async (data) => {

    try {
      setIsSubmitting(true)
      const staffData = {
        email: data.email,
        password: data.password,
        phoneNumber: data.phoneNumber,
        username: data.name

      };
      let res
      if (id) {
        res = await axios.put(`${SERVER}/staffupdate/${id}`, staffData,
        );
        notifySuccess("Edited Successfully!");
        setIsSubmitting(false);

      } else {
        // Send the POST request
        res = await axios.post(`${SERVER}/staffregister`, staffData);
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
  const getStaffData = async () => {
    try {
      const res = await AdminServices.getStaffById(id, {
        email: adminInfo.email,
      });
      if (res) {
        setResData(res);
        setValue("name", res.name[language ? language : "en"]);
        setValue("email", res.email);
        setValue("password");
        setValue("phone", res.phone);
        setValue("role", res.role);
        setSelectedDate(dayjs(res.joiningData).format("YYYY-MM-DD"));
        setImageUrl(res.image);
      }
    } catch (err) {
      notifyError(err ? err?.response?.data?.message : err?.message);
    }
  };

  const handleSelectLanguage = (lang) => {
    setLanguage(lang);

    if (Object.keys(resData).length > 0) {
      setValue("name", resData.name[lang ? lang : "en"]);
    }
  };

  useEffect(() => {
    if (!isDrawerOpen) {
      setResData({});
      setValue("name");
      setValue("email");
      setValue("phoneNumber")
      setValue("password");
      setValue("phone");
      setValue("role");
      setValue("joiningDate");
      setImageUrl("");
      clearErrors("name");
      clearErrors("email");
      clearErrors("password");
      clearErrors("phone");
      clearErrors("role");
      clearErrors("joiningDate");
      setImageUrl("");
      setLanguage(lang);
      setValue("language", language);
      return;
    }
    if (id) {
      const res = data?.find(i => i?._id === id)
      if (res) {
        setResData(res);
        setValue("name", res.username);
        setValue("email", res?.email)
        setValue("password", res?.password)
        setValue("phoneNumber", res?.phoneNumber)

      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, setValue, isDrawerOpen, adminInfo.email, clearErrors]);

  // useEffect(() => {
  //   if (location.pathname === "/edit-profile" && Cookies.get("adminInfo")) {
  //     getStaffData();
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [location.pathname, setValue]);

  return {
    register,
    handleSubmit,
    onSubmit,
    language,
    errors,
    setImageUrl,
    imageUrl,
    selectedDate,
    setSelectedDate,
    isSubmitting,
    handleSelectLanguage,
  };
};

export default useAdminSubmit;
