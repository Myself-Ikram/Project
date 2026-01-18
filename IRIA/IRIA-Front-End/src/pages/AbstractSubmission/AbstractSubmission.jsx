// import React, { useState, useEffect } from 'react';
// import { Table, Button, Modal, Form, Input, Select, Checkbox, message, Card, Descriptions } from 'antd';
// import { EyeOutlined } from '@ant-design/icons';
// import axios from 'axios';
// import { ADMIN_URL } from "../../constants/constants";
// import axiosInstance from '../../Services/axiosConfig';

// const { Option } = Select;


// const allowedEmails = [
//   "jaganmreddy@gmail.com",
//   "kishorelt@yahoo.co.in",
//   "kunkusud@gmail.com",
//   'sp@gmail.com'

// ];

// // Limit for All = 3 and SPEAKER = 6
// const ABSTRACT_LENGTH = sessionStorage.getItem('cat') === "SPEAKER" ? 6 : 3;
// export function AbstractSubmission() {
//   const user = JSON.parse(sessionStorage.getItem('user'));
//   const isSpeaker = sessionStorage.getItem('cat') === "SPEAKER"
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isViewModalOpen, setIsViewModalOpen] = useState(false);
//   const [form] = Form.useForm();
//   const [abstracts, setAbstracts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [selectedAbstract, setSelectedAbstract] = useState(null);

//   const showModal = () => setIsModalOpen(true);
//   const handleCancel = () => setIsModalOpen(false);
//   const handleViewCancel = () => setIsViewModalOpen(false);

//   const fetchData = async () => {
//     try {
//       const res = await axiosInstance.get(`/paper-abstract${isSpeaker ? '/speaker' : ''}/get/${user?._id}`);
//       if (res.data) setAbstracts(res.data);
//     } catch (err) {
//       console.log(err?.message);
//     }
//   };

//   const handleSubmit = async (values) => {
//     try {
//       const payload = {
//         userId: user?._id,
//         title: values.title,
//         description: values.description,
//         category: values.category,
//         readyToPoster: values.poster || false,
//         readyToCompPaper: values.competitivePaper || false,
//       };

//       await axiosInstance.post(`/paper-abstract${isSpeaker ? '/speaker' : ""}/submit`, payload);
//       message.success('Abstract submitted successfully!');
//       form.resetFields();
//       fetchData();
//       setIsModalOpen(false);
//     } catch (error) {
//       message.error('Failed to submit abstract');
//     }
//   };

//   const fetchCategories = async () => {
//     try {
//       const response = await axios.get(`${ADMIN_URL}/categories`);
//       setCategories(response.data);
//     } catch (error) {
//       console.error("Error fetching categories:", error);
//     }
//   };

//   useEffect(() => {
//     fetchCategories();
//     fetchData();
//   }, []);

//   return (
//     <div style={{ padding: 20 }}>
//       <h1>{isSpeaker ? 'Abstract' : "Paper"}</h1>
//       <>
//         {abstracts?.length < ABSTRACT_LENGTH && <Button type="primary" style={{ float: 'right', marginBottom: 20 }} onClick={showModal}>
//           Submit {isSpeaker ? 'Abstract' : "Paper"}
//         </Button>}

//         <Table dataSource={abstracts} columns={[
//           { title: 'Title', dataIndex: 'title', key: 'title' },
//           { title: 'Category', dataIndex: ['category', 'catName'], key: 'category' },
//           { title: 'Status', dataIndex: 'status', key: 'status' },
//           { title: 'Created At', dataIndex: 'createdAt', key: 'createdAt', render: (date) => date?.slice(0, 10) },
//           {
//             title: 'Action',
//             key: 'action',
//             render: (_, record) => (
//               <Button type="link" icon={<EyeOutlined />} onClick={() => {
//                 setSelectedAbstract(record);
//                 setIsViewModalOpen(true);
//               }}>
//               </Button>
//             ),
//           },
//         ]} rowKey="_id" />

