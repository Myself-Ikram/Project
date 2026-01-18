import React from "react";
import { Col, Row } from "antd";
import { Select, Input } from "../../components";
const AddressInfo = ({ signupForm,countries,states }) => {
    return (
        <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Select
                    name="country"
                    label="Country"
                    rules={signupForm.country}
                    size="large"
                    placeholder="Select Country"
                    options={countries}
                />
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Select
                    name="state"
                    label="State"
                    rules={signupForm.state}
                    placeholder="Select State"
                    size="large"
                    disabled={!states?.length}
                    options={states}
                />
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Input
                    name="city"
                    label="City"
                    rules={signupForm.city}
                    placeholder="City"
                    size="large"
                />
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Input
                    name="pincode"
                    label="Pin Code"
                    rules={signupForm.pinCode}
                    placeholder="Pin Code"
                    size="large"
                />
            </Col>
        </Row>
    );
};

export { AddressInfo };
