import Cities from "@/pages/Cities";
import Hospitals from "@/pages/Hospitals";
import Patients from "@/pages/Patients";
import PaymentHistory from "@/pages/PaymentHistory";
import Questions from "@/pages/Questions";
import Settlement from "@/pages/Settlement";
import Users from "@/pages/Users";
import UserSettlement from "@/pages/UserSettlements";
import { lazy } from "react";


// use lazy for better code splitting
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const Admins = lazy(() => import("@/pages/Admins"));
const Doctors = lazy(() => import("@/pages/Doctors"));
const ProductDetails = lazy(() => import("@/pages/ProductDetails"));
const Category = lazy(() => import("@/pages/Category"));
const Customers = lazy(() => import("@/pages/Customers"));
const CustomerOrder = lazy(() => import("@/pages/CustomerOrder"));
const Orders = lazy(() => import("@/pages/Orders"));
const OrderInvoice = lazy(() => import("@/pages/OrderInvoice"));
const Page404 = lazy(() => import("@/pages/404"));
const ComingSoon = lazy(() => import("@/pages/ComingSoon"));
const EditProfile = lazy(() => import("@/pages/EditProfile"));
const Setting = lazy(() => import("@/pages/Setting"));
const StoreHome = lazy(() => import("@/pages/StoreHome"));
const StoreSetting = lazy(() => import("@/pages/StoreSetting"));
const Notifications = lazy(() => import("@/pages/Notifications"));
/*
//  * ⚠ These are internal routes!
//  * They will be rendered inside the app, using the default `containers/Layout`.
//  * If you want to add a route to, let's say, a landing page, you should add
//  * it to the `App`'s router, exactly like `Login`, `CreateAccount` and other pages
//  * are routed.
//  *
//  * If you're looking for the links rendered in the SidebarContent, go to
//  * `routes/sidebar.js`
 */

const routes = [
  {
    path: "/dashboard",
    component: Dashboard,
  },
  {
    path: "/users",
    component: Users,
  },
  {
    path: "/specializations",
    component: Category,
  },
  {
    path: "/hospitals",
    component: Hospitals,
  },
  {
    path: "/doctors",
    component: Doctors,
  },
  {
    path: "/cities",
    component: Cities,
  },

  {
    path: "/customer-order/:id",
    component: CustomerOrder,
  },
  {
    path: "/orders",
    component: Orders,
  },
  {
    path: "/patients",
    component: Patients,
  },
  {
    path: "/settlements",
    component: Settlement,
  },
  {
    path: "/user-settlements",
    component: UserSettlement,
  },
  {
    path: "/order/:id",
    component: OrderInvoice,
  },
  {
    path: "/questions",
    component: Questions,
  },
  { path: "/settings", component: Setting },
  // {
  //   path: "/store/customization",
  //   component: StoreHome,
  // },
  // {
  //   path: "/store/store-settings",
  //   component: StoreSetting,
  // },
  {
    path: "/404",
    component: Page404,
  },
  {
    path: "/coming-soon",
    component: ComingSoon,
  },
  {
    path: "/edit-profile",
    component: EditProfile,
  },
  {
    path: "/notifications",
    component: Notifications,
  },
  {
    path: "/payment-history",
    component: PaymentHistory,
  },
];

export default routes;
