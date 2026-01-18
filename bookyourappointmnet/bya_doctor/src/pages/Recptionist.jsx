import React, { useEffect, useState } from 'react';
import { Card, Modal, } from '@windmill/react-ui';
import { SERVER } from '../constant/constant';
import axios from 'axios';
import { config } from '../App';
import { toast } from 'react-toastify';
import ProfileImg from "../assets/img/profile.png"
import crossIcon from "../assets/img/cross.png"
import Loader from '../components/Loader';

function DoctorCard({ doctor, onClick, }) {
    let isAva = !doctor?.on_holiday
    return (
        <Card
            onClick={isAva ? onClick : undefined}
            className={`w-full text-white bg-secondary dark:bg-secondary flex flex-col items-center p-4 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary-500 ${isAva
                ? 'cursor-pointer hover:border-primary-500 '
                : 'opacity-80 cursor-not-allowed'
                }`}
        >
            <div className="relative mb-3">
                <div className="rounded-full bg-primary-100  p-1">
                    <img
                        crossOrigin='anonymous'
                        src={doctor?.profilePic ? `${SERVER}${doctor?.profilePic}` : ProfileImg} // Use doctor's image URL if available, else default
                        alt={doctor?.name || 'Doctor Profile'}
                        className="object-cover h-12 w-12  rounded-full"
                    />
                </div>

            </div>

            <h3 className="text-lg font-semibold  text-center text-black">
                {doctor?.name}
            </h3>

            <div className="flex justify-end w-full">
                {isAva ? (
                    <span className="inline-flex items-center text-green-800" style={{ color: '#117100' }}>
                        {/* <FaCheckCircle className="mr-2" /> */}
                        Available
                    </span>
                ) : (
                    <span className="inline-flex items-center text-red-300">
                        {/* <FaTimesCircle className="mr-2" /> */}
                        <img src={crossIcon} />
                        {/* Unavailable */}
                    </span>
                )}
            </div>
        </Card>

    );
}

function DepartmentSection({ department, onDoctorClick, searchTerm, setIsLoading }) {




    return (

        <div>
            <h2 className="text-lg font-semibold mb-4">{department?.specializationName}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {department?.doctors?.map((doctor, i) => (
                    <DoctorCard
                        key={i}
                        doctor={doctor}

                        onClick={() => {
                            onDoctorClick(doctor)
                        }}

                    />

                ))}
            </div>
            {department?.doctors?.length === 0 && searchTerm && (
                <p className="mt-4 text-gray-600 ">No doctors found in {department.name} matching your search.</p>
            )}
        </div>
    );
}

