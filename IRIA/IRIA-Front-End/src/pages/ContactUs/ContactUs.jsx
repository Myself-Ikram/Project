import React from "react";
import { Card, Typography, Space, Button } from "antd";
import { UserOutlined, PhoneOutlined, MailOutlined, GlobalOutlined, EnvironmentOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";

const { Title, Text } = Typography;

export function ContactUs() {
  return (
    <div style={styles.container}>
      <Card style={styles.card}>
        <Title level={2} style={styles.title}>Contact Us</Title>

        <Space direction="vertical" size="large" style={{ width: "100%" }}>
          <Text strong><UserOutlined style={styles.icon} /> Dr. P Krishna Mohan</Text>
          <Text><EnvironmentOutlined style={styles.icon} /> IRIA HOUSE, 101, First Floor, 8-2-675/1/A, Hasna 13th Avenue, Plot no 16, Road no 13, Banjara Hills, Hyderabad - 500034.</Text>
          <Text strong><PhoneOutlined style={styles.icon} /> Phone: <a href="tel:+918008056363" style={styles.link}>+91 8008056363</a></Text>
          <Text strong><MailOutlined style={styles.icon} /> Email: <a href="mailto:iriahyd2026@gmail.com" style={styles.link}>iriahyd2026@gmail.com</a></Text>
          <Text strong><GlobalOutlined style={styles.icon} /> Website: <a href="https://iria2026.com" target="_blank" rel="noopener noreferrer" style={styles.link}>iria2026.com</a></Text>
        </Space>

        <div style={{ textAlign: "center", marginTop: 20 }}>
          <Link to="/user/dashboard">
            <Button type="primary" size="large" style={styles.button}>Back to Dashboard</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}

// 💎 Stylish UI Enhancements
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #f3f5f7, #dfe9f3)",
    padding: 20,
  },
  card: {
    width: 460,
    padding: 25,
    borderRadius: 12,
    boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
    background: "white",
  },
  title: {
    textAlign: "center",
    marginBottom: 20,
    fontWeight: "bold",
    color: "#001529",
  },
  icon: {
    color: "#001529",
    marginRight: 8,
  },
  link: {
    color: "#1890ff",
    textDecoration: "none",
  },
  button: {
    borderRadius: 8,
    backgroundColor: "#001529",
    padding: "8px 20px",
    fontSize: 16,
  },
};

