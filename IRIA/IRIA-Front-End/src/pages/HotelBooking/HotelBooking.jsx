import React, { useState } from "react";
import { Form, Input, Button, Select, message, Typography, Card, DatePicker } from "antd";
import axios from "axios";
import qrImage from "../../assets/qr.png"; // replace with your actual QR image path
import axiosConfig from "../../Services/axiosConfig";

const { Title, Paragraph } = Typography;
const hotelNames = [
    "Novotel, HICC",
    "AVASA",
    "Lemon Tree Premier, HITEC City",
    "Red Fox by Lemon Tree Hotels",
    "Holiday Inn Express & Suites Hyderabad Gachibowli",
    "Bloom Hotel - Cyber Towers",
    "M Square Hotel",
    "Hotel Pearl City Jubilee",
    "The Altruist Business Hotel - Hitech",
    "Minerva Grand Kondapur",
    "NAC Campus",
    "The Westin Hyderabad Mindspace",
    "ibis Hyderabad HITEC City",
    "Le Meridien Hyderabad",
    "Radisson Hotel Hyderabad Hitec City",
    "Pride IN",
    "Bloom Hotel Gachibowli",
    "Hotel Arrival"
];


const HotelForm = () => {
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            // Format date fields before sending
            const payload = {
                ...values,
                checkin: values.checkin?.format("YYYY-MM-DD"),
                checkout: values.checkout?.format("YYYY-MM-DD"),
            };
            await axios.post("https://api.iria2026.com/api/admin/hotel", payload);
            setSubmitted(true);
        } catch (error) {
            message.error("Something went wrong, please try again!");
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <div style={{ maxWidth: 600, margin: "0 auto", padding: 20, textAlign: 'center' }}>
                <Title level={3}>Thank you for filling the form</Title>
                <Paragraph>Our team will contact you soon!</Paragraph>

                <Card style={{ marginTop: 20, textAlign: "left" }}>
                    <Title level={4} style={{ textAlign: 'center' }}>Bank Details</Title>
                    <Paragraph>
                        <b>Name:</b> Namdhari Events N Promotions (P) Ltd.

                    </Paragraph>
                    <Paragraph>
                        <b>Number:</b>

                        05212320002910
                    </Paragraph>
                    <Paragraph>
                        <b>Bank Name & Address:</b> HDFC Bank Ltd <br />
                        Road No. 1, Beside Care Hospital, Banjara Hills <br />
                        Hyderabad – 500034, Telangana, INDIA
                    </Paragraph>
                    <Paragraph>
                        <b>NEFT / RTGS / IFSC Code:</b> HDFC0000521
                    </Paragraph>
                    <Paragraph>
                        <b>Bank Identifier Code / Swift Code:</b> HDFCINBB
                    </Paragraph>
                    <Paragraph>
                        <b>Accounts Email:</b> acc@namdhariEvents.com
                    </Paragraph>
                </Card>
                <h3>OR</h3>

                <div style={{ marginTop: 20 }}>
                    <img src={qrImage} alt="UPI QR" style={{ maxWidth: 250 }} />
                </div>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: 600, margin: "0 auto", padding: 20 }}>
            <Title level={3}>Hotel Booking Form</Title>
            <Form layout="vertical" onFinish={onFinish}>
                <Form.Item name="name" label="Name" rules={[{ required: true, message: "Please enter your name" }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="mobile" label="Mobile" rules={[{ required: true, message: "Please enter your mobile number" }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="email" label="Email" rules={[{ required: true, type: "email", message: "Please enter a valid email" }]}>
                    <Input />
                </Form.Item>

                {/* Hotel Name Dropdown */}
                <Form.Item
                    name="hotelName"
                    label="Hotel"
                    rules={[{ required: true, message: "Please select a hotel" }]}
                >
                    <Select placeholder="Select Hotel">
                        {hotelNames.map((name, index) => (
                            <Select.Option key={index} value={name}>
                                {name}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>


                {/* Check-in Date */}
                <Form.Item name="checkin" label="Check-in Date" rules={[{ required: true, message: "Please select check-in date" }]}>
                    <DatePicker style={{ width: "100%" }} />
                </Form.Item>

                {/* Check-out Date */}
                <Form.Item name="checkout" label="Check-out Date" rules={[{ required: true, message: "Please select check-out date" }]}>
                    <DatePicker style={{ width: "100%" }} />
                </Form.Item>

                <Form.Item name="occupancy" label="Occupancy" rules={[{ required: true }]}>
                    <Select>
                        <Select.Option value="Single">Single</Select.Option>
                        <Select.Option value="Double">Double</Select.Option>
                    </Select>
                </Form.Item>
                <Form.Item name="state" label="State" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="city" label="City" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>
                <Form.Item>
                    <Button type="primary" htmlType="submit" loading={loading}>
                        Submit
                    </Button>
                </Form.Item>
            </Form>
        </div>
    );
};

export default HotelForm;
