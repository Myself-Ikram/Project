import React, { useState, useEffect } from "react";
import { Form, Input, Button, Select, message, Checkbox } from "antd";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { COUNTRIES } from "../../constants/countries";

const { Option } = Select;

const SignUp = () => {
  let navigate = useNavigate();
  const [form] = Form.useForm();
  const [registrationCategories, setRegistrationCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [categoryType, setCategoryType] = useState("Indian_Delegate");
  const [imaVerified, setImaVerified] = useState(false);
  const [countries, setCountries] = useState(COUNTRIES)
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const foodCategories = ["Vegetarian", "Non-Vegetarian", "Jain_food"];
  useEffect(() => {
    const fetchRegistrationCategories = async () => {
      try {
        const response = await axios.get(
          `https://api.iria2026.com/api/admin/iria/regi-category/get-all`
        );
        setRegistrationCategories(response.data);
      } catch (error) {
        message.error("Error fetching registration categories");
        console.error(error);
      }
    };
    fetchRegistrationCategories();
  }, []);

  // useEffect(() => {
  //   fetchCountires()
  // }, [])
  // const fetchCountires = async () => {
  //   await axios.get(`https://restcountries.com/v3.1/all`).then(res => {
  //     if (res.data) {
  //       setCountries(res.data?.map(i => ({ name: i?.name?.common, value: i?.name?.common }))?.filter(i => i?.name !== "India")?.sort((a, b) => a?.name?.localeCompare(b?.name)))
  //       console.log(res.data?.map(i => ({ name: i?.name?.common, value: i?.name?.common }))?.filter(i => i?.name !== "India")?.sort((a, b) => a?.name?.localeCompare(b?.name)));

  //     }
  //   })
  // }
  useEffect(() => {
    if (categoryType) {
      const filtered = registrationCategories?.filter(
        (category) => category.regiCategoryType === categoryType
      );
      setFilteredCategories(
        filtered?.filter(
          (i) =>
            i?.regiCategoryName !== "ACCOMPANYING TRADE PERSON" &&
            i?.regiCategoryName !== "ACCOMPANYING PERSON"
        )
      );
    }
  }, [categoryType, registrationCategories]);

  const handleSubmit = async (values) => {
    if (!agreedToTerms) {
      message.error("You must agree to the terms and conditions.");
      return;
    }
    const data = { ...values };

    if (Array.isArray(data?.additionalPeople) && data?.additionalPeople.length > 0) {
      data.additionalPeople = data.additionalPeople.map((i) => ({
        ...i,
        registrationCategory:
          data.registrationCategory === "TRADE"
            ? "ACCOMPANYING TRADE PERSON"
            : "ACCOMPANYING PERSON",
      }));
    }

    const hosturl = `https://api.iria2026.com/api/iria`;
    const updateData = { ...data, category: data?.category ? data?.category : 'Indian_Delegate', email: data?.email?.toLowerCase() }

    try {
      const response = await fetch(`${hosturl}/user/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateData),
      });

      const rdata = await response.json();
      if (rdata?.token) {
        sessionStorage.setItem("authToken", rdata.token);
        sessionStorage.setItem("user", JSON.stringify(rdata.user));
        sessionStorage.setItem("cat", rdata?.user?.regiCategoryName);

        if (rdata.user) {
          const allPaid = rdata.user.paymentStatus === "paid" &&
            rdata.user.additionalPeople?.every(person => person.paymentStatus === "paid");
          console.log(allPaid, 'allPaid');

          if (!allPaid) {
            navigate('/user/pay');
          } else {
            navigate("/user/dashbaord");
          }
        }
      }
      if (!response.ok) {
        message.error(rdata?.message)
      }

    } catch (error) {
      message.error(error?.response?.data?.message)
    }
  };
  const handleVerifyIMA = async () => {
    const imaValue = form.getFieldValue("ima");

    await axios.get(`https://api.iria2026.com/api/admin/iria/doc-number/search?doctorNumber=${imaValue}`).then(res => {
      if (res.status === 200) {
        message.success("Verified!");
        setImaVerified(true);
        form.setFieldsValue({
          registrationCategory: "PAST PRESIDENTS/EMERITUS MEMBERS",
        });
      } else {
        message.error("Not a PAST PRESIDENTS/EMERITUS MEMBERS");
        setImaVerified(false);
      }
    }).catch(err => {
      message.error("Not a PAST PRESIDENTS/EMERITUS MEMBERS");
      setImaVerified(false);
    })
    // if (validIMA.includes(imaValue)) {
    //   message.success("Verified!");
    //   setImaVerified(true);
    //   form.setFieldsValue({
    //     registrationCategory: "PAST PRESIDENTS/EMERITUS MEMBERS",
    //   });
    // } else {
    // message.error("Not a PAST PRESIDENTS/EMERITUS MEMBERS");
    // setImaVerified(false);
    // }
  };
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    const category = form.getFieldValue("registrationCategory");
    setSelectedCategory(category);
  }, [form]);


  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: "20px" }}>
      <h2>Sign Up</h2>
      <Form form={form} onFinish={handleSubmit} layout="vertical">
        <Form.Item label="Category" name="category" rules={[{ required: false }]}>
          <Select placeholder="Select category" defaultValue={'Indian_Delegate'} onChange={setCategoryType}>
            <Option value="Indian_Delegate" >Indian Delegate</Option>
            <Option value="Foreign_Delegate">Foreign Delegate</Option>
          </Select>
        </Form.Item>

        <Form.Item label="Salutation" name="salutation" rules={[{ required: true }]}>
          <Select>
            <Option value="Dr.">Dr.</Option>
            <Option value="Mr.">Mr.</Option>
            <Option value="Mrs.">Mrs.</Option>
            <Option value="Ms.">Ms.</Option>
            <Option value="Prof.">Prof.</Option>
          </Select>
        </Form.Item>

        <Form.Item label="First Name" name="firstName" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item label="Middle Name" name="middleName">
          <Input />
        </Form.Item>

        <Form.Item label="Last Name" name="lastName" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Gender" name="gender" rules={[{ required: true }]}>
          <Select>
            <Option value="Male">Male</Option>
            <Option value="Female">Female</Option>
            <Option value="Other">Other</Option>
          </Select>
        </Form.Item>
        {/* <Form.Item
          label="Registration Category"
          name="registrationCategory"
          rules={[{ required: true }]}
        >
          <Select placeholder="Select registration category" disabled={imaVerified}>
            {filteredCategories.map((category) => (
              <Option key={category._id} value={category.regiCategoryName}>
                {category.regiCategoryName}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item label="Membership Number" name="ima" rules={[{ required: true }]}>
          <div style={{ display: "flex", gap: "10px" }}>
            <Input />
            <Button type="primary" onClick={handleVerifyIMA}>
              Verify IMA
            </Button>
          </div>
        </Form.Item> */}

        <Form.Item
          label="Registration Category"
          name="registrationCategory"
          rules={[{ required: true }]}
        >
          <Select
            placeholder="Select registration category"
            disabled={imaVerified}
            onChange={(value) => {
              setSelectedCategory(value);
              form.setFieldsValue({ ima: undefined }); // Reset IMA field if disabled
            }}
          >
            {filteredCategories?.filter(i => i?.regiCategoryName !== "SPEAKER").map((category) => (
              <Option key={category._id} value={category.regiCategoryName}>
                {category.regiCategoryName}
              </Option>
            ))}
          </Select>
        </Form.Item>

        {categoryType === 'Indian_Delegate' && selectedCategory !== "TRADE" && selectedCategory !== "NON MEMBER RADIOLOGIST/RESIDENTS" && (
          <Form.Item label="Membership Number" name="ima" rules={[{ required: true }]}>
            <div style={{ display: "flex", gap: "10px" }}>
              <Input />
              <Button type="primary" style={{ backgroundColor: '#7A2786' }} onClick={handleVerifyIMA}>Verify</Button>
            </div>
          </Form.Item>
        )}
        <Form.Item label="Institution Name" name="institute" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        {categoryType !== 'Indian_Delegate' &&
          <Form.Item label="Passport" name="passportNo" rules={[{ required: true }]}>
            <Input />
          </Form.Item>}
        <Form.Item label="Create Your Password" name="password" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="Designation" name="designation" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item label="Email" name="email" rules={[{ required: true, type: "email" }]}>
          <Input />
        </Form.Item>

        <Form.Item label="Phone Number" name="phoneNumber" rules={[{ required: true }]}>
          <Input maxLength={10} />
        </Form.Item>
        {categoryType !== 'Indian_Delegate' &&
          <Form.Item
            label="Country"
            name="country"
            rules={[{ required: true }]}
          >
            <Select placeholder="Select your country" >
              {countries.map((category) => (
                <Option key={category.name} value={category.value}>
                  {category.name}
                </Option>
              ))}
            </Select>
          </Form.Item>
        }



        <Form.Item label="Address" name="address" rules={[{ required: true }]}>
          <Input />
        </Form.Item> <Form.Item label="City" name="city" rules={[{ required: true }]}>
          <Input />
        </Form.Item> <Form.Item label="State" name="state" rules={[{ required: false }]}>
          <Input />
        </Form.Item>  <Form.Item label="Pincode" name="pincode" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item label="Food Category" name="foodCategory" rules={[{ required: true }]}>
          <Select>
            {foodCategories.map((category, index) => (
              <Option key={index} value={category}>
                {category}
              </Option>
            ))}
          </Select>
        </Form.Item>
        <h3>ACCOMPANYING PERSON</h3>
        <Form.List name="additionalPeople">
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name }) => (
                <div key={key} style={{ marginBottom: 20 }}>
                  <div style={{ marginBottom: 10, display: 'flex', justifyContent: 'flex-end' }}>
                    <Button style={{ color: 'white', backgroundColor: '#d63031' }} onClick={() => remove(name)} type="dashed">
                      X
                    </Button>
                  </div>
                  <Form.Item label="Name" name={[name, "name"]} rules={[{ required: true }]}>
                    <Input />
                  </Form.Item>
                  <Form.Item label="Food Category" name={[name, "foodCategory"]} rules={[{ required: true }]}>
                    <Select>
                      {foodCategories.map((category, idx) => (
                        <Option key={idx} value={category}>
                          {category}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                  <Form.Item label="Gender" name={[name, "gender"]} rules={[{ required: true }]}>
                    <Select>
                      <Option value="Male">Male</Option>
                      <Option value="Female">Female</Option>
                      <Option value="Other">Other</Option>
                    </Select>
                  </Form.Item>
                  {/* <Form.Item label="Registration Category" name={[name, "registrationCategory"]} rules={[{ required: true }]}>
                    <Select>
                      {filteredCategories.map((category) => (
                        <Option key={category._id} value={category.regiCategoryName}>
                          {category.regiCategoryName}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item> */}
                </div>
              ))}
              <div style={{ marginBottom: 10, display: 'flex', justifyContent: 'flex-end' }}>
                <Button style={{ backgroundColor: 'green', color: 'white' }} onClick={() => add()} type="dashed">
                  +
                </Button>
              </div>
            </>
          )}
        </Form.List>
        <Form.Item>
          <Checkbox checked={agreedToTerms} onChange={(e) => setAgreedToTerms(e.target.checked)}>
            I agree to the <a href="https://iria2026.com/terms-and-conditons/" target="_blank" rel="noopener noreferrer">Terms and Conditions</a>
          </Checkbox>
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit" style={{ width: "100%" }}>
            Sign Up
          </Button>
        </Form.Item>
      </Form>

      <p className="footer">Already have an account? <Link to="/">Login</Link></p>

    </div>
  );
};

export { SignUp };
