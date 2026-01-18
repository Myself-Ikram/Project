import React, { useState, useEffect } from "react";
import { Tabs, Card, Steps, Form, Row, Col, message } from "antd";
import { ScheduleOutlined, CheckCircleOutlined } from "@ant-design/icons";
import { Select, Button } from "../../components";
import axiosConfig from "../../Services/axiosConfig";

const { Step } = Steps;
const { TabPane } = Tabs;
const Workshop = ({ loggedInUserId, previousSlot }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = Form.useForm();
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [submittedSlots, setSubmittedSlots] = useState([]);
  const [formData, setFormData] = useState({});
  const [workshops, setWorkshops] = useState([]);
  const user = JSON.parse(sessionStorage.getItem("user"));
  const [slotTypes, setSlotTypes] = useState([]);

  const steps = [
    { title: "Workshop Selection", icon: <ScheduleOutlined /> },
    { title: "Slot Booking", icon: <CheckCircleOutlined /> },
  ];

  useEffect(() => {
    const fetchWorkshops = async () => {
      try {
        const response = await axiosConfig.get("https://api.vatsapp.in/api/admin/iria/workshop/get-all");
        if (response.data.message === "Workshops fetched successfully") {
          const workshopData = response.data.workshops.map(workshop => ({
            ...workshop,
            value: workshop._id,
            label: workshop.name,
          }));
          setWorkshops(workshopData);
        }
      } catch (error) {
        message.error("Failed to fetch workshops.");
        console.error("Error fetching workshops:", error);
      }
    };

    fetchWorkshops();
  }, []);

  const handleNext = () => {
    const workshop = workshops.find(i => i?._id === formData?.workshopId);
    if (workshop) {
      const groupedSlots = workshop.days.map(day => ({
        dayNumber: day.dayNumber,
        slots: day.slots,
      }));
      setSlotTypes(groupedSlots);
    }

    form.validateFields()
      .then(() => {
        setCurrentStep(prev => prev + 1);
      })
      .catch(() => { });
  };

  const handlePrev = () => setCurrentStep(prev => prev - 1);

  const handleFinish = async () => {
    try {
      const payload = {
        userId: user?._id,
        workshopId: formData.workshopId,
        dayNumber: formData.dayNumber,
        slotId: formData.slot_id,
      };

      await axiosConfig.post("/workshop/book-slot", payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      message.success("Slot booked successfully!");
      setCurrentStep(0);
      form.resetFields();
      setSelectedSlot(null);
    } catch (error) {
      console.error("Error booking slot:", error);
      message.error("Failed to book slot. Please try again.");
    }
  };

  const handleValuesChange = (changedValues, allValues) => {
    setFormData(allValues);
  };
  const renderContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Form.Item
            name="workshopId"
            label="Select Workshop"
            rules={[{ required: true, message: "Please select a workshop" }]}
          >
            <Select placeholder="Choose a workshop" size="large" options={workshops} />
          </Form.Item>
        );
      case 1:
        return (
          <>
            <h3 style={{ textAlign: "center" }}>Choose a Slot</h3>
            <Tabs>
              {slotTypes.map((day) => (
                <TabPane tab={`Day ${day.dayNumber}`} key={day.dayNumber}>
                  <Row gutter={[10, 10]} justify="start">
                    {day.slots.map((slot) => {
                      const isUnavailable = slot.status !== "available";
                      const isSelected = selectedSlot === slot._id;

                      return (
                        <Col key={slot._id} xs={5} sm={5} md={5} lg={5} xl={5}>
                          <Card
                            hoverable={!isUnavailable}
                            style={{
                              textAlign: "center",
                              border: isUnavailable
                                ? "2px solid red"
                                : isSelected
                                  ? "2px solid #1677FF"
                                  : "1px solid #d9d9d9",
                              backgroundColor: isUnavailable
                                ? "#f8d7da"
                                : isSelected
                                  ? "#e6f7ff"
                                  : "#fff",
                              cursor: isUnavailable ? "not-allowed" : "pointer",
                              opacity: isUnavailable ? 0.6 : 1,
                              padding: "2px",
                              fontSize: "12px",
                              height: "50%",  // Set height to 50% of the container
                              width: "100%",  // Set width to 100% of the parent container
                              display: "flex",
                              flexDirection: "column",  // Stack items vertically
                              justifyContent: "center", // Vertically center the content
                              alignItems: "center", // Horizontally center the content
                            }}
                            onClick={() => {
                              if (!isUnavailable) {
                                setSelectedSlot(slot._id);
                                setFormData((prev) => ({
                                  ...prev,
                                  slot_id: slot._id,
                                  dayNumber: day.dayNumber,
                                }));
                                form.setFieldValue("slotId", slot._id);
                              }
                            }}
                          >
                            <p
                              style={{
                                margin: 0,
                                fontSize: "11px",
                                fontWeight: "bold",
                                whiteSpace: "nowrap",  // Prevent wrapping of time
                              }}
                            >
                              {new Date(slot.startTime).toLocaleTimeString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              })}{" "}
                              -{" "}
                              {new Date(slot.endTime).toLocaleTimeString("en-US", {
                                hour: "2-digit",
                                minute: "2-digit",
                                hour12: true,
                              })}
                            </p>
                            <p
                              style={{
                                margin: 0,
                                fontSize: "10px",
                                fontWeight: "bold",
                                color: isUnavailable ? "red" : "green",
                                lineHeight: "1.2",  // Ensure space between status text
                              }}
                            >
                              {isUnavailable ? "❌" : "✔"}
                            </p>
                          </Card>
                        </Col>
                      );
                    })}
                  </Row>
                </TabPane>
              ))}
            </Tabs>;



            <Form.Item name="slotId" rules={[{ required: true, message: "Please select a slot" }]}>
              <input type="hidden" />
            </Form.Item>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <Card>
        <Steps current={currentStep} style={{ marginBottom: "20px" }}>
          {steps.map(item => (
            <Step key={item.title} title={item.title} icon={item.icon} />
          ))}
        </Steps>
        <Form form={form} layout="vertical" onValuesChange={handleValuesChange} onFinish={handleFinish}>
          {renderContent()}
          <div
            style={{
              display: "flex",
              justifyContent: currentStep > 0 ? "space-between" : "flex-end",
              marginTop: "20px",
            }}
          >
            {currentStep > 0 && <Button onClick={handlePrev} text="Previous" block={false} />}
            {currentStep < steps.length - 1 && <Button text="Next" type="primary" onClick={handleNext} block={false} />}
            {currentStep === steps.length - 1 && <Button text="Book Slot" type="primary" htmlType="submit" block={false} />}
          </div>
        </Form>
      </Card>

      {submittedSlots.length > 0 && (
        <div style={{ marginTop: "40px" }}>
          <h3 style={{ textAlign: "center" }}>Previously Booked Slots</h3>
          <Row gutter={[16, 16]}>
            {submittedSlots.map((slot, index) => (
              <Col key={index} xs={12} sm={8} md={6}>
                <Card style={{ textAlign: "center", backgroundColor: "#7d2ae8", color: "#FFF" }}>
                  <p>{slot.type}</p>
                  <p>Workshop: {slot.workshopName}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}
    </div>
  );
};

export { Workshop };
