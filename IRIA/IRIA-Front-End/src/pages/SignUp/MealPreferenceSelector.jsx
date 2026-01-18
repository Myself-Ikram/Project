import React, { useState } from "react";
import { Input, Select, Row, Col, Button } from "antd";
import { PlusOutlined } from "@ant-design/icons";

const foodOptions = [
    { value: "Vegetarian", label: "Vegetarian" },
    { value: "Non-Vegetarian", label: "Non-Vegetarian" },
    { value: "Jain_food", label: "Jain Food" },
];

const MealPreferenceSelector = ({ setMealPreferences, mealPreferences }) => {
    const [people, setPeople] = useState([{ name: "", foodCategory: "" }]);

    const handleAddPerson = () => {
        setMealPreferences([...mealPreferences, { name: "", foodCategory: "" }]);
    };

    const handleChange = (index, key, value) => {
        setMealPreferences((prev) => {
            const updatedPreferences = [...prev];

            if (updatedPreferences.length === 0) {
                // Ensure at least one entry exists
                updatedPreferences.push({ name: "", foodCategory: "" });
            }

            updatedPreferences[index] = {
                ...updatedPreferences[index],
                [key]: value
            };

            return updatedPreferences;
        });
    };
    return (
        <div style={{ marginBottom: "15px" }}>
            {mealPreferences.map((person, ind) => (
                <Row gutter={[16, 16]} key={ind} style={{ marginBottom: "15px" }}>
                    <Col xs={10} sm={10} md={10} lg={10}>
                        <Input
                            placeholder="Enter name"
                            value={person.name}
                            onChange={(e) => handleChange(ind, "name", e.target.value)}
                            size="large"
                        />
                    </Col>
                    <Col xs={10} sm={10} md={10} lg={10}>
                        <Select
                            value={person.foodCategory}
                            onChange={(value) => handleChange(ind, "foodCategory", value)}
                            placeholder="Select Meal Preference"
                            options={foodOptions}
                            size="large"
                            style={{ width: "100%" }}
                        />
                    </Col>
                    <Col xs={4} sm={4} md={4} lg={4}>
                        <Button size="large" type="dashed" icon={<PlusOutlined />} onClick={handleAddPerson} />
                    </Col>
                </Row>
            ))}

        </div>
    );
};

export { MealPreferenceSelector };
