import React, { useEffect, useState } from 'react';
import { Button, Card, Label, Input } from '@windmill/react-ui';
import { toast } from 'react-toastify';
import { SERVER } from '../constant/constant';
import { config } from '../App';
import axios from 'axios';
import CloudIcon from '../assets/img/cloud.png'
import Loader from '../components/Loader';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function Settlement() {
    const [currentDate, setCurrentDate] = useState(new Date()?.toISOString()?.slice(0, 10))
    const [pin, setPin] = useState(['', '', '', '']);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [data, setData] = useState([])
    const [loading, setIsLoading] = useState(true)

    const fetchData = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/hospital/settlement/overall?selectedDate=${currentDate}`, config).then(res => {
            if (res.data) {
                setData(res.data?.data)
            }
        }).catch(err => {
            console.log(err?.message);

        }).finally(() => setIsLoading(false))
    }
    useEffect(() => {
        fetchData()
    }, [currentDate])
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
    const downloadPDF = () => {
        const element = document.getElementById('pdf-content');
        html2canvas(element, { scale: 2 }).then((canvas) => {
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

            pdf.save(`Settlement-${new Date().toISOString().slice(0, 10)}.pdf`);
        });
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

    return (
        <div className="min-h-screen bg-gray-50 ">
            <>
                <div className="p-4 bg-white min-h-screen" >
                    <div className="py-2 flex items-center justify-end">

                        <div className="flex items-center gap-4">
                            <Input
                                type="date"
                                value={currentDate}
                                className="x-4 py-2 bg-r-book"
                                onChange={(e) => setCurrentDate(e.target.value)}
                            />
                            <img src={CloudIcon} onClick={downloadPDF}
                                className=" text-2xl cursor-pointer text-secondary" />                        </div>

                    </div>
                    {/* Header Row */}
                    <div id="pdf-content" className='px-4'>
                        <div className="flex justify-between items-center border-b pb-2 mb-4 ">
                            <h1 className="text-2xl font-semibold text-gray-800">Settlements</h1>
                            <div className="flex items-center gap-2  flex-1 justify-center">
                                <span className=" font-medium text-primary">Date: {currentDate}</span>

                            </div>
                        </div>
                        {data?.groupedSettlements?.length === 0 ? <div className='flex items-center justify-center bg-primary text-white mt-10' style={{ height: '75vh' }}>
                            No data found!
                        </div> :
                            data?.groupedSettlements?.map((group, index) => (
                                <div key={index} className="mb-8">
                                    <div className="bg-primary">
                                        <table style={{ minWidth: "100%" }} className="min-w-full text-sm text-white">
                                            <thead className="bg-primary">
                                                <tr>
                                                    <th className="px-3 py-4 font-semibold text-xs border border-white">S.no</th>
                                                    <th className="px-3 py-4 font-semibold text-xs border border-white">Total Booked OPs</th>
                                                    <th className="px-3 py-2 font-semibold text-xs border border-white">OP Amount</th>
                                                    <th className="px-3 py-2 font-semibold text-xs border border-white">Generated Revenue</th>
                                                    <th className="px-3 py-2 font-semibold text-xs border border-white">Doctors Earnings</th>
                                                    <th className="px-3 py-2 font-semibold text-xs border border-white">BUA Earnings</th>
                                                    <th className="px-3 py-2 font-semibold text-xs border border-white">DD/MM/YY</th>
                                                </tr>
                                            </thead>
                                            <tbody className="bg-primary text-center">
                                                <tr>
                                                    <td className="px-2 py-8 border border-white">{index + 1}</td>
                                                    <td className="px-2 py-2 border border-white">{group.totalBookedOPs}</td>
                                                    <td className="px-2 py-2 border border-white">
                                                        {group.opCharge} Rs
                                                    </td>
                                                    <td className="px-2 py-2 border border-white">{group.generatedRevenue} Rs</td>
                                                    <td className="px-2 py-2 border border-white">{group.doctorEarnings} Rs</td>
                                                    <td className="px-2 py-2 border border-white">{group.buaEarnings} Rs</td>
                                                    <td className="px-2 py-2 border border-white">{currentDate}</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    <p className="py-3 text-2xl font-semibold text-center">
                                        Sum of {group.opCharge} Rs Ops
                                    </p>
                                </div>
                            ))}
                        {data?.groupedSettlements?.length > 0 && <div className='flex items-center justify-end' >
                            <div className=' bg-primary '>
                                <table className=" text-sm text-white">
                                    <thead className="bg-primary">
                                        <tr>

                                            <th className="px-3 py-2 font-semibold text-xs border border-white">
                                                Total Doctors Earnings</th>
                                            <th className="px-3 py-2 font-semibold text-xs border border-white">
                                                Total BUA Earnings</th>
                                            <th className="px-3 py-2 font-semibold text-xs border border-white">
                                                DD/MM/YY</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-primary text-center">
                                        <td className="px-2 py-8 border border-white ">{data?.totals?.totalDoctorEarnings} Rs</td>
                                        <td className="px-2 py-2 border border-white">{data?.totals?.totalBuaEarnings} Rs</td>
                                        <td className="px-2 py-2 border border-white">{currentDate}</td>


                                    </tbody>
                                </table>
                            </div>
                        </div>}
                    </div>
                </div>

            </>

        </div>
    );
}

export default Settlement;
