import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { axiosRequest } from "../../utlis/axiosConfig";

// --- MOCK DATA & API SIMULATION ---
// This would be in a separate API service file in a real app.
const generateMockData = (count) => {
    const sampleBrands = ['Toyota', 'Honda', 'Ford', 'Tesla', 'BMW', 'Audi'];
    const sampleModels = ['Camry', 'Civic', 'F-150', 'Model S', 'X5', 'A4'];
    return Array.from({ length: count }, (_, i) => ({
        id: 1001 + i,
        location: `City-${(i % 5) + 1}`,
        brandName: sampleBrands[i % sampleBrands.length],
        vehicleModel: sampleModels[i % sampleModels.length],
        colour: 'Black',
        engine: `EN-G${1001 + i}`,
        vinChassisNo: `VIN${2024000 + i}`,
        vehicleRegNo: `KA-0${(i % 5) + 1}-AB-${1000 + i}`,
        regDate: `2023-05-15`,
        financier: (i % 3 === 0) ? 'Self' : `FinanceCorp-${(i % 2) + 1}`,
        purchaseBillNo: `BILL${9000 + i}`,
        purchaseDate: `2023-04-20`,
        costPrice: 1500000 + (i * 10000),
        vehicleUser: `User ${i + 1}`,
        ageing: `${30 + i} days`,
        details: 'Standard service history available. No major issues reported.'
    }));
};

const MOCK_DB = generateMockData(50);

// Simulate fetching a single item by its ID
const fetchInventoryItem = async (id) => {
    console.log(`Fetching item with id: ${id}`);
    // In a real app, this would be an API call: `await axios.get('/api/inventory/${id}')`
    return new Promise(resolve =>
        setTimeout(() => resolve(MOCK_DB.find(item => item.id === parseInt(id))), 500)
    );
};


const REQUIRED_FIELDS = [
    "location",
    "brandName",
    "vehicleModel",
    "colour",
    "engine",
    "vinChassisNo",
    "vehicleRegNo",
    "regDate",
    "financier",
    "purchaseBillNo",
    "purchaseDate",
    "costPrice",
    "vehicleUser",
    "ageing",
    "details"
];

