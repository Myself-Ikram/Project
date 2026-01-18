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
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Select
} from "@windmill/react-ui";
import { useContext, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiPlus } from "react-icons/fi";
import useFilter from "@/hooks/useFilter";
import TableLoading from "@/components/preloader/TableLoading";
import CitiesTable from "@/components/cities/CitiesTable";
import NotFound from "@/components/table/NotFound";
import PageTitle from "@/components/Typography/PageTitle";
import { SidebarContext } from "@/context/SidebarContext";
import AnimatedContent from "@/components/common/AnimatedContent";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import { config, mulConfig } from "@/App";
import { notifyError, notifySuccess } from "@/utils/toast";

export const statesList = [
  { name: "Andhra Pradesh", _id: "AP" },
  { name: "Arunachal Pradesh", _id: "AR" },
  { name: "Assam", _id: "AS" },
  { name: "Bihar", _id: "BR" },
  { name: "Chhattisgarh", _id: "CG" },
  { name: "Goa", _id: "GA" },
  { name: "Gujarat", _id: "GJ" },
  { name: "Haryana", _id: "HR" },
  { name: "Himachal Pradesh", _id: "HP" },
  { name: "Jharkhand", _id: "JH" },
  { name: "Karnataka", _id: "KA" },
  { name: "Kerala", _id: "KL" },
  { name: "Madhya Pradesh", _id: "MP" },
  { name: "Maharashtra", _id: "MH" },
  { name: "Manipur", _id: "MN" },
  { name: "Meghalaya", _id: "ML" },
  { name: "Mizoram", _id: "MZ" },
  { name: "Nagaland", _id: "NL" },
  { name: "Odisha", _id: "OR" },
  { name: "Punjab", _id: "PB" },
  { name: "Rajasthan", _id: "RJ" },
  { name: "Sikkim", _id: "SK" },
  { name: "Tamil Nadu", _id: "TN" },
  { name: "Telangana", _id: "TG" },
  { name: "Tripura", _id: "TR" },
  { name: "Uttar Pradesh", _id: "UP" },
  { name: "Uttarakhand", _id: "UK" },
  { name: "West Bengal", _id: "WB" },

  // Union Territories
  { name: "Andaman and Nicobar Islands", _id: "AN" },
  { name: "Chandigarh", _id: "CH" },
  { name: "Dadra and Nagar Haveli and Daman and Diu", _id: "DN" },
  { name: "Delhi", _id: "DL" },
  { name: "Jammu and Kashmir", _id: "JK" },
  { name: "Ladakh", _id: "LA" },
  { name: "Lakshadweep", _id: "LD" },
  { name: "Puducherry", _id: "PY" },
];


