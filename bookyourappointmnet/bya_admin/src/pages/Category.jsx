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
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiPlus } from "react-icons/fi";

//internal import

import { SidebarContext } from "@/context/SidebarContext";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import useFilter from "@/hooks/useFilter";
import DeleteModal from "@/components/modal/DeleteModal";
import BulkActionDrawer from "@/components/drawer/BulkActionDrawer";
import PageTitle from "@/components/Typography/PageTitle";
import MainDrawer from "@/components/drawer/MainDrawer";
import CategoryDrawer from "@/components/drawer/CategoryDrawer";
import SwitchToggleChildCat from "@/components/form/switch/SwitchToggleChildCat";
import TableLoading from "@/components/preloader/TableLoading";
import CategoryTable from "@/components/category/CategoryTable";
import NotFound from "@/components/table/NotFound";
import AnimatedContent from "@/components/common/AnimatedContent";
import axios from "axios";
import { SERVER } from "@/constant/constant";


const Category = () => {
  const { toggleDrawer, lang } = useContext(SidebarContext);
  const { allId, } =
    useToggleDrawer();

  const { t } = useTranslation();



  // react hooks
  const [isCheck, setIsCheck] = useState([]);
  const [showChild, setShowChild] = useState(false)
  const [categories, setCategories] = useState([])
  const [filterCategories, setFilterCategories] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)
  const {
    handleSubmitCategory,
    categoryRef,

    serviceData,
    handleChangePage,
    currentPage,

    setCategoryType,

  } = useFilter(categories);
  useEffect(() => {
    fetchCategories()
  }, [])
  const fetchCategories = async () => {
    setLoading(true)
    await axios.get(`${SERVER}/v1/admin/access-control/specialization`).then(res => {
      setCategories(res.data?.data?.specializations)
      // setFilterCategories(res.data?.specializations)
      setFilterCategories(
        res.data?.data?.specializations?.slice(
          (currentPage - 1) * 10,
          currentPage * 10
        )
      );
    }).catch(err => {
      console.log(err.message);
      setError(true)

    }).finally(() => {
      setLoading(false)

    })
  }
  console.log(categories);

  const [filterSearch, setFilterSearch] = useState("")

  useEffect(() => {
    if (filterSearch === "") {
      setFilterCategories(categories)
    } else {
      const arr = categories?.filter(i => i?.title?.toLowerCase()?.includes(filterSearch?.toLowerCase()))
      setFilterCategories(arr)
    }
  }, [filterSearch])
  useEffect(() => {
    setFilterSearch("")
    setFilterCategories(
      serviceData?.slice(
        (currentPage - 1) * 10,
        currentPage * 10
      )
    );
  }, [currentPage])
  return (
    <>
      <PageTitle>Specializations</PageTitle>
      <DeleteModal ids={allId} setIsCheck={setIsCheck} />

      <BulkActionDrawer
        ids={allId}
        title="Specializations"
        lang={lang}
        data={categories}
        isCheck={isCheck}
      />

      <MainDrawer>
        <CategoryDrawer fetchCategories={fetchCategories} data={filterCategories} lang={lang} />
      </MainDrawer>
      <AnimatedContent>
        <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
          <CardBody>
            <form
              onSubmit={handleSubmitCategory}
              className="py-3 grid gap-4 lg:flex items-center justify-between"
            >
              {/* Search Input */}
              <div className="w-full lg:w-2/3">
                <Input
                  type="search"
                  value={filterSearch}
                  placeholder={'Search by name'}
                  onChange={(e) => {
                    setFilterSearch(e.target.value);
                  }}
                />
              </div>

              {/* Add Button */}
              <div className=" lg:w-auto flex justify-end w-1/3">
                <Button onClick={toggleDrawer} className="rounded-md h-12">
                  <span className="mr-2">
                    <FiPlus />
                  </span>
                  Add Specializations
                </Button>
              </div>
            </form>
          </CardBody>


        </Card>

        <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 rounded-t-lg rounded-0 mb-4 " >

        </Card>
      </AnimatedContent>

      <SwitchToggleChildCat
        title=" "
        handleProcess={setShowChild}
        processOption={showChild}
        name={showChild}
      />
      {loading ? (
        <TableLoading row={12} col={6} width={190} height={20} />
      ) : error ? (
        <span className="text-center mx-auto text-red-500">{error}</span>
      ) : filterCategories?.length !== 0 ? (
        <TableContainer className="mb-8">
          <Table>
            <TableHeader>
              <tr>
                <TableCell>Image</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Status</TableCell>
                <TableCell className="text-center">
                  Actions
                </TableCell>
              </tr>
            </TableHeader>

            <CategoryTable
              data={filterCategories}
              lang={lang}
              isCheck={isCheck}
              categories={filterCategories}
              setIsCheck={setIsCheck}
              showChild={showChild}
              fetchCategories={fetchCategories}
            />
          </Table>

          {filterSearch === "" && <TableFooter>
            <Pagination
              totalResults={categories?.length}
              resultsPerPage={10}
              onChange={handleChangePage}
              label="Table navigation"
            />
          </TableFooter>}
        </TableContainer>
      ) : (
        <NotFound title="Sorry, There are no categories right now." />
      )}
    </>
  );
};

export default Category;
