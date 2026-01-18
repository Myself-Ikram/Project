import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Card } from 'antd';
import { UserOutlined, ProfileOutlined, FileTextOutlined, MailOutlined, PlusOutlined } from '@ant-design/icons';
import '../../styles/Dashboard.css';
import { Presentation } from '../Presentation';
import axiosInstance from '../../Services/axiosConfig';

export function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(sessionStorage.getItem("user"))
  const [details, setDetails] = useState(null);

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await axiosInstance.get(`/user/me/${user?._id}`);
      sessionStorage.setItem("profilePic", res?.data?.user?.profilePic);
      setDetails(res.data?.user);
    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  };
  // useEffect(() => {
  //   if (user) {
  //     if (user?.paymentStatus !== "paid") {
  //       navigate('/user/pay')
  //     }
  //   }
  // }, [])
  useEffect(() => {
    if (user) {
      const allPaid = user.paymentStatus === "paid" &&
        user.additionalPeople?.every(person => person.paymentStatus === "paid");
      if (!allPaid) {
        navigate('/user/pay');
      }
    }
  }, [user, navigate]);
  const menuItems = [
    { title: 'My Profile', icon: <UserOutlined className="dashboard-icon" />, link: '/user/myprofile' },
    // { title: 'Abstract Submission', icon: <FileTextOutlined className="dashboard-icon" />, link: '/user/abstractsubmission' },
    { title: 'Contact Us', icon: <MailOutlined className="dashboard-icon" />, link: '/user/contactus' },
    { title: 'Add Member', icon: <PlusOutlined className="dashboard-icon" />, link: '/user/myprofile' },
  ];

  return (
    <div className="dashboard-container">
      {details?.userId && (
        <div style={{ position: 'absolute', top: 25, right: 20, fontSize: 18, fontWeight: 'bold' }}>
          REGISTRATION ID: <span style={{ fontSize: 20, color: '#1890ff' }}>{details?.userId}</span>
        </div>
      )}
      {menuItems.map((item, index) => (
        <Link to={item.link} key={index} style={{ textDecoration: 'none' }}>
          <Card hoverable className="dashboard-card">
            <div className="dashboard-icon-wrapper">{item.icon}</div>
            <div className="dashboard-title">{item.title}</div>
          </Card>
        </Link>
      ))}
      {/* <Presentation /> */}
    </div>
  );
}
