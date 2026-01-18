import { Avatar, TableBody, TableCell, TableRow, } from "@windmill/react-ui";
// internal import
import CheckBox from "@/components/form/others/CheckBox";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import DeleteModal from "@/components/modal/DeleteModal";
import MainDrawer from "@/components/drawer/MainDrawer";
import CategoryDrawer from "@/components/drawer/CategoryDrawer";
import ShowHideButton from "@/components/table/ShowHideButton";
import EditDeleteButton from "@/components/table/EditDeleteButton";
import useUtilsFunction from "@/hooks/useUtilsFunction";
import { PHOTO_SERVER, SERVER } from "@/constant/constant";
import axios from "axios";
import { notifyError, notifySuccess } from "@/utils/toast";
import { config } from "@/App";
import Switch from "react-switch";

const CategoryTable = ({
  data,
  lang,
  isCheck,
  categories,
  setIsCheck,
  useParamId,
  fetchCategories
}) => {
  const { title, serviceId, handleModalOpen, handleUpdate } = useToggleDrawer();
  const { showingTranslateValue } = useUtilsFunction();

  const handleClick = (e) => {
    const { id, checked } = e.target;
    setIsCheck([...isCheck, id]);
    if (!checked) {
      setIsCheck(isCheck.filter((item) => item !== id));
    }
  };
  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(`${SERVER}/v1/admin/access-control/specialization/${id}`, config);
      // Handle success
      notifySuccess(res.data.message);
      fetchCategories()
    } catch (err) {
      notifyError(err?.response?.data?.message || err?.message);
    }
  }

  return (
    <>

      <MainDrawer>
        <CategoryDrawer fetchCategories={fetchCategories} id={serviceId} data={data} lang={lang} />
      </MainDrawer>

      <TableBody>
        {categories?.map((category) => {
          return (
            <TableRow key={category._id}>

              <TableCell>

                {category?.icon ? (
                  <img
                    className="mr-3 bg-gray-50 p-1"
                    style={{ height: 50, width: 50 }}
                    src={`${PHOTO_SERVER}${category?.icon}`}
                    alt={category.name}
                    crossOrigin="anonymous"
                  />
                ) : (

                  <Avatar
                    src="https://res.cloudinary.com/ahossain/image/upload/v1655097002/placeholder_kvepfp.png"
                    alt="product"
                    className="hidden p-1 mr-2 md:block bg-gray-50 shadow-none"
                  />
                )}
              </TableCell>

              <TableCell className="font-medium text-sm">
                <span>{category?.name}</span>
              </TableCell>
              <TableCell className="text-sm">
                {category?.description?.length > 20 ? `${category?.description?.slice(0, 17)}...` : category?.description}
              </TableCell>
              <TableCell>

                <Switch
                  checked={category.status}
                  onChange={() => handleDelete(category?._id)}
                  className={`${category?.status ? "bg-green-500" : "bg-gray-300"} border`}
                />
              </TableCell>
              <TableCell className="text-center" style={{ display: 'flex', justifyContent: 'center' }}>
                <EditDeleteButton
                  id={category._id}
                  parent={category}
                  isCheck={isCheck}
                  children={category.children}
                  handleUpdate={handleUpdate}
                  handleModalOpen={handleModalOpen}
                  title={showingTranslateValue(category.title)}
                  fetchCategories={fetchCategories}
                />
              </TableCell>
            </TableRow>
          )
        })}
      </TableBody>
    </>
  );
};

export default CategoryTable;
