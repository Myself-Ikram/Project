import React from "react";
import { Col, Row } from "antd";
import { Select, Input, AntTextArea } from "../../components";

const PersonalInfo = ({ signupForm }) => {
    return (
        <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Select
                    name="salutation"
                    label="Salutation"
                    rules={signupForm.salutation}
                    placeholder="Select Salutation"
                    size="large"
                    options={[
                        { value: "Dr.", label: "DR" },
                        { value: "Mr.", label: "Mr" },
                        { value: "Mrs.", label: "Mrs" },
                        { value: "Ms.", label: "Ms" },
                        { value: "Prof.", label: "Prof" }
                    ]}
                />
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Input
                    name="firstName"
                    label="First Name"
                    rules={signupForm.firstName}
                    placeholder="First Name"
                    size="large"
                />
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Input
                    name="middleName"
                    label="Middle Name"
                    rules={signupForm.middleName}
                    placeholder="Middle Name"
                    size="large"
                />
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Input
                    name="lastName"
                    label="Last Name"
                    rules={signupForm.lastName}
                    placeholder="Last Name"
                    size="large"
                />
            </Col>
            <Col xs={24} sm={24} md={24} lg={24}>
                <AntTextArea name="address" label="Description" rows={4} placeholder="Enter details here..." />
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Input
                    name="designation"
                    label="Designation"
                    rules={signupForm.lastName}
                    placeholder="Designation"
                    size="large"
                />
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Input
                    name="institute"
                    label="Institute"
                    rules={signupForm.lastName}
                    placeholder="Institute"
                    size="large"
                />
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Input
                    name="registrationCategory"
                    label="registration Category"
                    rules={signupForm.lastName}
                    placeholder="registration Category"
                    size="large"
                />
            </Col>
        </Row>
    );
};

export { PersonalInfo };
