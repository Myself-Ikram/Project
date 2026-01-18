import { TableBody, TableCell, TableRow, Badge } from "@windmill/react-ui";
import { useTranslation } from "react-i18next";
// Internal imports
import useUtilsFunction from "@/hooks/useUtilsFunction";

const HistoryTable = ({ orders }) => {
    const { getNumberTwo } = useUtilsFunction();

    return (
        <TableBody className="dark:bg-gray-900">
            {orders?.map((order, i) => (
                <TableRow key={order?._id}>
                    {/* Order ID */}
                    <TableCell>
                        <span className="font-semibold uppercase text-xs">
                            {order?.orderId || "N/A"}
                        </span>
                    </TableCell>

                    {/* Customer Name */}
                    <TableCell>
                        <span className="text-sm">
                            {order?.firstName}
                        </span>
                    </TableCell>

                    {/* Amount */}
                    <TableCell className="text-xs">
                        <span className="text-sm">{getNumberTwo(Number(order?.amount))}</span>
                    </TableCell>

                    {/* Phone Number */}
                    <TableCell>
                        <span className="text-sm font-semibold">{order?.phoneNumber}</span>
                    </TableCell>

                    {/* Date */}
                    <TableCell>
                        <span className="text-sm font-semibold">
                            {order?.date?.slice(0, 10)}
                        </span>
                    </TableCell>

                    {/* Assign Delivery Boy */}

                    {/* Status */}
                    <TableCell>
                        <Badge type={order?.status === "PENDING" ? "warning" : "success"}>
                            {order?.status}
                        </Badge>
                    </TableCell>

                </TableRow>
            ))}
        </TableBody>
    );
};

export default HistoryTable;