//         {/* Submit Abstract Modal */}
//         <Modal title="Submit Paper" open={isModalOpen} onCancel={handleCancel} footer={null}>
//           <Form form={form} layout="vertical" onFinish={handleSubmit}>
//             <Form.Item style={{ marginTop: 30 }} name="category" label="Sub-Category" rules={[{ required: true, message: 'Category is required' }]}>
//               <Select>
//                 {categories.map((i) => (
//                   <Option key={i._id} value={i._id}>{i.catName}</Option>
//                 ))}
//               </Select>
//             </Form.Item>
//             <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Title is required' }]}>
//               <Input />
//             </Form.Item>
//             <Form.Item
//               name="description"
//               label="Description (250 words)"
//               rules={[
//                 { required: true, message: "Description is required" },
//                 {
//                   validator: (_, value) => {
//                     if (value) {
//                       const wordCount = value.trim().split(/\s+/).length;
//                       if (wordCount > 250) {
//                         return Promise.reject("Description cannot exceed 250 words");
//                       }
//                     }
//                     return Promise.resolve();
//                   },
//                 },
//               ]}
//             >
//               <Input.TextArea rows={4} />
//             </Form.Item>

//             <Form.Item name="poster" valuePropName="checked">
//               <Checkbox>Interested for Poster?</Checkbox>
//             </Form.Item>
//             <Form.Item name="competitivePaper" valuePropName="checked">
//               <Checkbox>Interested for Competitive Paper</Checkbox>
//             </Form.Item>
//             <Form.Item>
//               <Button type="primary" htmlType="submit">Submit</Button>
//             </Form.Item>
//           </Form>
//         </Modal>

//         {/* View Abstract Modal */}
//         <Modal title="Abstract Details" open={isViewModalOpen} onCancel={handleViewCancel} footer={null} width={600}>
//           {selectedAbstract && (
//             <Card style={{ background: '#f9f9f9', padding: 20 }}>
//               <h2>{selectedAbstract.title}</h2>
//               <p style={{ marginBottom: 20 }}>{selectedAbstract.description}</p>
//               <Descriptions bordered column={1} size="middle">
//                 <Descriptions.Item label="Category">{selectedAbstract.category?.catName}</Descriptions.Item>
//                 <Descriptions.Item label="Poster">{selectedAbstract.readyToPoster ? 'Yes' : 'No'}</Descriptions.Item>
//                 <Descriptions.Item label="Competitive Paper">{selectedAbstract.readyToCompPaper ? 'Yes' : 'No'}</Descriptions.Item>
//                 <Descriptions.Item label="Status">{selectedAbstract.status}</Descriptions.Item>
//                 <Descriptions.Item label="Created At">{selectedAbstract.createdAt?.slice(0, 10)}</Descriptions.Item>
//               </Descriptions>
//             </Card>
//           )}
//         </Modal>
//       </>

//     </div>
//   );
// }

import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Select, Checkbox, message, Card, Descriptions } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import axios from 'axios';
import { ADMIN_URL } from "../../constants/constants";
import axiosInstance from '../../Services/axiosConfig';

const { Option } = Select;

const allowedEmails = [
  "jaganmreddy@gmail.com",
  "kishorelt@yahoo.co.in",
  "kunkusud@gmail.com",
  'sp@gmail.com'
];

// Limit for All = 3 and SPEAKER = 6
const ABSTRACT_LENGTH = sessionStorage.getItem('cat') === "SPEAKER" ? 6 : 3;
const DEADLINE = new Date('2025-09-30T23:59:59');

