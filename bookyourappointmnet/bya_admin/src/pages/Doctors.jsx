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
// Internal Imports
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
import DoctorDrawer from "@/components/drawer/DoctorDrawer";
import DoctorTable from "@/components/doctors/DoctorsTable";
import { config } from "@/App";

const Doctors = () => {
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

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [filterdoctors, setFilterdoctors] = useState([]);
    const [doctors, setdoctors] = useState([]);
    const [specializations, setSpecializations] = useState([]);
    const [selectedSpecialization, setSelectedSpecialization] = useState("");
    const [filterSearch, setFilterSearch] = useState("");

    // Fetch Doctors and Specializations
    const fetchDoctors = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${SERVER}/v1/admin/access-control/doctors`, config);
            if (res.data) {
                setdoctors(res.data?.doctors || []);
                setSpecializations([
                    ...new Set(res.data?.doctors.map((d) => d.specializationId?.name))
                ]);
                setFilterdoctors(
                    res.data?.doctors?.slice((currentPage - 1) * 10, currentPage * 10)
                );
            }
        } catch (err) {
            console.log(err?.message);
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDoctors();
    }, []);

    // Handle Search
    useEffect(() => {
        const filtered = doctors.filter((doctor) =>
            (doctor.name?.toLowerCase().includes(filterSearch.toLowerCase()) ||
                String(doctor.phoneNumber).toLowerCase().includes(filterSearch.toLowerCase()) ||
                doctor.email?.toLowerCase().includes(filterSearch.toLowerCase())) &&
            (selectedSpecialization === "" ||
                doctor.specializationId?.name === selectedSpecialization)
        );
        setFilterdoctors(filtered);
    }, [filterSearch, selectedSpecialization]);

    const { serviceData } = useProductFilter(doctors);

    useEffect(() => {
        setFilterSearch("");
        setFilterdoctors(
            serviceData?.slice((currentPage - 1) * 10, currentPage * 10)
        );
    }, [currentPage]);

    return (
        <>
            <PageTitle>Doctors</PageTitle>
            <MainDrawer>
                <DoctorDrawer id={serviceId} data={doctors} fetchDoctors={fetchDoctors} />
            </MainDrawer>
            <AnimatedContent>
                <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
                    <CardBody className="">
                        <form
                            onSubmit={handleSubmitForAll}
                            className="py-3 md:pb-0 flex gap-4"
                        >
                            {/* Search Input */}
                            <div className="flex-grow">
                                <Input
                                    type="search"
                                    value={filterSearch}
                                    placeholder={"Search a doctor"}
                                    onChange={(e) => setFilterSearch(e.target.value)}
                                    className="w-full"
                                />
                            </div>

                            {/* Specialization Selector */}
                            <div className="flex-shrink-0">
                                <Select
                                    value={selectedSpecialization}
                                    onChange={(e) => setSelectedSpecialization(e.target.value)}
                                    className="w-full"
                                >
                                    <option value="">All Specializations</option>
                                    {specializations.map((spec, index) => (
                                        <option key={index} value={spec}>
                                            {spec}
                                        </option>
                                    ))}
                                </Select>
                            </div>

                            {/* Add Doctor Button */}
                            <div className="flex-shrink-0">
                                <Button onClick={toggleDrawer} className="rounded-md h-12">
                                    <span className="mr-2">
                                        <FiPlus />
                                    </span>
                                    Add Doctor
                                </Button>
                            </div>
                        </form>
                    </CardBody>
                </Card>
            </AnimatedContent>

            {loading ? (
                <TableLoading row={12} col={7} width={160} height={20} />
            ) : error ? (
                <span className="text-center mx-auto text-red-500">{error}</span>
            ) : filterdoctors.length !== 0 ? (
                <TableContainer className="mb-8 rounded-b-lg">
                    <Table>
                        <TableHeader>
                            <tr>
                                <TableCell>Name</TableCell>
                                <TableCell>Number</TableCell>
                                <TableCell>Specialization</TableCell>
                                <TableCell>Amount</TableCell>
                                <TableCell>View</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell className="text-center">Actions</TableCell>
                            </tr>
                        </TableHeader>
                        <DoctorTable
                            data={filterdoctors}
                            lang={lang}
                            doctors={filterdoctors}
                            fetchDoctors={fetchDoctors}
                        />
                    </Table>
                    {filterSearch === "" && (
                        <TableFooter>
                            <Pagination
                                totalResults={doctors?.length}
                                resultsPerPage={10}
                                onChange={handleChangePage}
                                label="Product Page Navigation"
                            />
                        </TableFooter>
                    )}
                </TableContainer>
            ) : (
                <NotFound title="No Doctors Found!" />
            )}
        </>
    );
};

export default Doctors;
