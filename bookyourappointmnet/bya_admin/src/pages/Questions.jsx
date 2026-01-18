// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import Switch from 'react-switch';
// import {
//     Modal,
//     ModalHeader,
//     ModalBody,
//     ModalFooter,
//     Button,
//     Table,
//     TableRow,
//     TableCell,
//     TableBody,
//     TableContainer,
// } from '@windmill/react-ui';
// import { SERVER } from '@/constant/constant';
// import { config } from '@/App';



// const QuestionTable = () => {
//     const [data, setData] = useState([]);
//     const [selectedQuestion, setSelectedQuestion] = useState(null);
//     const [isModalOpen, setIsModalOpen] = useState(false);

//     // Fetch data
//     const fetchData = async () => {
//         try {
//             const res = await axios.get(`${SERVER}/v1/admin/access-control/question`, config);
//             if (res.data) {
//                 setData(res.data?.data);
//             }
//         } catch (err) {
//             console.error(err.message);
//         }
//     };

//     useEffect(() => {
//         fetchData();
//     }, []);

//     // Toggle question approval
//     const toggleQuestionApproval = async (id) => {
//         try {
//             await axios.patch(`${SERVER}/v1/admin/access-control/question/${id}`, {}, config);
//             fetchData(); // Refresh data
//         } catch (err) {
//             console.error(err.message);
//         }
//     };

//     // Toggle answer approval
//     const toggleAnswerApproval = async (answerId) => {
//         try {
//             await axios.patch(`${SERVER}/v1/admin/access-control/answer/${answerId}`, {}, config);
//             fetchData(); // Refresh data
//         } catch (err) {
//             console.error(err.message);
//         }
//     };

//     const openModal = (question) => {
//         setSelectedQuestion(question);
//         setIsModalOpen(true);
//     };

//     return (
//         <>
//             <TableContainer>
//                 <Table>
//                     <TableBody>
//                         {data.map((question) => (
//                             <TableRow key={question._id}>
//                                 <TableCell>
//                                     <div className="relative group max-w-[200px] truncate">
//                                         {question.question}
//                                         <span className="absolute left-0 top-full mt-1 hidden group-hover:block bg-gray-800 text-white text-xs p-2 rounded shadow-lg z-10 w-[300px]">
//                                             {question.question}
//                                         </span>
//                                     </div>
//                                 </TableCell>
//                                 <TableCell>
//                                     <Switch
//                                         onChange={() => toggleQuestionApproval(question._id)}
//                                         checked={question.isApproved}
//                                         height={20}
//                                         width={48}
//                                     />
//                                 </TableCell>
//                                 <TableCell>
//                                     <Button onClick={() => openModal(question)}>View</Button>
//                                 </TableCell>
//                             </TableRow>
//                         ))}
//                     </TableBody>
//                 </Table>
//             </TableContainer>

//             {/* Modal */}
//             <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
//                 <ModalHeader>Answers</ModalHeader>
//                 <ModalBody>
//                     {selectedQuestion?.answers?.length > 0 ? (
//                         selectedQuestion.answers.map((answer) => (
//                             <div
//                                 key={answer._id}
//                                 className="mb-4 p-3 border border-gray-200 rounded shadow-sm bg-gray-50"
//                             >
//                                 <div className="mb-2 text-sm text-gray-800">
//                                     <strong>Answer:</strong> {answer.answerText}
//                                 </div>
//                                 {answer.doctorId && (
//                                     <div className="text-xs text-gray-600">
//                                         <div><strong>Doctor:</strong> {answer.doctorId.name}</div>
//                                         <div><strong>Specialization:</strong> {answer.doctorId.specializationId.name}</div>
//                                     </div>
//                                 )}
//                                 <div className="mt-2">
//                                     <Switch
//                                         onChange={() => toggleAnswerApproval(answer._id)}
//                                         checked={answer.isApproved}
//                                         height={18}
//                                         width={42}
//                                     />
//                                 </div>
//                             </div>
//                         ))
//                     ) : (
//                         <p className="text-sm text-gray-500">No answers available.</p>
//                     )}
//                 </ModalBody>
//                 <ModalFooter>
//                     <Button layout="outline" onClick={() => setIsModalOpen(false)}>
//                         Close
//                     </Button>
//                 </ModalFooter>
//             </Modal>
//         </>
//     );
// };

// export default QuestionTable;




























import React, { useState, useEffect } from 'react';
import {
    Table,
    TableHeader,
    TableRow,
    TableBody,
    TableCell,
    Button,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Label,
    Spinner, // Import Spinner for loading state
} from '@windmill/react-ui';
import Switch from 'react-switch';
import { FiZoomIn } from "react-icons/fi";
import axios from 'axios'; // Import axios
import { SERVER } from '@/constant/constant';
import { config } from '@/App';
import PageTitle from "@/components/Typography/PageTitle";
import { notifyError, notifySuccess } from '@/utils/toast';



