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
import exportFromJSON from "export-from-json";

//internal import
import { notifyError } from "@/utils/toast";
import useAsync from "@/hooks/useAsync";
import useFilter from "@/hooks/useFilter";
import OrderServices from "@/services/OrderServices";
import NotFound from "@/components/table/NotFound";
import PageTitle from "@/components/Typography/PageTitle";
import { SidebarContext } from "@/context/SidebarContext";
import TableLoading from "@/components/preloader/TableLoading";
import useUtilsFunction from "@/hooks/useUtilsFunction";
import AnimatedContent from "@/components/common/AnimatedContent";
import { SERVER } from "@/constant/constant";
import axios from "axios";
import HistoryTable from "@/components/history/HistoryTable";

const PaymentHistory = () => {
    const {
        time,
        setTime,
        status,
        endDate,
        setStatus,
        setEndDate,
        startDate,
        currentPage,
        searchText,
        searchRef,
        method,
        setMethod,
        setStartDate,
        setSearchText,
        handleChangePage,
        handleSubmitForAll,
        resultsPerPage,
    } = useContext(SidebarContext);

    const { t } = useTranslation();

    const [loadingExport, setLoadingExport] = useState(false);

    const { data } = useAsync(() =>
        OrderServices.getAllOrders({
            day: time,
            method: method,
            status: status,
            page: currentPage,
            endDate: endDate,
            startDate: startDate,
            limit: resultsPerPage,
            customerName: searchText,
        })
    );

    const { currency, getNumber, getNumberTwo } = useUtilsFunction();


    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [filterOrders, setFilterOrders] = useState([])
    const [orders, setOrders] = useState([])

    const { dataTable, serviceData } = useFilter(orders);

    // handle reset field
    const handleResetField = () => {
        setTime("");
        setMethod("");
        setStatus("");
        setEndDate("");
        setStartDate("");
        setSearchText("");
        setFilterSearch("")
        searchRef.current.value = "";
    };

    const fetchOrders = async () => {
        setLoading(true)
        await axios.get(`${SERVER}/shoppaymenthistory`).then(res => {
            if (res.data) {
                setOrders(res.data)
                setFilterOrders(
                    res.data?.reverse()?.slice(
                        (currentPage - 1) * 10,
                        currentPage * 10
                    )
                );
                // setFilterOrders(res.data?.reverse())
            }
        }).catch(err => {
            console.log(err?.message);
            setError(true)

        }).finally(() => {
            setLoading(false)
        })
    }
    useEffect(() => {
        fetchOrders()
    }, [])

    // handle reset field function
    const [filterSearch, setFilterSearch] = useState("")
    const [boys, setBoys] = useState([])
    const fetchBoys = async () => {
        await axios.get(`${SERVER}/staffdetails`).then(res => {
            if (res.data) {
                setBoys(res.data)
            }
        }).catch(err => {
            console.log(err?.message);

        })
    }
    useEffect(() => {

        fetchBoys()
    }, [])

    useEffect(() => {
        setFilterSearch("")
        setFilterOrders(
            serviceData?.slice(
                (currentPage - 1) * 10,
                currentPage * 10
            )
        );
    }, [currentPage])

    useEffect(() => {

        if (filterSearch === "") {
            setFilterOrders(orders)
        } else {
            const arr = orders?.filter(i => i?.firstName?.toLowerCase()?.includes(filterSearch?.toLowerCase()))
            setFilterOrders(arr)
        }
    }, [filterSearch])

    const handleFilter = (e) => {
        e.preventDefault()
        const data = orders?.filter(order => {
            // Filter by status
            if (status && status !== "Status" && order?.status?.toLowerCase() !== status.toLowerCase()) {
                return false;
            }

            // Filter by time range (last X days)
            if (time && time !== "Order limits") {
                const orderDate = new Date(order?.createdAt);
                const now = new Date();
                const pastDate = new Date();
                pastDate.setDate(now.getDate() - parseInt(time, 10));

                if (!(orderDate >= pastDate && orderDate <= now)) {
                    return false;
                }
            }

            // Filter by start and end date
            if (startDate || endDate) {
                const orderDate = new Date(order?.createdAt);
                const start = startDate ? new Date(startDate) : null;
                const end = endDate ? new Date(endDate) : null;

                if (start && orderDate < start) {
                    return false;
                }

                if (end && orderDate > end) {
                    return false;
                }
            }
            return true;
        });
        setFilterOrders(data)
    };

    return (
        <>
            <PageTitle>Payment History</PageTitle>

            <AnimatedContent>
                <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
                    <CardBody>
                        {/* <form onSubmit={handleFilter}>
                            <div className="grid gap-4 lg:gap-4 xl:gap-6 md:gap-2 md:grid-cols-2 py-2">

                                <div>
                                    <Select onChange={(e) => setStatus(e.target.value)}>
                                        <option value="Status" defaultValue hidden>
                                            {t("Status")}
                                        </option>
                                        <option value="Delivered">{t("PageOrderDelivered")}</option>
                                        <option value="Pending">{t("PageOrderPending")}</option>
                                        <option value="Processing">
                                            {t("PageOrderProcessing")}
                                        </option>
                                        <option value="Cancel">{t("OrderCancel")}</option>
                                    </Select>
                                </div>

                                <div>
                                    <Select onChange={(e) => setTime(e.target.value)}>
                                        <option value="Order limits" defaultValue hidden>
                                            {t("Orderlimits")}
                                        </option>
                                        <option value="5">{t("DaysOrders5")}</option>
                                        <option value="7">{t("DaysOrders7")}</option>
                                        <option value="15">{t("DaysOrders15")}</option>
                                        <option value="30">{t("DaysOrders30")}</option>
                                    </Select>
                                </div>

                            </div>

                            <div className="grid gap-4 lg:gap-6 xl:gap-6 lg:grid-cols-4 xl:grid-cols-3 md:grid-cols-3 sm:grid-cols-1 py-2">
                                <div>
                                    <Label>Start Date</Label>
                                    <Input
                                        type="date"
                                        name="startDate"
                                        onChange={(e) => setStartDate(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <Label>End Date</Label>
                                    <Input
                                        type="date"
                                        name="startDate"
                                        onChange={(e) => setEndDate(e.target.value)}
                                    />
                                </div>
                                <div className="mt-2 md:mt-0 flex items-center xl:gap-x-4 gap-x-1 flex-grow-0 md:flex-grow lg:flex-grow xl:flex-grow">
                                    <div className="w-full mx-1">
                                        <Label style={{ visibility: "hidden" }}>Filter</Label>
                                        <Button
                                            type="submit"
                                            className="h-12 w-full bg-emerald-700"
                                        >
                                            Filter
                                        </Button>
                                    </div>

                                    <div className="w-full">
                                        <Label style={{ visibility: "hidden" }}>Reset</Label>
                                        <Button
                                            layout="outline"
                                            onClick={handleResetField}
                                            type="reset"
                                            className="px-4 md:py-1 py-3 text-sm dark:bg-gray-700"
                                        >
                                            <span className="text-black dark:text-gray-200">
                                                Reset
                                            </span>
                                        </Button>
                                    </div>
                                </div>

                            </div>
                        </form> */}
                        <div className="mt-10 flex-grow-0 md:flex-grow lg:flex-grow xl:flex-grow" style={{ width: '100%' }}>
                            <Input
                                // ref={categoryRef}
                                type="search"
                                value={filterSearch}
                                placeholder={"Search by customer name"}
                                onChange={(e) => {
                                    setFilterSearch(e.target.value)
                                }}
                            />
                        </div>
                    </CardBody>
                </Card>
            </AnimatedContent>
            {orders?.length > 0 && (
                <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 rounded-t-lg rounded-0 mb-4">
                    <CardBody>
                        <div className="flex gap-1">
                            {data?.methodTotals?.map((el, i) => (
                                <div key={i + 1} className="dark:text-gray-300">
                                    {el?.method && (
                                        <>
                                            <span className="font-medium"> {el.method}</span> :{" "}
                                            <span className="font-semibold mr-2">
                                                {currency}
                                                {getNumber(el.total)}
                                            </span>
                                        </>
                                    )}
                                </div>
                            ))}
                        </div>
                    </CardBody>
                </Card>
            )}

            {loading ? (
                <TableLoading row={12} col={7} width={160} height={20} />
            ) : error ? (
                <span className="text-center mx-auto text-red-500">{error}</span>
            ) : filterOrders?.length !== 0 ? (
                <TableContainer className="mb-8 dark:bg-gray-900">
                    <Table>
                        <TableHeader>
                            <tr>
                                <TableCell>InvoiceNo</TableCell>
                                <TableCell>Name</TableCell>
                                <TableCell>Amount</TableCell>
                                <TableCell>Number</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Status</TableCell>
                            </tr>
                        </TableHeader>

                        <HistoryTable orders={filterOrders}
                        />
                    </Table>

                    {filterSearch === "" && <TableFooter>
                        <Pagination
                            totalResults={orders?.length}
                            resultsPerPage={10}
                            onChange={handleChangePage}
                            label="Table navigation"
                        />
                    </TableFooter>}
                </TableContainer>
            ) : (
                <NotFound title="Sorry, There are no orders right now." />
            )}
        </>
    );
};

export default PaymentHistory;
