import React, { useState, useEffect } from 'react';
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  AppstoreAddOutlined,
  DesktopOutlined,
  LogoutOutlined,
  UserOutlined,
  FormOutlined,
  FileTextOutlined,
  MailOutlined,
} from '@ant-design/icons';
import { Button, Layout, Menu, Drawer, Avatar, theme } from 'antd';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import logo from "../../src/assets/iria2026.png";
import "../styles/layout.css";
const { Header, Sider, Content } = Layout;
const url = 'https://api.iria2026.com/'

const UserProfile = ({ collapsed }) => {
  const [pic, setPic] = useState()
  const [user, setUser] = useState({})
  useEffect(() => {
    setTimeout(() => {
      const profilePic = sessionStorage.getItem("profilePic");
      const userData = JSON.parse(sessionStorage.getItem("user"));
      setPic(profilePic)
      setUser(userData)
    }, 2000)
  }, [])
  return (

    <div
      style={{
        padding: "16px",
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <Avatar
        src={`${url}${pic}` || undefined}
        size={collapsed ? 30 : 100}
        style={{ backgroundColor: "#87d068", marginBottom: 10 }}
        icon={!pic && <UserOutlined />}
        shape="circle"
      />
      {!collapsed && (
        <span style={{ color: "white", marginTop: "8px" }}>
          {user?.firstName}
          {/* {user_data?.lastName} */}
        </span>
      )}
    </div>
  );
}


const SidebarMenu = ({ onLogout, isSpeaker }) => {

  return (

    <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']}>
      <Menu.Item key="1" icon={<DesktopOutlined />} className="custom-menu-item">
        <Link to="/user/dashboard">Dashboard</Link>
      </Menu.Item>
      <Menu.Item key="4" icon={<FileTextOutlined />} className="custom-menu-item">
        <Link to="/user/abstractsubmission">{isSpeaker !== "SPEAKER" ? 'Paper' : 'Abstract'}</Link>
      </Menu.Item>
      {isSpeaker !== "SPEAKER" && <Menu.Item key="6" icon={<FileTextOutlined />} className="custom-menu-item">
        <Link to="/user/posters">Poster</Link>
      </Menu.Item>}
      <Menu.Item key="2" icon={<UserOutlined />} className="custom-menu-item">
        <Link to="/user/myprofile">My Profile</Link>
      </Menu.Item>
      <Menu.Item key="5" icon={<MailOutlined />} className="custom-menu-item">
        <Link to="/user/contactus">Contact Us</Link>
      </Menu.Item>
      <div style={{ position: 'absolute', bottom: 0, width: '100%', padding: '10px' }}>
        <Button type="text" icon={<LogoutOutlined />} onClick={onLogout} style={{ color: 'white', fontWeight: 'bold' }}>
          Logout
        </Button>
      </div>
    </Menu>
  );
}
const DashBoardLayout = () => {
  let navigate = useNavigate();
  const location = useLocation(); // Get the current route path
  const [isSpeaker, setIsSpeaker] = useState(true)


  useEffect(() => {
    const i = sessionStorage.getItem('cat')
    setIsSpeaker(i)

  }, [])
  const [collapsed, setCollapsed] = useState(false);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken();

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    console.log('Logout clicked');
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('cat');
    sessionStorage.removeItem('profilePic');
    sessionStorage.removeItem('user');
    navigate("/login");
  };

  // Hide sidebar when mobile view or /user/info route
  const shouldHideSidebar = isMobile || location.pathname === '/user/info';

  return (
    <Layout style={{ height: '100vh' }}>
      {!shouldHideSidebar && !isMobile && (
        <Sider trigger={null} collapsible collapsed={collapsed} onCollapse={setCollapsed}>
          <div
            style={{
              height: 64,
              background: '#001529',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {!collapsed && <div>
              <img src={logo} style={{ height: 70, width: '100%' }} />
            </div>}
          </div>
          <UserProfile collapsed={collapsed} />
          <SidebarMenu onLogout={handleLogout} isSpeaker={isSpeaker} />
        </Sider>
      )}

      <Drawer
        placement="left"
        closable={false}
        style={{ background: '#001529' }}
        onClose={() => setDrawerVisible(false)}
        open={drawerVisible}
        width={250}
      >
        <UserProfile collapsed={false} />
        <SidebarMenu onLogout={handleLogout} isSpeaker={isSpeaker} />
      </Drawer>

      <Layout>
        <Header
          style={{
            padding: 0,
            background: colorBgContainer,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Button
            type="text"
            icon={isMobile ? <MenuFoldOutlined /> : collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={isMobile ? () => setDrawerVisible(true) : () => setCollapsed(!collapsed)}
            style={{ fontSize: '16px', marginLeft: '16px' }}
          />
        </Header>

        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            overflow: 'auto',
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export { DashBoardLayout };
