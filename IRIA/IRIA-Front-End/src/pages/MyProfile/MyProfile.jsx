import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Descriptions, Spin, Button, Avatar, Typography, Form, Input, Select, message, Table, Modal, Popconfirm, Upload } from 'antd';
import { UserOutlined, MailOutlined, PhoneOutlined, HomeOutlined, DeleteOutlined, UploadOutlined } from '@ant-design/icons';
import axiosInstance from '../../Services/axiosConfig';
import axios from 'axios';

const { Title, Text } = Typography;
const { Option } = Select;

const foodCategories = ["Vegetarian", "Non-Vegetarian", "Jain_food"];

const MyProfile = () => {
  const [details, setDetails] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [editmodalVisible, seteditmodalVisible] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));
  const [profilePicFile, setProfilePicFile] = useState(null);
  const [previewPic, setPreviewPic] = useState(null);

  if (!user) {
    navigate('/');
  }

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await axiosInstance.get(`/user/me/${user?._id}`);
      setDetails(res.data?.user);
    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  };

  const handleAddPerson = async (values) => {
    try {
      const additionalPeople = values?.additionalPeople?.map((i) => ({
        ...i,
        registrationCategory:
          details?.registrationCategory?.regiCategoryName === "TRADE"
            ? "ACCOMPANYING TRADE PERSON"
            : "ACCOMPANYING PERSON",
      }))
      await axiosInstance.put('/user/me/update-additional-people', {
        id: details?._id,
        additionalPeople,
      });
      message.success("Members added successfully!");
      fetchUserAndUpdate();
      form.resetFields(); // Reset the form after submission
    } catch (error) {
      console.error("Error adding members:", error);
      message.error("Failed to add members.");
    }
  };

  const fetchUserAndUpdate = async () => {
    try {
      const res = await axiosInstance.get(`/user/me/${user?._id}`);
      const newUser = res.data?.user
      const {
        _id,
        salutation,
        firstName,
        lastName,
        email,
        phoneNumber,
        additionalPeople,
        paymentStatus
      } = newUser
      sessionStorage.setItem("user", JSON.stringify({
        _id,
        salutation,
        firstName,
        lastName,
        email,
        phoneNumber,
        additionalPeople,
        paymentStatus
      }))
      const timer = setTimeout(() => {
        navigate("/user/pay");
      }, 1000);
      return () => clearTimeout(timer);
    } catch (error) {
      console.error("Error fetching transaction details:", error);
    }
  };


  const openPdf = (label) => {
    const pdfUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"; // Replace with actual API URL
    window.open(pdfUrl, '_blank');
  };
  const downloadPdf = (label) => {
    const pdfUrl = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf"; // Replace with actual API URL

    const link = document.createElement('a');
    link.href = pdfUrl;
    link.setAttribute('download', `${label}.pdf`); // Sets the filename dynamically
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const handleDelete = async (record) => {
    if (record.paymentStatus !== "pending") {
      message.warning("Payment has already been done. You can't delete this user.");
      return;
    }
    try {
      await axiosInstance.delete("/user/delete-additional-people", {
        data: {
          id: user?._id,  // Assuming this is the correct ID
          userIdToDelete: record.userId,
        },
      });
      fetchUser()
      console.log("Deleted successfully");
      message.success("Deleted successfully!");

      // Refresh or update the table data here if needed
    } catch (error) {
      message.error("Try Again!");

      console.error("Error deleting:", error);
    }
  };
  const handleEditProfile = () => {
    form.setFieldsValue({
      ...details,
      facebookLink: details?.facebookLink || "",
      instagramLink: details?.instagramLink || "",
      linkedinLink: details?.linkedinLink || "",
    });
    setPreviewPic(details?.profilePic ? `https://api.iria2026.com/${details.profilePic}` : null);
    setProfilePicFile(null);
    seteditmodalVisible(true);
  };

  const handleProfilePicChange = (info) => {
    console.log(info);

    if (info.file.status === 'removed') {
      setProfilePicFile(null);
      setPreviewPic(null);
      return;
    }
    const file = info.fileList?.[0].originFileObj;
    if (file && file instanceof Blob) {
      setProfilePicFile(file);
      setPreviewPic(URL.createObjectURL(file));
    }
  };

  const handleEditSubmit = async () => {
    try {
      const values = await form.validateFields();
      const formData = new FormData();
      Object.entries(values).forEach(([key, value]) => {
        if (key === 'additionalPeople') {
          return
        }
        if (value !== undefined && value !== null) {
          formData.append(key, value);
        }
      });
      if (profilePicFile) {
        formData.append('profilePic', profilePicFile);
      }
      await axios.put(`https://api.iria2026.com/api/admin/iria/user/edit/${details._id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      message.success("Profile updated successfully!");
      fetchUser();
      seteditmodalVisible(false);
    } catch (error) {
      console.error("Error updating profile:", error);
      message.error("Failed to update profile.");
    }
  };

  if (!details) {
    return <Spin size="large" style={{ display: "block", margin: "50px auto" }} />;
  }
  const columns = [
    { title: 'Name', dataIndex: 'name', key: 'name' },
    { title: 'Food Category', dataIndex: 'foodCategory', key: 'foodCategory' },
    { title: 'Gender', dataIndex: 'gender', key: 'gender' },
    { title: 'Category', dataIndex: ['registrationCategory', 'regiCategoryName'], key: 'category' },
    { title: 'Status', dataIndex: 'paymentStatus', key: 'paymentStatus' },
    { title: 'Reg No', dataIndex: 'userId', key: 'userId' },
    { title: 'Price', dataIndex: ['registrationCategory', 'price'], key: 'price', render: price => `${details?.category === "Foreign_Delegate" ? '$' : '₹'} ${price}` },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Popconfirm
          title="Are you sure to delete this entry?"
          onConfirm={() => handleDelete(record)}
          okText="Yes"
          cancelText="No"
        >
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Popconfirm>
      ),
    },
  ];
  const paymentColumns = [
    { title: 'Order ID', dataIndex: 'orderId', key: 'orderId' },
    { title: 'Amount', dataIndex: 'amount', key: 'amount', render: amount => `₹${amount}` },
    { title: 'Status', dataIndex: 'status', key: 'status' },
    { title: 'Transaction Type', dataIndex: 'trasactionType', key: 'trasactionType' },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button type="primary" onClick={() => handleViewDetails(record)}>View</Button>
      ),
    },
  ];

  const handleViewDetails = (payment) => {
    setSelectedPayment(payment);
    setModalVisible(true);
  };
  const documentColumns = (docType) => [
    {
      title: 'Document',
      dataIndex: 'file',
      key: 'file',
      render: (_, record, index) => `Document ${index + 1}`,
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Button
          type="primary"
          onClick={() => window.open(`https://api.iria2026.com${record.file.slice(1)}`, '_blank')}
        >
          Download
        </Button>
      ),
    },
  ];
  console.log(details?.profilePic);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', }}>

      {/* Profile Card */}
      <Card style={{ textAlign: 'center', borderRadius: 15, boxShadow: '0 4px 10px rgba(0,0,0,0.1)', marginBottom: 20 }}>
        {details.profilePic ? (
          <Avatar size={100} src={`https://api.iria2026.com/${details.profilePic}`} style={{ marginBottom: 10 }} />
        ) : (
          <Avatar size={100} icon={<UserOutlined />} style={{ backgroundColor: '#87d068', marginBottom: 10 }} />
        )}
        <Title level={3}>{details.salutation} {details.firstName} {details?.middleName} {details.lastName}</Title>
        <Text type="secondary">{details.designation} at {details.institute}</Text>
        <div style={{ marginTop: 10 }}>
          <MailOutlined style={{ marginRight: 8 }} />
          {details.email}
        </div>
        <div>
          <PhoneOutlined style={{ marginRight: 8 }} />
          {details.phoneNumber}
        </div>
        <div>
          <HomeOutlined style={{ marginRight: 8 }} />
          {details.city}, {details.state}, {details.country}
        </div>
        <Button type="primary" onClick={handleEditProfile} style={{ marginTop: 20 }}>Edit Profile</Button>

      </Card>

      {/* Registration Details */}
      <Card title="Registration Details" bordered style={{ marginBottom: 20, borderRadius: 10 }}>
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Registration Number">{details?.userId}</Descriptions.Item>
          <Descriptions.Item label="Category">{details.registrationCategory?.regiCategoryName}</Descriptions.Item>
          <Descriptions.Item label="Category Type">{details.registrationCategory?.regiCategoryType}</Descriptions.Item>
          <Descriptions.Item label="Price"> {details?.category === "Foreign_Delegate" ? "$ " : '₹ '}{details.registrationCategory?.price}</Descriptions.Item>
          <Descriptions.Item label="Payment Status"><p style={{ color: details?.paymentStatus === "paid" ? 'green' : 'red', marginBottom: 0, fontWeight: 'bold' }}>{details.paymentStatus?.toUpperCase()}</p></Descriptions.Item>

        </Descriptions>
      </Card>

      {/* Additional Members Table */}
      <Card title="ADD ACCOMPANYING PERSON" bordered style={{ marginBottom: 20, borderRadius: 10 }}>
        <Table dataSource={details?.additionalPeople} columns={columns} rowKey="_id" pagination={false} />
        <Form form={form} onFinish={handleAddPerson} layout="vertical" style={{ marginTop: 10 }}>
          <Form.List name="additionalPeople">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name }) => {
                  console.log(fields)
                  return (<div key={key} style={{ marginBottom: 20, padding: 15, border: '1px solid #ddd', borderRadius: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                      <Text strong>Member {name + 1}</Text>
                      <Button style={{ color: 'white', backgroundColor: '#d63031' }} onClick={() => remove(name)} type="dashed">
                        X
                      </Button>
                    </div>
                    <Form.Item label="Name" name={[name, "name"]} rules={[{ required: true, message: "Name is required" }]}>
                      <Input placeholder="Enter Name" />
                    </Form.Item>

                    <Form.Item label="Food Category" name={[name, "foodCategory"]} rules={[{ required: true, message: "Select a food category" }]}>
                      <Select placeholder="Select Food Category">
                        {foodCategories.map((category, idx) => (
                          <Option key={idx} value={category}>{category}</Option>
                        ))}
                      </Select>
                    </Form.Item>

                    <Form.Item label="Gender" name={[name, "gender"]} rules={[{ required: true, message: "Select gender" }]}>
                      <Select placeholder="Select Gender">
                        <Option value="Male">Male</Option>
                        <Option value="Female">Female</Option>
                        <Option value="Other">Other</Option>
                      </Select>
                    </Form.Item>
                  </div>)
                }
                )}

                {/* Add Member Button */}
                <div style={{ textAlign: 'right', marginBottom: 10 }}>
                  <Button style={{ backgroundColor: 'green', color: 'white' }} onClick={() => add()} type="dashed">
                    + Add
                  </Button>
                </div>

                {/* Submit Button (Only Visible if at least one member is added) */}
                {fields.length > 0 && (
                  <Button type="primary" htmlType="submit" style={{ width: '100%', marginTop: 10 }}>
                    Submit
                  </Button>
                )}
              </>
            )}
          </Form.List>
        </Form>
      </Card>

      <div style={{ padding: 30, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>




        {/* <Card title="Documents" style={{ width: '100%', marginBottom: 20, }}>
          {['Receipt', 'Delegation', 'Payment Details', 'Tax Invoice'].map((label, index) => (
            <div key={index} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <Text strong>{label}</Text>
              <Button type="primary" onClick={() => downloadPdf(label)}>Download</Button>
            </div>
          ))}
        </Card> */}
        {/*  */}
        <Card title="Payment Details" style={{ width: '100%' }}>
          <Table dataSource={details.paymentHistory} columns={paymentColumns} rowKey="_id" pagination={false} />
        </Card>
        <div style={{ width: '100%' }}>
          <Card title="Tax Invoices" style={{ width: '100%' }}>
            <Table dataSource={details?.documents?.taxInvoice?.map(file => ({ file }))} columns={documentColumns('taxInvoice')} rowKey="file" pagination={false} />
          </Card>
          <Card title="Payment Receipts" style={{ width: '100%' }}>
            <Table dataSource={details?.documents?.paymentReceipt?.map(file => ({ file }))} columns={documentColumns('paymentReceipt')} rowKey="file" pagination={false} />
          </Card>
          <Card title="Confirmation Letters" style={{ width: '100%' }}>
            <Table dataSource={details?.documents?.confirmation?.map(file => ({ file }))} columns={documentColumns('confirmation')} rowKey="file" pagination={false} />
          </Card>
          <Card title="Delegation Letters" style={{ width: '100%' }}>
            <Table dataSource={details?.documents?.delegation?.map(file => ({ file }))} columns={documentColumns('delegation')} rowKey="file" pagination={false} />
          </Card>
        </div>
        <Modal
          title="Payment Details"
          visible={modalVisible}
          onCancel={() => setModalVisible(false)}
          footer={null}
        >
          {selectedPayment && (
            <Descriptions column={1} bordered>
              <Descriptions.Item label="Order ID">{selectedPayment.orderId}</Descriptions.Item>
              <Descriptions.Item label="First Name">{selectedPayment.firstName}</Descriptions.Item>
              <Descriptions.Item label="Last Name">{selectedPayment.lastName}</Descriptions.Item>
              <Descriptions.Item label="Email">{selectedPayment.email}</Descriptions.Item>
              <Descriptions.Item label="Phone Number">{selectedPayment.phoneNumber}</Descriptions.Item>
              <Descriptions.Item label="Amount">₹{selectedPayment.amount}</Descriptions.Item>
              <Descriptions.Item label="Points Added">{selectedPayment.pointsAdded}</Descriptions.Item>
              <Descriptions.Item label="Status">{selectedPayment.status}</Descriptions.Item>
              <Descriptions.Item label="Transaction Type">{selectedPayment.trasactionType}</Descriptions.Item>
              <Descriptions.Item label="Transaction ID">{selectedPayment.transactionId}</Descriptions.Item>
              <Descriptions.Item label="Date">{new Date(selectedPayment.date).toLocaleString()}</Descriptions.Item>
            </Descriptions>
          )}
        </Modal>
      </div>
      <Modal
        title="Edit Profile"
        visible={editmodalVisible}
        onCancel={() => seteditmodalVisible(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleEditSubmit}>
          {/* Profile Pic Upload */}
          <Form.Item label="Profile Picture" name="profilePic">
            <Upload
              listType="picture"
              maxCount={1}
              beforeUpload={() => false}
              onChange={handleProfilePicChange}
              showUploadList={false}
            >
              <Button icon={<UploadOutlined />}>Upload</Button>
            </Upload>
            {previewPic && (
              <div style={{ marginTop: 10 }}>
                <Avatar src={previewPic} size={64} />
              </div>
            )}
          </Form.Item>
          <Form.Item label="First Name" name="firstName" rules={[{ required: true, message: 'First Name is required' }]}>
            <Input placeholder="Enter First Name" />
          </Form.Item>
          <Form.Item label="Middle Name" name="middleName">
            <Input placeholder="Enter Middle Name" />
          </Form.Item>
          <Form.Item label="Last Name" name="lastName" rules={[{ required: true, message: 'Last Name is required' }]}>
            <Input placeholder="Enter Last Name" />
          </Form.Item>
          <Form.Item label="Gender" name="gender" rules={[{ required: true, message: 'Select gender' }]}>
            <Select placeholder="Select Gender">
              <Option value="Male">Male</Option>
              <Option value="Female">Female</Option>
              <Option value="Other">Other</Option>
            </Select>
          </Form.Item>
          <Form.Item label="Designation" name="designation">
            <Input placeholder="Enter Designation" />
          </Form.Item>
          <Form.Item label="Pincode" name="pincode" rules={[{ required: true, message: 'Pincode is required' }]}>
            <Input placeholder="Enter Pincode" />
          </Form.Item>
          <Form.Item label="Food Category" name="foodCategory" rules={[{ required: true, message: 'Select a food category' }]}>
            <Select placeholder="Select Food Category">
              {foodCategories.map((category, idx) => (
                <Option key={idx} value={category}>{category}</Option>
              ))}
            </Select>
          </Form.Item>
          {/* Social Links */}
          <Form.Item label="Facebook Link" name="facebookLink">
            <Input placeholder="Enter Facebook Profile Link" />
          </Form.Item>
          <Form.Item label="Instagram Link" name="instagramLink">
            <Input placeholder="Enter Instagram Profile Link" />
          </Form.Item>
          <Form.Item label="LinkedIn Link" name="linkedinLink">
            <Input placeholder="Enter LinkedIn Profile Link" />
          </Form.Item>
          <Button type="primary" htmlType="submit" style={{ width: '100%', marginTop: 10 }}>Save Changes</Button>
        </Form>
      </Modal>
    </div>
  );
};

export { MyProfile };

