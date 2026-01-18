import {
    Card,
    Button,
    CardBody,
    Input,
    Pagination,
    Table,
    TableCell,
    TableContainer,
    TableFooter,
    TableHeader, Select
} from "@windmill/react-ui";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

//internal import
import UploadMany from "@/components/common/UploadMany";
import CustomerTable from "@/components/customer/CustomerTable";
import TableLoading from "@/components/preloader/TableLoading";
import NotFound from "@/components/table/NotFound";
import PageTitle from "@/components/Typography/PageTitle";
import useAsync from "@/hooks/useAsync";
import useFilter from "@/hooks/useFilter";
import CustomerServices from "@/services/CustomerServices";
import AnimatedContent from "@/components/common/AnimatedContent";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import PatientsTable from "@/components/patients/PatientsTable";
import { config } from "@/App";

const Patients = () => {
    // My code

    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [filterUsers, setFilterUsers] = useState([])
    const [users, setUsers] = useState([])
    const [isCanceled, setIsCancel] = useState('false')
    const fetchUsers = async () => {
        setLoading(true)
        await axios.get(`${SERVER}/v1/admin/access-control/patients`, config).then(res => {
            if (res.data) {
                setUsers(res.data?.data?.patients)
                setFilterUsers(
                    res.data?.data?.patients?.slice(
                        (currentPage - 1) * 10,
                        currentPage * 10
                    )
                );
            }
        }).catch(err => {
            console.log(err?.message);
            setError(true)

        }).finally(() => {
            setLoading(false)
        })
    }
    useEffect(() => {
        fetchUsers()
    }, [])

    // handle reset field function
    const [filterSearch, setFilterSearch] = useState("")

    useEffect(() => {
        let filtered = users
        console.log({ filtered, isCanceled });

        if (isCanceled === 'true') {
            filtered = users?.filter(i => i?.is_cancelled)
        }
        if (filterSearch === "") {
            setFilterUsers(filtered)
        } else {

            const arr = filtered?.filter(i => i?.patientName?.toLowerCase()?.includes(filterSearch?.toLowerCase()) || i?.villageName?.toLowerCase()?.includes(filterSearch?.toLowerCase()) || i?.phoneNumber?.toLowerCase()?.includes(filterSearch?.toLowerCase()))

            setFilterUsers(arr)
        }
        console.log(filtered);

    }, [filterSearch, isCanceled])

    const {
        serviceData,

        totalResults,
        handleSubmitUser,
        handleChangePage,
        currentPage
    } = useFilter(users);

    useEffect(() => {
        setFilterUsers(
            serviceData?.slice(
                (currentPage - 1) * 10,
                currentPage * 10
            )
        );
    }, [currentPage])


    return (
        <>
            <PageTitle>Patients</PageTitle>

            <AnimatedContent>
                <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
                    <CardBody>
                        <form
                            onSubmit={handleSubmitUser}
                            className="py-3 grid gap-4 lg:gap-6 xl:gap-6 md:flex xl:flex"
                        >
                            <div className="flex-grow-0 md:flex-grow lg:flex-grow xl:flex-grow">

                                <Input
                                    type="search"
                                    value={filterSearch}
                                    placeholder={"Search a patient by name, number or village"}
                                    onChange={(e) => {
                                        setFilterSearch(e.target.value)
                                    }}
                                />


                            </div>
                            <div className="flex-shrink-0">
                                <Select
                                    value={isCanceled}
                                    onChange={(e) => setIsCancel(e.target.value)}
                                    className="w-full"
                                >
                                    <option value={"false"}>All</option>
                                    <option value={"true"}>Canceled</option>

                                </Select>
                            </div>

                        </form>
                    </CardBody>
                </Card>
            </AnimatedContent>

            {loading ? (
                // <Loading loading={loading} />
                <TableLoading row={12} col={6} width={190} height={20} />
            ) : error ? (
                <span className="text-center mx-auto text-red-500">{error}</span>
            ) : filterUsers?.length !== 0 ? (
                <TableContainer className="mb-8">
                    <Table>
                        <TableHeader>
                            <tr>
                                <TableCell>Name</TableCell>
                                <TableCell>Age</TableCell>
                                <TableCell>Gender</TableCell>
                                <TableCell>Village</TableCell>
                                <TableCell>Contact</TableCell>
                                <TableCell>Date</TableCell>
                                <TableCell>Payment Status</TableCell>
                                <TableCell className="text-center">View</TableCell>
                            </tr>
                        </TableHeader>
                        <PatientsTable customers={filterUsers} fetchUsers={fetchUsers} setIsCancel={setIsCancel} />
                    </Table>
                    {filterSearch === "" && !isCanceled && <TableFooter>
                        <Pagination
                            totalResults={totalResults}
                            resultsPerPage={10}
                            onChange={handleChangePage}
                            label="Table navigation"
                        />
                    </TableFooter>}
                </TableContainer>
            ) : (
                <NotFound title="Sorry, There are no patients right now." />
            )}
        </>
    );
};

export default Patients;
