import { useEffect, useState } from "react";
import axios from "axios";
import { hosturl } from "../constants/constant";
import {
  MdPersonAdd,
  MdAttachMoney,
  MdMonetizationOn,
  MdCallMade,
  MdStar,
  MdPersonPin,
  MdTableChart,
  MdCasino,
  MdCreditCard,
  MdVerifiedUser,
  MdToday,
  MdRefresh
} from "react-icons/md";

function Dashboard() {
  const [todays, setTodays] = useState(null);
  const [data, setData] = useState(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState({
    today: false,
    overall: false
  });
  const token = localStorage.getItem("token");

  // Fetch Today's stats on mount
  useEffect(() => {
    const fetchTodayStats = async () => {
      try {
        setLoading(prev => ({ ...prev, today: true }));
        const todaysRes = await axios.get(`${hosturl}/admin/dashboard/today-stats`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setTodays(todaysRes.data);
      } catch (error) {
        console.error("Error fetching today's dashboard stats", error);
      } finally {
        setLoading(prev => ({ ...prev, today: false }));
      }
    };
    fetchTodayStats();
  }, [token]);

  // Fetch overall stats filtered by selectedDate
  useEffect(() => {
    const fetchOverallStats = async () => {
      try {
        setLoading(prev => ({ ...prev, overall: true }));
        const url = selectedDate
          ? `${hosturl}/admin/dashboard/overall-stats?date=${selectedDate}`
          : `${hosturl}/admin/dashboard/overall-stats`;

        const overallRes = await axios.get(url, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setData(overallRes.data);
      } catch (error) {
        console.error("Error fetching overall dashboard stats", error);
      } finally {
        setLoading(prev => ({ ...prev, overall: false }));
      }
    };

    fetchOverallStats();
  }, [selectedDate, token]);

  const statCard = (title, value, Icon, color = "blue") => (
    <div className={`bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition-shadow ${loading.today || loading.overall ? "opacity-70" : ""
      }`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <p className="text-2xl font-bold mt-1 text-gray-800">
            {value !== undefined && value !== null ? value : 0}
          </p>
        </div>
        <div className={`p-3 rounded-lg bg-${color}-100 text-${color}-600`}>
          <Icon className="text-xl" />
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-4 md:p-6">
      {/* Header with date filter */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-1xl md:text-3xl font-bold text-gray-800">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">
            {selectedDate
              ? `Showing stats for ${new Date(selectedDate).toLocaleDateString()}`
              : "Real-time platform analytics"}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <h4>Coming Soon!</h4>
      </div>
      {/* Today's Stats Section */}
      {/* <section className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-semibold text-gray-800">Today's Performance</h2>
          <span className="text-sm text-gray-500">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
          </span>
        </div>

        {loading.today ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-gray-100 rounded-xl h-24 animate-pulse"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCard("New Signups", todays?.todaySignupCount, MdPersonAdd, "purple")}
            {statCard("Total Deposits", todays?.todayDeposits, MdAttachMoney, "green")}
            {statCard("Total Withdrawals", todays?.todayWithdrawals, MdCallMade, "red")}
            {statCard("Games Played", todays?.todayGamesCount, MdVerifiedUser, "blue")}
            {statCard("Game Amount", todays?.todayGameAmount, MdMonetizationOn, "yellow")}
            {statCard("Completed Games", todays?.todayCompletedGames, MdTableChart, "indigo")}
            {statCard("Live Games", todays?.todayLiveGames, MdCasino, "pink")}
            {statCard("Today's Profit", Number(todays?.todayProfit).toFixed(2), MdCreditCard, "teal")}
          </div>
        )}
      </section> */}

    </div>
  );
}

export default Dashboard;