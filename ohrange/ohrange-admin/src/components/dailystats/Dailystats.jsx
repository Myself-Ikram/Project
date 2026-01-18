import React, { useState, useEffect } from "react";
import axios from "axios";
import { hosturl } from "../constants/constant";
import {
  BanknotesIcon,
  ArrowDownCircleIcon,
  ArrowUpCircleIcon,
  TrophyIcon,
  UserPlusIcon,
  UsersIcon,
  CursorArrowRippleIcon,
  XCircleIcon,
  CheckCircleIcon,
  ChartBarIcon
} from "@heroicons/react/24/outline";

const DailyReport = () => {
  const getTodayDate = () => new Date().toISOString().split("T")[0];

  const [date, setDate] = useState(getTodayDate());
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchReport = async (fetchDate) => {
    const token = localStorage.getItem("token");
    if (!fetchDate) return;
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(`${hosturl}/admin/daily-stats?date=${fetchDate}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setReport(response.data);
    } catch (err) {
      setError("Failed to fetch report");
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport(date);
  }, [date]);

  const StatCard = ({ title, value, color, Icon }) => (
    <div className="stat bg-base-100 rounded shadow-md p-4">
      <div className="flex items-center gap-2 mb-2 text-sm font-semibold text-gray-500">
        <Icon className={`h-5 w-5 ${color}`} />
        {title}
      </div>
      <div className={`stat-value ${color}`}>{value}</div>
    </div>
  );

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">📊 Daily Report</h1>

      <div className="form-control mb-4">
        <label className="label">
          <span className="label-text">Select Date</span>
        </label>
        <div className="flex gap-2 items-center">
          <input
            type="date"
            className="input w-full max-w-xs focus:outline-none" // Removed border styles
            value={date}
            onChange={(e) => setDate(e.target.value)}
            max={getTodayDate()}
          />
          {date !== getTodayDate() && (
            <button
              className="btn btn-sm btn-outline"
              onClick={() => setDate(getTodayDate())}
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {error && <div className="alert alert-error mt-4">{error}</div>}

      {report && (
        <div className="mt-6 card bg-base-200 shadow p-6">
          <h2 className="text-xl font-bold mb-4">📅 Report for {report.date}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Move Overall Profit to the top */}
            <StatCard
              title="Overall Profit"
              value={`₹${report.overallProfit}`}
              color="text-purple-600"
              Icon={ChartBarIcon}
            />
            <StatCard
              title="Profit"
              value={`₹${report.profit}`}
              color={report.profit >= 0 ? "text-success" : "text-error"}
              Icon={ChartBarIcon}
            />
            <StatCard
              title="Total Deposit"
              value={`₹${report.totalDepositAmount}`}
              color="text-success"
              Icon={ArrowDownCircleIcon}
            />
            <StatCard
              title="Total Withdrawal"
              value={`₹${report.totalWithdrawalAmount}`}
              color="text-error"
              Icon={ArrowUpCircleIcon}
            />
            <StatCard
              title="Total Game Amount"
              value={`₹${report.totalGameAmount}`}
              color="text-warning"
              Icon={BanknotesIcon}
            />
            <StatCard
              title="Total Winning Amount"
              value={`₹${report.totalWinningAmount}`}
              color="text-info"
              Icon={TrophyIcon}
            />
            <StatCard
              title="New User Deposits"
              value={report.newUserDeposits}
              color="text-secondary"
              Icon={UserPlusIcon}
            />
            <StatCard
              title="New Users Added"
              value={report.newUsersAdded}
              color="text-secondary"
              Icon={UsersIcon}
            />
            <StatCard
              title="Total Games"
              value={report.totalGames}
              color="text-primary"
              Icon={CursorArrowRippleIcon}
            />
            <StatCard
              title="Canceled Games"
              value={report.canceledGames}
              color="text-error"
              Icon={XCircleIcon}
            />
            <StatCard
              title="Successful Games"
              value={report.successfulGames}
              color="text-success"
              Icon={CheckCircleIcon}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyReport;
