import React, { useState, useEffect } from "react";
import { t } from "i18next";
import { useDropzone } from "react-dropzone";
import { FiUploadCloud, FiXCircle } from "react-icons/fi";

//internal import
import Container from "@/components/image-uploader/Container";
import { PHOTO_SERVER } from "@/constant/constant";

const Uploader3 = ({ setImageUrl, imageUrl, setImageUrl2, product }) => {
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(false);

    const { getRootProps, getInputProps, fileRejections } = useDropzone({
        accept: {
            "image/*": [".jpeg", ".jpg", ".png", ".webp"],
        },
        multiple: product ? true : false,
        maxSize: 500000,
        maxFiles: 2,
        onDrop: (acceptedFiles) => {
            const file = acceptedFiles[0]; // Take only the first file
            const files = acceptedFiles; // Take only the first file
            console.log(file, 'file');

            if (file) {

                const reader = new FileReader();
                reader.onloadend = () => {
                    const base64 = reader.result;
                    setLoading(false);
                    setImageUrl2(pre => (pre?.length > 0 ? [...pre, ...files] : [...files])); // Store the image URL (base64)
                };
                setLoading(true);
                reader.readAsDataURL(file);
            }
            setFiles(
                acceptedFiles.map((file) =>
                    Object.assign(file, {
                        preview: URL.createObjectURL(file),
                    })
                )
            );
        },
    });

    useEffect(() => {
        if (fileRejections) {
            fileRejections.map(({ file, errors }) => (
                <li key={file.path}>
                    {file.path} - {file.size} bytes
                    <ul>
                        {errors.map((e) => (
                            <li key={e.code}>
                                {e.code === "too-many-files"
                                    ? "Maximum 2 Image Can be Uploaded!"
                                    : e.message}
                            </li>
                        ))}
                    </ul>
                </li>
            ));
        }

        if (files) {
            files.forEach((file) => {
                setLoading(true);

                const reader = new FileReader();
                reader.onloadend = () => {
                    const base64 = reader.result;
                    setLoading(false);
                    if (product) {
                        setImageUrl2([files[0]])
                        setImageUrl((prev) => [...prev, base64]);
                    } else {
                        setImageUrl2([files[0]])
                        setImageUrl(base64);
                    }
                };
                reader.readAsDataURL(file);
            });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [files]);

    const thumbs = files.map((file) => (
        <div key={file.name}>
            <div>
                <img
                    className="inline-flex border-2 border-gray-100 w-24 max-h-24"
                    src={file.preview}
                    alt={file.name}
                />
            </div>
        </div>
    ));

    useEffect(
        () => () => {
            // Make sure to revoke the data uris to avoid memory leaks
            files.forEach((file) => URL.revokeObjectURL(file.preview));
        },
        [files]
    );

    const handleRemoveImage = (img) => {
        if (product) {
            // const result = imageUrl?.filter((i) => i !== img);
            // setImageUrl(result);
        } else {
            setImageUrl2(null)
            setImageUrl(null);
        }
    };

    setTimeout(() => {
        console.log(imageUrl);

    }, 2000)
    return (
        <div className="w-full text-center">
            <div
                className="border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md cursor-pointer px-6 pt-5 pb-6"
                {...getRootProps()}
            >
                <input {...getInputProps()} />
                <span className="mx-auto flex justify-center">
                    <FiUploadCloud className="text-3xl text-emerald-500" />
                </span>
                <p className="text-sm mt-2">{t("DragYourImage")}</p>
                <em className="text-xs text-gray-400">{t("imageFormat")}</em>
            </div>

            <div className="text-emerald-500">{loading && "Uploading...."}</div>
            <aside className="flex flex-row flex-wrap mt-4">
                {product ? (
                    <Container
                        setImageUrl={setImageUrl}
                        imageUrl={imageUrl}
                        handleRemoveImage={handleRemoveImage}
                    />
                ) : !product && imageUrl ? (
                    <div className="relative">
                        <img
                            className="inline-flex border rounded-md border-gray-100 dark:border-gray-600 w-24 max-h-24 p-2"
                            // src={imageUrl?.includes("uploads/") ? `${PHOTO_SERVER}/${imageUrl}` : imageUrl}
                            alt="product"
                        />
                        <button
                            type="button"
                            className="absolute top-0 right-0 text-red-500 focus:outline-none"
                            onClick={() => handleRemoveImage(imageUrl)}
                        >
                            <FiXCircle />
                        </button>
                    </div>
                ) : (
                    <></>
                )}
            </aside>
        </div>
    );
};

export default Uploader3;
