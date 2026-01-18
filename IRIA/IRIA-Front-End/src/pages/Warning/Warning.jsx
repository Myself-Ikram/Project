import React, { useEffect, useState } from 'react';
import { WarningOutlined } from '@ant-design/icons';
import '../../styles/Warning.css';
import { Link, useNavigate } from 'react-router-dom';
import axiosconfig from "../../Services/axiosConfig";
import { Input, Button, message } from 'antd';

const Warning = () => {
  let navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));
  const [userData, setUserData] = useState({})
  const [showForm, setShowForm] = useState(false);
  const [formValues, setFormValues] = useState({
    amount: '',
    city: '',
    currencySymbol: '',
  });
  console.log(userData, 'user');

  useEffect(() => {
    const user = JSON.parse(sessionStorage.getItem("user"))
    if (user?.paymentStatus === "paid") {
      navigate("/user/dashboard");
      // alert("Dashboard")
    }
  }, [])

  const getUserData = async () => {
    try {
      const response = await axiosconfig.get(`/user/me/${user?._id}`);
      const userData = response.data;
      const price = userData?.user?.registrationCategory?.price || '';
      console.log(price, "price")
      let totalAmount = userData?.user?.registrationCategory?.price || 0;
      userData?.user?.additionalPeople.forEach(person => {
        console.log(person)
        totalAmount += person?.registrationCategory?.price || 0;
      });
      setFormValues((prev) => ({ ...prev, amount: totalAmount }));
      const currencySymbol = userData?.user?.registrationCategory?.regiCategoryType === "Indian_Delegate" ? '₹' : '$'
      setFormValues((prev) => ({ ...prev, amount: totalAmount, currencySymbol }));

      setUserData(userData)
    } catch (error) {
      console.error('Error fetching user data:', error);
      return null;
    }
  };

  useEffect(() => {
    getUserData();
  }, []);


  const handleSubmit = async () => {
    try {
      const response = await axiosconfig.post(`/user/create-payment`, {
        amount: formValues.amount, // Use stored amount
        userId: user?._id,
      });
      await redirectToBillDesk(response.data?.checksum, user?._id, 16000);
      return response.data;
    } catch (error) {
      console.error('Error creating payment:', error);
      message.error('An error occurred while processing the payment.');
    }
  };
  const redirectToBillDesk = (checksum, orderId, amount) => {
    const form = document.createElement("form");
    form.action = "https://uat1.billdesk.com/u2/web/v1_2/embeddedsdk"; // BillDesk Test URL
    form.method = "POST";

    const fields = {
      bdorderid: orderId?._id,
      merchantid: "BDUAT2K436",
      amount: amount.toString(), // Ensure amount is sent as a string
      currency: "INR",
      checksum: checksum,
    };

    Object.keys(fields).forEach((key) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = fields[key];
      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  };

  return (
    <div className="warning-container">
      <WarningOutlined className="warning-icon" />
      <div className="warning-text">Registration Details</div>
      <div className="category-text">Registration Category: <h4 className="bold-text" style={{ color: "black" }}>{userData?.user?.registrationCategory?.regiCategoryName}</h4></div>
      <div style={{}} className="status-text">Status: <e className="warning-text" style={{}}>Pending</e> </div>
      <p className="info-text">
        If your payment is debited, kindly wait for 24 hours for confirmation.
      </p>
      <div className='Or'>OR</div>
      {!showForm && <p className="info-text">
        Payment not completed? <Link to="/user/pay"
        // onClick={createPayment}
        >Click here</Link> to retry.
      </p>}

      {showForm && (
        <div className="payment-form">
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{
              marginBottom: '10px',
              marginRight: '15px',
              fontSize: '20px',
              fontWeight: 'bold',
            }}> Total Amount to be Paid:</div>
            <div
              style={{
                marginBottom: '10px',
                marginRight: '15px',
                fontSize: '20px',
                fontWeight: 'bold',
              }}
            >
              {formValues.currencySymbol} {formValues.amount}
            </div>
          </div>
          <Button type="primary" size='large' onClick={handleSubmit} disabled={!formValues.amount}>
            Submit Payment
          </Button>
        </div>
      )}
    </div>
  );
};

export { Warning };
