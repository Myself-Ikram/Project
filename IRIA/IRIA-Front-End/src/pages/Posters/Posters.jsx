// import React, { useState, useEffect } from 'react';
// import { Table, Button, Modal, Form, Input, Select, message, Card, Descriptions, Checkbox } from 'antd';
// import axios from 'axios';
// import { EyeOutlined } from '@ant-design/icons';
// import { ADMIN_URL } from "../../constants/constants";
// import axiosInstance from '../../Services/axiosConfig';

// const { Option } = Select;

// export function Posters() {
//   const user = JSON.parse(sessionStorage.getItem('user'));
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isViewModalOpen, setIsViewModalOpen] = useState(false);
//   const [form] = Form.useForm();
//   const [abstracts, setAbstracts] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [subCategories, setSubCategories] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [selectedSubCategory, setSelectedSubCategory] = useState(null);
//   const [selectedAbstract, setSelectedAbstract] = useState(null);
//   const showModal = () => setIsModalOpen(true);
//   const handleCancel = () => setIsModalOpen(false);
//   const handleViewCancel = () => setIsViewModalOpen(false);
//   const [isPrintedPoster, setIsPrintedPoster] = useState(false);
//   useEffect(() => {


//     fetchCategories();
//     fetchSubCategories();
//     fetchData();
//   }, []);

//   const fetchCategories = async () => {
//     try {
//       const response = await axios.get(`${ADMIN_URL}/categories`);
//       setCategories(response.data);
//     } catch (error) {
//       console.error("Error fetching categories:", error);
//     }
//   };

//   const fetchSubCategories = async () => {
//     try {
//       const response = await axios.get(`${ADMIN_URL}/subcategories`);
//       setSubCategories(response.data);
//     } catch (error) {
//       console.error("Error fetching subcategories:", error);
//     }
//   };

//   const fetchData = async () => {
//     try {
//       const res = await axiosInstance.get(`/poster/submitted-posters/${user?._id}`);
//       if (res.data) {
//         setAbstracts(res.data?.posters);
//       }
//     } catch (err) {
//       console.error(err.message);
//     }
//   };

//   const handleSubmit = async (values) => {
//     try {
//       const payload = {
//         userId: user?._id,
//         title: values.title,
//         description: values.description,
//         category: values.category,
//         subCategory: values.subCategory,
//         oralPresentation: values.oralPresentation,
//         printerPosterDisplay: values.printerPosterDisplay
//       };

//       if (selectedSubCategory === "E. I. Pos. Play: Oral Presentations (5 Minutes) at the Exhibit area") {
//         payload.subCategoryAccepted = values.subCategoryAccepted;
//       } else if (selectedSubCategory === "F. I. Pos. Print: Printed Poster display") {
//         payload.subCategoryType = values.subCategoryType;
//       } else if (selectedSubCategory === "A. I. Pos. sci: scientific Exhibit" || selectedSubCategory === "B. I. Pos. edu: Educational Exhibit") {
//         payload.prizeselected = values.prizeselected;
//       }

//       await axiosInstance.post('/poster/submit-poster', payload);
//       message.success('Poster submitted successfully!');
//       form.resetFields();
//       setSelectedCategory(null);
//       setSelectedSubCategory(null);
//       setIsModalOpen(false);
//       fetchData();

//     } catch (error) {
//       message.error('Failed to submit poster');
//     }
//   };
//   const allowedEmails = [
//     "jaganmreddy@gmail.com",
//     "kunkusud@gmail.com",
//     "yjyotsna@yahoo.com",
//   ];
//   return (
//     <div style={{ padding: 20 }}>
//       <h1>Poster</h1>

//       <>
//         {abstracts?.length < 3 && <Button type="primary" style={{ float: 'right', marginBottom: 20 }} onClick={showModal}>
//           Submit Poster
//         </Button>}

//         <Table
//           dataSource={abstracts}
//           columns={[
//             { title: 'Title', dataIndex: 'title', key: 'title' },
//             { title: 'Category', dataIndex: ['category', 'catName'], key: 'category' },
//             { title: 'Sub-category', dataIndex: ['subCategory', 'subCatName'], key: 'subCategory' },
//             { title: 'Created At', dataIndex: 'createdAt', key: 'createdAt', render: (date) => date?.slice(0, 10) },
//             {
//               title: 'Action',
//               key: 'action',
//               render: (_, record) => (
//                 <Button type="link" icon={<EyeOutlined />} onClick={() => {
//                   setSelectedAbstract(record);
//                   setIsViewModalOpen(true);
//                 }}>
//                 </Button>
//               ),
//             },
//           ]}
//           rowKey="_id"
//         />

