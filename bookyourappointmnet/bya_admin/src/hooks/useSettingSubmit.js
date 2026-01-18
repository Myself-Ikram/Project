import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";

//internal import
import { SidebarContext } from "@/context/SidebarContext";
import SettingServices from "@/services/SettingServices";
import { notifyError, notifySuccess } from "@/utils/toast";
import { useDispatch } from "react-redux";
import { removeSetting } from "@/reduxStore/slice/settingSlice";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import { config } from "@/App";

const useSettingSubmit = (id) => {
  const dispatch = useDispatch();
  const { setIsUpdate } = useContext(SidebarContext);
  const [isSave, setIsSave] = useState(true);
  const [dataId, setDataId] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      // setIsSubmitting(true);
      const payload = {
        "contactUs": data?.contact,
        "email": data?.email,
        "address": data?.address,
        "convenienceFee": data?.convenienceFee
      }

      await axios.post(`${SERVER}/v1/admin/access-control/contact-info`, payload, config).then(res => {
        if (res.data) {
          setIsSubmitting(false);
          notifySuccess("Successfully updated!")
          fetchData()
        }
      })
    } catch (err) {
      // console.log("err", err);
      notifyError(err?.response?.data?.message || err?.message);
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    fetchData()
  }, []);

  const fetchData = async () => {
    try {
      const fetchit = await axios.get(`${SERVER}/v1/admin/access-control/contact-info`, config)

      const fetchRes = fetchit.data?.terms
      setDataId(fetchRes?._id)
      const res = {
        contact: fetchRes?.contactUs,
        email: fetchRes?.email,
        // cgst: fetchRes?.CGST,
        // sgst: fetchRes?.SGST,
        // delivary_cost: fetchRes?.deliveryCost,
        address: fetchRes?.address,
        convenienceFee: fetchRes?.convenienceFee
      }
      if (res) {
        setIsSave(false);

        setValue("contact", res.contact);
        setValue("email", res.email);
        setValue("convenienceFee", res.convenienceFee);
        setValue("address", res.address);
        // setValue("cgst", res?.cgst);

        // setValue("sgst", res?.sgst);
        // setValue("delivary_cost", res?.delivary_cost);

      }
    } catch (err) {
      notifyError(err?.response?.data?.message || err?.message);
    }

  }

  return {
    errors,
    register,
    isSave,
    isSubmitting,
    onSubmit,
    handleSubmit,
  };
};

export default useSettingSubmit;
