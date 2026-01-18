import React, { useEffect, useState } from 'react';
import { Button, Card, Label, Input } from '@windmill/react-ui';
import { toast } from 'react-toastify';
import { SERVER } from '../constant/constant';
import { config } from '../App';
import axios from 'axios';
import ProfileImg from "../assets/img/profile.png"
import CloudIcon from '../assets/img/cloud.png'
import Loader from '../components/Loader';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
function DSettlement() {
    const [currentDate, setCurrentDate] = useState(new Date()?.toISOString()?.slice(0, 10))
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [pin, setPin] = useState(['', '', '', '']);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [data, setData] = useState([])
    const [spec, setSpec] = useState('')
    const [loading, setIsloading] = useState(true)
    const fetchDoctors = async () => {
        setIsloading(true)
        await axios.get(`${SERVER}/v1/hospital/patient`, config).then(res => {
            if (res.data) {
                setData(res.data?.data);
            }
        }).catch(err => {
            console.log(err);

        }).finally(() => {
            setIsloading(false)
        })
    }
    useEffect(() => {
        fetchDoctors()
    }, [])
    const handleChange = (value, index) => {
        if (!/^[0-9]?$/.test(value)) return;

        const newPin = [...pin];
        newPin[index] = value;
        setPin(newPin);

        // Auto-focus next input
        if (value && index < 3) {
            document.getElementById(`pin-${index + 1}`).focus();
        }
    };
    useEffect(() => {
        if (!pin.includes('')) {
            handleVerify()
        }
    }, [pin])
    const handleVerify = async () => {
        await axios.post(`${SERVER}/v1/hospital/settlement/verify-pin`,
            {
                "settlementPin": pin.join('')
            }, config).then(res => {
                if (res.data) {
                    if (res.data.success) {
                        setIsAuthenticated(true);
                        toast.success(res.data.message)
                    } else {
                        setPin(['', '', '', '']);
                        document.getElementById('pin-0').focus();
                        toast.error(res.data?.message)
                    }
                }
            }).catch(err => {
                setPin(['', '', '', '']);
                document.getElementById('pin-0').focus();
                toast.error(err?.response.data?.message)
            })
    };


    if (!isAuthenticated) {
        return (
            <div className='flex items-center justify-center' style={{ height: '90vh' }}>
                <div style={{ height: '75%', width: '75%' }} className=" flex items-center justify-center relative bg-primary">
                    {/* PIN Modal */}
                    <div className="bg-pink-500 rounded-lg shadow-xl px-10 py-8 text-center w-[90%] max-w-sm">
                        <h2 className="text-white text-lg font-semibold mb-6">Enter Your Pin</h2>
                        <div className="flex justify-between gap-2 mb-6">
                            {pin.map((digit, idx) => (
                                <input
                                    key={idx}
                                    id={`pin-${idx}`}
                                    type="text"
                                    maxLength={1}
                                    value={digit}
                                    onChange={(e) => handleChange(e.target.value, idx)}
                                    className="w-12 h-12 text-2xl text-center rounded bg-white text-gray-800 focus:outline-none focus:ring-2 ring-blue-300"
                                />
                            ))}
                        </div>
                        {/* <Button block onClick={handleVerify} className="bg-white text-pink-500 hover:bg-gray-100">
                            Submit
                        </Button> */}
                    </div>
                </div>
            </div>
        );
    }
    if (loading) {
        return (<Loader />)
    }

    const handleBack = () => {
        setSelectedDoctor(null)
    }
    return (
        <div className="min-h-screen bg-gray-50 ">
            {selectedDoctor ? (
                <DoctorSettlementCard setIsloading={setIsloading} handleBack={handleBack} currentDate={currentDate} setCurrentDate={setCurrentDate} selectedDoctor={selectedDoctor} spec={spec} />
            ) : (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                    <div className="space-y-12">
                        {data?.map((dept) => (
                            <DepartmentSection
                                key={dept?.specializationName}
                                department={dept}
                                spec={spec}
                                onDoctorClick={(doctor) => {
                                    // if(isAva)
                                    setSelectedDoctor(doctor)
                                    setSpec(dept?.specializationName)
                                }}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default DSettlement;

function DepartmentSection({ department, onDoctorClick, spec }) {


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
                        spec={department?.specializationName}
                        key={index}
                        doctor={doctor}
                        onClick={() => onDoctorClick(doctor)}
                    />
                ))}
            </div>
            {department?.doctors?.length === 0 && (
                <p className="mt-4 text-gray-600 ">No doctors found in {department.name} matching your search.</p>
            )}
        </section>
    );
}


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
                        className="object-cover h-16 w-16  rounded-full"
                    />                </div>

            </div>

            <h3 className="text-lg font-semibold   text-center text-black">
                {doctor?.name}
            </h3>
        </Card>
    );
}


const DoctorSettlementCard = ({ selectedDoctor, currentDate, handleBack, setCurrentDate, spec, }) => {
    const [fullDet, setfullDet] = useState({})
    const [loading, setIsLoading] = useState(true)
    const hospitalId = localStorage.getItem('hospitalId')
    const myHospital = selectedDoctor?.hospitals?.find(i => i?.hospitalId === hospitalId)
    useEffect(() => {
        if (selectedDoctor) {
            fetchData()
        }
    }, [selectedDoctor, currentDate])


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

            pdf.save(`Settlement_${new Date().toISOString().slice(0, 10)}.pdf`);
        }).catch((err) => {
            console.error("Error generating PDF: ", err);
        });
    };

    const fetchData = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/hospital/settlement?doctorId=${selectedDoctor?._id}&selectedDate=${currentDate}`, config).then(res => {
            if (res.data) {
                setfullDet(res.data?.data?.[0])
            }
        }).catch(err => {
            console.log(err);

        }).finally(() => setIsLoading(false))
    }
    if (loading) {
        return (<Loader />)
    }
    return (
        <div className="p-4 bg-white min-h-screen">
            <div className="bg-[#ff4f79]  px-4 py-2 flex items-center justify-between">
                <button onClick={handleBack} className=" text-sm font-semibold">
                    ← Back
                </button>
                <div className="flex items-center gap-4">
                    <Input
                        type="date"
                        value={currentDate}
                        className="x-4 py-2 bg-r-book"
                        onChange={(e) => setCurrentDate(e.target.value)}
                    />
                    <img src={CloudIcon} onClick={downloadPDF}
                        className=" text-2xl cursor-pointer text-secondary" />                    {/* <FaCloudUploadAlt  /> */}
                </div>

            </div>

            {/* Header Row */}
            <div className="flex justify-between items-center border-b pb-2 mb-4">
                <h1 className="text-2xl font-semibold text-gray-800">Settlements</h1>
                <div className="flex items-center gap-2  flex-1 justify-center">
                    <span className=" font-medium text-primary">Date: {currentDate}</span>

                </div>
            </div>

            <div id="pdf-content" className='p-4'>
                {/* Doctor Info Section */}
                <p className='text-red-500 text-right py-2'>*Red text indicates the canceled patients!</p>

                <div className="bg-primary rounded-md p-4 text-white mb-6">
                    <div className="flex items-center justify-between gap-4">

                        {/* Hospital Info - Takes Equal Space */}
                        <div className="flex-1 text-center">
                            <h2 className="text-lg font-semibold">{myHospital?.hospitalName}</h2>
                            <p className="text-sm">{myHospital?.address}</p>
                            <p className="text-xs">{myHospital?.city}, {myHospital?.state}</p>
                        </div>

                        {/* Doctor Image - Centered */}
                        <div className="flex justify-center items-center">
                            <div className="rounded-full overflow-hidden border-2 border-white h-24 w-24 flex items-center justify-center">
                                <img
                                    crossOrigin="anonymous"
                                    src={selectedDoctor?.profilePic ? `${SERVER}${selectedDoctor?.profilePic}` : ProfileImg}
                                    alt={selectedDoctor?.name || 'Doctor Profile'}
                                    className="object-cover h-full w-full"
                                />
                            </div>
                        </div>

                        {/* Doctor Info - Takes Equal Space */}
                        <div className="flex-1 text-center">
                            <h2 className="text-lg font-semibold">{selectedDoctor?.name}</h2>
                            <p className="text-sm">{spec}</p>
                        </div>

                    </div>
                </div>


                {/* Table */}
                <div className="overflow-x-auto">

                    <table style={{ minWidth: "100%" }} className="min-w-full text-sm text-white">
                        <thead className="bg-primary">
                            <tr>
                                {[
                                    "S.NO",
                                    "PATIENT NAME",
                                    "AGE",
                                    "GENDER",
                                    "VILLAGE NAME",
                                    "PHONE NUMBER",
                                    'MODE',
                                    "REFERRED FROM",
                                    "OP NUMBER",
                                    "AMOUNT PAID",
                                    "DATE",
                                ].map((header, idx) => (
                                    <th key={idx} className="px-3 py-2 font-semibold text-xs border border-white">
                                        {header}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody className="bg-primary text-center">
                            {fullDet?.settlements && fullDet?.settlements?.length > 0 ? (
                                fullDet?.settlements?.map((item, index) => (
                                    <tr key={item.id} style={{ color: item?.isCancelled ? '#f8b4b4' : 'white' }} className={`bg-primary text-white h-10 border`}>
                                        {/* <tr key={item._id}> */}
                                        <td className="px-2 py-2 border border-white">{index + 1}</td>
                                        <td className="px-2 py-2 border border-white">{item.patientName}</td>
                                        <td className="px-2 py-2 border border-white">{item.age}</td>
                                        <td className="px-2 py-2 border border-white">{item.gender}</td>
                                        <td className="px-2 py-2 border border-white">{item.villageName}</td>
                                        <td className="px-2 py-2 border border-white">{item.phoneNumber}</td>
                                        <td className="px-2 py-2 border border-white">{item?.submissionMode}</td>
                                        <td className="px-2 py-2 border border-white">
                                            {item.referredFrom ? item.referredFrom : "-"}
                                        </td>
                                        <td className="px-2 py-2 border border-white">{item.opNumber}</td>
                                        <td className="px-2 py-2 border border-white">{item?.submissionMode !== 'Offline' ? `${item?.amountPaid} Rs` : '-'}</td>
                                        <td className="px-2 py-2 border border-white">
                                            {new Date(item.date).toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr style={{ height: 300 }}>
                                    <td colSpan="10" className="px-2 py-2 border border-white">
                                        No Data Available
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Summary Row */}
                {fullDet?.settlements?.length > 0 && <div className='p-3 bg-primary pt-10 '>

                    <table style={{ minWidth: '100%' }} className="min-w-full text-sm text-white">
                        <thead className="bg-primary">
                            <tr>

                                <th className="px-3 py-4 font-semibold text-xs border border-white">
                                    Total Booked OPs</th>
                                <th className="px-3 py-2 font-semibold text-xs border border-white">
                                    Generated Revenue</th>
                                <th className="px-3 py-2 font-semibold text-xs border border-white">
                                    Doctors Earnings</th>
                                <th className="px-3 py-2 font-semibold text-xs border border-white">
                                    BUA Earnings</th>
                                <th className="px-3 py-2 font-semibold text-xs border border-white">
                                    DD/MM/YY</th>
                            </tr>
                        </thead>
                        <tbody className="bg-primary text-center">
                            <td className="px-2 py-8 border border-white ">{fullDet?.totalBookedOPs}</td>
                            <td className="px-2 py-2 border border-white">{fullDet?.generatedRevenue} Rs</td>
                            <td className="px-2 py-2 border border-white">{fullDet?.doctorEarnings} Rs</td>
                            <td className="px-2 py-2 border border-white">{fullDet?.buaEarnings} Rs</td>
                            <td className="px-2 py-2 border border-white">{currentDate}</td>


                        </tbody>
                    </table>
                </div>}
            </div>
        </div>
    )
}