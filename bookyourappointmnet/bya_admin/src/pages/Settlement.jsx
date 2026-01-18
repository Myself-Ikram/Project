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
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import useFilter from "@/hooks/useFilter";
import TableLoading from "@/components/preloader/TableLoading";
import NotFound from "@/components/table/NotFound";
import PageTitle from "@/components/Typography/PageTitle";
import { SidebarContext } from "@/context/SidebarContext";
import AnimatedContent from "@/components/common/AnimatedContent";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import { config } from "@/App";

const Settlement = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(false);
    const [settlements, setsettlements] = useState([]);
    const [filteredsettlements, setFilteredsettlements] = useState([]);
    const [searchText, setSearchText] = useState("");
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState("All Cities");

    const {
        totalResults,
        resultsPerPage,
        serviceData,
        handleChangePage,
        currentPage,
    } = useFilter(settlements);

    // 🗓️ **Fetch Settlements with Date Filter**:
    const fetchSettlements = async () => {
        setLoading(true);
        try {
            const queryParam = selectedDate ? `?selectedDate=${selectedDate}` : "";
            const res = await axios.get(`${SERVER}/v1/admin/access-control/settlement${queryParam}`, config);
            if (res.data) {
                setsettlements(res.data.data);
                // setFilteredsettlements(
                //     res.data?.data?.slice((currentPage - 1) * 10, currentPage * 10)
                // );
            }
        } catch (err) {
            console.error(err.message);
            setError(true);
        } finally {
            setLoading(false);
        }
    };
    const fetchCities = async () => {
        try {
            const res = await axios.get(`${SERVER}/v1/admin/access-control/city?page=1&limit=10`, config);
            if (res.data) {
                // setCities();
                setCities([{ name: "All Cities" }, ...res.data.data?.cities])

            }
        } catch (err) {
            console.error(err.message);
            setError(true);
        }
    };
    useEffect(() => {
        fetchCities()
    }, [])

    useEffect(() => {
        fetchSettlements();
    }, [selectedDate]);

    // 🌐 **Search Logic**:
    useEffect(() => {
        let filtered = settlements;

        if (selectedCity !== "All Cities") {
            filtered = filtered?.filter((sett) => sett?.city === selectedCity);
        }

        if (searchText !== "") {
            filtered = filtered.filter((sett) =>
                sett?.hospitalName?.toLowerCase()?.includes(searchText.toLowerCase())
            );
        }

        // Set filtered data before pagination
        setFilteredsettlements(filtered);
        handleChangePage(1); // Reset to first page
    }, [searchText, settlements, selectedCity]);

    useEffect(() => {
        setFilteredsettlements(
            filteredsettlements.slice((currentPage - 1) * 10, currentPage * 10)
        );
    }, [currentPage]);

    useEffect(() => {
        setFilteredsettlements(
            filteredsettlements.slice((currentPage - 1) * 10, currentPage * 10)
        );
    }, [currentPage]);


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
                            {/* 🌆 City Selector */}
                            <Select
                                value={selectedCity}
                                onChange={(e) => setSelectedCity(e.target.value)}
                            >
                                {cities.map((city, index) => (
                                    <option key={index} value={city.name}>
                                        {city.name}
                                    </option>
                                ))}
                            </Select>

                            {/* Date Selector */}
                            <div className="flex-shrink-0">
                                <Input
                                    type="date"
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                    className="dark:bg-gray-700"
                                />
                            </div>
                        </form>
                    </CardBody>
                </Card>
            </AnimatedContent>

            {loading ? (
                <TableLoading row={12} col={7} width={163} height={20} />
            ) : error ? (
                <span className="text-center mx-auto text-red-500">{error}</span>
            ) : filteredsettlements.length !== 0 ? (
                <TableContainer className="mb-8 rounded-b-lg">
                    <Table>
                        <TableHeader>
                            <tr>
                                <TableCell>Name</TableCell>
                                <TableCell>City</TableCell>
                                <TableCell>Amount Received (₹)</TableCell>
                                <TableCell>Patient Count</TableCell>
                                <TableCell>BYA Profit (₹)</TableCell>
                                <TableCell>Settlements (₹)</TableCell>
                            </tr>
                        </TableHeader>

                        <TableBody>
                            {filteredsettlements?.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell>
                                        <div
                                            className="w-40 truncate hover:rounded p-1"
                                            title={item?.hospitalName}
                                        >
                                            {item?.hospitalName}
                                        </div>
                                    </TableCell>

                                    <TableCell>
                                        <span className="text-sm">{item?.city}</span>
                                    </TableCell>

                                    <TableCell>
                                        <span className="text-sm">₹{item?.totalAmountReceived}</span>
                                    </TableCell>

                                    <TableCell>
                                        <span className="text-sm">{item?.patientCount}</span>
                                    </TableCell>

                                    <TableCell>
                                        <span className="text-sm">₹{item?.yourProfit}</span>
                                    </TableCell>

                                    <TableCell>
                                        <span className="text-sm">₹{item?.totalSettlements}</span>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>

                    {searchText === "" && (
                        <TableFooter>
                            <Pagination
                                totalResults={totalResults}
                                resultsPerPage={resultsPerPage}
                                onChange={handleChangePage}
                                label="Table navigation"
                            />
                        </TableFooter>
                    )}
                </TableContainer>
            ) : (
                <NotFound title="Sorry, There are no settlements right now." />
            )}
        </>
    );
};

export default Settlement;
