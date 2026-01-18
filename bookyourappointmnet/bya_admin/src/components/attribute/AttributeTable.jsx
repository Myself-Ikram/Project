import { TableBody, TableCell, TableRow } from "@windmill/react-ui";
import React from "react";
import { FiEdit } from "react-icons/fi";
import { Link } from "react-router-dom";

//internal import
import Tooltip from "@/components/tooltip/Tooltip";
import useUtilsFunction from "@/hooks/useUtilsFunction";
import MainDrawer from "@/components/drawer/MainDrawer";
import DeleteModal from "@/components/modal/DeleteModal";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import CheckBox from "@/components/form/others/CheckBox";
import ShowHideButton from "@/components/table/ShowHideButton";
import EditDeleteButton from "@/components/table/EditDeleteButton";
import AttributeDrawer from "@/components/drawer/AttributeDrawer";
import EditDeleteButtonAdmin from "../table/EditDeleteButtonAdmin";

const AttributeTable = ({ isCheck, setIsCheck, attributes, fetchBoys }) => {
  const { title, serviceId, handleModalOpen, handleUpdate, isSubmitting } = useToggleDrawer();

  const { showingTranslateValue } = useUtilsFunction();
  console.log({ serviceId });

  // console.log('attributes', attributes);
  return (
    <>
      {isCheck?.length < 1 && <DeleteModal id={serviceId} title={title} />}

      {isCheck?.length < 2 && (
        <MainDrawer>
          <AttributeDrawer id={serviceId} data={attributes} fetchBoys={fetchBoys} />
        </MainDrawer>
      )}

      <TableBody>
        {attributes?.map((attribute) => (
          <TableRow key={attribute._id}>
            {/* <TableCell>
              <CheckBox
                type="checkbox"
                name="attribute"
                id={attribute._id}
                handleClick={handleClick}
                isChecked={isCheck?.includes(attribute._id)}
              />
            </TableCell> */}

            <TableCell className="font-semibold uppercase text-xs">
              {attribute?.username}
            </TableCell>

            <TableCell className="font-medium text-sm">
              {attribute?.email}
              {/* {showingTranslateValue(attribute.title)} */}
            </TableCell>

            <TableCell className="font-medium text-sm">
              {attribute?.phoneNumber}
            </TableCell>

            <TableCell className="font-medium text-sm">
              {attribute.role}
            </TableCell>
            <TableCell>

              <EditDeleteButtonAdmin
                staff={attributes}
                id={attribute?._id}
                isSubmitting={isSubmitting}
                isCheck={isCheck}
                setIsCheck={setIsCheck}
                handleUpdate={handleUpdate}
                handleModalOpen={handleModalOpen}
                title={showingTranslateValue(attribute.title)}
                fetchBoys={fetchBoys}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
};

export default AttributeTable;
