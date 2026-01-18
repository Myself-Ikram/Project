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
} from "@windmill/react-ui";
import React, { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiEdit, FiPlus, FiTrash2 } from "react-icons/fi";

//internal import
import AttributeTable from "@/components/attribute/AttributeTable";
import UploadMany from "@/components/common/UploadMany";
import AttributeDrawer from "@/components/drawer/AttributeDrawer";
import BulkActionDrawer from "@/components/drawer/BulkActionDrawer";
import MainDrawer from "@/components/drawer/MainDrawer";
import CheckBox from "@/components/form/others/CheckBox";
import DeleteModal from "@/components/modal/DeleteModal";
import TableLoading from "@/components/preloader/TableLoading";
import NotFound from "@/components/table/NotFound";
import PageTitle from "@/components/Typography/PageTitle";
import { SidebarContext } from "@/context/SidebarContext";
import useAsync from "@/hooks/useAsync";
import useFilter from "@/hooks/useFilter";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import AttributeServices from "@/services/AttributeServices";
import AnimatedContent from "@/components/common/AnimatedContent";
import { SERVER_URL } from "@/constant/constant";
import axios from "axios";

//internal import

const Admins = () => {
  const { toggleDrawer, lang } = useContext(SidebarContext);
  // My code

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const [filterDelivary, setFilterDelivary] = useState([])
  const [boys, setBoys] = useState([])

  const { data, } = useAsync(() =>
    AttributeServices.getAllAttributes({
      type: "attribute",
      option: "Dropdown",
      option1: "Radio",
    })
  );

  const { t } = useTranslation();

  const {
    filename,
    isDisabled,
    dataTable,
    serviceData,
    totalResults,
    attributeRef,
    resultsPerPage,
    handleSelectFile,
    handleChangePage,
    setAttributeTitle,
    handleSubmitAttribute,
    handleUploadMultiple,
    handleRemoveSelectFile,
    currentPage
  } = useFilter(boys);

  // react hooks
  const [isCheckAll, setIsCheckAll] = useState(false);
  const [isCheck, setIsCheck] = useState([]);

  const handleSelectAll = () => {
    setIsCheckAll(!isCheckAll);
    setIsCheck(data.map((value) => value._id));
    if (isCheckAll) {
      setIsCheck([]);
    }
  };
  // handle reset field function

  const fetchBoys = async () => {
    setLoading(true)
    await axios.get(`${SERVER_URL}/admindetails`).then(res => {
      if (res.data) {
        setBoys(res.data)
        // setFilterDelivary(res.data)
        setFilterDelivary(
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

    fetchBoys()
  }, [])
  // handle reset field function
  const [filterSearch, setFilterSearch] = useState("")

  useEffect(() => {
    if (filterSearch === "") {
      setFilterDelivary(boys)
    } else {
      const arr = boys?.filter(i => i?.username?.toLowerCase()?.includes(filterSearch?.toLowerCase()) || i?.email?.toLowerCase()?.includes(filterSearch?.toLowerCase()) || i?.phoneNumber?.toLowerCase()?.includes(filterSearch?.toLowerCase()))
      setFilterDelivary(arr)
    }
  }, [filterSearch])
  useEffect(() => {
    setFilterDelivary(
      serviceData?.slice(
        (currentPage - 1) * 10,
        currentPage * 10
      )
    );
  }, [currentPage])


  return (
    <>
      <PageTitle>Admins</PageTitle>
      <MainDrawer>
        <AttributeDrawer data={boys} fetchBoys={fetchBoys} />
      </MainDrawer>

      <AnimatedContent>
        <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
          <CardBody>
            <form
              onSubmit={handleSubmitAttribute}
              className="py-3 grid gap-4 lg:gap-6 xl:gap-6 md:flex xl:flex"
            >
              <div className="flex-grow-0 md:flex-grow lg:flex-grow xl:flex-grow">
                <Input
                  // ref={categoryRef}
                  type="search"
                  value={filterSearch}
                  placeholder={"Search by name, email, contact"}
                  onChange={(e) => {
                    setFilterSearch(e.target.value)
                  }}
                />
                <button
                  type="submit"
                  className="absolute right-0 top-0 mt-5 mr-1"
                ></button>
              </div>

              <div className="w-full md:w-56 lg:w-56 xl:w-56">
                <Button
                  onClick={toggleDrawer}
                  className="w-full rounded-md h-12"
                >
                  <span className="mr-3">
                    <FiPlus />
                  </span>
                  Add
                </Button>
              </div>

            </form>
          </CardBody>
        </Card>
      </AnimatedContent>

      {loading ? (
        // <Loading loading={loading} />
        <TableLoading row={12} col={7} width={163} height={20} />
      ) : error ? (
        <span className="text-center mx-auto text-red-500">{error}</span>
      ) : filterDelivary?.length !== 0 ? (
        <TableContainer className="mb-8 rounded-b-lg">
          <Table>
            <TableHeader>
              <tr>
                <TableCell>{t("StaffNameTbl")}</TableCell>
                <TableCell>{t("StaffEmailTbl")}</TableCell>
                <TableCell>{t("StaffContactTbl")}</TableCell>
                <TableCell>{"Role"}</TableCell>

                <TableCell className="text-right">
                  {t("StaffActionsTbl")}
                </TableCell>
              </tr>
            </TableHeader>

            <AttributeTable attributes={filterDelivary} fetchBoys={fetchBoys} lang={lang} />
          </Table>
          {filterSearch === "" && <TableFooter>
            <Pagination
              totalResults={totalResults}
              resultsPerPage={resultsPerPage}
              onChange={handleChangePage}
              label="Table navigation"
            />
          </TableFooter>}
        </TableContainer>
      ) : (
        <NotFound title="Sorry, There are no staff right now." />
      )}
    </>
  );
};

export default Admins;
