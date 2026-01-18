// import { PHOTO_SERVER } from "@/constant/constant";
// import React, { useEffect, useState } from "react";
// import { FiUploadCloud, FiXCircle } from "react-icons/fi";

// const MultiUploader = ({ imageUrls, setImageUrls }) => {
//     const [urls, setUrls] = useState([])
//     // Handle image selection
//     const handleImageChange = (event) => {

//         const files = Array.from(event.target.files);
//         const join = event.target.files[0]
//         const newImageUrls = files.map((file) => URL.createObjectURL(file));
//         setImageUrls((prevUrls) => [...prevUrls, ...files]);
//         setUrls((prevUrls) => [...prevUrls, ...newImageUrls]);
//     };

//     // Remove image
//     const handleRemoveImage = (imageUrl) => {
//         const index = urls?.indexOf(imageUrl); // Returns 1
//         setImageUrls((prevUrls) => prevUrls.filter((url, idx) => idx !== index));
//         setUrls((prevUrls) => prevUrls.filter((url, idx) => url !== imageUrl));
//     };

//     useEffect(() => {
//         if (imageUrls?.length === 0) {
//             setUrls([])
//         }
//         else {
//             setUrls(imageUrls)
//         }
//     }, [imageUrls])
//     console.log(imageUrls);

//     return (
//         <div className="w-full text-center">
//             <div className="border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md cursor-pointer px-6 pt-5 pb-6">
//                 <label className="w-full h-full flex justify-center items-center">
//                     <input
//                         type={"file"}
//                         accept="image/*"
//                         multiple
//                         onChange={handleImageChange}

//                         className="hidden"
//                     />
//                     <FiUploadCloud className="text-3xl text-emerald-500" />
//                     <div className="mt-2 text-sm">Drag & Drop or Click to Select Images</div>
//                 </label>
//             </div>

//             <aside className="flex flex-row flex-wrap mt-4 gap-4">
//                 {urls.length > 0 &&
//                     urls.map((imageUrl, index) => (
//                         <div key={index} className="relative">
//                             <img
//                                 className="inline-flex border rounded-md border-gray-100 dark:border-gray-600 w-24 max-h-24 p-2"
//                                 // src={`${PHOTO_SERVER}${imageUrl}`}
//                                 src={typeof (imageUrl) === 'string' ? `${PHOTO_SERVER}${imageUrl}` : imageUrl}
//                                 alt={`Preview ${index}`}
//                             />
//                             <button
//                                 type="button"
//                                 className="absolute top-0 right-0 text-red-500 focus:outline-none"
//                                 onClick={() => handleRemoveImage(imageUrl)}
//                             >
//                                 <FiXCircle />
//                             </button>
//                         </div>
//                     ))}
//             </aside>
//         </div>
//     );
// };

// export default MultiUploader;

import { PHOTO_SERVER } from "@/constant/constant";
import React, { useEffect, useState } from "react";
import { FiUploadCloud, FiXCircle } from "react-icons/fi";

const MultiUploader = ({ imageUrls, setImageUrls, existingUrls, setExistingUrls, setImagesRemove }) => {
    const [newUrls, setNewUrls] = useState([]);
    // Handle image selectioz
    const handleImageChange = (event) => {
        const files = Array.from(event.target.files);
        const newImageUrls = files.map((file) => URL.createObjectURL(file));
        setImageUrls((prevUrls) => [...prevUrls, ...files]);
        setNewUrls((prevUrls) => [...prevUrls, ...newImageUrls]);
    };

    // Remove existing image
    const handleRemoveExistingImage = (imageUrl) => {
        setImagesRemove(pre => [...pre, imageUrl])
        setExistingUrls((prevUrls) => prevUrls.filter((url) => url !== imageUrl));
    };

    // Remove newly uploaded image
    const handleRemoveNewImage = (imageUrl) => {
        const index = newUrls.indexOf(imageUrl);
        setImageUrls((prevUrls) => prevUrls.filter((_, idx) => idx !== index));
        setNewUrls((prevUrls) => prevUrls.filter((url) => url !== imageUrl));
    };
    // useEffect(() => {
    //     if (imageUrls?.length === 0) {
    //         setExistingUrls([]);
    //         setNewUrls([]);
    //     } else {
    //         setExistingUrls(imageUrls?.filter((url) => typeof url === "string"));
    //     }
    // }, [imageUrls]);
    useEffect(() => {
        if (imageUrls?.length === 0) {
            // setExistingUrls([]);
            setNewUrls([]);
        }

    }, [imageUrls]);

    return (
        <div className="w-full text-center">
            <div className="border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md cursor-pointer px-6 pt-5 pb-6">
                <label className="w-full h-full flex justify-center items-center">
                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleImageChange}
                        className="hidden"
                    />
                    <FiUploadCloud className="text-3xl text-emerald-500" />
                    <div className="mt-2 text-sm">Drag & Drop or Click to Select Images</div>
                </label>
            </div>

            {existingUrls?.length > 0 && (
                <div className="mt-4">
                    <h3 className="text-lg font-semibold">Existing Images</h3>
                    <aside className="flex flex-wrap gap-4">
                        {existingUrls.map((imageUrl, index) => (
                            <div key={index} className="relative">
                                <img
                                    className="inline-flex border rounded-md border-gray-100 dark:border-gray-600 w-24 max-h-24 p-2"
                                    src={`${PHOTO_SERVER}${imageUrl}`}
                                    alt={`Existing Preview ${index}`}
                                    crossOrigin='anonymous'
                                />
                                <button
                                    type="button"
                                    className="absolute top-0 right-0 text-red-500 focus:outline-none"
                                    onClick={() => handleRemoveExistingImage(imageUrl)}
                                >
                                    <FiXCircle />
                                </button>
                            </div>
                        ))}
                    </aside>
                </div>
            )}

            {newUrls.length > 0 && (
                <div className="mt-4">
                    <h3 className="text-lg font-semibold">Newly Uploaded Images</h3>
                    <aside className="flex flex-wrap gap-4">
                        {newUrls.map((imageUrl, index) => (
                            <div key={index} className="relative">
                                <img
                                    className="inline-flex border rounded-md border-gray-100 dark:border-gray-600 w-24 max-h-24 p-2"
                                    src={imageUrl}
                                    alt={`New Preview ${index}`}
                                />
                                <button
                                    type="button"
                                    className="absolute top-0 right-0 text-red-500 focus:outline-none"
                                    onClick={() => handleRemoveNewImage(imageUrl)}
                                >
                                    <FiXCircle />
                                </button>
                            </div>
                        ))}
                    </aside>
                </div>
            )}
        </div>
    );
};

export default MultiUploader;
