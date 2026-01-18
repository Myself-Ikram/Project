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
  TableHeader,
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
import { notifyError, notifySuccess } from "@/utils/toast";
import { SERVER, SERVER_2 } from "@/constant/constant";

const Customers = () => {
  const { data } = useAsync(CustomerServices.getAllCustomers);
  // My code

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [filterUsers, setFilterUsers] = useState([])
  const [users, setUsers] = useState([])

  const fetchUsers = async () => {
    setLoading(true)
    await axios.get(`${SERVER_2}/api/app-users`).then(res => {
      if (res.data) {
        setUsers(res.data)
        // setFilterUsers(res.data?.users)
        setFilterUsers(
          res.data?.slice(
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
    if (filterSearch === "") {
      setFilterUsers(users)
    } else {
      const arr = users?.filter(i => i?.username?.toLowerCase()?.includes(filterSearch?.toLowerCase()) || i?.email?.toLowerCase()?.includes(filterSearch?.toLowerCase()) || i?.phoneNumber?.toLowerCase()?.includes(filterSearch?.toLowerCase()))
      setFilterUsers(arr)
    }
  }, [filterSearch])

  const {
    serviceData,
    filename,
    isDisabled,
    totalResults,
    resultsPerPage,
    handleSubmitUser,
    handleSelectFile,
    handleChangePage,
    handleUploadMultiple,
    handleRemoveSelectFile,
    currentPage
  } = useFilter(users);

  const { t } = useTranslation();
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
      <PageTitle>{t("CustomersPage")}</PageTitle>

      <AnimatedContent>
        <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
          <CardBody>
            <form
              onSubmit={handleSubmitUser}
              className="py-3 grid gap-4 lg:gap-6 xl:gap-6 md:flex xl:flex"
            >
              {/* <div className="items-center">
                <UploadMany
                  title="Customers"
                  exportData={users}
                  filename={filename}
                  isDisabled={isDisabled}
                  handleSelectFile={handleSelectFile}
                  handleUploadMultiple={handleUploadMultiple}
                  handleRemoveSelectFile={handleRemoveSelectFile}
                />
              </div> */}
            </form>
          </CardBody>
        </Card>

        <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
          <CardBody>
            <form
              onSubmit={handleSubmitUser}
              className="py-3 grid gap-4 lg:gap-6 xl:gap-6 md:flex xl:flex"
            >
              <div className="flex-grow-0 md:flex-grow lg:flex-grow xl:flex-grow">
                {/* <Input
                  ref={searchRef}
                  type="search"
                  name="search"
                  placeholder="Search Product"
                /> */}
                <Input
                  // ref={categoryRef}
                  type="search"
                  value={filterSearch}
                  placeholder={"Search a customer"}
                  onChange={(e) => {
                    setFilterSearch(e.target.value)
                  }}
                />
                <button
                  type="submit"
                  className="absolute right-0 top-0 mt-5 mr-1"
                ></button>
              </div>
              {/* <div className="flex items-center gap-2 flex-grow-0 md:flex-grow lg:flex-grow xl:flex-grow">
                <div className="w-full mx-1">
                  <Button type="submit" className="h-12 w-full bg-emerald-700">
                    Filter
                  </Button>
                </div>

                <div className="w-full mx-1">
                  <Button
                    layout="outline"
                    onClick={handleResetField}
                    type="reset"
                    className="px-4 md:py-1 py-2 h-12 text-sm dark:bg-gray-700"
                  >
                    <span className="text-black dark:text-gray-200">Reset</span>
                  </Button>
                </div>
              </div> */}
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
                <TableCell>{t("CustomersJoiningDate")}</TableCell>
                <TableCell>{t("CustomersName")}</TableCell>
                <TableCell>{t("CustomersEmail")}</TableCell>
                <TableCell>{t("CustomersPhone")}</TableCell>
                <TableCell className="text-right">
                  {"Details"}
                </TableCell>
              </tr>
            </TableHeader>
            <CustomerTable customers={filterUsers} />
          </Table>
          {filterSearch === "" && <TableFooter>
            <Pagination
              totalResults={totalResults}
              resultsPerPage={10}
              onChange={handleChangePage}
              label="Table navigation"
            />
          </TableFooter>}
        </TableContainer>
      ) : (
        <NotFound title="Sorry, There are no customers right now." />
      )}
    </>
  );
};

export default Customers;
