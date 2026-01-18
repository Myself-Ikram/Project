import React, { useEffect, useState } from 'react';
import { Form, Input, Button, Row, Col, message } from 'antd';
import axios from 'axios';
import { useLocation, useNavigate } from 'react-router-dom';
import axiosInstance from '../../Services/axiosConfig';
const SAARC_COUNTRIES = ["Afghanistan", 'Bangladesh', 'Bhutan', 'Maldives', 'Nepal', 'Pakistan', 'Sri Lanka']

const PaymentHistory = () => {
    const navigate = useNavigate()
    const user = JSON.parse(sessionStorage.getItem('user'))
    const userId = user?._id
    const location = useLocation();
    const { amount: initialAmount, propertyId } = location.state || {};
    console.log('Received propertyId:', propertyId);
    const [form] = Form.useForm();
    const [userDetails, setUserDetails] = useState({})
    let totalAmount = 0
    const hosturl = `https://api.iria2026.com/api/iria`;

    useEffect(() => {
        const user = JSON.parse(sessionStorage.getItem("user"))
        if (user?.paymentStatus === "paid" && user?.additionalPeople?.every(person => person.paymentStatus === "paid")
        ) {
            navigate("/user/dashboard");
        } else {
            fetchUser()
        }
    }, [])

    const fetchUser = async () => {
        try {
            const res = await axiosInstance.get(`/user/me/${user?._id}`);

            if (res.data?.user?.paymentStatus)
                setUserDetails(res.data?.user);
            const userData = res.data?.user
            if (userData?.paymentStatus !== "paid") {
                totalAmount += userData?.registrationCategory?.price || 0;
            }
            // Add additional people's price only if their payment is not done
            userData?.additionalPeople?.forEach((person) => {
                if (person?.paymentStatus !== "paid") {
                    totalAmount += person?.registrationCategory?.price || 0;
                }
            });
            let subTotal
            if (userData?.category === "Foreign_Delegate" && SAARC_COUNTRIES?.includes(userData?.country)) {
                subTotal = totalAmount / 2;
            } else {
                subTotal = totalAmount;
            }
            // const subTotal = totalAmount;
            const gst = (subTotal * 18) / 100;
            const gatewayCharges = ((subTotal + gst) * 2.5) / 100;
            const finalTotal = subTotal + gst + gatewayCharges;
            console.log({ subTotal, gst, gatewayCharges, finalTotal });
            form.setFieldsValue({
                buyerEmail: userData.email,
                buyerPhone: userData.phoneNumber,
                buyerFirstName: userData.firstName,
                buyerLastName: userData.lastName,
                amount: finalTotal?.toFixed(2),
                address: userData.address,
                state: userData.state,
                country: userData.country,
                pincode: userData.pincode,
            });



        } catch (error) {
            console.error("Error fetching user details:", error);
        }
    };



    const onFinish = async (values) => {
        values.amount = Number(values.amount);
        values.orderid = generateOrderId();
        values.currency = userDetails?.category === 'Foreign_Delegate' ? '840' : '356';
        values.isocurrency = userDetails?.category === 'Foreign_Delegate' ? 'USD' : 'INR';
        values.userId = userId; // Add userId to the payment data
        console.log('Payment Values:', values);

        if (!values.userId) {
            console.error('User ID is not set!');
            message.error('User ID is required. Please log in.');
            return;
        }
        console.log({ values });

        try {
            const response = await axios.post(`${hosturl}/user/sendtoairpay`, { ...values, propertyId });
            message.success('Payment initiated successfully!');

            const paymentData = response.data;
            console.log('Payment Data:', paymentData);

            // Redirect to Airpay payment gateway
            const form = document.createElement('form');
            form.method = 'POST';
            form.action = 'https://payments.airpay.co.in/pay/index.php';

            Object.keys(paymentData).forEach(key => {
                const input = document.createElement('input');
                input.type = 'hidden';
                input.name = key;
                input.value = paymentData[key];
                form.appendChild(input);
            });

            document.body.appendChild(form);
            form.submit();
            document.body.removeChild(form);
        } catch (error) {
            console.error('Error during payment initiation:', error.response ? error.response.data : error.message);
            message.error('Payment initiation failed. Please try again.');
        }
    };

    const generateOrderId = () => {
        return `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
    };

    return (
        <div className="wrapper" style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', border: '1px solid #ddd', borderRadius: '8px', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)', }}>
            <h2 style={{ color: '#333' }}>Proceed to payment</h2>
            <Form form={form} layout="vertical"
                onFinish={onFinish}
                style={{ padding: 50 }}


                requiredMark={false}>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            label="Email *"
                            name="buyerEmail"

                            rules={[{ required: true, type: 'email', message: 'Please enter a valid email!' }]}
                        >
                            <Input readOnly
                                style={{ textAlign: 'right', backgroundColor: '#f5f5f5' }}
                            />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            label="Phone *"
                            name="buyerPhone"
                            rules={[{ required: true, pattern: /^[0-9]*$/, message: 'Please enter a valid phone number!' }]}
                        >
                            <Input readOnly
                                style={{ textAlign: 'right', backgroundColor: '#f5f5f5' }} />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item
                            label="First Name *"
                            name="buyerFirstName"
                            rules={[{ required: true, message: 'Please enter your first name!' }]}
                        >
                            <Input readOnly
                                style={{ textAlign: 'right', backgroundColor: '#f5f5f5' }} />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item
                            label="Last Name *"
                            name="buyerLastName"
                            rules={[{ required: true, message: 'Please enter your last name!' }]}
                        >
                            <Input readOnly
                                style={{ textAlign: 'right', backgroundColor: '#f5f5f5' }} />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item
                            label="Amount"
                            name="amount"
                            rules={[{ required: true, message: 'Please enter amount!' }]}
                        >
                            <Input
                                type="text"
                                readOnly
                                style={{ textAlign: 'right', backgroundColor: '#f5f5f5' }}
                            />
                        </Form.Item>
                    </Col>
                </Row>
                {/* Additional Optional Fields */}
                <Row gutter={16}>
                    <Col span={24}>
                        <Form.Item label="Address" name="address">
                            <Input readOnly
                                style={{ textAlign: 'right', backgroundColor: '#f5f5f5' }} />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item label="State" name="state">
                            <Input readOnly
                                style={{ textAlign: 'right', backgroundColor: '#f5f5f5' }} />
                        </Form.Item>
                    </Col>
                    <Col span={12}>
                        <Form.Item label="Country" name="country">
                            <Input readOnly
                                style={{ textAlign: 'right', backgroundColor: '#f5f5f5' }} />
                        </Form.Item>
                    </Col>
                </Row>
                <Row gutter={16}>
                    <Col span={12}>
                        <Form.Item label="Pincode" name="pincode">
                            <Input readOnly
                                style={{ textAlign: 'right', backgroundColor: '#f5f5f5' }} />
                        </Form.Item>
                    </Col>
                </Row>
                <Form.Item>
                    <Button type="primary" htmlType="submit" style={{ width: '100%' }}>
                        Pay Here
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export { PaymentHistory };