//         <Modal title="Submit Poster" open={isModalOpen} onCancel={handleCancel} footer={null}>
//           <Form form={form} layout="vertical" onFinish={handleSubmit}>
//             <Form.Item
//               style={{ marginTop: 20 }}
//               name="category"
//               label="Sub-Category"
//               rules={[{ required: true, message: 'Category is required' }]}
//             >
//               <Select
//                 onChange={(value) => {
//                   setSelectedCategory(value);
//                   form.setFieldsValue({ subCategory: undefined });
//                 }}
//               >
//                 {categories.map((i) => (
//                   <Option key={i._id} value={i._id}>
//                     {i.catName}
//                   </Option>
//                 ))}
//               </Select>
//             </Form.Item>

//             <Form.Item
//               name="subCategory"
//               label="Category"
//               rules={[{ required: true, message: 'Sub-category is required' }]}
//             >
//               <Select
//                 disabled={!selectedCategory}
//                 onChange={(value) => {
//                   const finder = subCategories?.find((i) => i?._id === value)?.subCatName;
//                   setSelectedSubCategory(finder);
//                   form.setFieldsValue({ subCategoryAccepted: undefined, subCategoryType: undefined });
//                 }}
//               >
//                 {subCategories
//                   .filter((sub) => sub.subCatUnder._id === selectedCategory)
//                   .map((i) => (
//                     <Option key={i.subCatName} value={i._id}>
//                       {i.subCatName}
//                     </Option>
//                   ))}
//               </Select>
//             </Form.Item>

//             <Form.Item name="title" label="Title" rules={[{ required: true, message: 'Title is required' }]}>
//               <Input />
//             </Form.Item>

//             <Form.Item
//               name="description"
//               label="Description (250 words)"
//               rules={[
//                 { required: true, message: 'Description is required' },
//                 {
//                   validator: (_, value) => {
//                     if (value) {
//                       const wordCount = value.trim().split(/\s+/).length;
//                       if (wordCount > 250) {
//                         return Promise.reject('Description cannot exceed 250 words');
//                       }
//                     }
//                     return Promise.resolve();
//                   },
//                 },
//               ]}
//             >
//               <Input.TextArea rows={4} />
//             </Form.Item>

//             {(selectedSubCategory === 'A. I. Pos. sci: scientific Exhibit' ||
//               selectedSubCategory === 'B. I. Pos. edu: Educational Exhibit') && (
//                 <Form.Item name="prizeselected" valuePropName="checked">
//                   <Checkbox>Prize Selected</Checkbox>
//                 </Form.Item>
//               )}

//             {selectedSubCategory === 'E. I. Pos. Play: Oral Presentations (5 Minutes) at the Exhibit area' && (
//               <Form.Item name="subCategoryAccepted" label="At Exhibition Area" initialValue="Yes" rules={[{ required: true }]}>
//                 <Select>
//                   <Option value={true}>Yes</Option>
//                   <Option value={false}>No</Option>
//                 </Select>
//               </Form.Item>
//             )}

//             {/* Additional Checkboxes */}
//             <Form.Item name="oralPresentation" valuePropName="checked">
//               <Checkbox>E I. Pos. Play: Oral Presentations (5 minutes) at the Exhibit area</Checkbox>
//             </Form.Item>
//             <Form.Item name="printerPosterDisplay" valuePropName="checked">
//               <Checkbox>F I. Pos. Print: Printed Poster display</Checkbox>
//             </Form.Item>
//             <Form.Item>
//               <Button type="primary" htmlType="submit">
//                 Submit
//               </Button>
//             </Form.Item>
//           </Form>
//         </Modal>

//         {/* View Abstract Modal */}
//         <Modal title="Poster Details" open={isViewModalOpen} onCancel={handleViewCancel} footer={null} width={800}>
//           {selectedAbstract && (
//             <Card style={{ background: '#f9f9f9', padding: 20 }}>
//               <h2>{selectedAbstract.title}</h2>
//               <p style={{ marginBottom: 20 }}>{selectedAbstract.description}</p>
//               <Descriptions bordered column={1} size="middle">
//                 <Descriptions.Item label="Category">{selectedAbstract.category?.catName}</Descriptions.Item>
//                 <Descriptions.Item label="Sub Category">{selectedAbstract.subCategory?.subCatName}</Descriptions.Item>
//                 {selectedAbstract?.subCategory?.subCatName === "E. I. Pos. Play: Oral Presentations (5 Minutes) at the Exhibit area" && <Descriptions.Item label="Accepted">{selectedAbstract?.subCategoryAccepted ? "Yes" : 'No'}</Descriptions.Item>}
//                 {/* {selectedAbstract?.subCategoryType !== "Null" && <Descriptions.Item label="Sub Category Type">{selectedAbstract?.subCategoryType}</Descriptions.Item>} */}
//                 {(selectedSubCategory === "A. I. Pos. sci: scientific Exhibit" || selectedSubCategory === "B. I. Pos. edu: Educational Exhibit") && <Descriptions.Item label="Prize Selected">{selectedAbstract?.prizeselected ? "Yes" : 'No'}</Descriptions.Item>}
//                 <Descriptions.Item label="Created At">{selectedAbstract.createdAt?.slice(0, 10)}</Descriptions.Item>
//                 <Descriptions.Item label="E I. Pos. Play: Oral Presentations (5 minutes) at the Exhibit area">{selectedAbstract?.oralPresentation ? 'Yes' : 'No'}</Descriptions.Item>
//                 <Descriptions.Item label="F I. Pos. Print: Printed Poster display">{selectedAbstract?.printerPosterDisplay ? 'Yes' : 'No'}</Descriptions.Item>

