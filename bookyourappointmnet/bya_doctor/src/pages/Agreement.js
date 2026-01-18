// import axios from 'axios';
// import React, { useEffect, useState } from 'react';
// import { config } from '../App';
// import { SERVER } from '../constant/constant';


// const Agreement = () => {
//     const [agreement, setAgreement] = useState('')
//     // ✅ Fetch image data
//     const fetchData = async () => {
//         try {
//             axios.get(SERVER + "/v1/admin/access-control/agreement", config).then(res => {
//                 if (res.data) {
//                     setAgreement(res?.data?.data?.agreement || []);
//                 }
//             }).catch(err => {
//                 console.log(err?.message);

//             })


//         } catch (err) {
//             console.error("Fetching data failed", err);
//         }

//     };

//     useEffect(() => {
//         fetchData();
//     }, []);
//     console.log(`${SERVER}${agreement}`);

//     return (
//         <div className="flex justify-center items-center my-10 px-4 md:px-10 lg:px-20">
//             <div className="w-full max-w-4xl bg-white rounded-lg shadow-md overflow-hidden">
//                 <div className=" text-white text-lg font-semibold p-4 text-center bg-primary">
//                     Agreement Document
//                 </div>
//                 {agreement?.length > 0 &&
//                     <PDFViewer pdfUrl={`${SERVER}${agreement}`} />}
//             </div>
//         </div>
//     );
// };

// export default Agreement;

// const PDFViewer = ({ pdfUrl }) => {
//     return (
//         <div className="w-full h-screen">
//             <iframe
//                 src={pdfUrl}
//                 title="PDF Viewer"
//                 className="w-full h-full border-none"
//             />
//         </div>
//     );

// };


import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { config } from '../App';
import { SERVER } from '../constant/constant';


const Agreement = () => {
    const [agreement, setAgreement] = useState('');
    const [pdfUrl, setPdfUrl] = useState(null);

    // ✅ Fetch agreement data
    const fetchData = async () => {
        try {
            const res = await axios.get(`${SERVER}/v1/admin/access-control/agreement`, config);
            if (res.data) {
                setAgreement(res?.data?.data?.agreement || '');
            }
        } catch (err) {
            console.error("Fetching data failed", err);
        }
    };

    // ✅ Fetch and download the PDF locally
    const downloadAndOpenPDF = async () => {
        try {
            const response = await axios.get(`${SERVER}${agreement}`, {
                responseType: 'blob',  // Important to get the response as a Blob
            });

            // Convert blob to URL
            const blob = new Blob([response.data], { type: 'application/pdf' });
            const url = URL.createObjectURL(blob);

            // Open in a new tab
            window.open(url, '_blank');
        } catch (err) {
            console.error("Failed to download the PDF", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="flex justify-center items-center my-10 px-4 md:px-10 lg:px-20">
            <div className="w-full max-w-4xl bg-white rounded-lg shadow-md overflow-hidden">
                <div className=" text-white text-lg font-semibold p-4 text-center bg-primary">
                    Agreement Document
                </div>
                <div style={{ height: '60vh' }} className=' border rounded flex items-center justify-center'>
                    {agreement && (
                        <button
                            onClick={downloadAndOpenPDF}
                            className="bg-primary text-white p-2 m-4 rounded-lg hover:bg-primary-dark"
                        >
                            View
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Agreement;

