import Cookies from "js-cookie";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useHistory, useLocation } from "react-router-dom";

//internal import
import { AdminContext } from "@/context/AdminContext";
import AdminServices from "@/services/AdminServices";
import { notifyError, notifySuccess } from "@/utils/toast";
import { removeSetting } from "@/reduxStore/slice/settingSlice";
import axios from "axios";
import { SERVER } from "@/constant/constant";

const useLoginSubmit = () => {
  const reduxDispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const { dispatch } = useContext(AdminContext);
  const history = useHistory();
  const location = useLocation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async ({ name, email, verifyEmail, password, role }) => {
    setLoading(true);
    const cookieTimeOut = 0.5;
    // return;
    let res
    if (location.pathname === "/login") {
      reduxDispatch(removeSetting("globalSetting"));
      // if (email === "Aptapace2024@gmail.com" && password == "Apta@2024") {
      //   const res = {
      //     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJfaWQiOiI2NzhkZGE2MWMwY2Q2OTM0YjQ5ZjFlNWIiLCJuYW1lIjp7ImVuIjoiQWRtaW4ifSwiZW1haWwiOiJhZG1pbkBnbWFpbC5jb20iLCJwaG9uZSI6IjM2MC05NDMtNzMzMiIsImltYWdlIjoiaHR0cHM6Ly9pLmliYi5jby9XcE01eVpaLzkucG5nIiwiaWF0IjoxNzM3NDM2MTAzLCJleHAiOjE3Mzc1MjI1MDN9.Wrc1IgecazFPeQfm3A-uZZ2Vyofu7dJeubiyspgszOU",
      //     "_id": "678dda61c0cd6934b49f1e5b",
      //     "name": {
      //       "en": "superadmin"
      //     },
      //     "phone": "123456789",
      //     "email": "admin@rao.com",
      //     "image": "https://i.ibb.co/WpM5yZZ/9.png"
      //   }
      //   setLoading(false);
      //   notifySuccess("Login Success!");
      //   dispatch({ type: "USER_LOGIN", payload: res });
      //   Cookies.set("adminInfo", JSON.stringify(res), {
      //     expires: cookieTimeOut,
      //     sameSite: "None",

      //     secure: true,
      //   });
      //   localStorage.setItem('role', 'superadmin')
      //   history.replace("/");
      // }

      // else
      if (email && password) {

        await axios.post(`${SERVER}/v1/admin/auth/sign-in`, { emailOrPhoneNumber: email, password }).then(resp => {
          if (resp.data) {
            const data = resp.data
            res = {
              token: data?.accessToken,
              "_id": data?.adminId,
              name: {
                "en": "Admin"
              },
              "phone": "1234567890",
              "email": "admin@gmail.com",
              role: "superadmin",
              "image": "https://i.ibb.co/WpM5yZZ/9.png"


            }
            localStorage.setItem('role', "superadmin")
            localStorage.setItem('token', data?.accessToken)
            localStorage.setItem('adminId', data?.adminId)
          }
          setLoading(false);
          notifySuccess("Login Successful!")
          dispatch({ type: "USER_LOGIN", payload: res });
          Cookies.set("adminInfo", JSON.stringify(res), {
            expires: cookieTimeOut,
            sameSite: "None",
            secure: true,
          });
          history.replace("/");


        }).catch(err => {
          notifyError(err?.response?.data?.message)
        }).finally(() => {
          setLoading(false);
        })
      }
    }



    if (location.pathname === "/forgot-password") {
      AdminServices.forgetPassword({ verifyEmail })
        .then((res) => {
          setLoading(false);
          notifySuccess(res.message);
        })
        .catch((err) => {
          setLoading(false);
          notifyError(err?.response?.data?.message || err?.message);
          // notifyError(err ? err?.response?.data?.message : err?.message);
        });
    }
  };
  return {
    onSubmit,
    register,
    handleSubmit,
    errors,
    loading,
  };
};

export default useLoginSubmit;