//               </Descriptions>
//             </Card>
//           )}
//         </Modal>
//       </>
//     </div>

//   );
// }


import React, { useState, useEffect } from 'react';
import { Table, Button, Modal, Form, Input, Select, message, Card, Descriptions, Checkbox } from 'antd';
import axios from 'axios';
import { EyeOutlined } from '@ant-design/icons';
import { ADMIN_URL } from "../../constants/constants";
import axiosInstance from '../../Services/axiosConfig';

const { Option } = Select;

const DEADLINE = new Date('2025-09-30T23:59:59');

export function Posters() {
  const user = JSON.parse(sessionStorage.getItem('user'));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [form] = Form.useForm();
  const [abstracts, setAbstracts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [selectedAbstract, setSelectedAbstract] = useState(null);
  const showModal = () => setIsModalOpen(true);
  const handleCancel = () => setIsModalOpen(false);
  const handleViewCancel = () => setIsViewModalOpen(false);
  const [isPrintedPoster, setIsPrintedPoster] = useState(false);

  useEffect(() => {
    fetchCategories();
    fetchSubCategories();
    fetchData();
  }, []);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${ADMIN_URL}/categories`);
      setCategories(response.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const fetchSubCategories = async () => {
    try {
      const response = await axios.get(`${ADMIN_URL}/subcategories`);
      setSubCategories(response.data);
    } catch (error) {
      console.error("Error fetching subcategories:", error);
    }
  };

  const fetchData = async () => {
    try {
      const res = await axiosInstance.get(`/poster/submitted-posters/${user?._id}`);
      if (res.data) {
        setAbstracts(res.data?.posters);
      }
    } catch (err) {
      console.error(err.message);
    }
  };

  const handleSubmit = async (values) => {
    try {
      const payload = {
        userId: user?._id,
        title: values.title,
        description: values.description,
        category: values.category,
        subCategory: values.subCategory,
        oralPresentation: values.oralPresentation,
        printerPosterDisplay: values.printerPosterDisplay
      };

      if (selectedSubCategory === "E. I. Pos. Play: Oral Presentations (5 Minutes) at the Exhibit area") {
        payload.subCategoryAccepted = values.subCategoryAccepted;
      } else if (selectedSubCategory === "F. I. Pos. Print: Printed Poster display") {
        payload.subCategoryType = values.subCategoryType;
      } else if (selectedSubCategory === "A. I. Pos. sci: scientific Exhibit" || selectedSubCategory === "B. I. Pos. edu: Educational Exhibit") {
        payload.prizeselected = values.prizeselected;
      }

      await axiosInstance.post('/poster/submit-poster', payload);
      message.success('Poster submitted successfully!');
      form.resetFields();
      setSelectedCategory(null);
      setSelectedSubCategory(null);
      setIsModalOpen(false);
      fetchData();
    } catch (error) {
      message.error('Failed to submit poster');
    }
  };

  const isDeadlinePassed = new Date() > DEADLINE;

  return (
    <div style={{ padding: 20 }}>
      <h1>Poster</h1>

      <>
        {isDeadlinePassed ? (
          <div style={{ float: 'right', marginBottom: 20, color: 'red', fontWeight: 'bold' }}>
            Poster submission closed on {DEADLINE.toLocaleDateString()}
          </div>
        ) : (
          abstracts?.length < 3 && <Button type="primary" style={{ float: 'right', marginBottom: 20 }} onClick={showModal}>
            Submit Poster
          </Button>
        )}

        <Table
          dataSource={abstracts}
          columns={[
            { title: 'Title', dataIndex: 'title', key: 'title' },
            { title: 'Category', dataIndex: ['category', 'catName'], key: 'category' },
            { title: 'Sub-category', dataIndex: ['subCategory', 'subCatName'], key: 'subCategory' },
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
          ]}
          rowKey="_id"
        />

        <Modal title="Submit Poster" open={isModalOpen} onCancel={handleCancel} footer={null}>
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              style={{ marginTop: 20 }}
              name="category"
              label="Sub-Category"
              rules={[{ required: true, message: 'Category is required' }]}
            >
              <Select
                onChange={(value) => {
                  setSelectedCategory(value);
                  form.setFieldsValue({ subCategory: undefined });
                }}
              >
                {categories.map((i) => (
                  <Option key={i._id} value={i._id}>
                    {i.catName}
                  </Option>
                ))}
              </Select>
            </Form.Item>

            <Form.Item
              name="subCategory"
              label="Category"
              rules={[{ required: true, message: 'Sub-category is required' }]}
            >
              <Select
                disabled={!selectedCategory}
                onChange={(value) => {
                  const finder = subCategories?.find((i) => i?._id === value)?.subCatName;
                  setSelectedSubCategory(finder);
                  form.setFieldsValue({ subCategoryAccepted: undefined, subCategoryType: undefined });
                }}
              >
                {subCategories
                  .filter((sub) => sub.subCatUnder._id === selectedCategory)
                  .map((i) => (
                    <Option key={i.subCatName} value={i._id}>
                      {i.subCatName}
                    </Option>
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
                { required: true, message: 'Description is required' },
                {
                  validator: (_, value) => {
                    if (value) {
                      const wordCount = value.trim().split(/\s+/).length;
                      if (wordCount > 250) {
                        return Promise.reject('Description cannot exceed 250 words');
                      }
                    }
                    return Promise.resolve();
                  },
                },
              ]}
            >
              <Input.TextArea rows={4} />
            </Form.Item>

            {(selectedSubCategory === 'A. I. Pos. sci: scientific Exhibit' ||
              selectedSubCategory === 'B. I. Pos. edu: Educational Exhibit') && (
                <Form.Item name="prizeselected" valuePropName="checked">
                  <Checkbox>Prize Selected</Checkbox>
                </Form.Item>
              )}

            {selectedSubCategory === 'E. I. Pos. Play: Oral Presentations (5 Minutes) at the Exhibit area' && (
              <Form.Item name="subCategoryAccepted" label="At Exhibition Area" initialValue="Yes" rules={[{ required: true }]}>
                <Select>
                  <Option value={true}>Yes</Option>
                  <Option value={false}>No</Option>
                </Select>
              </Form.Item>
            )}

            {/* Additional Checkboxes */}
            <Form.Item name="oralPresentation" valuePropName="checked">
              <Checkbox>E I. Pos. Play: Oral Presentations (5 minutes) at the Exhibit area</Checkbox>
            </Form.Item>
            <Form.Item name="printerPosterDisplay" valuePropName="checked">
              <Checkbox>F I. Pos. Print: Printed Poster display</Checkbox>
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit">
                Submit
              </Button>
            </Form.Item>
          </Form>
        </Modal>

        {/* View Abstract Modal */}
        <Modal title="Poster Details" open={isViewModalOpen} onCancel={handleViewCancel} footer={null} width={800}>
          {selectedAbstract && (
            <Card style={{ background: '#f9f9f9', padding: 20 }}>
              <h2>{selectedAbstract.title}</h2>
              <p style={{ marginBottom: 20 }}>{selectedAbstract.description}</p>
              <Descriptions bordered column={1} size="middle">
                <Descriptions.Item label="Category">{selectedAbstract.category?.catName}</Descriptions.Item>
                <Descriptions.Item label="Sub Category">{selectedAbstract.subCategory?.subCatName}</Descriptions.Item>
                {selectedAbstract?.subCategory?.subCatName === "E. I. Pos. Play: Oral Presentations (5 Minutes) at the Exhibit area" && <Descriptions.Item label="Accepted">{selectedAbstract?.subCategoryAccepted ? "Yes" : 'No'}</Descriptions.Item>}
                {/* {selectedAbstract?.subCategoryType !== "Null" && <Descriptions.Item label="Sub Category Type">{selectedAbstract?.subCategoryType}</Descriptions.Item>} */}
                {(selectedSubCategory === "A. I. Pos. sci: scientific Exhibit" || selectedSubCategory === "B. I. Pos. edu: Educational Exhibit") && <Descriptions.Item label="Prize Selected">{selectedAbstract?.prizeselected ? "Yes" : 'No'}</Descriptions.Item>}
                <Descriptions.Item label="Created At">{selectedAbstract.createdAt?.slice(0, 10)}</Descriptions.Item>
                <Descriptions.Item label="E I. Pos. Play: Oral Presentations (5 minutes) at the Exhibit area">{selectedAbstract?.oralPresentation ? 'Yes' : 'No'}</Descriptions.Item>
                <Descriptions.Item label="F I. Pos. Print: Printed Poster display">{selectedAbstract?.printerPosterDisplay ? 'Yes' : 'No'}</Descriptions.Item>
              </Descriptions>
            </Card>
          )}
        </Modal>
      </>
    </div>
  );
}
