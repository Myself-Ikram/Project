import React from 'react';
import { DashBoardLayout } from "./layouts/Layout"
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'antd/dist/reset.css'; // Ant Design styles
import './App.css';
import { Login, SignUp, Home, Presentation, Workshop, Dashboard, AbstractSubmission, MyProfile, ContactUs, MyRegistration, Warning } from './pages';
import ProtectedRoute from './layouts/ProtectedRoute';
import Logout from './components/Payment/Logout';
import PaymentForm from './pages/Warning/payment';
import Status from './pages/Status/Status';
import { PaymentHistory } from './pages/PaymentHistory';
import { Posters } from './pages/Posters';
import { SpeakerSignUp } from './pages/SpeakerSignUp';
import HotelForm from './pages/HotelBooking/HotelBooking';
// import { PaymentGateway } from './pages/PaymentHistory';
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />}>
          <Route index element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signup-speaker" element={<SpeakerSignUp />} />
          <Route path="/hotel-bookings" element={<HotelForm />} />

        </Route>
        <Route element={<ProtectedRoute />}>
          <Route path="paymenthistory" element={<PaymentHistory />} />
          <Route path="/user" element={<DashBoardLayout />}>
            <Route path="info" element={<Warning />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="myregistration" element={<MyRegistration />} />
            <Route path="abstractsubmission" element={<AbstractSubmission />} />
            <Route path="posters" element={<Posters />} />
            <Route path="myprofile" element={<MyProfile />} />
            <Route path="contactus" element={<ContactUs />} />
            <Route path="presentation" element={<Presentation />} />
            <Route path="workshop" element={<Workshop />} />
            <Route path='logout' element={<Logout />} />
            <Route path='pay' element={<PaymentForm />} />
            <Route path='status' element={<Status />} />
            <Route path="*" element={<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '70vh', letterSpacing: 2 }}><h2>Sorry, Page Not Found</h2></div>} />
          </Route>
          <Route path="*" element={<h2>Page Not Found</h2>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
