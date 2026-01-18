import {
  Button,
  Card,
  CardBody,
  Input,
  Label,
  Pagination,
  Select,
  Table,
  TableCell,
  TableContainer,
  TableFooter,
  TableHeader,
} from "@windmill/react-ui";
import { useContext, useEffect, useState } from "react";
import { IoCloudDownloadOutline } from "react-icons/io5";
import { useTranslation } from "react-i18next";
import axios from "axios";
import { useLocation } from "react-router";
import { SERVER } from "@/constant/constant";
import NotFound from "@/components/table/NotFound";
import PageTitle from "@/components/Typography/PageTitle";
import { SidebarContext } from "@/context/SidebarContext";
import OrderTable from "@/components/order/OrderTable";
import TableLoading from "@/components/preloader/TableLoading";
import CustomerOrderTable from "@/components/customer/CustomerOrderTable";

const CustomerOrders = () => {
  const location = useLocation();
  const user = location.state?.user;
  const { t } = useTranslation();

  const {
    currentPage,
    handleChangePage,
    resultsPerPage,
  } = useContext(SidebarContext);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [orders, setOrders] = useState([]);
  const [filterOrders, setFilterOrders] = useState([]);

  const [boys, setBoys] = useState([]);

  const fetchOrders = async () => {
    setLoading(true);



    try {
      const res = await axios.get(`${SERVER}/shop-userorders/${user?._id}`);
      setOrders(res.data.reverse());
      setFilterOrders(
        res.data?.slice(
          (currentPage - 1) * 10,
          currentPage * 10
        )
      );
    } catch (err) {
      console.log(err?.message);
      if (err?.response?.status === 404) {
        setOrders([])
      } else {
        setError(true);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchBoys = async () => {
    try {
      const res = await axios.get(`${SERVER}/staffdetails`);
      setBoys(res.data);
    } catch (err) {
      console.log(err?.message);
    }
  };

  useEffect(() => {
    fetchBoys();
  }, []);
  useEffect(() => {
    setFilterOrders(
      orders?.slice(
        (currentPage - 1) * 10,
        currentPage * 10
      )
    );
  }, [currentPage])
  return (
    <>
      <Card className="mb-4 p-4 shadow-md dark:bg-gray-800">
        <div className="flex items-center gap-4">
          {user?.profileImage && (
            <img
              src={`${SERVER}/uploads/profileImages/${user?.profileImage}`}
              alt={user.username}
              className="w-16 h-16 rounded-full object-cover border"
            />
          )}
          <div className=" bg-white dark:bg-gray-800 overflow-hidden p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">{user.username}</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400">{user.email}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{user.phoneNumber}</p>

            {user?.horoscopeData && (
              <div className="mt-4 border-t pt-4">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">Horoscope Details</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Name:</strong> {user?.horoscopeData?.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Date of Birth:</strong> {new Date(user?.horoscopeDataz?.dob).toDateString()}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Zodiac:</strong> {user?.horoscopeData?.zodiac}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Time:</strong> {new Date(user?.horoscopeData?.time).toLocaleTimeString()}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Place:</strong> {user?.horoscopeData?.place}</p>
              </div>
            )}
          </div>
        </div>
      </Card>
      <PageTitle>Customer {t("Orders")}</PageTitle>

      {loading ? (
        <TableLoading row={12} col={7} width={160} height={20} />
      ) : error ? (
        <span className="text-center mx-auto text-red-500">{error}</span>
      ) : orders.length > 0 ? (
        <TableContainer className="mb-8 dark:bg-gray-900">
          <Table>
            <TableHeader>
              <tr>
                <TableCell>InvoiceNo</TableCell>
                <TableCell>Amount</TableCell>
                <TableCell>On</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </tr>
            </TableHeader>
            <CustomerOrderTable fetchOrders={fetchOrders} orders={filterOrders} boys={boys} />
          </Table>
          <TableFooter>
            <Pagination
              totalResults={filterOrders.length}
              resultsPerPage={10}
              onChange={handleChangePage}
              label="Table navigation"
            />
          </TableFooter>
        </TableContainer>
      ) : (
        <NotFound title="Sorry, There are no orders right now." />
      )}
    </>
  );
};

export default CustomerOrders;
