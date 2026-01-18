import React from "react";
import { Col, Row } from "antd";
import { Select} from "../../components";

const Delegate = ({ signupForm }) => {
    return (
        <Row gutter={[16, 16]}>
             <Col xs={24} sm={24} md={24} lg={24}>
            <Select
                name="category"
                label="Category"
                rules={signupForm.salutation}
                placeholder="Select Category"
                size="large"
                options={[
                    { value: "Indian_Delegate", label: "Indian Delegate" },
                    { value: "Foreign_Delegate", label: "Foreign Delegate" },
                ]}
            />
            </Col>
        </Row>
    );
};

export { Delegate };
