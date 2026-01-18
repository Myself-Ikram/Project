import React, { useEffect, useState } from 'react';
import { Card, Modal, Label, Button } from '@windmill/react-ui';
import axios from 'axios';
import { SERVER } from '../constant/constant';
import { config } from '../App';
import Switch from "react-switch"; // import this at the top
import { toast } from 'react-toastify';
import ProfileImg from "../assets/img/profile.png"
import Loader from '../components/Loader';
import DocIcon from "../assets/img/docIcon.png"
function DoctorCard({ doctor, onClick }) {
    let isAva = true
    return (
        <Card
            onClick={isAva ? onClick : undefined}
            style={{ backgroundColor: '#A3C3FF' }}

            className={`w-full  text-white  flex flex-col items-center p-4 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 ${isAva
                ? 'cursor-pointer hover:border-primary-500 '
                : 'opacity-80 cursor-not-allowed'
                }`}
        >
            <div className="relative mb-3">
                <div className="w-16 h-16 rounded-full bg-primary-100  flex items-center justify-center">
                    <img
                        crossOrigin='anonymous'
                        src={doctor?.profilePic ? `${SERVER}${doctor?.profilePic}` : ProfileImg} // Use doctor's image URL if available, else default
                        alt={doctor?.name || 'Doctor Profile'}
                        className="object-cover h-12 w-12  rounded-full"
                    />               </div>

            </div>

            <h3 className="text-lg font-semibold   text-center text-black">
                {doctor?.name}
            </h3>
        </Card>
    );
}

