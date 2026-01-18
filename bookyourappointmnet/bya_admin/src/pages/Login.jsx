import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@windmill/react-ui";
import { ImFacebook, ImGoogle } from "react-icons/im";
import { useTranslation } from "react-i18next";

//internal import
import Error from "@/components/form/others/Error";
import LabelArea from "@/components/form/selectOption/LabelArea";
import InputArea from "@/components/form/input/InputArea";
import ImageLight from "@/assets/img/login-office.jpeg";
import logo from "@/assets/img/logo/logo.png";
import ImageDark from "@/assets/img/login-office-dark.jpeg";
import useLoginSubmit from "@/hooks/useLoginSubmit";
import CMButton from "@/components/form/button/CMButton";

const Login = () => {
  const { t } = useTranslation();
  const { onSubmit, register, handleSubmit, errors, loading } =
    useLoginSubmit();

  return (
    <>
      <div className="flex items-center min-h-screen p-6 bg-gray-50 dark:bg-gray-900">
        <div className="flex-1 h-full max-w-4xl mx-auto overflow-hidden bg-white rounded-lg shadow-xl dark:bg-gray-800">
          <div className="flex flex-col overflow-y-auto md:flex-row">
            <div className="h-32 md:h-auto md:w-1/2">

              <img
                aria-hidden="true"
                className="object-cover w-full h-full dark:hidden"
                src={ImageDark}
                alt="Office"
              />
              <img
                aria-hidden="true"
                className="hidden object-cover w-full h-full dark:block"
                src={ImageDark}
                alt="Office"
              />
            </div>
            <main className="flex items-center justify-center text-white p-6 sm:p-12 md:w-1/2 bg-primary">
              <div className="w-full">
                <div className="flex justify-center items-center">
                  <img src={logo} style={{ height: 50, width: 100 }} alt="Description" className="w-full" />
                </div>
                <h1 className="my-6 text-2xl font-semibold ">
                  Login
                </h1>
                <form onSubmit={handleSubmit(onSubmit)} className="text-white">


                  <label label="Email" className=" text-sm" >Email</label>
                  <InputArea
                    required={true}
                    register={register}
                    defaultValue=""
                    label="Email"
                    name="email"
                    type="email"
                    autoComplete="username"
                    placeholder="john@doe.com"
                  />
                  <Error errorName={errors.email} />
                  <div className="mt-6"></div>
                  <label label="Password" className=" text-sm" >Password</label>
                  <InputArea
                    required={true}
                    register={register}
                    defaultValue=""
                    label="Password"
                    name="password"
                    type="password"
                    autocomplete="current-password"
                    placeholder="***************"
                  />
                  <Error errorName={errors.password} />

                  {loading ? (
                    <CMButton
                      disabled={loading}
                      type="submit"
                      className={`bg-emerald-600 rounded-md mt-4 h-12 w-full`}
                      to="/dashboard"
                    />
                  ) : (
                    <Button
                      disabled={loading}
                      type="submit"
                      className="mt-10 h-12 w-full"
                      to="/dashboard"
                    >
                      {t("LoginTitle")}
                    </Button>
                  )}
                  <hr className="my-10" />
                </form>
                {/* 
                <p className="mt-4">
                  <Link
                    className="text-sm font-medium text-emerald-500 dark:text-emerald-400 hover:underline"
                    to="/forgot-password"
                  >
                    {"Forgot your password?"}
                  </Link>
                </p> */}

              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
