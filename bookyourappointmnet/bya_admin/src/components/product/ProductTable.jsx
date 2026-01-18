import {
  Avatar,
  Badge,
  TableBody,
  TableCell,
  TableRow,
} from "@windmill/react-ui";
import { FiZoomIn } from "react-icons/fi";
import { Link } from "react-router-dom";
import axios from "axios";

// Internal imports
import MainDrawer from "@/components/drawer/MainDrawer";
import ProductDrawer from "@/components/drawer/ProductDrawer";
import CheckBox from "@/components/form/others/CheckBox";
import DeleteModal from "@/components/modal/DeleteModal";
import EditDeleteButtonPro from "../table/EditDeleteButtonPro";
import ShowHideButton from "@/components/table/ShowHideButton";
import Tooltip from "@/components/tooltip/Tooltip";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import useUtilsFunction from "@/hooks/useUtilsFunction";
import { SERVER_URL } from "@/constant/constant";
import { notifyError, notifySuccess } from "@/utils/toast";

const ProductTable = ({ data, products, fetchProducts }) => {
  console.log(data, 'da');

  const { title, serviceId, handleModalOpen, handleUpdate } = useToggleDrawer();
  const { currency } = useUtilsFunction();

  // Handle checkbox selection
  // const handleClick = (e) => {
  //   const { id, checked } = e.target;
  //   setIsCheck([...isCheck, id]);
  //   if (!checked) {
  //     setIsCheck(isCheck?.filter((item) => item !== id));
  //   }
  // };

  // Update product status (Best Selling, Highest Rated, etc.)
  const updateStatus = async (id, type) => {
    let url = `${SERVER_URL}/product/${id}${type === "highest" ? '/set-highestrated' : type === "best" ? '/set-bestselling' : '/set-todayspecial'}`;

    try {
      await axios.put(url);
      notifySuccess("Success");
      fetchProducts();
    } catch (err) {
      notifyError(err?.message);
      console.log(err);
    }
  };

  // Handle quantity update
  const updateQuantity = async (id, change) => {
    const product = products.find(p => p?._id === id);
    const newQuantity = product?.quantity + change;

    if (newQuantity < 0) {
      notifyError("Stock can't be less than 0");
      return;
    }

    try {

      if (change === 1) {
        await axios.put(`${SERVER_URL}/products/${id}/increment`);

      } else {
        await axios.put(`${SERVER_URL}/products/${id}/decrement`);
      }
      notifySuccess("Stock updated");
      fetchProducts();
    } catch (err) {
      notifyError(err?.message);
      console.log(err);
    }
  };

  return (
    <>
      {/* {isCheck?.length < 1 && <DeleteModal id={serviceId} title={title} />} */}

      <MainDrawer>
        <ProductDrawer currency={currency} id={serviceId} data={data} fetchProducts={fetchProducts} />
      </MainDrawer>


      <TableBody>
        {products?.map((product, i) => (
          <TableRow key={i + 1}>
            {/* <TableCell>
              <CheckBox
                type="checkbox"
                name={product?.product_name}
                id={product._id}
                handleClick={handleClick}
                isChecked={isCheck?.includes(product?._id)}
              />
            </TableCell> */}

            <TableCell>
              <h2 className="text-sm font-medium">{product?.product_name?.length > 10 ? `${product?.product_name?.slice(0, 7)}...` : product?.product_name}</h2>
            </TableCell>

            <TableCell>
              <span className="text-sm">{product?.product_category?.title}</span>
            </TableCell>

            <TableCell>
              {product?.price && product?.price !== "null" ? (
                "₹" + product?.price
              ) : (
                <Badge type="danger">Multiple</Badge>
              )}
            </TableCell>



            <TableCell>
              <ShowHideButton
                id={product?._id}
                status={product?.bestSellingStatus ? 'show' : 'hide'}
                handleClick={() => updateStatus(product?._id, 'best')}
              />
            </TableCell>

            <TableCell>
              <ShowHideButton
                id={product?._id}
                status={product?.highestRatedStatus ? 'show' : 'hide'}
                handleClick={() => updateStatus(product?._id, 'highest')}
              />
            </TableCell>

            <TableCell>
              <ShowHideButton
                id={product?._id}
                status={product?.todaySpecialStatus ? 'show' : 'hide'}
                handleClick={() => updateStatus(product?._id, 'today')}
              />
            </TableCell>

            <TableCell>
              <Link to={{ pathname: `/product/${product?._id}`, state: { product } }}
                className="flex justify-center text-gray-400 hover:text-emerald-600"
              >
                <Tooltip
                  id="view"
                  Icon={FiZoomIn}
                  title="View Details"
                  bgColor="#10B981"
                />
              </Link>
            </TableCell>
            {/* Quantity Section */}
            <TableCell>
              <div className="flex items-center space-x-2">
                <button
                  className="bg-gray-300 px-2 py-1 rounded-md"
                  onClick={() => updateQuantity(product?._id, -1)}
                >
                  -
                </button>
                <span className="text-sm font-medium">{product?.quantity}</span>
                <button
                  className="bg-green-400 px-2 py-1 rounded-md"
                  onClick={() => updateQuantity(product?._id, 1)}
                >
                  +
                </button>
              </div>
            </TableCell>
            <TableCell>
              <EditDeleteButtonPro
                id={product._id}
                product={product}
                // isCheck={isCheck}
                handleUpdate={handleUpdate}
                handleModalOpen={handleModalOpen}
                title={product?.product_name}
                fetchProducts={fetchProducts}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
};

export default ProductTable;