const InventoryForm = () => {
    const { itemId, projectId } = useParams();
    const navigate = useNavigate();

    const location = useLocation();
    const isEditMode = itemId !== 'new';

    // Get item from location.state if present
    const passedItem = location.state?.item;

    const [formData, setFormData] = useState({
        location: '',
        brandName: '',
        vehicleModel: '',
        colour: '',
        engine: '',
        vinChassisNo: '',
        vehicleRegNo: '',
        regDate: '',
        financier: '',
        purchaseBillNo: '',
        purchaseDate: '',
        costPrice: '',
        vehicleUser: '',
        ageing: '',
        details: '',
    });

    const [profile, setProfile] = useState(null);
    const [locations, setLocations] = useState([]);
    const [error, setError] = useState('');
    const fetchProfile = async () => {
        try {
            const data = await axiosRequest({ url: "/client/auth/specific" });
            setProfile(data);
            setLocations(data.locations || []);
        } catch (error) {
            console.error("Error fetching profile:", error);
        }
    };
    useEffect(() => {

        fetchProfile();
    }, []);

    useEffect(() => {
        if (isEditMode) {
            if (passedItem) {
                setFormData({
                    location: passedItem?.location?._id,
                    brandName: passedItem.brandName,
                    vehicleModel: passedItem.vehicleModel,
                    colour: passedItem.colour,
                    engine: passedItem.engine,
                    vinChassisNo: passedItem.vinChassisNo,
                    vehicleRegNo: passedItem.vehicleRegNo,
                    regDate: passedItem.regDate,
                    financier: passedItem.financier,
                    purchaseBillNo: passedItem.purchaseBillNo,
                    purchaseDate: passedItem.purchaseDate,
                    costPrice: passedItem.costPrice,
                    vehicleUser: passedItem.vehicleUser,
                    ageing: passedItem.ageing,
                    details: passedItem.details,
                });
            }

        } else {
            setFormData({
                location: '', brandName: '', vehicleModel: '', colour: '',
                engine: '', vinChassisNo: '', vehicleRegNo: '', regDate: '',
                financier: '', purchaseBillNo: '', purchaseDate: '', costPrice: '',
                vehicleUser: '', ageing: '', details: '',
            });
        }
    }, [itemId, isEditMode, passedItem, projectId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const mapFormToSchema = (formData) => ({
        projectId,
        location: formData.location, // send location id
        brand: formData.brandName,
        model: formData.vehicleModel,
        engineNo: formData.engine,
        chasisNo: formData.vinChassisNo,
        registrationNo: formData.vehicleRegNo,
        regisDate: formData.regDate,
        financier: formData.financier,
        purchaseBillNo: formData.purchaseBillNo,
        purchaseDate: formData.purchaseDate,
        costPrice: Number(formData.costPrice),
        vehicleUser: formData.vehicleUser,
        ageing: formData.ageing,
        details: formData.details,
        colour: formData?.colour

    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        // Validate all fields
        for (let key of REQUIRED_FIELDS) {
            if (!formData[key] || (typeof formData[key] === "string" && formData[key].trim() === "")) {
                setError("Please fill all details.");
                return;
            }
        }
        // Validate location is an id (not name)
        console.log({ locations, data: formData.location });

        if (!locations.find(loc => loc._id === formData.location)) {

            setError("Please select a valid location.");
            return;
        }
        const payload = mapFormToSchema(formData);
        try {
            if (isEditMode) {
                await axiosRequest({
                    url: `/project/vehicle/${itemId}`,
                    method: "PATCH",
                    data: payload,
                });
                alert(`Vehicle updated!`);
            } else {
                await axiosRequest({
                    url: `/project/vehicle`,
                    method: "POST",
                    data: payload,
                });
                alert('New vehicle has been added!');
            }
            navigate(`/project/inventory/${projectId}`);
        } catch (err) {
            setError("Failed to save vehicle.");
        }
    };

    return (
        <div className="p-4 md:p-8 bg-gray-100 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    {isEditMode ? 'Edit Inventory' : 'Add New Inventory'}
                </h1>

                {/* Form Card with fixed white background */}
                <div className="bg-white p-8 rounded-xl shadow-md">
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">

                            {/* --- Form Fields --- */}
                            {/* Note: using specific classes like border-blue-300 and bg-white to ensure theme consistency */}

                            <div>
                                <label htmlFor="location" className="block mb-2 text-sm font-medium text-gray-700">Location</label>
                                <select
                                    name="location"
                                    id="location"
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="select bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg"
                                    required
                                >
                                    <option disabled value="">Select Location</option>
                                    {locations.map(loc => (
                                        <option key={loc._id} value={loc._id}>{loc.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label htmlFor="brandName" className="block mb-2 text-sm font-medium text-gray-700">Brand name</label>
                                <input type="text" name="brandName" id="brandName" value={formData.brandName} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="vehicleModel" className="block mb-2 text-sm font-medium text-gray-700">Model</label>
                                <input type="text" name="vehicleModel" id="vehicleModel" value={formData.vehicleModel} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="colour" className="block mb-2 text-sm font-medium text-gray-700">Colour</label>
                                <input type="text" name="colour" id="colour" value={formData.colour} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="engine" className="block mb-2 text-sm font-medium text-gray-700">Engine No</label>
                                <input type="text" name="engine" id="engine" value={formData.engine} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="vinChassisNo" className="block mb-2 text-sm font-medium text-gray-700">Vin/chassis No</label>
                                <input type="text" name="vinChassisNo" id="vinChassisNo" value={formData.vinChassisNo} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="vehicleRegNo" className="block mb-2 text-sm font-medium text-gray-700">Vehicle Reg No</label>
                                <input type="text" name="vehicleRegNo" id="vehicleRegNo" value={formData.vehicleRegNo} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="regDate" className="block mb-2 text-sm font-medium text-gray-700">Reg Date</label>
                                <input type="date" name="regDate" id="regDate" value={formData.regDate} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="financier" className="block mb-2 text-sm font-medium text-gray-700">Financier</label>
                                <input type="text" name="financier" id="financier" value={formData.financier} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="purchaseBillNo" className="block mb-2 text-sm font-medium text-gray-700">Purchase bill No</label>
                                <input type="text" name="purchaseBillNo" id="purchaseBillNo" value={formData.purchaseBillNo} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="purchaseDate" className="block mb-2 text-sm font-medium text-gray-700">Purchase date</label>
                                <input type="date" name="purchaseDate" id="purchaseDate" value={formData.purchaseDate} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="costPrice" className="block mb-2 text-sm font-medium text-gray-700">Cost price</label>
                                <input type="number" name="costPrice" id="costPrice" value={formData.costPrice} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="vehicleUser" className="block mb-2 text-sm font-medium text-gray-700">Vehicle user</label>
                                <input type="text" name="vehicleUser" id="vehicleUser" value={formData.vehicleUser} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div>
                                <label htmlFor="ageing" className="block mb-2 text-sm font-medium text-gray-700">Ageing</label>
                                <input type="text" name="ageing" id="ageing" value={formData.ageing} onChange={handleChange} className="input bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required />
                            </div>

                            <div className="md:col-span-2">
                                <label htmlFor="details" className="block mb-2 text-sm font-medium text-gray-700">Details</label>
                                <textarea name="details" id="details" rows="4" value={formData.details} onChange={handleChange} className="textarea bg-white w-full border-blue-300 focus:border-blue-500 focus:ring-blue-500 rounded-lg" required></textarea>
                            </div>
                        </div>
                        {error && <div className="text-red-600 font-semibold mt-4">{error}</div>}
                        <div className="mt-8 flex justify-center">
                            {/* Submit button with fixed color that won't change in dark mode */}
                            <button type="submit" className="btn bg-blue-600 hover:bg-blue-700 text-white border-none rounded-lg px-12">
                                Submit
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default InventoryForm;