const Cities = () => {
  const { lang } = useContext(SidebarContext);
  const { t } = useTranslation();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [cities, setCities] = useState([]);
  const [filteredCities, setFilteredCities] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [cityName, setCityName] = useState("");
  const [editCityId, setEditCityId] = useState(null);
  const [selectedState, setSelectedState] = useState("");

  const {
    totalResults,
    resultsPerPage,
    serviceData,
    handleChangePage,
    currentPage,
  } = useFilter(cities);

  const fetchCities = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${SERVER}/v1/admin/access-control/city?page=1&limit=10`, config);
      if (res.data) {
        setCities(res.data.data?.cities);
        setFilteredCities(
          res.data?.data?.cities?.slice((currentPage - 1) * 10, currentPage * 10)
        );
      }
    } catch (err) {
      console.error(err.message);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCities();
  }, []);

  useEffect(() => {
    if (searchText === "") {
      setFilteredCities(cities);
    } else {
      const filtered = cities.filter(
        (city) =>
          city?.name?.toLowerCase()?.includes(searchText.toLowerCase()) ||
          city?.state?.toLowerCase()?.includes(searchText.toLowerCase())
      );
      setFilteredCities(filtered);
    }
  }, [searchText, cities]);

  useEffect(() => {
    setFilteredCities(
      serviceData?.slice((currentPage - 1) * 10, currentPage * 10)
    );
  }, [currentPage, serviceData]);

  const handleOpenDialog = (city = null) => {
    if (city) {
      setEditCityId(city._id);
      setCityName(city.name)
      setSelectedState(city?.state)
    } else {
      setEditCityId(null);
      setCityName("");
      setSelectedState('')
    }
    setDialogOpen(true);
  };

  const handleSaveCity = async () => {
    if (!cityName || !selectedState) {
      notifyError("All fields are mandatory");
      return;
    }
    try {
      if (editCityId) {
        await axios.patch(`${SERVER}/v1/admin/access-control/city/${editCityId}`, {
          name: cityName,
          state: selectedState
        }, config);
      } else {
        await axios.post(`${SERVER}/v1/admin/access-control/city/`, {
          name: cityName,
          state: selectedState
        }, config);
      }
      notifySuccess("Success")
      setDialogOpen(false);
      fetchCities();
    } catch (error) {
      console.error("Error saving city:", error);
    }
  };

  return (
    <>
      <PageTitle>Cities</PageTitle>

      <AnimatedContent>
        <Card className="min-w-0 shadow-xs overflow-hidden bg-white dark:bg-gray-800 mb-5">
          <CardBody>
            <form className="py-3 grid gap-4 lg:gap-6 xl:gap-6 md:flex xl:flex">
              <div className="flex-grow">
                <Input
                  type="search"
                  value={searchText}
                  placeholder={"Search by name"}
                  onChange={(e) => setSearchText(e.target.value)}
                />
              </div>

              <div className="w-full md:w-56 lg:w-56 xl:w-56">
                <Button
                  onClick={() => handleOpenDialog()}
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
        <TableLoading row={12} col={7} width={163} height={20} />
      ) : error ? (
        <span className="text-center mx-auto text-red-500">{error}</span>
      ) : filteredCities.length !== 0 ? (
        <TableContainer className="mb-8 rounded-b-lg">
          <Table>
            <TableHeader>
              <tr>
                <TableCell>Name</TableCell>
                <TableCell>State</TableCell>
                <TableCell className="text-right">{t("StaffActionsTbl")}</TableCell>
              </tr>
            </TableHeader>

            <CitiesTable
              cities={filteredCities}
              handleOpenDialog={handleOpenDialog}
              fetchCities={fetchCities}
              lang={lang}
              onEdit={handleOpenDialog}
              setSelectedState={setSelectedState}
              setCityName={setCityName}
            />
          </Table>
          {searchText === "" && (
            <TableFooter>
              <Pagination
                totalResults={totalResults}
                resultsPerPage={resultsPerPage}
                onChange={handleChangePage}
                label="Table navigation"
              />
            </TableFooter>
          )}
        </TableContainer>
      ) : (
        <NotFound title="Sorry, There are no cities right now." />
      )}

      {/* Modal Dialog */}
      <Modal isOpen={dialogOpen} onClose={() => setDialogOpen(false)}>
        <ModalHeader>{editCityId ? "Edit City" : "Add City"}</ModalHeader>
        <ModalBody>
          {/* State Selector */}
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Select State
          </label>
          <select
            className="w-full px-3 py-2 mb-4 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-blue-300 dark:bg-gray-700 dark:text-white"
            value={selectedState}
            onChange={(e) => setSelectedState(e.target.value)}
          >
            <option value="">Select a state</option>
            {statesList.map((state) => (
              <option key={state._id} value={state.name}>
                {state.name}
              </option>
            ))}
          </select>

          {/* City Input */}
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            City Name
          </label>
          <Input
            className="mt-1"
            placeholder="Enter city name"
            value={cityName}
            onChange={(e) => setCityName(e.target.value)}
          />
        </ModalBody>
        <ModalFooter>
          <Button layout="outline" onClick={() => setDialogOpen(false)}>
            Cancel
          </Button>
          <Button onClick={handleSaveCity}>
            {editCityId ? "Update" : "Save"}
          </Button>
        </ModalFooter>
      </Modal>

    </>
  );
};

export default Cities;
