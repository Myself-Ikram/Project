import { Avatar, TableBody, TableCell, TableRow } from "@windmill/react-ui";
import React from "react";

// Internal imports
import useUtilsFunction from "@/hooks/useUtilsFunction";
import MainDrawer from "@/components/drawer/MainDrawer";
import useToggleDrawer from "@/hooks/useToggleDrawer";
import DeleteModal from "@/components/modal/DeleteModal";
import EditDeleteButtonStaff from "../table/EditDeleteButtonStaff";
import CitiesDrawer from "../drawer/StaffDrawer"; // Optionally rename this to CitiesDrawer.js if you'd like

const CitiesTable = ({ cities, fetchCities, handleOpenDialog,

}) => {
  const {
    title,
    serviceId,
    handleUpdate,
    isSubmitting,
    handleResetPassword,
  } = useToggleDrawer();

  const { showingTranslateValue } = useUtilsFunction();

  return (
    <>
      <DeleteModal id={serviceId} title={title} />

      <MainDrawer>
        <CitiesDrawer id={serviceId} data={cities} fetchCities={fetchCities} />
      </MainDrawer>

      <TableBody>
        {cities?.map((city) => (
          <TableRow key={city._id}>
            <TableCell>
              <div
                className="w-40 truncate hover:rounded p-1"
                title={city?.name}
              >
                {city?.name}
              </div>
            </TableCell>

            <TableCell>
              <span className="text-sm">{city.state}</span>
            </TableCell>
            <TableCell>
              <EditDeleteButtonStaff
                id={city?._id}
                staff={city}
                isSubmitting={isSubmitting}
                handleUpdate={handleUpdate}
                handleModalOpen={() => {
                  handleOpenDialog(city)
                }
                }
                handleResetPassword={handleResetPassword}
                title={showingTranslateValue(city?.name)}
                fetchBoys={fetchCities}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </>
  );
};

export default CitiesTable;
