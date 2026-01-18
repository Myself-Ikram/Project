import React, { useEffect, useState } from 'react';
import { Card, Modal, Label, Button } from '@windmill/react-ui';
import { FaCheckCircle, FaHospitalUser, FaSearch, FaTimesCircle } from 'react-icons/fa';
import axios from 'axios';
import { SERVER } from '../constant/constant';
import { config, mulConfig } from '../App';
import Switch from "react-switch"; // import this at the top
import { toast } from 'react-toastify';
import ProfileImg from "../assets/img/profile.png"
import { Input, Textarea } from '@windmill/react-ui';
import { indianStates } from './HospitalProfile';
import editIcon from "../assets/img/editIcon.png"
import Loader from '../components/Loader';
import { FaSave } from "react-icons/fa";

const timeFormatRegex = /^(0?[1-9]|1[0-2]):[0-5][0-9]\s?(AM|PM)\s-\s(0?[1-9]|1[0-2]):[0-5][0-9]\s?(AM|PM)$/;


function DoctorCard({ doctor, onClick }) {

    return (
        <div className="relative w-full flex flex-col items-center p-4 rounded-xl shadow-sm transition-all duration-300">
            <div className="absolute -top-16 w-32 h-32 rounded-full  flex items-center justify-center overflow-visible">
                <img
                    crossOrigin='anonymous'
                    src={doctor?.profilePic ? `${SERVER}${doctor?.profilePic}` : ProfileImg} // Use doctor's image URL if available, else default
                    alt={doctor?.name || 'Doctor Profile'}
                    className="object-cover h-24 w-24 mb-8 rounded-full"
                />
            </div>
            <Card
                onClick={onClick}
                style={{ backgroundColor: '#A3C3FF', marginTop: 60 }} // Adjust marginTop to accommodate the image
                className={`w-full h-24 text-white flex flex-col items-center pt-12 p-4 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary-500'
                    }`}
            >
                <h3 className="text-lg font-semibold text-center text-black">
                    {doctor?.name}
                </h3>
            </Card>


        </div>
    );
}


function DepartmentSection({ department, onDoctorClick, searchTerm }) {


    return (
        <section className="mb-10">
            <div className="flex items-center mb-6">
                <div className="h-8 w-1 bg-primary-500 rounded-r mr-3"></div>
                <h2 className="text-2xl font-bold text-gray-900 ">
                    {department?.specializationName}
                </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {department?.doctors?.map((doctor, index) => (
                    <DoctorCard
                        key={index}
                        doctor={doctor}
                        onClick={() => onDoctorClick(doctor)}
                    />
                ))}
            </div>
            {department?.doctors?.length === 0 && searchTerm && (
                <p className="mt-4 text-gray-600 ">No doctors found in {department.name} matching your search.</p>
            )}
        </section>
    );
}