function QuestionAnswerTable() { // Remove data prop
    const [data, setData] = useState([]); // Initialize data to null for loading state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedQuestion, setSelectedQuestion] = useState(null);

    const handleViewAnswers = (question) => {
        setSelectedQuestion(question);
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setSelectedQuestion(null);
    };

    const handleApproveChange = async (isChecked, questionId) => {
        try {
            const response = await axios.patch(
                `${SERVER}/v1/admin/access-control/question/approve/${questionId}`,
                {
                    status: isChecked
                },
                config
            );

            // Update local state
            setData(prevData =>
                prevData.map(item =>
                    item._id === questionId ? { ...item, isApproved: isChecked } : item
                )
            );
            notifySuccess('Successfully apporved the question')
        } catch (error) {
            notifyError('Please try again!')
            console.error('Error updating approval status:', error.response?.data || error.message);
        }
    };



    const handleAnswerApproveChange = async (isChecked, questionId, answerId) => {
        try {
            const response = await axios.patch(
                `${SERVER}/v1/admin/access-control/question/${questionId}/${answerId}`,
                {}, config
            );
            fetchData()
            notifySuccess('Approved the answer!')
            setIsModalOpen(false)
            console.log('Approval status updated successfully:', response.data);
        } catch (error) {
            console.error('Failed to update approval status:', error);
            notifyError('Please try again!')
            // Optionally, show a toast or alert here
        }
    };


    const fetchData = async () => {
        try {
            const res = await axios.get(`${SERVER}/v1/admin/access-control/question`, config);
            if (res.data) {
                setData(res.data?.data);
            }
        } catch (err) {
            console.error(err?.message);
            // Optionally, handle the error (e.g., display an error message to the user)
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <>
            <PageTitle>Doctors</PageTitle>

            <Table>
                <TableHeader>
                    <TableRow>
                        <TableCell>Question</TableCell>
                        <TableCell>Approved</TableCell>
                        <TableCell>View</TableCell>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {data.map((question) => (
                        <TableRow key={question._id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                            <TableCell style={{ maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                                onMouseEnter={(e) => {
                                    e.target.style.whiteSpace = 'normal';
                                    e.target.style.overflow = 'visible';
                                    e.target.style.textOverflow = 'unset';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.whiteSpace = 'nowrap';
                                    e.target.style.overflow = 'hidden';
                                    e.target.style.textOverflow = 'ellipsis';
                                }}
                            >
                                {question.question}
                            </TableCell>
                            <TableCell>
                                <Switch
                                    disabled={question.isApproved}
                                    checked={question.isApproved}
                                    onChange={(isChecked) => handleApproveChange(isChecked, question._id)}
                                    onColor="#86d3ff"
                                    onHandleColor="#2693ee"
                                    handleDiameter={20}
                                    uncheckedIcon={false}
                                    checkedIcon={false}
                                    boxShadow="0px 1px 5px rgba(0, 0, 0, 0.6)"
                                    activeBoxShadow="0px 0px 1px 10px rgba(0, 0, 0, 0.2)"
                                    height={28}
                                    width={48}
                                    className=".react-switch-bg"
                                />
                            </TableCell>
                            <TableCell>
                                <Button layout="link" size="small" onClick={() => handleViewAnswers(question)}>
                                    <FiZoomIn className="w-5 h-5" aria-hidden="true" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>

                {selectedQuestion && (
                    <Modal isOpen={isModalOpen} onClose={closeModal}>
                        <ModalHeader>{selectedQuestion?.question}</ModalHeader>
                        <ModalBody>
                            {selectedQuestion.answers.length > 0 ? (
                                selectedQuestion?.answers?.map((answer) => (
                                    <div key={answer._id} className="mb-4 p-3 border rounded-md">
                                        <p className="font-semibold">Answer by: {answer?.doctorId?.name} ({answer?.doctorId?.specializationId?.name})</p>
                                        <p className="text-gray-500 text-sm">Answered at: {answer.answeredAt?.slice(0, 10)} </p>
                                        <p className="text-gray-700 mt-3">{answer?.answerText}</p>
                                        <div className="mt-2 flex items-center">
                                            <Label className="mr-2 flex items-center">
                                                <span>Approved:</span>
                                                <Switch
                                                    disabled={answer?.isApproved}
                                                    checked={answer?.isApproved}
                                                    onChange={(isChecked) => handleAnswerApproveChange(isChecked, selectedQuestion?._id, answer._id)}
                                                    onColor="#86d3ff"
                                                    onHandleColor="#2693ee"
                                                    handleDiameter={20}
                                                    uncheckedIcon={false}
                                                    checkedIcon={false}
                                                    boxShadow="0px 1px 5px rgba(0, 0, 0, 0.6)"
                                                    activeBoxShadow="0px 0px 1px 10px rgba(0, 0, 0, 0.2)"
                                                    height={28}
                                                    width={48}
                                                    className=".react-switch-bg"
                                                />
                                            </Label>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className=' flex items-center h-32 justify-center'>
                                    <p>No answers yet for this question!</p>

                                </div>)}
                        </ModalBody>
                        <ModalFooter>
                            <Button className="w-full sm:w-auto" onClick={closeModal}>
                                Close
                            </Button>
                        </ModalFooter>
                    </Modal>
                )}
            </Table>
        </>
    );
}

export default QuestionAnswerTable;