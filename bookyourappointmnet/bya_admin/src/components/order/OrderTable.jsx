import { TableBody, TableCell, TableRow, Badge } from "@windmill/react-ui";
import { useTranslation } from "react-i18next";
import { FiZoomIn } from "react-icons/fi";
import { Link } from "react-router-dom";
// Internal imports
import Tooltip from "@/components/tooltip/Tooltip";
import useUtilsFunction from "@/hooks/useUtilsFunction";
import SelectStatus2 from "../form/selectOption/SelectStatus2";

const OrderTable = ({ orders, fetchOrders }) => {
  const { t } = useTranslation();
  const { getNumberTwo } = useUtilsFunction();

  return (
    <TableBody className="dark:bg-gray-900">
      {orders?.map((order, i) => (
        <TableRow key={i + 1}>
          <TableCell>
            <span className="font-semibold uppercase text-xs">
              #{order?._id?.slice(-6)}
            </span>
          </TableCell>

          <TableCell>
            <span className="text-sm">
              {order?.userId?.horoscopeData?.name || "NA"}
            </span>
          </TableCell>

          <TableCell className="text-xs">
            <span className="text-sm">{order?.userId?.phoneNumber || "NA"}</span>
          </TableCell>


          <TableCell className="text-sm font-semibold">
            {getNumberTwo(Number(order?.totalAmount))}
          </TableCell>
          <TableCell className="text-sm font-semibold">
            {order?.createdAt?.slice(0, 10)}
          </TableCell>

          <TableCell className="text-center">
            <SelectStatus2
              fetchFunction={fetchOrders}
              id={order._id}
              data={['Order Placed', 'Processing', 'Delivered', 'Canceled', 'Returned']}
              defaultValue={order?.status}
            />
          </TableCell>



          <TableCell className="text-right flex">
            <div className="flex justify-between items-center">
              <span className="p-2 cursor-pointer text-gray-400 hover:text-emerald-600">
                <Link to={{ pathname: `/order/${order?._id}`, state: { order } }}>
                  <Tooltip id="view" Icon={FiZoomIn} title={t("ViewInvoice")} bgColor="#059669" />
                </Link>
              </span>
            </div>
          </TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default OrderTable;