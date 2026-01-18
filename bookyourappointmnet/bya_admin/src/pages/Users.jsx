import React, { useContext, useEffect, useState } from "react";
import {
    Table,
    TableHeader,
    TableCell,
    TableFooter,
    TableContainer,
    Select,
    Input,
    Pagination,
    Card,
    CardBody,
} from "@windmill/react-ui";
import { useTranslation } from "react-i18next";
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
import UserDrawer from "@/components/drawer/UserDrawer";
import { config } from "@/App";
import UsersTable from "@/components/users/UsersTable";

const Users = () => {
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
    const [filterUsers, setFilterUsers] = useState([]);
    const [users, setUsers] = useState([]);
    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState("All Cities");
    const [filterSearch, setFilterSearch] = useState("");

    // 🔍 **Fetch All Users**
    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${SERVER}/v1/admin/access-control/users`, config);
            const userData = res.data?.data?.user || [];
            setUsers(userData);
            setFilterUsers(userData.slice((currentPage - 1) * 10, currentPage * 10));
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
                setCities([{ name: "All Cities" }, ...res.data.data?.cities]);

            }
        } catch (err) {
            console.error(err.message);
        }
    };

    // 🔄 **Initial Fetch**
    useEffect(() => {
        fetchUsers();
        fetchCities();
    }, []);

    // 🔄 **Filter Users Based on City and Search**
    useEffect(() => {
        let filtered = users;
        if (selectedCity !== "All Cities") {
            filtered = filtered.filter((user) => user.city === selectedCity);
        }
        if (filterSearch !== "") {
            filtered = filtered.filter(
                (i) =>
                    i.firstName?.toLowerCase()?.includes(filterSearch.toLowerCase()) ||
                    i.lastName?.toLowerCase()?.includes(filterSearch.toLowerCase()) ||
                    String(i.phoneNumber)?.toLowerCase()?.includes(filterSearch.toLowerCase()) ||
                    i.email?.toLowerCase()?.includes(filterSearch.toLowerCase())
            );
        }
        setFilterUsers(filtered.slice((currentPage - 1) * 10, currentPage * 10));
    }, [filterSearch, selectedCity, currentPage]);

    return (
        <>
            <PageTitle>Users</PageTitle>
            <MainDrawer>
                <UserDrawer id={serviceId} data={users} />
            </MainDrawer>
            <AnimatedContent>
                <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
                    <CardBody>
                        <form onSubmit={handleSubmitForAll} className="py-3">
                            <div className="flex items-center gap-4">

                                {/* 🔍 **Search Input** */}
                                <Input
                                    type="search"
                                    value={filterSearch}
                                    placeholder="Search a user by first name, last name, number, email"
                                    onChange={(e) => setFilterSearch(e.target.value)}
                                // className="w-1/3"
                                />
                                {/* 🏙️ **City Selector** */}
                                <Select
                                    value={selectedCity}
                                    onChange={(e) => setSelectedCity(e.target.value)}
                                // className="w-/1/3"
                                >
                                    {cities.map((city, index) => (
                                        <option key={index} value={city.name}>
                                            {city.name}
                                        </option>
                                    ))}
                                </Select>
                            </div>
                        </form>
                    </CardBody>
                </Card>
            </AnimatedContent>

            {/* 🗂️ **Table Section** */}
            {loading ? (
                <TableLoading row={12} col={7} width={160} height={20} />
            ) : error ? (
                <span className="text-center mx-auto text-red-500">{error}</span>
            ) : filterUsers?.length !== 0 ? (
                <TableContainer className="mb-8 rounded-b-lg">
                    <Table>
                        <TableHeader>
                            <tr>
                                <TableCell>Name</TableCell>
                                <TableCell>Number</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>City</TableCell>
                                <TableCell>Details</TableCell>
                                <TableCell>Status</TableCell>
                            </tr>
                        </TableHeader>
                        <UsersTable
                            lang={lang}
                            users={filterUsers}
                            fetchUsers={fetchUsers}
                        />
                    </Table>
                    {filterSearch === "" && (
                        <TableFooter>
                            <Pagination
                                totalResults={users.length}
                                resultsPerPage={10}
                                onChange={handleChangePage}
                                label="Product Page Navigation"
                            />
                        </TableFooter>
                    )}
                </TableContainer>
            ) : (
                <NotFound title="Sorry, no users found!" />
            )}
        </>
    );
};

export default Users;
