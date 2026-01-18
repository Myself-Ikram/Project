import {
    Button,
    Card,
    CardBody,
    Input,
    Pagination,
    Table,
    TableCell,
    TableContainer,
    TableFooter,
    TableHeader,
    TableBody, Select,
    TableRow,
} from "@windmill/react-ui";
import { useEffect, useState } from "react";
import useFilter from "@/hooks/useFilter";
import TableLoading from "@/components/preloader/TableLoading";
import NotFound from "@/components/table/NotFound";
import PageTitle from "@/components/Typography/PageTitle";
import AnimatedContent from "@/components/common/AnimatedContent";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import { config } from "@/App";

const UserSettlement = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [settlements, setsettlements] = useState([]);
    const [filteredsettlements, setFilteredsettlements] = useState([]);
    const [searchText, setSearchText] = useState("");
    const {
        resultsPerPage,
        handleChangePage,
    } = useFilter(settlements);

    // 🗓️ **Fetch Settlements with Date Filter**:
    const fetchSettlements = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${SERVER}/v1/admin/access-control/cancelled`, config);
            if (res.data) {
                setsettlements(res.data.data);
                setFilteredsettlements(
                    res.data?.data
                );
            }
        } catch (err) {
            console.error(err.message);
            setError(true);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchSettlements();
    }, []);

    // 🌐 **Search Logic**:
    useEffect(() => {
        let filtered = settlements;

        if (searchText !== "") {
            filtered = filtered.filter((sett) => {
                // Check if the hospital name matches
                const hospitalMatch = sett?.hospitalId?.name?.toLowerCase()?.includes(searchText.toLowerCase());

                // Check if any patient's name or phone number matches
                const patientMatch = sett?.patients?.some((patient) =>
                    patient?.patientName?.toLowerCase()?.includes(searchText.toLowerCase()) ||
                    patient?.phoneNumber?.includes(searchText)
                );

                // Return true if either hospital or patient match is found
                return hospitalMatch || patientMatch;
            });
        }

        // Set filtered data before pagination
        setFilteredsettlements(filtered);
        handleChangePage(1); // Reset to first page
    }, [searchText, settlements]);



    // useEffect(() => {
    //     setFilteredsettlements(
    //         filteredsettlements.slice((currentPage - 1) * 10, currentPage * 10)
    //     );
    // }, [currentPage]);


    return (
        <>
            <PageTitle>Settlements</PageTitle>

            <AnimatedContent>
                <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
                    <CardBody>
                        <form className="py-3 grid gap-4 lg:gap-6 xl:gap-6 md:flex xl:flex">
                            {/* Search by Name */}
                            <Input
                                type="search"
                                value={searchText}
                                placeholder="Search by name"
                                onChange={(e) => setSearchText(e.target.value)}
                            />
                        </form>
                    </CardBody>
                </Card>
            </AnimatedContent>

            {loading ? (
                <TableLoading row={12} col={7} width={163} height={20} />
            ) : error ? (
                <span className="text-center mx-auto text-red-500">{error}</span>
            ) : filteredsettlements.length !== 0 ? (
                filteredsettlements?.map(i =>
                    <TableContainer className="mb-8 rounded-b-lg">
                        <p className="font-bold text-center">{i?.hospitalId?.name}</p>
                        <Table>
                            <TableHeader>
                                <tr>
                                    <TableCell>Name</TableCell>
                                    <TableCell>Number</TableCell>
                                    <TableCell>Type</TableCell>
                                    <TableCell>UPI/Account</TableCell>
                                    <TableCell>Amount</TableCell>
                                    <TableCell>Date</TableCell>
                                </tr>
                            </TableHeader>

                            <TableBody>
                                {i?.patients?.map((item, index) => (
                                    <TableRow key={index}>
                                        <TableCell>
                                            <div
                                                className="w-40 truncate hover:rounded p-1"
                                                title={item?.patientName}
                                            >
                                                {item?.patientName}
                                            </div>
                                        </TableCell>

                                        <TableCell>
                                            <span className="text-sm">{item?.phoneNumber}</span>
                                        </TableCell>

                                        <TableCell>
                                            <span className="text-sm">{item?.refund?.refundMethod}</span>
                                        </TableCell>

                                        <TableCell>
                                            <span className="text-sm">{item?.refund?.upiId || item?.refund?.accountNumber}</span>
                                        </TableCell>

                                        <TableCell>
                                            <span className="text-sm">₹{item?.refund?.totalAmount}</span>
                                        </TableCell>

                                        <TableCell>
                                            <span className="text-sm">{item?.refund?.cancelledAt?.slice(0, 10)}</span>
                                        </TableCell>


                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>

                        {searchText === "" && (
                            <TableFooter>
                                <Pagination
                                    totalResults={i?.patients?.length}
                                    resultsPerPage={resultsPerPage}
                                    onChange={handleChangePage}
                                    label="Table navigation"
                                />
                            </TableFooter>
                        )}
                    </TableContainer>)
            ) : (
                <NotFound title="Sorry, There are no settlements right now." />
            )}
        </>
    );
};

export default UserSettlement;
