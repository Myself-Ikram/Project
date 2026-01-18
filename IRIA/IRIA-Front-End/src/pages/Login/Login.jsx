import React, { useState } from "react";
import validationRules from "../../validationRules/validationRules.json";
import { Form } from "antd";
import { Input, Button } from "../../components";
import { LockOutlined, MailOutlined } from "@ant-design/icons";
import "../../styles/Login.css";
import { Link, useNavigate } from "react-router-dom";
import axiosConfig from "../../Services/axiosConfig";
import { message } from "antd";

function Login() {
  let navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formValues, setFormValues] = useState({ email: "", password: "" });
  const [forgotPassword, setForgotPassword] = useState(false);
  const [resetStep, setResetStep] = useState(false);
  const [resetValues, setResetValues] = useState({ email: "", verificationCode: "", newPassword: "", confirmNewPassword: "" });

  const loginForm = validationRules.forms.loginForm;

  const onFinish = async () => {
    setLoading(true);
    try {
      const response = await axiosConfig.post("/user/login", {
        email: formValues.email,
        password: formValues.password,
      });
      console.log("Submitted Values:", response.data);
      sessionStorage.setItem("authToken", response.data.token);
      sessionStorage.setItem("user", JSON.stringify(response.data.user));
      sessionStorage.setItem("cat", response?.data?.user?.regiCategoryName);
      const user = response.data?.user;
      if (user) {
        console.log(user, 'user')
        const allPaid = user.paymentStatus === "paid" &&
          user.additionalPeople?.every(person => person.paymentStatus === "paid");
        navigate(allPaid ? "/user/dashboard" : "/user/pay");
      }
    } catch (error) {
      console.error("Login Error:", error);
      message.error(error.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const onValuesChange = (changedValues, allValues) => {
    setFormValues(allValues);
  };

  const handleForgotPassword = async () => {
    if (!resetValues.email) {
      message.error("Please enter your email.");
      return;
    }
    setLoading(true);
    try {
      await axiosConfig.post("/user/forgot-password", { email: resetValues.email });
      message.success("OTP sent to your email.");
      setResetStep(true);
    } catch (error) {
      message.error(error.response?.data?.message || "Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    if (resetValues.newPassword !== resetValues.confirmNewPassword) {
      message.error("Passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await axiosConfig.post("/user/verify-code", {
        email: resetValues.email,
        verificationCode: resetValues.verificationCode,
        newPassword: resetValues.newPassword,
      });
      message.success("Password reset successfully. You can now login.");
      setForgotPassword(false);
      setResetStep(false);
    } catch (error) {
      message.error(error.response?.data?.message || "Password reset failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="title">Login</div>

      {!forgotPassword ? (
        <Form name="login" initialValues={{ remember: true }} onFinish={onFinish} onValuesChange={onValuesChange} autoComplete="off">
          <Input name="email" rules={loginForm.email} size="large" placeholder="Enter Your Email/Phone" prefix={<MailOutlined />} />
          <Input name="password" type="password" rules={loginForm.password} size="large" placeholder="Enter Your Password" prefix={<LockOutlined />} />
          <Form.Item>
            <Button text="Submit" block={true} loading={loading} htmlType="submit" type="primary" />
          </Form.Item>
        </Form>
      ) : (
        <>
          {!resetStep ? (
            <Form>
              <Input
                name="email"
                size="large"
                placeholder="Enter Your Email"
                prefix={<MailOutlined />}
                value={resetValues.email}
                onChange={(e) => setResetValues({ ...resetValues, email: e.target.value })}
              />
              <Form.Item>
                <Button text="Send OTP" block={true} loading={loading} onClick={handleForgotPassword} type="primary" />
              </Form.Item>
            </Form>
          ) : (
            <Form>
              <Input
                name="otp"
                size="large"
                placeholder="Enter OTP"
                value={resetValues.verificationCode}
                onChange={(e) => setResetValues({ ...resetValues, verificationCode: e.target.value })}
              />
              <Input
                name="newPassword"
                type="password"
                size="large"
                placeholder="Enter New Password"
                value={resetValues.newPassword}
                onChange={(e) => setResetValues({ ...resetValues, newPassword: e.target.value })}
              />
              <Input
                name="confirmNewPassword"
                type="password"
                size="large"
                placeholder="Re-enter New Password"
                value={resetValues.confirmNewPassword}
                onChange={(e) => setResetValues({ ...resetValues, confirmNewPassword: e.target.value })}
              />
              <Form.Item>
                <Button text="Reset Password" block={true} loading={loading} onClick={handleResetPassword} type="primary" />
              </Form.Item>
            </Form>
          )}
        </>
      )}

      {!forgotPassword ? (
        <p className="footer">
          <span onClick={() => setForgotPassword(true)} style={{ cursor: "pointer", color: "blue" }}>Forgot Password?</span>
        </p>
      ) : (
        <p className="footer">
          <span onClick={() => setForgotPassword(false)} style={{ cursor: "pointer", color: "red" }}>Back to Login</span>
        </p>
      )}

      <p className="footer">Don't have an account? <Link to="/signup">Signup now</Link></p>
    </div>
  );
}

export { Login };