function DoctorSlotBooking({ doctor, spec, onBack, slots, fetchSlots, setIsLoading, currentSelect, setCurretnSelect }) {
    const settingTime = () => {
        const morning = doctor?.morningSlots?.[0]?.opSlots
        const evening = doctor?.eveningSlots?.[0]?.opSlots
        console.log({ morning, evening, currentSelect });

        if (morning && !evening) {
            setCurretnSelect(doctor?.morningSlots?.[0]?.opSlots)
            return 'Morning'

        } else if (evening && !morning) {
            setCurretnSelect(doctor?.eveningSlots?.[0]?.opSlots)
            return 'Evening'
        } else {
            return currentSelect
        }
    }


    // const [selectedTime, setSelectedTime] = useState(doctor?.morningSlots?.[0]?.opSlots ? 'Morning' : 'Evening');
    const [selectedTime, setSelectedTime] = useState(settingTime());


    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
    const [selectedSlot, setSelectedSlot] = useState()
    const hospitalId = localStorage.getItem('hospitalId')

    const getSlotColor = (slot) => {
        console.log({ num: slot?.slotNumber, slot });

        switch (slot?.opStatus) {
            case 'Running':
                return 'bg-r-run text-white  cursor-pointer';
            case 'Completed':
            case 'Pending':
                return 'bg-r-book text-gray-700   cursor-not-allowed';
            default:
                return 'bg-r-ready  text-green-800  hover:bg-green-200 cursor-pointer';
        }
    };

    const [formData, setFormData] = useState({
        patientName: '',
        age: '',
        gender: '',
        villageName: '',
        phoneNumber: '',
        referredFrom: ''
    });



    function openBookingModal(slot) {
        setSelectedSlot(slot?.slotNumber);
        setIsBookingModalOpen(true);
    }

    function closeBookingModal() {
        setIsBookingModalOpen(false);
        setSelectedSlot(null);
        setFormData({
            patientName: '',
            age: '',
            gender: '',
            villageName: '',
            phoneNumber: '',
            // referredFrom: ''
        });
    }

    function handleInputChange(e) {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    }

    async function handleBookingSubmit() {
        // Exclude 'referredFrom' from validation
        const { referredFrom, ...requiredFields } = formData;

        // Validation
        if (!Object.values(requiredFields).every(field => field.trim())) {
            toast.error('Please fill all details!');
            return;
        }

        if (formData?.phoneNumber?.length !== 10) {
            toast.error('Enter correct number!');
            return;
        }

        try {
            const bookingRes = await axios.post(`${SERVER}/v1/hospital/receptionist`, {
                hospitalId,
                doctorId: doctor?._id,
                date: new Date().toISOString().slice(0, 10),
                slotNumber: selectedSlot,
                slotTime: selectedTime === 'Morning' ? doctor?.morningSlots?.[0]?.time : doctor?.eveningSlots?.[0]?.time
            }, config);

            if (bookingRes.data) {
                const patientRes = await axios.post(
                    `${SERVER}/v1/hospital/receptionist/patient-details`,
                    { ...formData, bookingId: bookingRes.data?.data?._id },
                    config
                );

                if (patientRes.data) {
                    toast.success('Booked slot successfully!');
                    fetchSlots();
                }
            }
        } catch (err) {
            toast.error(err?.response?.data?.message);
        }

        closeBookingModal();
    }


    const handleIncreaseSlot = async () => {
        await axios.post(`${SERVER}/v1/hospital/receptionist/${hospitalId}/${selectedTime === 'Morning' ? doctor?.morningSlots?.[0]?.doctorAssignmentId : doctor?.eveningSlots?.[0]?.doctorAssignmentId}`,
            {}, config).then((res) => {
                if (res.data) {
                    fetchSlots()
                    toast.success('Successfully increased slot number!')
                }
            }).catch(err => {
                toast.error(err?.response?.data?.message)
            })
    }

    return (
        <div className="min-h-screen bg-white ">
            {/* Header */}
            <header className="bg-gradient-to-r from-primary-500 to-primary-600">
                <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between ">
                        <button
                            onClick={onBack}
                            className="flex items-center  hover:text-primary-100 transition-colors"
                        >
                            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Doctors
                        </button>
                    </div>
                </div>
            </header>

            {/* Doctor Profile */}
            <div className="max-w-7xl mx-auto px-2 sm:px-3 lg:px-4">
                <div className="bg-white rounded-xl overflow-hidden">
                    <div className="px-4 py-2 sm:px-6 sm:py-4 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
                        <div className="flex flex-col sm:flex-row items-center space-x-0 sm:space-x-4">
                            <div className="flex-shrink-0">
                                <div className="rounded-full bg-primary-100 flex items-center justify-center">
                                    <img
                                        crossOrigin='anonymous'
                                        src={doctor?.profilePic ? `${SERVER}${doctor?.profilePic}` : ProfileImg}
                                        alt={doctor?.name || 'Doctor Profile'}
                                        className="object-cover h-24 w-24 rounded-full"
                                    />
                                </div>
                            </div>
                            <div className="text-center sm:text-left mt-2 sm:mt-0">
                                <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                                    {doctor.name}
                                </h2>
                                <p className="text-gray-600">
                                    {spec}
                                </p>
                            </div>
                        </div>
                        <div className="font-bold text-center sm:text-left">
                            Total Bookings: {selectedTime === 'Morning'
                                ? slots?.morningSlots?.[0]?.slots?.filter(i => i?.status === 'booked')?.length
                                : slots?.eveningSlots?.[0]?.slots?.filter(i => i?.status === 'booked')?.length}
                        </div>
                    </div>
                </div>


                {/* Schedule Section */}
                <div className="mt-8 bg-white rounded-xl  overflow-hidden">
                    <div className=" py-4 border-b-2 border-black ">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <h3 className=" text-4xl  font-bold text-gray-900  mb-2 sm:mb-0">
                                Slot Bookings
                            </h3>
                            <div className="flex space-x-2">
                                {doctor?.morningSlots?.[0]?.opSlots &&
                                    <button
                                        onClick={() => {
                                            setSelectedTime('Morning')
                                            setCurretnSelect('Morning')
                                        }}
                                        className={`px-4 py-2 rounded-lg font-medium ${selectedTime === 'Morning'
                                            ? ' bg-secondary text-white'
                                            : 'text-gray-600   hover:bg-gray-100 '
                                            }`}
                                    >
                                        Morning
                                    </button>}
                                {doctor?.eveningSlots?.[0]?.opSlots &&
                                    <button
                                        onClick={() => {
                                            setSelectedTime('Evening')
                                            setCurretnSelect('Evening')
                                        }}
                                        className={`px-4 py-2 rounded-lg font-medium ${selectedTime === 'Evening'
                                            ? 'bg-secondary text-white'
                                            : 'text-gray-600  hover:bg-gray-100  '
                                            }`}
                                    >
                                        Evening
                                    </button>}
                            </div>

                        </div>
                        <div className="mt-6 pt-4  ">
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">


                                <div className="flex items-center text-sm">
                                    <div className="w-3 h-3 rounded-full bg-r-book mr-2"></div>
                                    <span className="">Booked Ops</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <div style={{ background: '#fb3800' }} className="w-3 h-3 rounded-full mr-2"></div>
                                    <span className="">Running Ops</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <div style={{ background: '#00bf62' }} className="w-3 h-3 rounded-full mr-2"></div>
                                    <span className="">Ready to Book</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-wrap gap-3">
                            {(selectedTime === 'Morning' ? slots?.morningSlots?.[0]?.slots : slots?.eveningSlots?.[0]?.slots)?.map((slot) => (
                                <div
                                    key={slot?.slotNumber}
                                    style={{ background: slot?.opStatus === 'Running' ? '#fb3800' : (slot?.opStatus === "Pending" || slot?.opStatus === "Completed") ? '#BBBFC0' : '#00bf62' }}
                                    className={`relative h-10 w-12 rounded flex items-center justify-center cursor-pointer transition-all ${getSlotColor(slot)}`}
                                    onClick={() => slot?.status === 'available' && openBookingModal(slot)}
                                >

                                    <div className="text-[10px] font-medium text-center">
                                        {slot?.slotNumber}
                                    </div>
                                </div>
                            ))}

                            <div
                                onClick={handleIncreaseSlot}
                                className="h-10 w-12 bg-r-book rounded-lg flex items-center justify-center cursor-pointer transition-all"
                            >
                                <div className="text-black text-[14px] font-bold">+</div>
                            </div>
                        </div>



                    </div>
                </div>
            </div>
            <Modal isOpen={isBookingModalOpen} className=" bg-primary dark:bg-primary rounded-lg" onClose={closeBookingModal}>
                <div className="p-4 text-black dark:text-black">
                    <h2 className="text-xl font-semibold mb-4 text-white">Book Appointment - Slot {selectedSlot}</h2>

                    <div className="grid grid-cols-1 gap-4">
                        {/* Patient Name */}
                        <div>
                            <label className="block text-sm font-medium mb-1 text-white">Patient Name<span className=' text-red-600   '>*</span></label>
                            <input
                                type="text"
                                name="patientName"
                                value={formData.patientName}
                                onChange={handleInputChange}
                                placeholder="Enter your name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm text-white bg-primary placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>

                        {/* Mobile Number */}
                        <div>
                            <label className="block text-sm font-medium mb-1 text-white">Mobile Number<span className=' text-red-600   '>*</span></label>
                            <input
                                type="text"
                                maxLength={10}
                                onWheel={(e) => e.target.blur()}
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    if (/^\d*$/.test(value)) {
                                        handleInputChange(e);
                                    }
                                }}
                                placeholder="Enter phone number"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm text-white bg-primary placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>

                        {/* Referred From */}
                        {/* <div>
                            <label className="block text-sm font-medium mb-1 text-white">Referred From</label>
                            <input
                                type="text"
                                name="referredFrom"
                                value={formData.referredFrom}
                                onChange={handleInputChange}
                                placeholder="Enter referred name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm text-white bg-primary placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div> */}

                        {/* Age and Gender */}
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium mb-1 text-white">Age<span className=' text-red-600   '>*</span></label>
                                <input
                                    type="number"
                                    name="age"
                                    value={formData.age}
                                    onChange={(e) => {
                                        if (e.target.value > 0) {
                                            handleInputChange(e);
                                        }
                                    }}
                                    placeholder="Enter age"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm text-white bg-primary placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-1 text-white">Gender<span className=' text-red-600   '>*</span></label>
                                <select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm text-white bg-primary placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                        </div>

                        {/* Village Name */}
                        <div>
                            <label className="block text-sm font-medium mb-1 text-white">Village Name<span className=' text-red-600   '>*</span></label>
                            <input
                                type="text"
                                name="villageName"
                                value={formData.villageName}
                                onChange={handleInputChange}
                                placeholder="Enter village name"
                                className="w-full px-4 py-2 border border-gray-300 rounded-md text-sm text-white bg-primary placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-6 flex justify-center space-x-3 ">
                        <button onClick={handleBookingSubmit} className=" bg-secondary px-3 py-2 text-white rounded">
                            Submit
                        </button>
                    </div>
                </div>
            </Modal>


        </div>
    );
}

