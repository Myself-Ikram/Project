import React, { useEffect, useState } from 'react'
import { Input, Card } from '@windmill/react-ui'
import { FiSearch } from 'react-icons/fi'
import { Modal, Label, Select, ModalHeader, ModalBody, ModalFooter, Button, Textarea } from '@windmill/react-ui';
import { FiSend } from 'react-icons/fi';
import axios from 'axios';
import { SERVER } from '../constant/constant';
import { config } from '../App';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';


const QuestionsTable = () => {
    const [loading, setIsLoading] = useState(true)
    const [isOpen, setIsOpen] = useState(false)
    const [serach, setSearch] = useState('')
    const [questions, setQuestions] = useState([])
    const [selectedQuestion, setSelectedQuestion] = useState({})
    const [data, setData] = useState([])
    const [fitlerQ, setFilterQ] = useState([])

    const fetchQuestions = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/admin/access-control/question`, config).then(res => {
            if (res.data) {
                setQuestions(res.data?.data)
                setFilterQ(res.data?.data)

            }
        }).catch(err => {
            console.log(err?.message);

        }).finally(() => {
            setIsLoading(false)
        })
    }
    useEffect(() => {
        if (serach?.length === 0) {
            setFilterQ(questions)
        } else {
            const fil = questions?.filter(i => i?.question?.toLowerCase().includes(serach.toLowerCase()))
            setFilterQ(fil)
        }
    }, [serach])
    const fetchDoctors = async () => {
        setIsLoading(true)
        await axios.get(`${SERVER}/v1/hospital/doctors`, config).then(res => {
            if (res.data) {
                setData(res.data?.doctors);
            }
        }).catch(err => {
            console.log(err);

        }).finally(() => setIsLoading(false))
    }

    useEffect(() => {
        fetchQuestions()
        fetchDoctors()
    }, [])

    const handleSubmit = async (data, qId) => {

        await axios.post(`${SERVER}/v1/hospital/answer/${qId}`, data, config).then(res => {
            if (res.data) {
                toast.success("Successfully submitted answer!")
                fetchQuestions()
            }
        }).catch(err => {
            console.log(err?.message);
            toast.error("Please try again!")

        })

    }

    if (loading) {
        return (
            <Loader />
        )
    }
    return (
        <div className="p-4 flex flex-col gap-8">
            <h2 className="text-3xl font-semibold mb-4">Questions</h2>

            <div className="flex justify-center mb-4 ">
                <div className="flex justify-center items-center w-full max-w-xl border border-gray-200  " style={{ borderRadius: 15 }} >

                    <Input value={serach} onChange={e => {
                        setSearch(e.target.value)
                    }} className='border-0 p-4' style={{ borderRadius: 15 }} placeholder="Search" />
                    <div className='p-3'>
                        <FiSearch className=" w-5 h-5 text-gray-500" />

                    </div>
                </div>
            </div>

            <div className="overflow-x-auto">
                {fitlerQ?.length > 0 ? <table className="w-full text-sm text-left border border-collapse">
                    <thead>
                        <tr style={{ background: '#62A6DE75' }} className="text-black font-semibold">
                            <th className="border border-gray-400 px-4 py-2">Patient Name</th>
                            <th className="border border-gray-400 px-4 py-2">Question preview</th>
                            <th className="border border-gray-400 px-4 py-2">Date Posted</th>
                            <th className="border border-gray-400 px-4 py-2">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {fitlerQ.map((q, idx) => (
                            <tr className=" cursor-pointer" key={idx} style={{ background: '#FDCAD8' }} onClick={() => {
                                if (q?.isApproved) {
                                    setIsOpen(true)
                                    setSelectedQuestion(q)
                                } else {
                                    toast.info("Admin has not apporved this question yet!")
                                }
                            }}>
                                <td className="border border-gray-400 px-4 py-2">{q?.userId?.firstName + " " + q?.userId?.lastName}</td>
                                <td className="border border-gray-400 px-4 py-2">{q?.question}</td>
                                <td className="border border-gray-400 px-4 py-2">{q?.createdAt?.slice(0, 10)}</td>
                                <td className="border border-gray-400 px-4 py-2">{q?.answers?.length === 0 ? 'Unanswered' : 'Answered'}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>
                    : <div style={{ background: '#FDCAD8', width: '100%' }} className=' h-32 w-full flex items-center justify-center'>
                        <p>No data found!</p>
                    </div>}
            </div>
            <QuestionModal isOpen={isOpen} question={selectedQuestion} doctors={data} onSubmit={handleSubmit} onClose={() => {
                setIsOpen(false)
            }} />
        </div>
    )
}

export default QuestionsTable



const QuestionModal = ({ isOpen, onClose, question, doctors, onSubmit }) => {
    const [selectedDoctor, setSelectedDoctor] = useState('')
    const [answer, setAnswer] = useState('')
    const handleSubmit = () => {
        // onSubmit({ doctorId: selectedDoctor, answerText: answer })
        onSubmit({ doctorId: doctors?.[0]?._id, answerText: answer }, question?._id)

        onClose()
        setSelectedDoctor('')
        setAnswer('')
    }

    return (
        <Modal isOpen={isOpen} onClose={onClose} style={{ background: '#62A6DE75', padding: 0 }} >
            {/* <ModalHeader>{question?.question}</ModalHeader> */}
            <div className=" text-black dark:text-black rounded" style={{ background: '#FDCAD8' }} >
                <h2 className="p-4 w-full" style={{ background: '#62A6DE75' }}>{question?.question}</h2>

                <div className='p-8 '>
                    <div className=' mb-4 flex justify-between'>
                        <p>Patient Name: {question?.userId?.firstName + " " + question?.userId?.lastName}</p>
                        <p>Age: {question?.age}</p>
                    </div>
                    <div className="mb-4 ">
                        <Label>
                            <span>Select Doctor</span>
                            <Select
                                className="mt-1"
                                value={selectedDoctor}
                                onChange={(e) => setSelectedDoctor(e.target.value)}
                            >
                                {doctors?.map((doc) => (
                                    <option key={doc.id} value={doc.id}>
                                        {doc.name}
                                    </option>
                                ))}
                            </Select>
                        </Label>
                    </div>
                    <div>
                        <Label>
                            <span>Your Answer</span>
                            <Textarea
                                className="mt-1"
                                rows="4"
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                placeholder="Type your answer..."
                            />
                        </Label>
                    </div>
                </div>
                <div className='p-4 flex justify-center'>
                    <Button onClick={handleSubmit}>Submit</Button>

                </div>

            </div>

        </Modal>
    )
}


