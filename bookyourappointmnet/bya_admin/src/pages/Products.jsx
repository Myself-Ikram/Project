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
//internal import
import useToggleDrawer from "@/hooks/useToggleDrawer";
import UploadMany from "@/components/common/UploadMany";
import NotFound from "@/components/table/NotFound";
import ProductServices from "@/services/ProductServices";
import PageTitle from "@/components/Typography/PageTitle";
import { SidebarContext } from "@/context/SidebarContext";
import ProductTable from "@/components/product/ProductTable";
import MainDrawer from "@/components/drawer/MainDrawer";
import ProductDrawer from "@/components/drawer/ProductDrawer";
import CheckBox from "@/components/form/others/CheckBox";
import useProductFilter from "@/hooks/useProductFilter";
import DeleteModal from "@/components/modal/DeleteModal";
import BulkActionDrawer from "@/components/drawer/BulkActionDrawer";
import TableLoading from "@/components/preloader/TableLoading";
import AnimatedContent from "@/components/common/AnimatedContent";
import axios from "axios";
import { SERVER_URL } from "@/constant/constant";

const Products = () => {
  const { title, allId, serviceId, } =
    useToggleDrawer();

  const { t } = useTranslation();
  const {
    toggleDrawer,
    lang,
    currentPage,
    handleChangePage,
    searchRef,
    handleSubmitForAll,

  } = useContext(SidebarContext);


  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [filterProducts, setFilterProducts] = useState([])
  const [products, setProducts] = useState([])


  const fetchProducts = async () => {
    setLoading(true)
    await axios.get(`${SERVER_URL}/all-products`).then(res => {
      if (res.data) {
        setProducts(res.data?.products?.reverse() || [])
        setFilterProducts(
          res.data?.products?.slice(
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
    fetchProducts()
  }, [])
  // react hooks
  const [isCheckAll, setIsCheckAll] = useState(false);
  const [isCheck, setIsCheck] = useState([]);

  const handleSelectAll = () => {
    setIsCheckAll(!isCheckAll);
    setIsCheck(products?.map((li) => li?._id));
    if (isCheckAll) {
      setIsCheck([]);
    }
  };
  // handle reset field function
  const [filterSearch, setFilterSearch] = useState("")

  useEffect(() => {
    if (filterSearch === "") {
      setFilterProducts(products)
    } else {
      const arr = products?.filter(i => i?.product_name?.toLowerCase()?.includes(filterSearch?.toLowerCase()))
      setFilterProducts(arr)
    }
  }, [filterSearch])


  const {
    serviceData,
  } = useProductFilter(products);

  useEffect(() => {
    setFilterSearch("")
    setFilterProducts(
      serviceData?.slice(
        (currentPage - 1) * 10,
        currentPage * 10
      )
    );
  }, [currentPage])
  return (
    <>
      <PageTitle>{t("ProductsPage")}</PageTitle>
      {/* <DeleteModal ids={allId} setIsCheck={setIsCheck} title={title} /> */}
      {/* <BulkActionDrawer ids={allId} title="Products" /> */}
      <MainDrawer>
        <ProductDrawer id={serviceId} data={products} />
      </MainDrawer>
      <AnimatedContent>
        <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
          <CardBody className="">
            <form
              onSubmit={handleSubmitForAll}
              className="py-3 md:pb-0 grid gap-4 lg:gap-6 xl:gap-6 xl:flex"
            >

              <div className="flex flex-col sm:flex-row gap-4" style={{ width: '100%' }}>


                <div className="flex-grow-0 md:flex-grow lg:flex-grow xl:flex-grow" style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
                  <Button
                    onClick={toggleDrawer}
                    className=" rounded-md h-12"
                  >
                    <span className="mr-2">
                      <FiPlus />
                    </span>
                    {t("AddProduct")}
                  </Button>
                </div>
              </div>
            </form>
          </CardBody>
        </Card>

        <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 rounded-t-lg rounded-0 mb-4">
          <CardBody>
            <form
              onSubmit={handleSubmitForAll}
              className="py-3 grid gap-4 lg:gap-6 xl:gap-6 md:flex xl:flex"
            >
              <div className="flex-grow-0 md:flex-grow lg:flex-grow xl:flex-grow">
                <Input
                  type="search"
                  value={filterSearch}
                  placeholder={"Search a product"}
                  onChange={(e) => {
                    setFilterSearch(e.target.value)
                  }}
                />
                <button
                  type="submit"
                  className="absolute right-0 top-0 mt-5 mr-1"
                ></button>
              </div>
            </form>
          </CardBody>
        </Card>
      </AnimatedContent>

      {loading ? (
        <TableLoading row={12} col={7} width={160} height={20} />
      ) : error ? (
        <span className="text-center mx-auto text-red-500">{error}</span>
      ) : filterProducts?.length !== 0 ? (
        <TableContainer className="mb-8 rounded-b-lg">
          <Table>
            <TableHeader>
              <tr>
                {/* <TableCell>
                  <CheckBox
                    type="checkbox"
                    name="selectAll"
                    id="selectAll"
                    isChecked={isCheckAll}
                    handleClick={handleSelectAll}
                  />
                </TableCell> */}
                <TableCell>Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>price</TableCell>
                <TableCell className="text-center">Best Sale</TableCell>
                <TableCell className="text-center">Top Rated</TableCell>
                <TableCell className="text-center">Today's</TableCell>
                <TableCell className="text-center">Details</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell className="text-right">Actions</TableCell>
              </tr>
            </TableHeader>
            <ProductTable
              data={filterProducts}
              lang={lang}
              // isCheck={isCheck}
              products={filterProducts}
              // setIsCheck={setIsCheck}
              fetchProducts={fetchProducts}
            />
          </Table>
          {filterSearch === "" && <TableFooter>
            <Pagination
              totalResults={products?.length}
              resultsPerPage={10}
              onChange={handleChangePage}
              label="Product Page Navigation"
            />
          </TableFooter>}
        </TableContainer>
      ) : (
        <NotFound title="Product" />
      )}
    </>
  );
};

export default Products;
