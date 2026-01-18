import React, { useRef, useState, useEffect } from "react";
import * as XLSX from "xlsx";
import { axiosRequest } from "../../utlis/axiosConfig"; // Assuming this utility exists
import { useParams } from "react-router-dom";

// These are the exact column names expected in the user's uploaded Excel file
const EXPECTED_EXCEL_HEADERS = [
    "location", "brand", "model", "colour", "engineNo", "chasisNo",
    "registrationNo", "regisDate", "financier", "purchaseBillNo",
    "purchaseDate", "costPrice", "vehicleUser", "ageing", "details"
];

const UploadCsvModal = ({ open, onClose, onSuccess }) => {
    const fileInputRef = useRef();
    const { projectId } = useParams();

    const [processedData, setProcessedData] = useState([]);
    const [locations, setLocations] = useState([]);
    const [profile, setProfile] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (open) {
            const fetchProfile = async () => {
                try {
                    const data = await axiosRequest({ url: "/client/auth/specific" });
                    setProfile(data);
                    setLocations(data.locations || []);
                } catch (error) {
                    setError("Could not fetch profile data. Please try again later.");
                    console.error("Error fetching profile:", error);
                }
            };
            fetchProfile();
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

                const originalHeaders = Object.keys(data[0]);
                const missing = EXPECTED_EXCEL_HEADERS.filter(h => !originalHeaders.includes(h));

                if (missing.length > 0) {
                    setError(`Missing required columns from file: ${missing.join(", ")}`);
                    setProcessedData([]);
                    return;
                }

                const locationNameToIdMap = new Map(
                    locations.map(loc => [loc.name.toLowerCase(), loc._id])
                );

                // --- SIMPLIFIED LOGIC ---
                const finalData = data.map((row, index) => {
                    const locationName = row.location;

                    const locationId = locationNameToIdMap.get(String(locationName).toLowerCase());
                    if (!locationId) {
                        throw new Error(`Location "${locationName}" in row ${index + 2} does not match any existing location.`);
                    }

                    // Spread all properties from the original row,
                    // then overwrite/add the necessary fields.
                    return {
                        ...row,
                        location: locationId,
                        projectId: projectId,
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
            vehicles: processedData
        };

        try {
            await axiosRequest({
                url: "/project/vehicle/upload/many",
                method: "POST",
                data: payload,
            });
            setLoading(false);
            alert('Successfully added items')
            onSuccess();
            onClose();
        } catch (err) {
            setError("Failed to upload. Please try again.");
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
                <h2 className="text-2xl font-bold mb-4 text-gray-800">Upload Inventory CSV</h2>
                <div className="mb-4">
                    <label className="block mb-2 font-medium text-gray-700">Upload Excel/CSV file</label>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".xlsx,.xls,.csv"
                        className="block w-full border border-blue-300 rounded-lg px-3 py-2 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                        onChange={handleFileChange}
                        disabled={locations.length === 0}
                    />
                    {locations.length === 0 && !error && (
                        <p className="text-sm text-gray-500 mt-1">Loading profile data...</p>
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
                    disabled={!processedData.length || loading}
                >
                    {loading ? "Uploading..." : "Submit"}
                </button>
            </div>
        </div>
    );
};

export default UploadCsvModal;
