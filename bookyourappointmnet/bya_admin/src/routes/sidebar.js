import {
  FiGrid,
  FiUsers,
  FiUser,
  FiHome,
  FiBriefcase,
  FiDollarSign,
  FiHelpCircle,
  FiMapPin,
  FiSettings,
  FiBell,
  FiUserCheck,
  FiUserPlus,
  FiActivity,
  FiSliders,
} from "react-icons/fi";

const sidebar = [
  {
    path: "/dashboard",
    icon: FiGrid,
    name: "Dashboard",
  },
  {
    path: "/users",
    icon: FiUsers,
    name: "Users",
  },
  {
    path: "/hospitals",
    icon: FiHome,
    name: "Hospitals",
  },
  {
    path: "/patients",
    icon: FiUserCheck, // Patient-like icon
    name: "Patients",
  },
  {
    path: "/doctors",
    icon: FiUserPlus, // Represents medical professional addition
    name: "Doctors",
  },
  {
    path: "/specializations",
    icon: FiBriefcase,
    name: "Specializations",
  },
  {
    path: "/settlements",
    icon: FiDollarSign,
    name: "Settlements",
  },
  {
    path: "/user-settlements",
    icon: FiDollarSign,
    name: "User Settlements",
  },
  {
    path: "/questions",
    icon: FiHelpCircle,
    name: "Questions",
  },
  {
    path: "/cities",
    icon: FiMapPin,
    name: "Cities",
  },
  {
    path: "/notifications",
    icon: FiBell,
    name: "Notifications",
  },
  {
    path: "/settings?settingTab=common-settings",
    icon: FiSliders, // More configuration-feeling icon
    name: "Settings",
  },
];

export default sidebar;
