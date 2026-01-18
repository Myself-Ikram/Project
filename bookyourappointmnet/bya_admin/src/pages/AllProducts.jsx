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
import { FiEdit, FiPlus, FiTrash2 } from "react-icons/fi";

//internal import
import useAsync from "@/hooks/useAsync";
import { SidebarContext } from "@/context/SidebarContext";
import CategoryServices from "@/services/CategoryServices";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import useFilter from "@/hooks/useFilter";
import DeleteModal from "@/components/modal/DeleteModal";
import BulkActionDrawer from "@/components/drawer/BulkActionDrawer";
import PageTitle from "@/components/Typography/PageTitle";
import MainDrawer from "@/components/drawer/MainDrawer";
import CategoryDrawer from "@/components/drawer/CategoryDrawer";
import UploadMany from "@/components/common/UploadMany";
import SwitchToggleChildCat from "@/components/form/switch/SwitchToggleChildCat";
import TableLoading from "@/components/preloader/TableLoading";
import CheckBox from "@/components/form/others/CheckBox";
import CategoryTable from "@/components/category/CategoryTable";
import NotFound from "@/components/table/NotFound";
import AnimatedContent from "@/components/common/AnimatedContent";
import axios from "axios";
import { SERVER, SERVER_URL } from "@/constant/constant";
import AllProductsTable from "@/components/allproducts/AllProductTable";
import AllProductDrawer from "@/components/drawer/AllProductDrawer";
import ProductTable from "@/components/product/ProductTable";


const AllProducts = () => {
    const { toggleDrawer, lang } = useContext(SidebarContext);
    const { handleDeleteMany, allId, handleUpdateMany, serviceId } =
        useToggleDrawer();

    const { t } = useTranslation();
    // react hooks
    const [isCheckAll, setIsCheckAll] = useState(false);
    const [isCheck, setIsCheck] = useState([]);
    const [showChild, setShowChild] = useState(false)
    const [categories, setCategories] = useState([])
    const [filterCategories, setFilterCategories] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const {
        handleSubmitCategory,
        categoryRef,
        totalResults,
        resultsPerPage,
        dataTable,
        serviceData,
        handleChangePage,
        currentPage,
        filename,
        isDisabled,
        setCategoryType,
        handleSelectFile,
        handleUploadMultiple,
        handleRemoveSelectFile,
    } = useFilter(categories);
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
    const handleSelectAll = () => {
        setIsCheckAll(!isCheckAll);
        setIsCheck(products.map((li) => li._id));
        if (isCheckAll) {
            setIsCheck([]);
        }
    };
    const [filterSearch, setFilterSearch] = useState("")

    useEffect(() => {
        if (filterSearch === "") {
            setFilterCategories(products)
        } else {
            const arr = products?.filter(i => i?.title?.toLowerCase()?.includes(filterSearch?.toLowerCase()))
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
            <PageTitle>{"Products"}</PageTitle>
            <MainDrawer>
                <AllProductDrawer fetchCategories={fetchProducts} data={filterProducts} lang={lang} />
            </MainDrawer>
            <AnimatedContent>
                <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
                    <CardBody className="">
                        <form
                            onSubmit={handleSubmitCategory}
                            className="py-3  grid gap-4 lg:gap-6 xl:gap-6  xl:flex"
                        >


                            <div className="lg:flex  md:flex xl:justify-end w-full md:justify-start flex-grow-0">
                                <div className="w-full" style={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
                                    <Button
                                        onClick={toggleDrawer}
                                        className="rounded-md h-12"
                                    >
                                        <span className="mr-2">
                                            <FiPlus />
                                        </span>

                                        {"Add Product"}
                                    </Button>
                                </div>
                            </div>
                        </form>
                    </CardBody>
                </Card>

                <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 rounded-t-lg rounded-0 mb-4 " >
                    <CardBody>
                        <form
                            onSubmit={handleSubmitCategory}
                            className="py-3 grid gap-4 lg:gap-6 xl:gap-6 md:flex xl:flex"
                        >
                            <div className="flex-grow-0 md:flex-grow lg:flex-grow xl:flex-grow" style={{ width: '100%' }}>
                                <Input
                                    // ref={categoryRef}
                                    type="search"
                                    value={filterSearch}
                                    placeholder={t("SearchCategory")}
                                    onChange={(e) => {
                                        setFilterSearch(e.target.value)
                                    }}
                                />
                            </div>
                            <div className="flex items-center gap-2 flex-grow-0 md:flex-grow lg:flex-grow xl:flex-grow">

                            </div>
                        </form>
                    </CardBody>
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
            ) : filterProducts?.length !== 0 ? (
                <TableContainer className="mb-8">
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
                                <TableCell className="text-center">Best Selling</TableCell>
                                <TableCell className="text-center">Top Rated</TableCell>
                                <TableCell className="text-center">Today's Special</TableCell>
                                <TableCell className="text-center">Details</TableCell>
                                <TableCell>Quantity</TableCell>
                                <TableCell className="text-right">Actions</TableCell>
                            </tr>
                        </TableHeader>

                        <AllProductsTable
                            data={filterProducts}
                            lang={lang}
                            isCheck={isCheck}
                            products={filterProducts}
                            setIsCheck={setIsCheck}
                            fetchProducts={fetchProducts}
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

export default AllProducts;
