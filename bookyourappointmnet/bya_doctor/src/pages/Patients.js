import React, { useEffect, useState } from 'react'
import { Card } from '@windmill/react-ui'
import {
    Pagination,
    Table,
    TableCell,
    TableContainer,
    TableFooter,
    TableHeader,
    TableBody, TableRow, Input
} from "@windmill/react-ui";
import axios from 'axios';
import { SERVER } from '../constant/constant'
import { config } from '../App';
import ProfileImg from "../assets/img/profile.png"
import { toast } from 'react-toastify';
import CloudIcon from '../assets/img/cloud.png'
import Loader from '../components/Loader';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
function Patients() {
    const [loading, setIsLoading] = useState(true)
    const [data, setData] = useState([])
    const [error, setError] = useState(false)
    const [patients, setPatients] = useState([])
    const [selectedDoctor, setSelectedDoctor] = useState(null)
    const [spec, setSpec] = useState('')
    const [selectedTime, setSelectedTime] = useState(selectedDoctor?.morningSlots?.[0]?.opSlots ? 'Morning' : 'Evening');
    const [selectedDate, setSelectedDate] = useState(new Date()?.toISOString()?.slice(0, 10))

    useEffect(() => {
        fetchDoctors()
    }, [])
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
    const fetchPatients = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/hospital/patient/${selectedDoctor?._id}?date=${selectedDate}`, config).then(res => {
            if (res.data) {
                setPatients(res.data?.data)
            }
        }).catch(err => {
            toast.error(err?.response?.data?.message)
            console.log(err);
            setError(true)

        }).finally(() => {
            setIsLoading(false)
        })

    }
    useEffect(() => {
        if (selectedDoctor) {
            fetchPatients()
        }
    }, [selectedDoctor, selectedDate])
    const handleDoctorClick = async (doctor) => {
        // console.log(doctor);

        setSelectedDoctor(doctor)
        setSpec()
    }

    const handleBack = () => {
        setSelectedDoctor(null)
    }
    const downloadPDF = () => {
        const element = document.getElementById('pdf-content');
        html2canvas(element, {
            scale: 2,
            useCORS: true, // Enable CORS for cross-origin images
            logging: true,
            allowTaint: false
        }).then((canvas) => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4',
            });

            const pageWidth = pdf.internal.pageSize.getWidth();
            const pageHeight = pdf.internal.pageSize.getHeight();
            const imgProps = pdf.getImageProperties(imgData);
            const imgWidth = pageWidth;
            const imgHeight = (imgProps.height * pageWidth) / imgProps.width;

            let heightLeft = imgHeight;
            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft > 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            pdf.save(`Patient_Details_${selectedDoctor?.name}.pdf`);
        });
    };
    if (loading) {
        return (
            <Loader />
        )
    }
    if (selectedDoctor) {
        return (
            <div className="min-h-screen">
                {/* Header */}
                <div className="bg-[#ff4f79]  px-4 py-2 flex items-center justify-between">
                    <button onClick={handleBack} className=" text-sm font-semibold">
                        ← Back
                    </button>
                    <div className="flex items-center gap-4">
                        <Input
                            type="date"
                            value={selectedDate}
                            className="x-4 py-2 bg-r-book"
                            onChange={(e) => setSelectedDate(e.target.value)}
                        />
                        <img src={CloudIcon} onClick={downloadPDF}
                            className=" text-2xl cursor-pointer text-secondary" />
                        {/* <FaCloudUploadAlt  /> */}
                    </div>

                </div>

                <div id="pdf-content">
                    {/* Doctor Info */}
                    <div className="p-4 flex flex-col items-start">
                        <div className="flex items-center gap-4">
                            {/* <img
                            src="https://via.placeholder.com/60"
                            alt="Doctor"
                            className="w-16 h-16 rounded-full object-cover"
                        /> */}
                            <img
                                style={{ height: 50, width: 50 }}
                                crossOrigin='anonymous'
                                src={selectedDoctor?.profilePic ? `${SERVER}${selectedDoctor?.profilePic}` : ProfileImg} // Use doctor's image URL if available, else default
                                alt={selectedDoctor?.name || 'Doctor Profile'}
                                className="object-cover h-24 w-24 rounded-full"
                            />
                            <div>
                                <h3 className="text-black font-semibold text-lg">{selectedDoctor?.name}</h3>
                                <p className="text-gray-700 text-sm">{spec}</p>
                            </div>
                        </div>

                        {/* Session Buttons */}
                        <div className="mt-1 flex justify-center gap-4 w-full">
                            {selectedDoctor?.morningSlots?.[0]?.opSlots && (
                                <button
                                    onClick={() => setSelectedTime('Morning')}
                                    className={` px-10 py-2 rounded shadow transition-colors ${selectedTime === 'Morning'
                                        ? 'bg-secondary text-white'
                                        : 'bg-white text-primary border border-primary'
                                        }`}
                                >
                                    Morning
                                </button>
                            )}

                            {selectedDoctor?.eveningSlots?.[0]?.opSlots && (
                                <button
                                    onClick={() => setSelectedTime('Evening')}
                                    className={`px-10 py-2 rounded-md shadow transition-colors ${selectedTime === 'Evening'
                                        ? 'bg-secondary text-white'
                                        : 'bg-white text-primary border border-primary'
                                        }`}
                                >
                                    Evening
                                </button>
                            )}
                        </div>

                    </div>

                    {/* Table */}
                    <div className="px-2 pb-4 text-[10px]">
                        {loading ? (

                            <div className='flex items-center justify-center h-32'>
                                {/* <TableLoading row={12} col={6} width={160} height={16} /> */}
                                Loading...
                            </div>
                        ) : (selectedTime === "Morning" ? patients?.morningSlots?.length !== 0 : patients?.eveningSlots?.length !== 0) ? (
                            <TableContainer className="my-4">
                                <p className='text-red-500 my-5 text-right'>*Red text indicates the canceled patients!</p>

                                <Table className="border border-gray-30 bg-red-500 w-full">
                                    <TableHeader>
                                        <tr className="bg-primary h-10 text-white font-semibold border border-gray-300">
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>S.No</TableCell>
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>Patient Name</TableCell>
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>Age</TableCell>
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>Gender</TableCell>
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>Village Name</TableCell>
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>Phone Number</TableCell>
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>Mode</TableCell>
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>Referred From</TableCell>
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>Op Number</TableCell>
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>Amount Paid</TableCell>
                                            <TableCell className="border border-gray-300" style={{ fontSize: 11 }}>Date</TableCell>
                                        </tr>
                                    </TableHeader>
                                    <TableBody>
                                        {(selectedTime === "Morning" ? patients?.morningSlots : patients?.eveningSlots)?.map((p, idx) => (
                                            <TableRow key={p.id} style={{ color: p?.is_cancelled ? '#f8b4b4' : 'white' }} className={`bg-primary h-10 border`}>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11, color: p?.is_cancelled ? '#f8b4b4' : 'white' }}>{idx + 1}</TableCell>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11, color: p?.is_cancelled ? '#f8b4b4' : 'white' }}>{p.patientName}</TableCell>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11 }}>{p.age}</TableCell>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11 }}>{p.gender}</TableCell>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11 }}>{p.villageName}</TableCell>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11 }}>{p.phoneNumber}</TableCell>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11 }}>{p?.submissionMode}</TableCell>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11 }}>{p?.referredFrom || '-'}</TableCell>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11 }}>{p.opNo}</TableCell>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11 }}>{p?.submissionMode === "Offline" ? '-' : p?.opAmount}</TableCell>
                                                <TableCell className="border border-gray-300 py-1 text-xs" style={{ fontSize: 11 }}>{p.date}</TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            </TableContainer>

                        ) : (
                            <div className='h-32 flex items-center justify-center text-xs'>
                                Sorry no patients found!
                            </div>
                        )}
                    </div>
                </div>


            </div>
        )
    }




    return (
        <div className="p-6 space-y-10">


            {data?.map((dept, idx) => (
                <div key={idx}>
                    <h2 className="text-lg font-semibold mb-4">{dept?.specializationName}</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {dept?.doctors?.map((doctor, i) => (
                            <DoctorCard
                                key={i}
                                doctor={doctor}
                                onClick={() => {
                                    handleDoctorClick(doctor)
                                    setSpec(dept?.specializationName)
                                }}

                            />

                        ))}
                    </div>
                    {idx !== dept?.doctors.length - 1 && (
                        <hr className="my-6 border-t border-gray-300" />
                    )}
                </div>
            ))}
        </div>
    )
}

export default Patients



function DoctorCard({ doctor, onClick }) {
    return (
        <Card
            onClick={onClick}
            style={{ backgroundColor: '#A3C3FF' }}
            className={`w-full text-white flex flex-col items-center p-4 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary-500`}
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


        </Card>

    );
}