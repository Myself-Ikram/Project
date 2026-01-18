import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { axiosRequest } from '../../utlis/axiosConfig';

const AssetForm = () => {
    const { projectId, itemId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const isEditMode = itemId !== 'new';

    const [categories, setCategories] = useState([]);
    const [locations, setLocations] = useState([]);

    // State to hold validation errors
    const [errors, setErrors] = useState({});

    const [formData, setFormData] = useState({
        assetCode: '',
        category: '',
        description: '',
        modelMake: '',
        barcodeSerialOn: '',
        location: '',
        actualLocation: '',
        departmentUser: '',
        acquisitionDate: '',
        cost: '',
        physicalCondition: 'Good',
        lastVerification: '',
        disposed: false,
        remarks: '',
        disposalDate: ''
    });

    // Effect to fetch categories
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axiosRequest({ url: '/categories', method: 'GET' });
                if (Array.isArray(response)) setCategories(response);
            } catch (error) {
                console.error("Failed to fetch categories:", error);
            }
        };
        fetchCategories();
    }, []);

    // Effect to fetch locations
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const data = await axiosRequest({ url: "/client/auth/specific" });
                setLocations(data.locations || []);
            } catch (error) {
                console.error("Error fetching profile:", error);
            }
        };
        fetchProfile();
    }, []);

    // Effect to populate form data for new or edit mode
    useEffect(() => {
        if (isEditMode) {
            const itemToEdit = location.state?.itemData;
            if (itemToEdit) {
                setFormData({
                    assetCode: itemToEdit.assetCode || '',
                    category: itemToEdit.category?._id || itemToEdit.category || '',
                    description: itemToEdit.assetDescription || itemToEdit.description || '',
                    modelMake: itemToEdit.makeModel || itemToEdit.modelMake || '',
                    barcodeSerialOn: itemToEdit.serialNo || itemToEdit.barcodeSerialOn || '',
                    location: itemToEdit.location?._id || itemToEdit.location || '',
                    actualLocation: itemToEdit.actualLocation || '',
                    departmentUser: itemToEdit.departmentUser || '',
                    acquisitionDate: itemToEdit.acquisitionDate ? new Date(itemToEdit.acquisitionDate).toISOString().split('T')[0] : '',
                    cost: itemToEdit.cost || itemToEdit.acquisitionCost || '',
                    physicalCondition: itemToEdit.physicalCondition || 'Good',
                    lastVerification: (itemToEdit.lastVerification || itemToEdit.lastVerificationDate) ? new Date(itemToEdit.lastVerification || itemToEdit.lastVerificationDate).toISOString().split('T')[0] : '',
                    disposed: itemToEdit.disposed === 'yes' || itemToEdit.disposed === true,
                    disposalDate: itemToEdit.disposalDate ? new Date(itemToEdit.disposalDate).toISOString().split('T')[0] : '',
                    remarks: itemToEdit.remarks || ''
                });
            } else {
                navigate(`/project/asset/${projectId}`);
            }
        } else {
            // Reset form for 'new' mode
            setFormData({
                assetCode: '', category: '', description: '', modelMake: '', barcodeSerialOn: '',
                location: '', actualLocation: '', departmentUser: '', acquisitionDate: '',
                cost: '', physicalCondition: 'Good', lastVerification: '', disposed: false,
                disposalDate: '', remarks: ''
            });
        }
    }, [itemId, isEditMode, navigate, projectId, location.state]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));

        // Clear the error for the field being edited
        if (errors[name]) {
            setErrors(prevErrors => {
                const newErrors = { ...prevErrors };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const handleDisposeToggle = (value) => {
        setFormData(prev => ({
            ...prev,
            disposed: value,
            disposalDate: value ? prev.disposalDate : '' // Clear disposal date if toggled to No
        }));
        // If toggling to 'No', clear any potential disposalDate error
        if (!value && errors.disposalDate) {
            setErrors(prevErrors => {
                const newErrors = { ...prevErrors };
                delete newErrors.disposalDate;
                return newErrors;
            });
        }
    };

    const validateForm = () => {
        const newErrors = {};
        // List of all fields that must be filled
        const requiredFields = [
            'assetCode', 'category', 'description', 'modelMake', 'barcodeSerialOn',
            'location', 'actualLocation', 'departmentUser', 'acquisitionDate',
            'cost', 'physicalCondition', 'lastVerification', 'remarks'
        ];

        requiredFields.forEach(field => {
            if (!formData[field] || formData[field].toString().trim() === '') {
                newErrors[field] = 'This field is required.';
            }
        });

        // Conditional validation for disposalDate
        if (formData.disposed && !formData.disposalDate) {
            newErrors.disposalDate = 'Disposal date is required when asset is disposed.';
        }

        setErrors(newErrors);
        // Return true if no errors, false otherwise
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Stop submission if validation fails
        if (!validateForm()) {
            alert('Please fill out all mandatory fields.');
            return;
        }

        const payload = {
            projectId,
            location: formData.location,
            category: formData.category,
            assetCode: formData.assetCode,
            description: formData.description,
            modelMake: formData.modelMake,
            barcodeSerialOn: formData.barcodeSerialOn,
            actualLocation: formData.actualLocation,
            departmentUser: formData.departmentUser,
            acquisitionDate: formData.acquisitionDate || null,
            physicalCondition: formData.physicalCondition,
            cost: Number(formData.cost) || null,
            lastVerification: formData.lastVerification || null,
            disposed: formData.disposed ? 'yes' : 'no',
            remarks: formData.remarks,
            disposalDate: formData.disposed ? formData.disposalDate : undefined
        };

        try {
            if (isEditMode) {
                await axiosRequest({
                    url: `/project/assests/${itemId}`,
                    method: "PATCH",
                    data: payload,
                });
                alert('Asset has been updated!');
            } else {
                await axiosRequest({
                    url: `/project/assests`,
                    method: "POST",
                    data: payload,
                });
                alert('New asset has been added!');
            }
            navigate(`/project/asset/${projectId}`);
        } catch (error) {
            console.error("Failed to submit asset data:", error);
            alert('An error occurred. Please try again.');
        }
    };

    return (
        <div className="p-4 md:p-8 bg-gray-100 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-6">
                    {isEditMode ? 'Edit Asset' : 'Add New Asset'}
                </h1>
                <div className="bg-white p-8 rounded-xl shadow-md">
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">

                        {/* Fields now have error handling */}
                        <div>
                            <label htmlFor="assetCode" className="block mb-2 text-sm font-medium text-gray-700">Asset code/ID:</label>
                            <input type="text" name="assetCode" id="assetCode" value={formData.assetCode} onChange={handleChange} className={`input bg-white w-full rounded-lg ${errors.assetCode ? 'border-red-500' : 'border-blue-300'}`} />
                            {errors.assetCode && <p className="text-red-500 text-xs mt-1">{errors.assetCode}</p>}
                        </div>

                        <div>
                            <label htmlFor="category" className="block mb-2 text-sm font-medium text-gray-700">Category:</label>
                            <select name="category" id="category" value={formData.category} onChange={handleChange} className={`select bg-white w-full rounded-lg ${errors.category ? 'border-red-500' : 'border-blue-300'}`}>
                                <option disabled value="">Select Category</option>
                                {categories.map(cat => (<option key={cat._id} value={cat._id}>{cat.name}</option>))}
                            </select>
                            {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
                        </div>

                        <div className="md:col-span-2">
                            <label htmlFor="description" className="block mb-2 text-sm font-medium text-gray-700">Asset Description:</label>
                            <textarea name="description" id="description" rows="3" value={formData.description} onChange={handleChange} className={`textarea bg-white w-full rounded-lg ${errors.description ? 'border-red-500' : 'border-blue-300'}`}></textarea>
                            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                        </div>

                        <div>
                            <label htmlFor="modelMake" className="block mb-2 text-sm font-medium text-gray-700">Make/Model</label>
                            <input type="text" name="modelMake" id="modelMake" value={formData.modelMake} onChange={handleChange} className={`input bg-white w-full rounded-lg ${errors.modelMake ? 'border-red-500' : 'border-blue-300'}`} />
                            {errors.modelMake && <p className="text-red-500 text-xs mt-1">{errors.modelMake}</p>}
                        </div>

                        <div>
                            <label htmlFor="barcodeSerialOn" className="block mb-2 text-sm font-medium text-gray-700">Serial no/Bar code:</label>
                            <input type="text" name="barcodeSerialOn" id="barcodeSerialOn" value={formData.barcodeSerialOn} onChange={handleChange} className={`input bg-white w-full rounded-lg ${errors.barcodeSerialOn ? 'border-red-500' : 'border-blue-300'}`} />
                            {errors.barcodeSerialOn && <p className="text-red-500 text-xs mt-1">{errors.barcodeSerialOn}</p>}
                        </div>

                        <div>
                            <label htmlFor="location" className="block mb-2 text-sm font-medium text-gray-700">Location As per (FAR):</label>
                            <select name="location" id="location" value={formData.location} onChange={handleChange} className={`select bg-white w-full rounded-lg ${errors.location ? 'border-red-500' : 'border-blue-300'}`}>
                                <option disabled value="">Select Location</option>
                                {locations.map(loc => (<option key={loc._id} value={loc._id}>{loc.name}</option>))}
                            </select>
                            {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                        </div>

                        <div>
                            <label htmlFor="actualLocation" className="block mb-2 text-sm font-medium text-gray-700">Actual Location(as Found):</label>
                            <input type="text" name="actualLocation" id="actualLocation" value={formData.actualLocation} onChange={handleChange} className={`input bg-white w-full rounded-lg ${errors.actualLocation ? 'border-red-500' : 'border-blue-300'}`} />
                            {errors.actualLocation && <p className="text-red-500 text-xs mt-1">{errors.actualLocation}</p>}
                        </div>

                        <div>
                            <label htmlFor="departmentUser" className="block mb-2 text-sm font-medium text-gray-700">Department/User:</label>
                            <input type="text" name="departmentUser" id="departmentUser" value={formData.departmentUser} onChange={handleChange} className={`input bg-white w-full rounded-lg ${errors.departmentUser ? 'border-red-500' : 'border-blue-300'}`} />
                            {errors.departmentUser && <p className="text-red-500 text-xs mt-1">{errors.departmentUser}</p>}
                        </div>

                        <div>
                            <label htmlFor="acquisitionDate" className="block mb-2 text-sm font-medium text-gray-700">Acquisition Date:</label>
                            <input type="date" name="acquisitionDate" id="acquisitionDate" value={formData.acquisitionDate} onChange={handleChange} className={`input bg-white w-full rounded-lg ${errors.acquisitionDate ? 'border-red-500' : 'border-blue-300'}`} />
                            {errors.acquisitionDate && <p className="text-red-500 text-xs mt-1">{errors.acquisitionDate}</p>}
                        </div>

                        <div>
                            <label htmlFor="cost" className="block mb-2 text-sm font-medium text-gray-700">Acquisition cost:</label>
                            <input type="number" name="cost" id="cost" value={formData.cost} onChange={handleChange} className={`input bg-white w-full rounded-lg ${errors.cost ? 'border-red-500' : 'border-blue-300'}`} />
                            {errors.cost && <p className="text-red-500 text-xs mt-1">{errors.cost}</p>}
                        </div>

                        <div>
                            <label htmlFor="physicalCondition" className="block mb-2 text-sm font-medium text-gray-700">Physical Condition</label>
                            <select name="physicalCondition" id="physicalCondition" value={formData.physicalCondition} onChange={handleChange} className={`select bg-white w-full rounded-lg ${errors.physicalCondition ? 'border-red-500' : 'border-blue-300'}`}>
                                <option value="Good">Good</option>
                                <option value="Fair">Fair</option>
                                <option value="Obsolete">Obsolete</option>
                            </select>
                            {errors.physicalCondition && <p className="text-red-500 text-xs mt-1">{errors.physicalCondition}</p>}
                        </div>

                        <div>
                            <label htmlFor="lastVerification" className="block mb-2 text-sm font-medium text-gray-700">Date of last Verification:</label>
                            <input type="date" name="lastVerification" id="lastVerification" value={formData.lastVerification} onChange={handleChange} className={`input bg-white w-full rounded-lg ${errors.lastVerification ? 'border-red-500' : 'border-blue-300'}`} />
                            {errors.lastVerification && <p className="text-red-500 text-xs mt-1">{errors.lastVerification}</p>}
                        </div>


                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-700">Disposed?</label>
                            <div className="flex gap-2">
                                <button type="button" onClick={() => handleDisposeToggle(true)} className={`btn btn-sm rounded-full w-20 ${formData.disposed ? 'bg-blue-600 text-white border-blue-600' : 'btn-outline border-blue-600 text-blue-600'}`}>Yes</button>
                                <button type="button" onClick={() => handleDisposeToggle(false)} className={`btn btn-sm rounded-full w-20 ${!formData.disposed ? 'bg-blue-600 text-white border-blue-600' : 'btn-outline border-blue-600 text-blue-600'}`}>No</button>
                            </div>
                        </div>

                        {formData.disposed && (
                            <div>
                                <label htmlFor="disposalDate" className="block mb-2 text-sm font-medium text-gray-700">Disposal Date:</label>
                                <input type="date" name="disposalDate" id="disposalDate" value={formData.disposalDate} onChange={handleChange} className={`input bg-white w-full rounded-lg ${errors.disposalDate ? 'border-red-500' : 'border-blue-300'}`} />
                                {errors.disposalDate && <p className="text-red-500 text-xs mt-1">{errors.disposalDate}</p>}
                            </div>
                        )}

                        <div className="md:col-span-2">
                            <label htmlFor="remarks" className="block mb-2 text-sm font-medium text-gray-700">Remarks / Observations:</label>
                            <textarea name="remarks" id="remarks" rows="3" value={formData.remarks} onChange={handleChange} className={`textarea bg-white w-full rounded-lg ${errors.remarks ? 'border-red-500' : 'border-blue-300'}`}></textarea>
                            {errors.remarks && <p className="text-red-500 text-xs mt-1">{errors.remarks}</p>}
                        </div>

                        <div className="md:col-span-2 mt-4 flex justify-center">
                            <button type="submit" className="btn bg-blue-600 hover:bg-blue-700 text-white border-none rounded-lg px-12">Submit</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AssetForm;