export function AbstractSubmission() {
  const user = JSON.parse(sessionStorage.getItem('user'));
  const isSpeaker = sessionStorage.getItem('cat') === "SPEAKER";
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [abstracts, setAbstracts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedAbstract, setSelectedAbstract] = useState(null);

  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);
  const handleViewCancel = () => setIsViewModalOpen(false);

  const fetchData = async () => {
    try {
      const res = await axiosInstance.get(`/paper-abstract${isSpeaker ? '/speaker' : ''}/get/${user?._id}`);
      if (res.data) setAbstracts(res.data);
    } catch (err) {
      console.log(err?.message);
    }
  };

  const handleSubmit = async (values) => {
    try {
      const payload = {
        userId: user?._id,
        title: values.title,
        description: values.description,
        category: values.category,
        readyToPoster: values.poster || false,
        readyToCompPaper: values.competitivePaper || false,
      };

      await axiosInstance.post(`/paper-abstract${isSpeaker ? '/speaker' : ""}/submit`, payload);
      message.success('Abstract submitted successfully!');
      form.resetFields();
      fetchData();
      setIsModalOpen(false);
    } catch (error) {
      message.error('Failed to submit abstract');
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${ADMIN_URL}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
    fetchData();
  }, []);

  const isDeadlinePassed = new Date() > DEADLINE;

  return (
    <div style={{ padding: 20 }}>
      <h1>{isSpeaker ? 'Abstract' : "Paper"}</h1>
      <>
        {isDeadlinePassed ? (
          <div style={{ float: 'right', marginBottom: 20, color: 'red', fontWeight: 'bold' }}>
            Abstract submission closed on {DEADLINE.toLocaleDateString()}
          </div>
        ) : (
          abstracts?.length < ABSTRACT_LENGTH && <Button type="primary" style={{ float: 'right', marginBottom: 20 }} onClick={showModal}>
            Submit {isSpeaker ? 'Abstract' : "Paper"}
          </Button>
        )}

        <Table dataSource={abstracts} columns={[
          { title: 'Title', dataIndex: 'title', key: 'title' },
          { title: 'Category', dataIndex: ['category', 'catName'], key: 'category' },
          { title: 'Status', dataIndex: 'status', key: 'status' },
          { title: 'Created At', dataIndex: 'createdAt', key: 'createdAt', render: (date) => date?.slice(0, 10) },
          {
            title: 'Action',
            key: 'action',
            render: (_, record) => (
              <Button type="link" icon={<EyeOutlined />} onClick={() => {
                setSelectedAbstract(record);
                setIsViewModalOpen(true);
              }}>
              </Button>
            ),
          },
        ]} rowKey="_id" />

        {/* Submit Abstract Modal */}
        <Modal title="Submit Paper" open={isModalOpen} onCancel={handleCancel} footer={null}>
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item style={{ marginTop: 30 }} name="category" label="Sub-Category" rules={[{ required: true, message: 'Category is required' }]}>
              <Select>
                {categories.map((i) => (
                  <Option key={i._id} value={i._id}>{i.catName}</Option>
                ))}
              </Select>
            </Form.Item>
            <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Title is required' }]}>
              <Input />
            </Form.Item>
            <Form.Item
              name="description"
              label="Description (250 words)"
              rules={[
                { required: true, message: "Description is required" },
                {
                  validator: (_, value) => {
                    if (value) {
                      const wordCount = value.trim().split(/\s+/).length;
                      if (wordCount > 250) {
                        return Promise.reject("Description cannot exceed 250 words");
                      }
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input.TextArea rows={4} />
            </Form.Item>

            <Form.Item name="poster" valuePropName="checked">
              <Checkbox>Interested for Poster?</Checkbox>
            </Form.Item>
            <Form.Item name="competitivePaper" valuePropName="checked">
              <Checkbox>Interested for Competitive Paper</Checkbox>
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">Submit</Button>
            </Form.Item>
          </Form>
        </Modal>

        {/* View Abstract Modal */}
        <Modal title="Abstract Details" open={isViewModalOpen} onCancel={handleViewCancel} footer={null} width={600}>
          {selectedAbstract && (
            <Card style={{ background: '#f9f9f9', padding: 20 }}>
              <h2>{selectedAbstract.title}</h2>
              <p style={{ marginBottom: 20 }}>{selectedAbstract.description}</p>
              <Descriptions bordered column={1} size="middle">
                <Descriptions.Item label="Category">{selectedAbstract.category?.catName}</Descriptions.Item>
                <Descriptions.Item label="Poster">{selectedAbstract.readyToPoster ? 'Yes' : 'No'}</Descriptions.Item>
                <Descriptions.Item label="Competitive Paper">{selectedAbstract.readyToCompPaper ? 'Yes' : 'No'}</Descriptions.Item>
                <Descriptions.Item label="Status">{selectedAbstract.status}</Descriptions.Item>
                <Descriptions.Item label="Created At">{selectedAbstract.createdAt?.slice(0, 10)}</Descriptions.Item>
              </Descriptions>
            </Card>
          )}
        </Modal>
      </>
    </div>
  );
}
