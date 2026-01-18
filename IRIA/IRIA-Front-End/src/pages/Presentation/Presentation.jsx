import React, { useState } from "react";
import { Form, Col, Row, Input as AntInput, Button, message } from "antd";
import axios from "axios";
import { Input, Select, FileUpload } from "../../components";
import validationRules from "../../validationRules/validationRules.json";
import { Workshop } from "../WorkShop";
import axiosConfig from "../../Services/axiosConfig"
const Presentation = () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    let rules = validationRules.forms.Presentation;

    const handleSubmit = async (values) => {
        let user=JSON.parse(sessionStorage.getItem("user"))
        setLoading(true);

        const formData = new FormData();
        formData.append("userId",user?._id); 
        formData.append("name", values.name);
        formData.append("description", values.description);
        formData.append("submissionType", values.submissionType);
        console.log(values.file)
        if (values.file) {
            formData.append("file",values.file?.file?.originFileObj);
        }

        try {
            const response = await axiosConfig.post("presentation/submit", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });

            message.success("Presentation submitted successfully!");
            console.log("Response:", response.data);
            form.resetFields();
        } catch (error) {
            message.error("Failed to submit presentation.");
            console.error("Error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div style={{ borderBottom: "1px solid black" }}>
                <h2 style={{ textAlign: "center" }}>Presentation Submission</h2>
                <Form form={form} layout="vertical" onFinish={handleSubmit}>
                    <Row gutter={[16, 16]}>
                        <Col xs={24} sm={12} md={12} lg={12}>
                            <Form.Item name="name" label="Name" rules={rules.name}>
                                <Input name="name" placeholder="First Name" size="large" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={12} md={12} lg={12}>
                            <Form.Item name="submissionType" label="Submission Type" rules={rules.submissionType}>
                                <Select
                                    placeholder="Select submission type"
                                    size="large"
                                    options={[
                                        { value: "presentation", label: "Presentation" },
                                        { value: "poster", label: "Poster" },
                                    ]}
                                />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={24} md={24} lg={24}>
                            <Form.Item name="description" label="Description" rules={rules.description}>
                                <AntInput.TextArea rows={4} placeholder="Description" size="large" />
                            </Form.Item>
                        </Col>
                        <Col xs={24} sm={12} md={12} lg={12}>
                            <Form.Item name="file" label="Upload File" rules={rules.file}>
                                <FileUpload
                                    name="file"
                                    size="large"
                                    accept="image/*,.pdf" 
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Form.Item style={{ display: "flex", justifyContent: "flex-end" }}>
                        <Button type="primary" htmlType="submit" size="large" loading={loading}>
                            Submit
                        </Button>
                    </Form.Item>
                </Form>
            </div>
            <h2 style={{ textAlign: "center" }}>Workshop Slot Booking</h2>
            <Workshop />
        </div>
    );
};

export { Presentation };
