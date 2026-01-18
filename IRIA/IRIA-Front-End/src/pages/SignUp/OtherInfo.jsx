import React from "react";
import { Col, Row, Radio,Form } from "antd";
import { Input, Number, FileUpload } from "../../components";

const OtherInfo = ({ signupForm, handleUpload }) => {
  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} sm={12} md={12} lg={12}>
        <Form.Item
          label="Gender"
          name="gender"
          rules={[{ required: true, message: "Please select your gender!" }]}
        >
          <Radio.Group>
            <Radio value="Male">Male</Radio>
            <Radio value="Female">Female</Radio>
            <Radio value="Other">Other</Radio>
          </Radio.Group>
        </Form.Item>

      </Col>
      <Col xs={24} sm={12} md={12} lg={12}>
        <Number
          name="mobileNo"
          label="Mobile Number"
          rules={signupForm.mobileNo}
          placeholder="Mobile Number"
          block
          maxLength={10}
          size="large"
        />
      </Col>
      <Col xs={24} sm={12} md={12} lg={12}>
        <Input
          name="email"
          label="Email ID"
          rules={signupForm.emailId}
          placeholder="Email ID"
          size="large"
        />
      </Col>
        {/* Password Field */}
        <Col xs={24} sm={12} md={12} lg={12}>
        <Input
          name="password"
          type="password"
          label="Password"
          rules={[
            { required: true, message: "Please enter your password!" },
            { min: 6, message: "Password must be at least 6 characters long!" },
          ]}
          placeholder="Enter password"
          size="large"
        />
      </Col>
      <Col xs={24} sm={12} md={12} lg={12}>
        <FileUpload
          name="uploadProfile"
          label="Profile Picture"
          size="large"
          rules={signupForm.uploadProfile}
          handleUpload={handleUpload}
          accept="image/*"
        />
      </Col>
    </Row>
  );
};

export { OtherInfo };
