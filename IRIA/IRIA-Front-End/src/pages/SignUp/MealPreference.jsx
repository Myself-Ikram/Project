import React from "react";
import { Col, Row } from "antd";
import { Select, Input } from "../../components";

const MealPreference = ({ signupForm }) => {
    return (
        <Row gutter={[16, 16]}>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Select
                    name="foodCategory"
                    label="Meal Preference"
                    rules={signupForm.mealPreference}
                    placeholder="Select Meal Preference"
                    size="large"
                    options={[
                        { value: "Vegetarian", label: "Vegetarian" },
                        { value: "Non-Vegetarian", label: "Non-Vegetarian" },
                        { value: "Jain_food", label: "Jain Food" }
                    ]}
                />
            </Col>
            <Col xs={24} sm={12} md={12} lg={12}>
                <Input
                    name="passportNo"
                    label="Passport Number"
                    rules={signupForm.passportNo}
                    placeholder="Passport Number"
                    size="large"
                />
            </Col>
        </Row>
    );
};

export { MealPreference };
