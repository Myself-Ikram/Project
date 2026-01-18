import React, { useState, useEffect } from 'react';
import { Input, Button, Select, Modal, Card, Label, Alert } from '@windmill/react-ui';
import { FaEdit, FaTrash, FaPlus, FaUpload } from 'react-icons/fa';
import axios from 'axios';
import { SERVER } from '../constant/constant';
import { config, mulConfig } from '../App';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';

export const indianStates = [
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

const HospitalEditPage = () => {
    const [loading, setIsLoading] = useState(true)
    const id = localStorage.getItem('hospitalId')
    const [formData, setFormData] = useState({
        hospitalName: '',
        address: '',
        state: '',
        cityId: '',
        phoneNumber: '',
        email: '',
        bankName: '',
        accountNumber: '',
        accountHolderName: '',
        bankCity: '',
        ifscCode: '',
        upiId: '',
        settlementPin: ''
    });
    const [imagesRemove, setImagesRemove] = useState([])
    const [cities, setCities] = useState([])
    const [myStates, setMyStates] = useState([])
    const fetchData = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/admin/access-control/hospital/${id}`, config).then(res => {
            if (res.data) {
                setImagesRemove([])
                setImages([])
                setFormData({ ...res.data?.hospital, ...res.data?.hospital?.bankDetails, state: res.data?.hospital?.cityId?.state, cityId: res.data?.hospital?.cityId?.id })
            }
        }).catch(err => {
            console.log(err?.message);

        }).finally(() => setIsLoading(false))
    }
    const fetchCities = async () => {
        try {
            const res = await axios.get(`${SERVER}/v1/admin/access-control/city`, config);
            if (res.data) {
                setCities(res.data.data?.cities);
                const states = [...new Map(res.data.data?.cities?.map(({ state }) => [state, { _id: '', name: state }])).values()]
                setMyStates(states)
            }
        } catch (err) {
            console.error(err.message);
        }
    };
    useEffect(() => {
        fetchData()
        fetchCities()
    }, [])
    const [images, setImages] = useState([]);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    const handleProfileUpdate = async () => {
        try {
            const fData = new FormData();
            fData.append("hospitalName", formData?.hospitalName);
            fData.append("address", formData?.address);
            fData.append("state", formData?.state);
            fData.append("cityId", formData?.cityId);
            fData.append("phoneNumber", formData?.phoneNumber);
            fData.append("email", formData?.email);
            fData.append("password", formData?.password);
            // fData.append("settlementPin", formData?.settlementPin);
            fData.append("accountNumber", formData?.accountNumber);
            fData.append("accountHolderName", formData?.accountHolderName);
            fData.append("bankName", formData?.bankName);
            fData.append("bankCity", formData?.bankCity);
            fData.append("ifscCode", formData?.ifscCode);
            fData.append("upiId", formData?.upiId);
            if (images?.length > 0) {
                images.forEach((image, index) => {
                    if (image?.type === "backend") {
                        fData.append(`hospital`, image?.url.split('.com')?.[1]);

                    } else {
                        fData.append(`hospital`, image?.file);
                    }

                });
            }
            if (imagesRemove?.length > 0) {
                imagesRemove.forEach((image, index) => {
                    fData.append(`hospital`, image);
                });
                imagesRemove.forEach((image, index) => {
                    fData.append(`imagesToRemove`, image);
                });

            }

            const response = await axios.patch(`${SERVER}/v1/admin/access-control/hospital/${id}`, fData,
                mulConfig
            );
            toast.success("Hospital Edited Successfully!");
            fetchData()
        } catch (error) {
            toast.error('Try Again!')
            console.error("Error adding product:", error.response?.data || error.message);
        }
    };

    // Initialize with backend images
    useEffect(() => {
        const formatted = formData?.hospitalImages?.map(url => ({
            type: 'backend',
            url: `${SERVER}${url}`,
        }));
        setImages(formatted);
    }, [formData?.hospitalImages]);

    const handleImageUpload = (e) => {
        const files = Array.from(e.target.files);
        const newImages = files.map(file => ({
            type: 'local',
            file,
            url: URL.createObjectURL(file),
        }));
        setImages(prev => [...prev, ...newImages]);
    };
    // const handleImageChange = (event) => {
    //     const files = Array.from(event.target.files);
    //     const newImageUrls = files.map((file) => URL.createObjectURL(file));
    //     setImageUrls((prevUrls) => [...prevUrls, ...files]);
    //     setNewUrls((prevUrls) => [...prevUrls, ...newImageUrls]);
    // };

    const deleteImage = (index) => {
        const findImg = images.find((i, idx) => index === idx)
        if (findImg && findImg.type === 'backend') {
            const lnk = findImg.url.split('.com')?.[1]
            setImagesRemove(pre => [...pre, lnk])
        }
        setImages(prev => prev.filter((_, i) => i !== index));
    };
    if (loading) {
        return (
            <Loader />
        )
    }
    return (
        <div className="px-4 py-6 bg-primary my-10 rounded-md dark:bg-gray-800 text-black dark:text-white">
            {/* Hospital Details */}
            <Card className="mb-6 p-6 bg-primary text-white dark:bg-gray-700">
                <h2 className="text-xl font-semibold mb-4 text-white  dark:text-white">Hospital Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-white">
                    <Label><span className=" text-white">Name</span><Input name="hospitalName" value={formData.hospitalName} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label>
                    <Label><span className=" text-white">Address</span><Input name="address" value={formData.address} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label>
                    <Label><span className=" text-white">State</span>

                        <Select
                            value={formData?.state}
                            onChange={(e) => {
                                setFormData({ ...formData, state: e.target.value, cityId: cities?.filter(i => i?.state === e.target.value)?.[0]?._id });
                            }}
                        >
                            {myStates.map((s, i) => {
                                return (
                                    <option key={i} value={s.name} >
                                        {s.name}
                                    </option>
                                );
                            })}
                        </Select>
                    </Label>
                    <Label><span className=" text-white">City</span>
                        <Select
                            value={formData?.cityId}
                            disabled={cities?.filter(i => i?.state === formData?.state)?.length === 1}
                            onChange={(e) => {
                                setFormData({ ...formData, cityId: e.target.value })
                            }}
                        >
                            {cities?.filter(i => i?.state === formData?.state)?.map((city, i) => (
                                <>
                                    <option key={i} value={city?._id}>{city?.name}</option>
                                </>
                            ))}
                        </Select>
                    </Label>
                    <Label><span className=" text-white">Number</span><Input maxLength={10} name="phoneNumber" value={formData.phoneNumber} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label>
                    <Label><span className=" text-white">Email</span><Input name="email" value={formData.email} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label>
                    {/* <Label><span className=" text-white">Settlement PIN</span><Input name="settlementPin" type="password" value={formData.settlementPin} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label> */}

                </div>
            </Card>

            {/* Bank Details */}
            <Card className="mb-6 p-6 bg-primary dark:bg-gray-700">
                <h2 className="text-xl font-semibold mb-4 text-white">Bank Details</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Label><span className="text-white">Bank Name</span><Input name="bankName" value={formData.bankName} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label>
                    <Label><span className="text-white">Account Number</span><Input name="accountNumber" value={formData.accountNumber} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label>
                    <Label><span className="text-white">Account Holder Name</span><Input name="accountHolderName" value={formData.accountHolderName} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label>
                    <Label><span className="text-white">City</span><Input name="bankCity" value={formData.bankCity} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label>
                    <Label><span className="text-white">IFSC Code</span><Input name="ifscCode" value={formData.ifscCode} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label>
                    <Label><span className="text-white">UPI ID</span><Input name="upiId" value={formData.upiId} onChange={handleInputChange} className="bg-gray-100 dark:bg-gray-800" /></Label>
                </div>
            </Card>

            {/* Hospital Images */}
            <Card className="mb-6 p-6 bg-white dark:bg-gray-700">
                <h2 className="text-xl font-semibold mb-4 text-black dark:text-white">Hospital Images (Height: 135, Width: 285)</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 row-gap-10">
                    {images?.map((img, index) => (
                        <div key={index} className="relative">
                            <img crossOrigin='anonymous'
                                // src={`${SERVER}/${img.url}`}
                                src={img.url}
                                accept="image/*"
                                alt={`Hospital ${index}`}
                                // className="rounded-lg h-32 w-full object-cover" 
                                className="inline-flex border rounded-md p-2 h-32 w-32"

                            />
                            <button
                                onClick={() => deleteImage(index)}
                                className="absolute top-2 right-2 bg-red-500 p-1 text-white rounded"
                            >
                                <FaTrash className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                    <Label className="flex items-center justify-center border-2 border-dashed rounded-lg h-32 cursor-pointer">
                        <FaUpload className="w-6 h-6 mr-2" />
                        Upload Images
                        <input type="file" multiple className="hidden" onChange={handleImageUpload} />
                    </Label>
                </div>
            </Card>

            {/* Save Button */}
            <div className="mt-6 flex justify-end">
                <Button size="large" onClick={handleProfileUpdate} className="bg-blue-500 text-white hover:bg-blue-600">
                    Save Changes
                </Button>
            </div>
        </div>
    );
};

export default HospitalEditPage;