function DepartmentSection({ department, onDoctorClick, searchTerm }) {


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

function DoctorSlotBooking({ doctor, spec, onBack, slots, fetchSlots, currentSelect, setCurretnSelect }) {
    const [selectedSlot, setSelectedSlot] = useState([]);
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


    const [selectedTime, setSelectedTime] = useState(settingTime());
    // const [selectedTime, setSelectedTime] = useState(doctor?.morningSlots?.[0]?.opSlots ? 'Morning' : 'Evening');
    const [isBookingModalOpen, setIsBookingModalOpen] = useState(false)
    const [switchChecked, setSwitchChecked] = useState(true);
    const [pDet, setPDet] = useState({})
    useEffect(() => {
        setSwitchChecked(!doctor?.on_holiday)
    }, [doctor])

    const handleSwitchChange = (checked) => {
        setSwitchChecked(checked);
    };

    const getSlotColor = (slot) => {

        switch (slot?.opStatus) {
            case 'Running':
                return 'bg-green-500 text-white cursor-pointer';
            case 'Pending':
                return 'bg-green-500 text-white cursor-pointer';
            case 'Completed':
                return 'bg-gray-400  text-gray-700  cursor-default';
            default:
                return 'bg-gray-100 cursor-not-allowed  text-gray-700  cursor-default';
        }
    };


    const handleStatusChange = async (stat) => {
        await axios.post(`${SERVER}/v1/hospital/coordinator`,
            {
                "doctorId": doctor?._id,
                "date": new Date().toISOString().slice(0, 10),
                "slotNumber": selectedSlot?.slotNumber,
                "slotTime": selectedTime === "Morning" ? doctor?.morningSlots?.[0]?.time : doctor?.eveningSlots?.[0]?.time,
                "newStatus": stat,
                'sessionType': 'evening'
            }, config).then(res => {
                if (res.data) {
                    if (stat === 'Running') {
                        toast.success('Appointment Application was successfully Done OP Number is ' + selectedSlot?.slotNumber)
                    }
                    // toast.success('Successfully updated status')
                    fetchSlots()
                    setIsBookingModalOpen(false)
                    setSelectedSlot(null)
                }
            }).catch(err => {
                toast.error(err?.response?.data?.message)
                console.log(err);

            })
    };
    function openBookingModal(slot) {
        setSelectedSlot(slot);
        setIsBookingModalOpen(true);
    }

    useEffect(() => {
        if (selectedSlot && selectedSlot?.slotNumber) {
            fetchPatient()
        }
    }, [selectedSlot])
    const fetchPatient = async () => {
        try {
            console.log(selectedTime, selectedTime === 'Morning' ? doctor?.morningSlots?.[0]?.time : doctor?.eveningSlots?.[0]?.time);

            await axios.get(`${SERVER}/v1/hospital/coordinator?date=${new Date().toISOString().slice(0, 10)}&slotTime=${selectedTime === 'Morning' ? doctor?.morningSlots?.[0]?.time : doctor?.eveningSlots?.[0]?.time}&doctorId=${doctor?._id}&slotNumber=${selectedSlot?.slotNumber}`, config).then(res => {
                if (res.data) {
                    setPDet(res.data?.data)
                }
            }).catch(err => {
                console.log(err);

            })

        } catch (error) {
            console.log(error);

        }
    }

    const updateDoctorStatus = async (checked) => {
        console.log({ checked });
        await axios.patch(`${SERVER}/v1/admin/access-control/doctors/${doctor?._id}`, { ...doctor, on_holiday: !checked },
            config
        ).then(res => {
            if (res.data) {
                setSwitchChecked(checked)
                toast.success("Sucessfully updated status!")
            }
        }).catch(err => {
            console.log(err);
            toast.error("Please try Again!")

        })
    }


    return (
        <div className="min-h-screen bg-white">
            <header className="bg-gradient-to-r from-primary-500 to-primary-600  ">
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

            <div className="max-w-7xl mx-auto px-2 sm:px-3">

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


                <div className="mt-8 bg-white  rounded-xl shadow-md overflow-hidden">
                    <div className="px-6 py-4 flex items-center justify-between">
                        <h3 className="text-lg font-semibold text-gray-900 ">
                            Doctor Availability
                        </h3>
                        <Switch
                            className=' bg-primary'
                            checked={switchChecked}
                            onChange={updateDoctorStatus}
                            offColor="#ccc"
                            // uncheckedIcon={false}
                            // checkedIcon={false}
                            height={20}
                            width={40}
                        />
                    </div>
                    {!switchChecked && (
                        <div className="px-6 pb-4 text-sm text-gray-600 ">
                            {doctor?.emergencyInfo || "Due to an Emergency Case Doctor was stepped away.He will be back in a while"}
                        </div>
                    )}

                </div>


                <div className="mt-8 bg-white  rounded-xl overflow-hidden">
                    <div className="py-4 border-b border-gray-200 ">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <h3 className="text-4xl  font-semibold text-gray-900  mb-2 sm:mb-0">
                                Tokens
                            </h3>
                            <div className="flex space-x-2">
                                {doctor?.morningSlots?.[0]?.opSlots && <button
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
                                {doctor?.eveningSlots?.[0]?.opSlots && <button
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
                        <div className="mt-6 pt-4 border-t border-gray-200 ">
                            <div className="flex flex-wrap items-center  gap-3">


                                <div className="flex items-center text-sm">
                                    <div className="w-3 h-3 rounded-full bg-gray-400 mr-2"></div>
                                    <span className="text-gray-600 ">Completed</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div>
                                    <span className="text-gray-600 ">Running Ops</span>
                                </div>
                                <div className="flex items-center text-sm">
                                    <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                                    <span className="text-gray-600 ">Pending</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="p-6">
                        <div className="flex flex-wrap gap-3">
                            {(selectedTime === 'Morning' ? slots?.morningSlots?.[0]?.slots : slots?.eveningSlots?.[0]?.slots)?.map((slot) => (
                                <div
                                    key={slot?.slotNumber}
                                    className={`relative h-10 w-12 rounded flex items-center justify-center cursor-pointer transition-all ${getSlotColor(slot)}`}
                                    onClick={() => slot?.status !== 'available' && openBookingModal(slot)}
                                >
                                    <div className="text-sm font-medium text-center">{slot?.slotNumber}</div>
                                    {slot?.opStatus === 'Running' && (
                                        <span style={{ position: 'absolute', top: -3, right: -3, zIndex: 10, height: 15, width: 15 }} className="bg-red-500 rounded-full">

                                            <img src={DocIcon} />
                                        </span>
                                    )}

                                </div>
                            ))}

                            <div
                                className="h-10 w-12 bg-r-book rounded-lg flex items-center justify-center cursor-pointer transition-all"
                            >
                                <div className="text-black text-[14px] font-bold">+</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Modal
                isOpen={isBookingModalOpen}
                className=" bg-white dark:bg-white rounded-lg sm:max-w-lg w-full"
                onClose={() => {
                    setSelectedSlot(null)
                    setIsBookingModalOpen(false)
                }}>
                <div className="p-4 ">
                    <h2 className="text-xl font-semibold mb-4 ">
                        Slot {selectedSlot?.slotNumber} Details
                    </h2>

                    {pDet && <div className="space-y-4 mb-6">
                        <div>
                            <Label className="">Patient Name</Label>
                            <p className="">{pDet?.patientName}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label className="">Age</Label>
                                <p className="">{pDet?.age}</p>
                            </div>
                            <div>
                                <Label className="">Gender</Label>
                                <p className="">{pDet?.gender}</p>
                            </div>
                        </div>
                        <div>
                            <Label className="">Village</Label>
                            <p className="">{pDet?.villageName}</p>
                        </div>
                        <div>
                            <Label className="">Phone Number</Label>
                            <p className="">{pDet?.phoneNumber}</p>
                        </div>
                    </div>}

                    <div className="flex justify-end space-x-3">
                        {selectedSlot?.opStatus === 'Pending' && (
                            <>
                                <Button onClick={() => handleStatusChange("Running")} className="bg-blue-600 hover:bg-blue-700">
                                    Set to Current OP
                                </Button>
                            </>
                        )}
                        {selectedSlot?.opStatus === 'Running' && (
                            <Button onClick={() => handleStatusChange('Completed')} className="bg-green-600 hover:bg-green-700">
                                Mark as Completed
                            </Button>
                        )}
                    </div>
                </div>
            </Modal>
        </div>
    );
}

function Coordinator() {
    const [loading, setIsLoading] = useState(true)
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [slots, setSlots] = useState({})
    const [spec, setSpec] = useState('')
    const [data, setData] = useState([])
    const [currentSelect, setCurretnSelect] = useState('Morning')
    const hospitalId = localStorage.getItem('hospitalId')

    const fetchDoctors = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/hospital/patient`, config).then(res => {
            if (res.data) {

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
    useEffect(() => {
        if (selectedDoctor) {
            fetchSlots()
        }
    }, [selectedDoctor])

    const fetchSlots = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/hospital/receptionist/${hospitalId}/${selectedDoctor?._id}`, config).then(res => {
            if (res.data) {
                setSlots(res.data?.data)
            }
        }).catch(err => {
            console.log(err);

        }).finally(() => setIsLoading(false))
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
                    doctor={selectedDoctor}
                    onBack={() => setSelectedDoctor(null)}
                    spec={spec}
                    slots={slots}
                    setCurretnSelect={setCurretnSelect}
                    currentSelect={currentSelect}
                    fetchSlots={fetchSlots}
                    onOpenBookingModal={() => { }}
                />
            ) : (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                    <div className="space-y-12">
                        {data?.map((dept) => (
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
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Coordinator;