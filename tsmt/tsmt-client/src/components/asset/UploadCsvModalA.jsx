import React, { useRef, useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { axiosRequest } from "../../utlis/axiosConfig"; // Assuming this utility exists
import { useParams } from "react-router-dom";

// These column names must exactly match the headers in the user's uploaded Excel file.
// They are based on your Asset.js schema.
const EXPECTED_EXCEL_HEADERS = [
    "location", "category", "assetCode", "description", "modelMake",
    "barcodeSerialOn", "actualLocation", "departmentUser", "acquisitionDate",
    "physicalCondition", "cost", "lastVerification", "disposed",
    "disposalDate", "remarks"
];

const UploadAssetModal = ({ open, onClose, onSuccess }) => {
    const fileInputRef = useRef();
    const { projectId } = useParams();

    const [processedData, setProcessedData] = useState([]);
    const [locations, setLocations] = useState([]);
    const [categories, setCategories] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [dataLoading, setDataLoading] = useState(true);

    useEffect(() => {
        if (open) {
            const fetchRequiredData = async () => {
                setDataLoading(true);
                setError("");
                try {
                    // Fetch profile (for locations) and categories concurrently
                    const [profileResponse, categoriesResponse] = await Promise.all([
                        axiosRequest({ url: "/client/auth/specific" }),
                        axiosRequest({ url: "/categories" })
                    ]);

                    setLocations(profileResponse.locations || []);
                    setCategories(categoriesResponse || []);

                } catch (error) {
                    setError("Could not fetch required data (locations/categories). Please try again later.");
                    console.error("Error fetching initial data:", error);
                } finally {
                    setDataLoading(false);
                }
            };
            fetchRequiredData();
        }
    }, [open]);

    const handleFileChange = (e) => {
        setError("");
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (evt) => {
            try {
                const bstr = evt.target.result;
                const wb = XLSX.read(bstr, { type: "binary", cellDates: true });
                const wsname = wb.SheetNames[0];
                const ws = wb.Sheets[wsname];
                const data = XLSX.utils.sheet_to_json(ws, { defval: "" });

                if (data.length === 0) {
                    setError("The uploaded file is empty or could not be read.");
                    setProcessedData([]);
                    return;
                }

                // --- 1. Validate Headers ---
                const originalHeaders = Object.keys(data[0]);
                const missing = EXPECTED_EXCEL_HEADERS.filter(h => !originalHeaders.includes(h));
                if (missing.length > 0) {
                    setError(`Missing required columns from file: ${missing.join(", ")}`);
                    setProcessedData([]);
                    return;
                }

                // --- 2. Create Name-to-ID Maps for Validation ---
                const locationNameToIdMap = new Map(
                    locations.map(loc => [String(loc.name).toLowerCase(), loc._id])
                );
                const categoryNameToIdMap = new Map(
                    categories.map(cat => [String(cat.name).toLowerCase(), cat._id])
                );

                // --- 3. Process and Validate Each Row ---
                const finalData = data.map((row, index) => {
                    const rowNum = index + 2; // Excel rows are 1-based, plus 1 for header

                    // Map location name to ID
                    const locationName = String(row.location || "").toLowerCase();
                    const locationId = locationNameToIdMap.get(locationName);
                    if (!locationId) {
                        throw new Error(`Location "${row.location}" in row ${rowNum} does not match any existing location.`);
                    }

                    // Map category name to ID
                    const categoryName = String(row.category || "").toLowerCase();
                    const categoryId = categoryNameToIdMap.get(categoryName);
                    if (!categoryId) {
                        throw new Error(`Category "${row.category}" in row ${rowNum} does not match any existing category.`);
                    }

                    // Handle conditional disposalDate
                    const isDisposed = String(row.disposed || "").toLowerCase() === 'yes';

                    return {
                        ...row,
                        projectId: projectId,
                        location: locationId,
                        category: categoryId,
                        // Ensure cost is a number, default to 0 if invalid
                        cost: Number(row.cost) || 0,
                        // Conditionally set disposalDate
                        disposalDate: isDisposed ? row.disposalDate : undefined,
                    };
                });

                setProcessedData(finalData);

            } catch (err) {
                console.error("Error processing file:", err);
                setError(err.message || "Failed to process the file. Please check the data and try again.");
                setProcessedData([]);
            }
        };
        reader.readAsBinaryString(file);
    };

    const handleSubmit = async () => {
        setLoading(true);
        setError("");

        const payload = {
            assets: processedData
        };

        try {
            await axiosRequest({
                url: "/project/assests/upload/many", // Updated API endpoint
                method: "POST",
                data: payload,
            });
            setLoading(false);
            alert('Successfully added assets.');
            onSuccess();
            onClose();
        } catch (err) {
            setError(err.response?.data?.message || "Failed to upload assets. Please try again.");
            setLoading(false);
        }
    };

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-xl shadow-lg p-8 w-full max-w-lg relative">
                <button className="absolute top-3 right-4 text-gray-400 hover:text-gray-700 text-2xl" onClick={onClose}>
                    &times;
                </button>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Upload Asset Inventory</h2>
                <div className="mb-4">
                    <label className="block mb-2 font-medium text-gray-700">Upload Excel/CSV file</label>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        className="block w-full border border-blue-300 rounded-lg px-3 py-2 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        onChange={handleFileChange}
                        disabled={dataLoading}
                    />
                    {dataLoading && (
                        <p className="text-sm text-gray-500 mt-1">Loading required data...</p>
                    )}
                </div>
                <div className="mb-4">
                    <p className="font-semibold text-gray-700 mb-1">Required Excel Headings:</p>
                    <ul className="list-disc ml-6 text-sm text-gray-600 grid grid-cols-2 gap-x-4">
                        {EXPECTED_EXCEL_HEADERS.map((h) => <li key={h}>{h}</li>)}
                    </ul>
                </div>
                {error && (
                    <div className="mb-4 text-red-600 font-semibold">{error}</div>
                )}
                <button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg px-8 py-2 mt-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    onClick={handleSubmit}
                    disabled={!processedData.length || loading || dataLoading}
                >
                    {loading ? "Uploading..." : "Submit"}
                </button>
            </div>
        </div>
    );
};

export default UploadAssetModal;