function Recptionist() {
    const [data, setData] = useState([])
    const [slots, setSlots] = useState({})
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [spec, setSpec] = useState('')
    const [searchTerm, setSearchTerm] = useState('');
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const hospitalId = localStorage.getItem('hospitalId')
    const [loading, setIsLoading] = useState(true)
    const [currentSelect, setCurretnSelect] = useState('Morning')

    useEffect(() => {
        fetchDoctors()
    }, [])
    useEffect(() => {
        if (selectedDoctor) {
            fetchSlots()
        }
    }, [selectedDoctor])
    const fetchDoctors = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/hospital/patient`, config).then(res => {
            if (res.data) {
                console.log(res.data.data);

                setData(res.data?.data);
            }
        }).catch(err => {
            console.log(err);

        }).finally(() => {
            setIsLoading(false)
        })
    }
    useEffect(() => {
        fetchDoctors()
    }, [])
    const fetchSlots = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/hospital/receptionist/${hospitalId}/${selectedDoctor?._id}`, config).then(res => {
            if (res.data) {
                setSlots(res.data?.data)
            }
        }).catch(err => {
            console.log(err);

        }).finally(() => {
            setIsLoading(false)
        })
    }
    function openBookingModal(slot) {
        setSelectedSlot(slot);
        setIsBookingModalOpen(true);
    }


    if (loading) {
        return (
            <Loader />
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 ">
            {selectedDoctor ? (
                <DoctorSlotBooking
                    fetchSlots={fetchSlots}
                    doctor={selectedDoctor}
                    onBack={() => setSelectedDoctor(null)}
                    spec={spec}
                    slots={slots}
                    currentSelect={currentSelect}
                    setCurretnSelect={setCurretnSelect}
                    onOpenBookingModal={openBookingModal}
                />
            ) : (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                    <div className="space-y-8">
                        {data?.map((dept) => (
                            <>
                                <DepartmentSection
                                    key={dept?.specializationName}
                                    department={dept}
                                    onDoctorClick={(doctor) => {
                                        // if(isAva)
                                        setSelectedDoctor(doctor)
                                        setSpec(dept?.specializationName)
                                    }}
                                    searchTerm={searchTerm}
                                />

                            </>
                        ))}

                    </div>
                </div>
            )}
        </div>
    );
}

export default Recptionist;