function DoctorProfile() {
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [spec, setSpec] = useState([])
    const [data, setData] = useState([])
    const [loading, setIsLoading] = useState(true)

    const fetchDoctors = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/hospital/patient`, config).then(res => {
            if (res.data) {

                setData(res.data?.data);
            }
        }).catch(err => {
            console.log(err);

        }).finally(() => setIsLoading(false))
    }
    const fetchSpec = async () => {
        await axios.get(`${SERVER}/v1/admin/access-control/specialization`, config).then(res => {
            if (res.data) {

                setSpec(res.data?.data?.specializations);
            }
        }).catch(err => {
            console.log(err);

        })
    }
    useEffect(() => {
        fetchDoctors()
        fetchSpec()
    }, [])

    if (loading) {
        return (
            <Loader />
        )
    }
    return (
        <div className="min-h-screen bg-gray-50 ">
            {selectedDoctor ? (
                <>
                    <DoctorProfileForm setIsLoading={setIsLoading} doctor={selectedDoctor} spec={spec}
                        handleBack={() => {
                            setSelectedDoctor(null)
                        }} />
                </>
            ) : (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                    <div className="space-y-12">
                        {data?.map((dept) => (
                            <DepartmentSection
                                key={dept?.specializationName}
                                department={dept}
                                onDoctorClick={(doctor) => {
                                    setSelectedDoctor(doctor)
                                }}
                                searchTerm={searchTerm}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default DoctorProfile;

function DoctorProfileForm({ doctor, spec, handleBack }) {
    const hospitalId = localStorage.getItem('hospitalId')
    const [details, setDetails] = useState(doctor || {})
    const [hospitalDet, setHospitalDet] = useState({})
    const [selectedImage, setSelectedImage] = useState(null);
    const [loading, setIsLoading] = useState(true)
    const [newHoli, setNewHoli] = useState({
        date_from: '',
        date_to: '',
        holiday_reason: ''
    })
    // Function to handle image selection
    const handleImageChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedImage({ file, url: URL.createObjectURL(file) });
        }
    };

    // Function to trigger the file input
    const triggerFileInput = () => {
        document.getElementById('profileImageInput').click();
    };
    const fetchfullDet = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/admin/access-control/doctors/${doctor?._id}`, config).then(res => {
            if (res.data) {
                setDetails({ ...res.data?.doctor, specializationId: res.data?.doctor?.specializationId?._id })
                setHospitalDet(res.data?.doctor?.hospitalAssignments?.find(i => i?.hospitalId === hospitalId))
                setNewHoli({ date_from: res.data?.doctor?.date_from?.slice(0, 10) || '', date_to: res.data?.doctor?.date_to?.slice(0, 10) || '', holiday_reason: res.data?.doctor?.holiday_reason || '' })
            }
        }).catch(err => {
            console.log(err?.message);
        }).finally(() => setIsLoading(false))
    }
    console.log({ hospitalDet });

    useEffect(() => {
        if (doctor) {
            fetchfullDet()

        }
    }, [doctor])

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setDetails({ ...details, [name]: value });
    };
    const handleHInputChange = (e) => {
        const { name, value } = e.target;
        setNewHoli({ ...newHoli, [name]: value });
    };
    const handleTimingChange = (e) => {
        const { name, value } = e.target;
        setHospitalDet((prev) => ({
            ...prev,
            [name === "morningTiming" ? "morningSlots" : "eveningSlots"]: [
                { time: value?.toUpperCase() },
            ],
        }));
    };
    const handleTimeSave = async (type) => {
        const morningTime = hospitalDet?.morningSlots?.[0]?.time || '';
        const eveningTime = hospitalDet?.eveningSlots?.[0]?.time || '';
        const saveTime = type === "morning" ? [morningTime] : [eveningTime]
        if (type === "morning" && !timeFormatRegex.test(morningTime)) {
            toast.info('❌ Time format is not correct. Expected: 9:00 AM - 11:00 AM');
            return;
        }
        if (type !== "morning" && !timeFormatRegex.test(eveningTime)) {
            toast.info('❌ Time format is not correct. Expected: 9:00 PM - 11:00 PM');
            return;
        }

        try {
            let apiUrl = '';
            let apiPayload = {};
            let actionType = ''

            if (type === 'morning') {
                actionType = details?.hospitalAssignments?.find(i => i?.hospitalId === hospitalId)?.morningSlots?.[0]?.doctorAssignmentId ? 'edit' : "add"
            } else {
                actionType = details?.hospitalAssignments?.find(i => i?.hospitalId === hospitalId)?.eveningSlots?.[0]?.doctorAssignmentId ? 'edit' : "add"

            }

            if (actionType === 'add') {
                // API URL for "Add"
                apiUrl = `${SERVER}/v1/admin/access-control/hospital/update-doctors/${hospitalId}`;

                // Payload structure for "Add"
                apiPayload = {
                    doctors: [
                        {
                            _id: null,
                            doctor: details?._id,
                            eveningSlots: type === 'morning' ? undefined : saveTime,
                            morningSlots: type === 'morning' ? saveTime : undefined
                        },
                    ]
                }
            } else if (actionType === 'edit') {
                // API URL for "Edit"
                apiUrl = `${SERVER}/v1/admin/access-control/hospital/${hospitalId}/${type === 'morning' ? details?.hospitalAssignments?.find(i => i?.hospitalId === hospitalId)?.morningSlots?.[0]?.doctorAssignmentId : details?.hospitalAssignments?.find(i => i?.hospitalId === hospitalId)?.eveningSlots?.[0]?.doctorAssignmentId}`;

                // Payload structure for "Edit"
                apiPayload = {
                    doctor: details?._id,
                    eveningSlots: type === 'morning' ? undefined : saveTime,
                    morningSlots: type === 'morning' ? saveTime : undefined
                };
            }

            // Make the API call
            const response = await axios.patch(apiUrl, apiPayload, config);

            if (response.status === 200) {
                fetchfullDet()
                toast.success(`✅ Successfully ${actionType === 'add' ? 'added' : 'updated'} the doctor!`);
            } else {
                toast.error(`❌ Failed to ${actionType === 'add' ? 'add' : 'update'} the doctor.`);
            }
        } catch (error) {
            console.error('Error:', error.message);
            toast.error(`❌ Error: ${error.message}`);

        };


    };

    const handleSave = async () => {
        try {
            const formData = new FormData();
            formData.append("name", details?.name);
            formData.append("email", details?.email);
            formData.append("phoneNumber", details?.phoneNumber);
            formData.append("state", details?.state);
            formData.append("city", details?.city);
            formData.append("specializationId", details?.specializationId);
            formData.append("specialty", details?.specialty);
            formData.append("professionalBio", details?.professionalBio);
            formData.append("specialisedTreatment", details?.specialisedTreatment);
            formData.append("academicQualification", details?.academicQualification);
            formData.append("industryExperience", details?.industryExperience);
            formData.append("basicSurgicalTraining", details?.basicSurgicalTraining);
            formData.append("awardsAndPublications", details?.awardsAndPublications);
            formData.append("medicalLicenseNumber", details?.medicalLicenseNumber);
            formData.append("opAmount", details?.opAmount);
            formData.append("emergencyInfo", details?.emergencyInfo);

            if (selectedImage) {
                formData.append("profilePic", selectedImage?.file);
            }
            const response = await axios.patch(`${SERVER}/v1/admin/access-control/doctors/${details?._id}`, formData,
                mulConfig
            );
            // setSelectedImage(null)
            fetchfullDet()
            toast.success("Doctor Edited Successfully!");
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message)

        }
    }

    const handleHolidaySave = async () => {
        await axios.patch(`${SERVER}/v1/admin/access-control/doctors/${details?._id}`, { ...details, ...newHoli },
            config
        ).then(res => {
            if (res.data) {
                toast.success("Successfully updated holiday")
            }
        }).catch(err => {
            console.log(err?.message);

        })
    }

    if (loading) {
        return (
            <Loader />
        )
    }
    return (
        <>
            <button onClick={handleBack} className=" text-sm font-semibold">
                ← Back
            </button>
            <div className="max-w-3xl mx-auto py-6 rounded-lg relative  text-white">
                {/* Profile Image Floating */}

                <div className="flex items-center justify-center">
                    <div
                        style={{ top: 2 }}
                        className="absolute w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg cursor-pointer"
                        onClick={triggerFileInput}
                    >
                        <img
                            crossOrigin="anonymous"
                            src={selectedImage?.url || (doctor?.profilePic ? `${SERVER}${doctor?.profilePic}` : ProfileImg)}
                            alt={doctor?.name || 'Doctor Profile'}
                            className="object-cover h-32 w-32 mb-8 rounded-full"
                        />
                    </div>

                    {/* Hidden File Input */}
                    <input
                        id="profileImageInput"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        style={{ display: 'none' }}
                    />
                </div>
                <div className="mt-16 space-y-4 bg-primary p-10 shadow-md">
                    <h2 className="text-xl font-semibold">Doctor Details</h2>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Doctor Name:</span>
                        <Input name="name" value={details.name || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Email:</span>
                        <Input name="email" value={details.email || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Number:</span>
                        <Input name="phoneNumber" value={details.phoneNumber || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>
                    {/* State Dropdown */}
                    <div className="md:flex items-end mt-8">
                        <span className="text-white min-w-32">State:</span>
                        <select
                            name="state"
                            value={details.state || ''}
                            onChange={handleInputChange}
                            className="w-full p-2 rounded-md bg-white text-black"
                        >
                            <option value="">Select state</option>
                            {indianStates.map(i => (
                                <option value={i?.name}>{i?.name}</option>

                            ))}
                        </select>
                    </div>
                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">City:</span>
                        <Input name="city" value={details.city || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">OP Amount:</span>
                        <Input name="opAmount" value={details.opAmount || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Speciality:</span>
                        <Input name="specialty" value={details.specialty || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Professional Bio:</span>
                        <Input name="professionalBio" value={details.professionalBio || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Specialised Treatment:</span>
                        <Input name="specialisedTreatment" value={details.specialisedTreatment || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Academic Qualification:</span>
                        <Input name="academicQualification" value={details.academicQualification || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Industry Experience (in years):</span>
                        <Input name="industryExperience" value={details.industryExperience || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Basic Surgical Training:</span>
                        <Input name="basicSurgicalTraining" value={details.basicSurgicalTraining || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Awards & Publications:</span>
                        <Input name="awardsAndPublications" value={details.awardsAndPublications || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Medical License Number:</span>
                        <Input name="medicalLicenseNumber" value={details.medicalLicenseNumber || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>

                    <div className="md:flex items-end">
                        <span className="text-white min-w-32">Emergency:</span>
                        <Input name="emergencyInfo" value={details.emergencyInfo || ''} onChange={handleInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                    </div>
                    {/* Specialization Dropdown */}
                    <div className="md:flex items-end mt-8">
                        <span className="text-white min-w-32">Specialization:</span>
                        <select
                            name="specializationId"
                            value={details.specializationId || ''}
                            onChange={handleInputChange}
                            className="w-full p-2 rounded-md bg-white text-black"
                        >
                            {spec?.map(i => (
                                <option value={i?._id} >{i?.name}</option>
                            ))}
                        </select>
                    </div>
                    {/* Submit */}
                    <div className="py-6 text-center">
                        <Button className="bg-secondary" onClick={handleSave}>Save Profile</Button>
                    </div>
                    <div className='border border-secondary my-10 '></div>


                    {/* Separate */}
                    <div className="md:flex gap-6 mt-6">
                        {/* Available Timings */}
                        <div className="flex-1">
                            <div className="flex items-center justify-between">
                                <h3 className="text-md font-medium">Available Timings</h3>


                            </div>
                            <p className=' text-xs text-gray-500'>*Format (9:00 AM - 11:00 AM)</p>

                            <div className="mt-2">
                                <div className=''>
                                    <p className=''>{hospitalDet?.morningSlots?.length > 0 ? 'on' : 'off'}</p>
                                    <Switch disabled={hospitalDet?.morningSlots?.length > 0} checked={hospitalDet?.morningSlots?.length > 0} />
                                </div>
                                <div className="flex items-end">
                                    <span className="ml-2">Morning:</span>
                                    <Input onChange={handleTimingChange} name="morningTiming" value={hospitalDet?.morningSlots?.[0]?.time || ''} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                                    {/* <Button layout="link" onClick={() => {
                                        handleTimeSave('morning')
                                    }} size="small">
                                        <img src={editIcon} className='h-4' />
                                    </Button> */}
                                </div>
                            </div>
                            <div className="mt-2">
                                <div className=''>
                                    <p className=''>{hospitalDet?.eveningSlots?.length > 0 ? 'on' : 'off'}</p>
                                    <Switch disabled={hospitalDet?.eveningSlots?.length > 0} checked={hospitalDet?.eveningSlots?.length > 0} />
                                </div>
                                <div className="flex items-end">
                                    <span className="ml-2">Evening:</span>
                                    <Input onChange={handleTimingChange} name="eveningTiming" value={hospitalDet?.eveningSlots?.[0]?.time || ''} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                                    {/* <Button layout="link" onClick={() => {
                                        handleTimeSave('evening')
                                    }} size="small">
                                        <img src={editIcon} className='h-4' />

                                    </Button> */}
                                </div>
                            </div>
                        </div>
                        <div className='border border-secondary my-10 '></div>
                        {/* Holidays */}
                        <div className="flex-1 mt-10">
                            <div className="flex items-center justify-between">
                                <h3 className="text-md font-medium">Holidays</h3>
                                <Button size="small" onClick={handleHolidaySave}>
                                    {/* <img src={editIcon} className='h-4' /> */}
                                    <FaSave color='white' size={20} />
                                </Button>
                            </div>
                            <div className="mt-2">
                                <label className="text-white">From Date:</label>
                                <Input
                                    type="date"
                                    name="date_from"
                                    className="text-black"
                                    min={new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                                    value={newHoli?.date_from || ''}
                                    onChange={handleHInputChange}
                                />
                            </div>
                            <div className="mt-2">
                                <label className="text-white">To Date:</label>
                                <Input
                                    type="date"
                                    name="date_to"
                                    className="text-black"
                                    min={new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                                    value={newHoli?.date_to || ''}
                                    onChange={handleHInputChange}
                                />
                            </div>
                            <div className="flex items-end mt-6">
                                <span className="ml-2">Reason:</span>
                                <Input name="holiday_reason" value={newHoli.holiday_reason || ''} onChange={handleHInputChange} className="bg-primary dark:bg-primary border-0 border-b-2 flex-1" />
                            </div>
                        </div>
                    </div>


                </div>
            </div>
        </>
    );
}




