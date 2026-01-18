import React, { useEffect, useState } from "react";
import { message, Modal, Radio } from "antd";
import { useNavigate } from "react-router-dom";
import axiosconfig from "../../Services/axiosConfig";
import { jwtDecode } from "jwt-decode";

const SAARC_COUNTRIES = ["Afghanistan", 'Bangladesh', 'Bhutan', 'Maldives', 'Nepal', 'Pakistan', 'Sri Lanka']

const PaymentForm = () => {
  const user = JSON.parse(sessionStorage.getItem("user"));
  const navigate = useNavigate();
  const [paymentData, setPaymentData] = useState(null);
  const [userData, setUserData] = useState({});
  const [selectedMethod, setSelectedMethod] = useState("airpay"); // Default Airpay
  const [isModalVisible, setIsModalVisible] = useState(false);

  const [formValues, setFormValues] = useState({
    amount: 0,
    currencySymbol: "₹",
  });

  const getUserData = async () => {
    try {
      const response = await axiosconfig.get(`/user/me/${user?._id}`);
      const userData = response.data.user;
      sessionStorage.setItem("profilePic", response?.data?.user?.profilePic);
      let totalAmount = 0;

      if (userData?.paymentStatus !== "paid") {
        totalAmount += userData?.registrationCategory?.price || 0;
      }

      // Add additional people's price only if their payment is not done
      userData?.additionalPeople?.forEach((person) => {
        if (person?.paymentStatus !== "paid") {
          totalAmount += person?.registrationCategory?.price || 0;
        }
      });
      // Determine currency symbol
      const currencySymbol =
        userData?.category !== "Foreign_Delegate"
          ? "₹"
          : "$";

      setFormValues((prev) => ({ ...prev, amount: totalAmount, currencySymbol }));
      setUserData(userData);
    } catch (error) {
      console.error("Error fetching user data:", error);
    }
  };

  useEffect(() => {
    getUserData();
  }, []);

  // Handle Modal Open
  const showModal = () => {
    setIsModalVisible(true);
  };

  // Handle Modal Close
  const handleCancel = () => {
    setIsModalVisible(false);
  };

  // Handle Payment Method Selection
  const handlePaymentMethod = (e) => {
    setSelectedMethod(e.target.value);
  };

  // Proceed with Payment based on selected method
  const handleProceed = () => {
    setIsModalVisible(false); // Close Modal

    if (selectedMethod === "airpay") {
      navigate("/paymenthistory");
    } else if (selectedMethod === "billdesk") {
      handleSubmit();
    }
  };

  // BillDesk Payment Flow
  const handleSubmit = async () => {
    try {
      const response = await axiosconfig.post(`/user/create-payment`, {
        amount: finalTotal?.toFixed(2),
        userId: user?._id,
      });

      const token = response.data?.data;
      if (token) {
        const decodedData = await jwtDecode(token);
        setPaymentData(decodedData);
      }
    } catch (error) {
      console.error("Error creating payment:", error);
      message.error("An error occurred while processing the payment.");
    }
  };

  // Auto-submit form for Billdesk
  useEffect(() => {
    if (paymentData) {
      setTimeout(() => {
        const form = document.getElementById("billdeskForm");
        if (form && typeof form.submit === "function") {
          form.submit();
        } else {
          console.error("Form not found or submit() is not a function");
        }
      }, 2000);
    }
  }, [paymentData]);

  // Calculate GST (18%) and Payment Gateway Charges (2.5%)
  let subTotal
  if (userData?.category === "Foreign_Delegate" && SAARC_COUNTRIES?.includes(userData?.country)) {
    subTotal = formValues.amount / 2;
  } else {
    subTotal = formValues.amount;
  }
  const gst = (subTotal * 18) / 100;
  const gatewayCharges = (((subTotal + gst) * 2.5) / 100);
  let finalTotal
  finalTotal = subTotal + gst + gatewayCharges;
  if (finalTotal == 0) {
    navigate('/user/myprofile')
  }
  return (
    <div className="payment-form-container" style={{ padding: "20px", maxWidth: "600px", margin: "0 auto", textAlign: "center", borderRadius: "8px", border: "1px solid #ccc", boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)" }}>
      <h2 style={{ marginBottom: "20px" }}>Payment Details</h2>

      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "20px" }}>
        <thead>
          <tr style={{ backgroundColor: "#f4f4f4" }}>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Name</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Category</th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>Amount ({formValues.currencySymbol})</th>
          </tr>
        </thead>
        <tbody>
          {userData?.paymentStatus !== "paid" && <tr>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              {userData?.firstName} {userData?.lastName}
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              {userData?.registrationCategory?.regiCategoryName}
            </th>
            <th style={{ padding: "10px", border: "1px solid #ddd" }}>
              {formValues.currencySymbol} {userData?.registrationCategory?.price || 0}
            </th>
          </tr>}
          {userData?.additionalPeople?.filter(i => i?.paymentStatus !== "paid")?.map(i => (
            <tr>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {i?.name}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {i?.registrationCategory?.regiCategoryName}
              </td>
              <td style={{ padding: "10px", border: "1px solid #ddd" }}>
                {formValues.currencySymbol} {i?.registrationCategory?.price || 0}
              </td>
            </tr>

          ))}
          {userData?.category === "Foreign_Delegate" && SAARC_COUNTRIES?.includes(userData?.country) && <tr>
            <td style={{ padding: "10px", border: "1px solid #ddd" }} colSpan="2">Discount (50%)</td>
            <td style={{ padding: "10px", border: "1px solid #ddd" }}>$ {formValues.amount / 2}</td>
          </tr>}
          {userData?.category === "Foreign_Delegate" && SAARC_COUNTRIES?.includes(userData?.country) && <tr style={{ fontWeight: "bold", backgroundColor: "#f9f9f9" }}>

            <td style={{ padding: "10px", border: "1px solid #ddd" }} colSpan="2">Amount After Discount</td>
            <td style={{ padding: "10px", border: "1px solid #ddd" }}>$ {formValues.amount / 2}</td>
          </tr>}
          <tr>
            <td style={{ padding: "10px", border: "1px solid #ddd" }} colSpan="2">GST (18%)</td>
            <td style={{ padding: "10px", border: "1px solid #ddd" }}>{formValues.currencySymbol} {gst.toFixed(2)}</td>
          </tr>

          <tr style={{ fontWeight: "bold", backgroundColor: "#f9f9f9" }}>
            <td style={{ padding: "10px", border: "1px solid #ddd" }} colSpan="2">Subtotal</td>
            <td style={{ padding: "10px", border: "1px solid #ddd" }}>{formValues.currencySymbol} {(subTotal + gst)}</td>
          </tr>

          <tr>
            <td style={{ padding: "10px", border: "1px solid #ddd" }} colSpan="2">Payment Gateway Charges (2.5%)</td>
            <td style={{ padding: "10px", border: "1px solid #ddd" }}>{formValues.currencySymbol} {gatewayCharges.toFixed(2)}</td>
          </tr>

          <tr style={{ fontWeight: "bold", backgroundColor: "#f4f4f4" }}>
            <td style={{ padding: "10px", border: "1px solid #ddd" }} colSpan="2">Total Amount</td>
            <td style={{ padding: "10px", border: "1px solid #ddd" }}>{formValues.currencySymbol} {finalTotal.toFixed(2)}</td>
          </tr>
        </tbody>
      </table>

      <button
        type="button"
        onClick={() => {

          if (finalTotal != 0) {
            // showModal(true)
            // if (userData?.category === "Foreign_Delegate") {
            //   message.info("Under maintainence!")
            // } else {
            //   showModal(true)

            // }

            handleProceed()
          } else {
            message.success('Nothing to pay!')
          }
        }}
        style={{ backgroundColor: "#4CAF50", color: "white", padding: "10px 20px", fontSize: "16px", border: "none", borderRadius: "5px", cursor: "pointer" }}
      >
        Proceed to Payment
      </button>

      {/* Payment Method Selection Modal */}
      <Modal title="Select Payment Method" open={isModalVisible} onCancel={handleCancel} onOk={handleProceed}>
        <Radio.Group value={selectedMethod} onChange={handlePaymentMethod}>
          <Radio value="airpay">Airpay (Default)</Radio>
          <Radio value="billdesk" disabled>Billdesk (Coming Soon)</Radio>
        </Radio.Group>
      </Modal>
      {paymentData && (
        <form
          id="billdeskForm"
          name="sdklaunch"
          action="https://uat1.billdesk.com/u2/web/v1_2/embeddedsdk"
          method="POST"
          style={{ display: "none" }}
        >
          <input type="hidden" id="bdorderid" name="bdorderid" value={paymentData?.bdorderid} />
          <input type="hidden" id="merchantid" name="merchantid" value={paymentData?.mercid} />
          <input
            type="hidden"
            id="rdata"
            name="rdata"
            value={paymentData?.links[1]?.parameters?.rdata || ""}
          />
          <input name="submitBtn" type="submit" hidden="" value="Redirecting..." />
        </form>
      )}
    </div>
  );
};

export default PaymentForm;
