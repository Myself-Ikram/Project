import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Result, Button, Spin, Card, Descriptions } from "antd";
import axiosInstance from "../../Services/axiosConfig";

const Status = () => {
    const data = sessionStorage.getItem('user')
    const user = JSON.parse(data)
    const [searchParams] = useSearchParams();
    const [transactionDetails, setTransactionDetails] = useState(null);
    const success = searchParams.get("success") === "true";
    const navigate = useNavigate();

    useEffect(() => {
        fetchUser();
    }, []);

    // useEffect(() => {
    //     if (success) {
    //         const timer = setTimeout(() => {
    //             navigate("/user/dashboard");
    //         }, 3000);
    //         return () => clearTimeout(timer);
    //     }
    // }, [success, navigate]);

    const fetchUser = async () => {
        try {
            const res = await axiosInstance.get(`/user/me/${user?._id}`);
            const newUser = res.data?.user
            const {
                _id,
                salutation,
                firstName,
                lastName,
                email,
                phoneNumber,
                additionalPeople,
                paymentStatus
            } = newUser
            sessionStorage.setItem("user", JSON.stringify({
                _id,
                salutation,
                firstName,
                lastName,
                email,
                phoneNumber,
                additionalPeople,
                paymentStatus
            }))
            if (success) {
                const timer = setTimeout(() => {
                    navigate("/user/dashboard");
                }, 3000);
                return () => clearTimeout(timer);
            }
        } catch (error) {
            console.error("Error fetching transaction details:", error);
        }
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh", flexDirection: "column" }}>
            {/* <div>
                <img src="../../src/assets/aocr2025logo1.png" style={{ height: 150, width: 150 }} alt="Logo" />
            </div> */}
            {/* {transactionDetails ? (
                <Card title="Transaction Details" bordered style={{ width: 500 }}>
                    <Descriptions column={1} bordered>
                        <Descriptions.Item label="Order ID">{transactionDetails.orderid}</Descriptions.Item>
                        <Descriptions.Item label="Transaction ID">{transactionDetails.transactionid}</Descriptions.Item>
                        <Descriptions.Item label="Amount">₹{transactionDetails.amount}</Descriptions.Item>
                        <Descriptions.Item label="Payment Mode">Online payment</Descriptions.Item>
                        <Descriptions.Item label="Bank Reference No.">{transactionDetails.bank_ref_no}</Descriptions.Item>
                        <Descriptions.Item label="Transaction Date">{new Date(transactionDetails.transaction_date).toLocaleString()}</Descriptions.Item>
                        <Descriptions.Item label="Status">{transactionDetails.transaction_error_desc}</Descriptions.Item>
                    </Descriptions>
                </Card>
            ) : (
                <Spin size="large" style={{ marginTop: 20 }} />
            )} */}
            <Spin size="large" style={{ marginTop: 20 }} />
            {success ? (
                <Result
                    status="success"
                    title="Payment Successful!"
                    subTitle="Your payment has been processed successfully. Redirecting to dashboard..."
                />
            ) : (
                <Result
                    status="error"
                    title="Transaction Failed"
                    subTitle="Oops! Your transaction could not be completed."
                    extra={[
                        <Button type="primary" onClick={() => navigate("/user/pay")}>
                            Try Again
                        </Button>,
                    ]}
                />
            )}
        </div>
    );
};

export default Status;
