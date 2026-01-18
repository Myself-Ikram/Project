import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { ImCreditCard, ImStack, ImUsers } from "react-icons/im";
import { FiCheck, FiRefreshCw, FiShoppingCart, FiTruck, FiHome, FiUserCheck, FiUserPlus } from "react-icons/fi";
import { TbShoppingCartCancel } from "react-icons/tb";
import { MdOutlineLocalHospital } from "react-icons/md";
import axios from "axios";

// Internal imports
import CardItem from "@/components/dashboard/CardItem";
import CardItemTwo from "@/components/dashboard/CardItemTwo";
import AnimatedContent from "@/components/common/AnimatedContent";
import PageTitle from "@/components/Typography/PageTitle";
import { WindmillContext } from "@windmill/react-ui";
import { SERVER } from "@/constant/constant";

const Dashboard = () => {
  const { t } = useTranslation();
  const { mode } = useContext(WindmillContext);

  const [initialData, setInitialData] = useState({});
  const [loading, setLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");

  useEffect(() => {
    fetchData(); // Fetch all data on initial load
  }, []);

  const fetchData = async (date) => {
    setLoading(true);
    let url = `${SERVER}/v1/admin/access-control/dashboard`;
    if (date) {
      url += `?selectedDate=${date}`;
    }
    try {
      const res = await axios.get(url);
      if (res.data.success) {
        setInitialData(res.data.data);
        setTimeout(() => setLoading(false), 1000);
      }
    } catch (err) {
      console.log(err?.message);
      setLoading(false);
    }
  };

  const handleDateChange = (event) => {
    const date = event.target.value;
    setSelectedDate(date);
    fetchData(date);
  };

  const handleGetAllData = () => {
    setSelectedDate("");
    fetchData();
  };

  return (
    <>
      <PageTitle>{t("DashboardOverview")}</PageTitle>
      <div className="flex items-end justify-end mb-4">
        <div className="mr-4">
          <label className="block text-gray-700 dark:text-gray-300 text-sm font-bold mb-2" htmlFor="date">
            {t("Filter by Date")}
          </label>
          <input
            type="date"
            id="date"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300"
            value={selectedDate}
            onChange={handleDateChange}
          />
        </div>
        <button
          className="shadow bg-emerald-400  text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="button"
          onClick={handleGetAllData}
        >
          Clear
        </button>
      </div>
      <AnimatedContent>
        {/* User, Patient, Doctor, Hospital Counts */}

        <div className="grid gap-2 mb-8 xl:grid-cols-4 md:grid-cols-2">
          <CardItemTwo
            mode={mode}
            title2="Total Users"
            Icon={ImUsers}
            price={initialData?.userCount || 0}
            className="text-white dark:text-orange-100 bg-blue-500"
            loading={loading}
          />
          <CardItemTwo
            mode={mode}
            title2="Total Patients"
            Icon={FiUserCheck}
            price={initialData?.totalPatients || 0}
            className="text-white dark:text-emerald-100 bg-emerald-600"
            loading={loading}
          />
          <CardItemTwo
            mode={mode}
            title2="Total Doctors"
            Icon={FiUserPlus}
            price={initialData?.doctorCount || 0}
            className="text-white dark:text-emerald-100 bg-teal-600"
            loading={loading}
          />
          <CardItemTwo
            mode={mode}
            title2="Total Hospitals"
            Icon={FiHome}
            price={initialData?.hospitalCount || 0}
            className="text-white dark:text-orange-100 bg-orange-400"
            loading={loading}
          />
        </div>

        {/* Earnings Information */}
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4 mt-6">
          {t("Earnings")}
        </h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-2 mb-8">
          <CardItem
            title="Total Earnings"
            Icon={ImCreditCard}
            loading={loading}
            quantity={initialData?.totalAmountReceived || 0}
            className="text-red-600 dark:text-emerald-100 bg-red-100 dark:bg-red-500"
          />
          <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-2">
            <CardItem
              title="BUA Earnings"
              Icon={ImCreditCard}
              loading={loading}
              quantity={initialData?.buaEarnings || 0}
              className="text-lime-600 dark:text-lime-100 bg-lime-100 dark:bg-lime-500"
            />
            <CardItem
              title="Total Settlement"
              Icon={ImCreditCard}
              loading={loading}
              quantity={initialData?.totalSettlement || 0}
              className="text-cyan-600 dark:text-cyan-100 bg-cyan-100 dark:bg-cyan-500"
            />
          </div>
        </div>

        {/* OP Slot Information */}
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4 mt-6">
          {t("OP Slot Status")}
        </h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4 mb-8">
          <CardItem
            title="Total OP Slots"
            Icon={FiShoppingCart}
            loading={loading}
            quantity={initialData?.totalOpSlots || 0}
            className="text-orange-600 dark:text-orange-100 bg-orange-100 dark:bg-orange-500"
          />
          <CardItem
            title="Pending OP"
            Icon={FiTruck}
            loading={loading}
            quantity={initialData?.opStatusCounts?.Pending || 0}
            className="text-teal-600 dark:text-teal-100 bg-teal-100 dark:bg-teal-500"
          />
          <CardItem
            title="Running OP"
            Icon={FiRefreshCw}
            loading={loading}
            quantity={initialData?.opStatusCounts?.Running || 0}
            className="text-blue-600 dark:text-blue-100 bg-blue-100 dark:bg-blue-500"
          />
          <CardItem
            title="Completed OP"
            Icon={FiCheck}
            loading={loading}
            quantity={initialData?.opStatusCounts?.Completed || 0}
            className="text-emerald-600 dark:text-emerald-100 bg-emerald-100 dark:bg-emerald-500"
          />
        </div>

        {/* Doctor Status */}
        {initialData?.doctorStatus && Object.keys(initialData.doctorStatus).length > 0 && (
          <>
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4 mt-6">
              {t("Doctor Status")}
            </h2>
            <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-2 mb-8">
              {Object.keys(initialData.doctorStatus).map((key) => (
                <CardItem
                  key={key}
                  title={`Doctors (${key.charAt(0).toUpperCase() + key.slice(1)})`}
                  Icon={ImStack}
                  loading={loading}
                  quantity={initialData?.doctorStatus[key] || 0}
                  className="text-pink-600 dark:text-pink-100 bg-pink-100 dark:bg-pink-500"
                />
              ))}
            </div>
          </>
        )}

        {/* Patient Information */}
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4 mt-6">
          {t("Patient Information")}
        </h2>
        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-3 mb-8">
          <CardItem
            title="Total Patients"
            Icon={FiShoppingCart}
            loading={loading}
            quantity={initialData?.patientCount || 0}
            className="text-purple-600 dark:text-purple-100 bg-purple-100 dark:bg-purple-500"
          />
          <CardItem
            title="Online Patients"
            Icon={FiShoppingCart}
            loading={loading}
            quantity={initialData?.onlinePatients || 0}
            className="text-blue-600 dark:text-blue-100 bg-blue-100 dark:bg-blue-500"
          />
          <CardItem
            title="Offline Patients"
            Icon={FiShoppingCart}
            loading={loading}
            quantity={initialData?.offlinePatients || 0}
            className="text-teal-600 dark:text-teal-100 bg-teal-100 dark:bg-teal-500"
          />
        </div>

        {/* Session Type Counts */}
        {initialData?.sessionTypeCounts && Object.keys(initialData.sessionTypeCounts).length > 0 && (
          <>
            <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4 mt-6">
              {t("Session Type")}
            </h2>
            <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-2 mb-8">
              {Object.keys(initialData.sessionTypeCounts).map((key) => (
                <CardItem
                  key={key}
                  title={`Session: ${key.charAt(0).toUpperCase() + key.slice(1)}`}
                  Icon={FiRefreshCw}
                  loading={loading}
                  quantity={initialData?.sessionTypeCounts[key] || 0}
                  className="text-yellow-600 dark:text-yellow-100 bg-yellow-100 dark:bg-yellow-500"
                />
              ))}
            </div>
          </>
        )}

        {/* Other Counts */}
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4 mt-6">
          {t("Other Information")}
        </h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 my-5">
          <CardItem
            title="Total Cities"
            Icon={ImStack}
            loading={loading}
            quantity={initialData?.totalCities || 0}
            className="text-red-600 dark:text-red-100 bg-red-100 dark:bg-red-500"
          />
          <CardItem
            title="Total Specializations"
            Icon={ImStack}
            loading={loading}
            quantity={initialData?.totalSpecializations || 0}
            className="text-green-600 dark:text-green-100 bg-green-100 dark:bg-green-500"
          />
          <CardItem
            title="Total Questions"
            Icon={ImUsers}
            loading={loading}
            quantity={initialData?.totalQuestions || 0}
            className="text-indigo-600 dark:text-indigo-100 bg-indigo-100 dark:bg-indigo-500"
          />
        </div>
      </AnimatedContent>
    </>
  );
};

export default Dashboard;