import React, { useContext, useEffect, useState } from "react";
import {
    Table,
    TableHeader,
    TableCell,
    TableFooter,
    TableContainer,
    Select,
    Input,
    Button,
    Card,
    CardBody,
    Pagination,
} from "@windmill/react-ui";
import { useTranslation } from "react-i18next";
import { FiPlus } from "react-icons/fi";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import NotFound from "@/components/table/NotFound";
import PageTitle from "@/components/Typography/PageTitle";
import { SidebarContext } from "@/context/SidebarContext";
import MainDrawer from "@/components/drawer/MainDrawer";
import useProductFilter from "@/hooks/useProductFilter";
import TableLoading from "@/components/preloader/TableLoading";
import AnimatedContent from "@/components/common/AnimatedContent";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import HospitalDrawer from "@/components/drawer/HospitalDrawer";
import HospitalTable from "@/components/Hospitals/HopitalsTable";
import { config } from "@/App";

const Hospitals = () => {
    const { title, allId, serviceId } = useToggleDrawer();
    const { t } = useTranslation();
    const {
        toggleDrawer,
        lang,
        currentPage,
        handleChangePage,
        searchRef,
        handleSubmitForAll,
    } = useContext(SidebarContext);

    // State Management
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [filterHospitals, setFilterHospitals] = useState([]);
    const [hospitals, setHospitals] = useState([]);
    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState("All Cities");
    const [filterSearch, setFilterSearch] = useState("");

    // 🌐 **Fetch Hospitals**
    const fetchHospitals = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${SERVER}/v1/admin/access-control/hospital`, config);
            if (res.data) {
                const hospitalData = res.data?.hospitals || [];
                setHospitals(hospitalData);
                setFilterHospitals(
                    hospitalData.slice((currentPage - 1) * 10, currentPage * 10)
                );
            }
        } catch (err) {
            console.log(err?.message);
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    // 🌆 **Fetch Cities**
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


    // 🔄 **Initial Fetch**
    useEffect(() => {
        fetchHospitals();
        fetchCities();
    }, []);

    // 🔄 **Filter Logic**
    useEffect(() => {
        let filtered = hospitals;
        if (selectedCity !== "All Cities") {

            filtered = filtered.filter((hospital) => {

                console.log(hospital?.city, selectedCity);

                return hospital.cityId?.name === selectedCity

            });
        }
        if (filterSearch !== "") {
            filtered = filtered.filter((hospital) =>
                hospital?.hospitalName?.toLowerCase()?.includes(filterSearch.toLowerCase()) || String(hospital?.phoneNumber)?.toLowerCase()?.includes(filterSearch.toLowerCase()) || hospital?.email?.toLowerCase()?.includes(filterSearch.toLowerCase())
            );
        }
        setFilterHospitals(filtered.slice((currentPage - 1) * 10, currentPage * 10));
    }, [filterSearch, selectedCity, currentPage]);

    return (
        <>
            <PageTitle>Hospitals</PageTitle>
            <MainDrawer>
                <HospitalDrawer id={serviceId} data={hospitals} />
            </MainDrawer>
            <AnimatedContent>
                <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
                    <CardBody className="">
                        <form
                            onSubmit={handleSubmitForAll}
                            className="py-3 md:pb-0 flex gap-4"
                        >{/* 🔍 Search Input */}
                            <Input
                                type="search"
                                value={filterSearch}
                                placeholder="Search a hospital"
                                onChange={(e) => setFilterSearch(e.target.value)}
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



                            {/* ➕ Add Hospital Button */}
                            <div className="flex-shrink-0">
                                <Button onClick={toggleDrawer} className="rounded-md h-12">
                                    <span className="mr-2">
                                        <FiPlus />
                                    </span>
                                    Add Hospital
                                </Button>
                            </div>
                        </form>
                    </CardBody>
                </Card>
            </AnimatedContent>

            {/* 📊 **Table Display** */}
            {loading ? (
                <TableLoading row={12} col={7} width={160} height={20} />
            ) : error ? (
                <span className="text-center mx-auto text-red-500">{error}</span>
            ) : filterHospitals?.length !== 0 ? (
                <TableContainer className="mb-8 rounded-b-lg">
                    <Table>
                        <TableHeader>
                            <tr>
                                <TableCell>Name</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Phone</TableCell>
                                <TableCell>Doctors</TableCell>
                                <TableCell className="text-center">View</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell className="text-right">Actions</TableCell>
                            </tr>
                        </TableHeader>
                        <HospitalTable
                            data={filterHospitals}
                            lang={lang}
                            hospitals={filterHospitals}
                            fetchHospitals={fetchHospitals}
                        />
                    </Table>
                    {filterSearch === "" && (
                        <TableFooter>
                            <Pagination
                                totalResults={hospitals.length}
                                resultsPerPage={10}
                                onChange={handleChangePage}
                                label="Product Page Navigation"
                            />
                        </TableFooter>
                    )}
                </TableContainer>
            ) : (
                <NotFound title="Sorry, no Hospitals found!" />
            )}
        </>
    );
};

export default Hospitals;
