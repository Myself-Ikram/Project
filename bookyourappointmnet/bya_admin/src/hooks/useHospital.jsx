import combinate from "combinate";
import { useContext, useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import swal from "sweetalert";
import { SidebarContext } from "@/context/SidebarContext";
import { notifyError, notifySuccess } from "@/utils/toast";
import useUtilsFunction from "./useUtilsFunction";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import { mulConfig } from "@/App";

const useHospital = (id, data, fetchHospitals) => {
    const location = useLocation();
    const { isDrawerOpen, closeDrawer, lang } =
        useContext(SidebarContext);
    // react ref
    const resetRef = useRef([]);
    const resetRefTwo = useRef("");
    // react hook
    const [imageUrl, setImageUrl] = useState([]);
    const [imageUrls, setImageUrls] = useState([]);
    const [existingUrls, setExistingUrls] = useState([]);
    const [imagesRemove, setImagesRemove] = useState([])
    const [selectedState, setSelectedState] = useState(null);
    const [selectedCity, setSelectedCity] = useState(null);
    const [show, setShow] = useState(false)
    const [tag, setTag] = useState([]);
    const [relTag, setRelTag] = useState([]);
    const [values, setValues] = useState({});
    let [variants, setVariants] = useState([]);
    const [variant, setVariant] = useState([]);
    const [totalStock, setTotalStock] = useState(0);
    const [quantity, setQuantity] = useState(0);

    const [originalPrice, setOriginalPrice] = useState(0);
    const [price, setPrice] = useState(0);
    const [sku, setSku] = useState("");
    const [barcode, setBarcode] = useState("");
    const [isBasicComplete, setIsBasicComplete] = useState(false);
    const [tapValue, setTapValue] = useState("Basic Info");
    const [isCombination, setIsCombination] = useState(false);
    const [attTitle, setAttTitle] = useState([]);
    const [variantTitle, setVariantTitle] = useState([]);
    const [attributes, setAttributes] = useState([]);
    const [productId, setProductId] = useState("");
    const [updatedId, setUpdatedId] = useState(id);
    const [imgId, setImgId] = useState("");
    const [isBulkUpdate, setIsBulkUpdate] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState([]);
    const [defaultCategory, setDefaultCategory] = useState([]);
    const [resData, setResData] = useState({});
    const [language, setLanguage] = useState(lang);
    const [openModal, setOpenModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [slug, setSlug] = useState("");
    const [cuttingStyles, setCuttingStyles] = useState([{ name: "", price: "" }]);

    // const { handlerTextTranslateHandler } = useTranslationValue();
    const { getNumber, getNumberTwo } = useUtilsFunction();
    // handle click
    const onCloseModal = () => setOpenModal(false);
    const {
        register,
        handleSubmit,
        setValue,
        clearErrors,
        formState: { errors },
    } = useForm();

    const onSubmit = async (data) => {
        try {
            const formData = new FormData();
            formData.append("hospitalName", data?.hospitalName);
            formData.append("address", data?.address);
            formData.append("state", selectedState);
            formData.append("cityId", selectedCity);
            formData.append("phoneNumber", data?.phone);
            formData.append("email", data?.email);
            formData.append("password", data?.password);
            formData.append("settlementPin", data?.settlementPin);
            formData.append("accountNumber", data?.accountNumber);
            formData.append("accountHolderName", data?.accountHolderName);
            formData.append("bankName", data?.bankName);
            formData.append("bankCity", data?.bankCity);
            formData.append("ifscCode", data?.ifscCode);
            formData.append("upiId", data?.upiId);
            formData.append("coordinatorPassword", data?.coordinatorPassword);
            formData.append("receptionistPassword", data?.receptionistPassword);

            if (id) {
                if (existingUrls?.length > 0) {
                    existingUrls.forEach((image, index) => {
                        formData.append(`hospital`, image);
                    });

                }
                if (imageUrls?.length > 0) {
                    imageUrls.forEach((image, index) => {
                        if (typeof (image) !== 'string') {
                            formData.append(`hospital`, image);
                        }
                    });
                }
                if (imagesRemove?.length > 0) {
                    imagesRemove.forEach((image, index) => {
                        formData.append(`imagesToRemove`, image);

                    });
                }

            } else {
                if (imageUrls?.length > 0) {
                    imageUrls.forEach((image, index) => {
                        formData.append(`hospital`, image);
                    });

                }
            }

            if (id) {
                const response = await axios.patch(`${SERVER}/v1/admin/access-control/hospital/${id}`, formData,
                    mulConfig
                );
                notifySuccess("Hospital Edited Successfully!");

            } else {
                // Send the POST request
                const response = await axios.post(`${SERVER}/v1/admin/access-control/hospital`, formData,
                    mulConfig
                );
                notifySuccess("Hospital Added Successfully!");

            }
            setIsSubmitting(false);
            closeDrawer();
            fetchHospitals()
        } catch (error) {
            notifyError('Try Again!')
            console.error("Error adding product:", error.response?.data || error.message);
        }
    };

    useEffect(() => {
        if (!isDrawerOpen) {
            setLanguage(lang);
            setValue("language", language);
            handleProductTap("Basic Info", true);
            setResData({});
            setShow(false)
            setImageUrls([])
            setExistingUrls([])
            setImageUrl([]);
            setValues({});
            clearErrors("show");
            setIsCombination(false);
            setIsBasicComplete(false);
            setIsSubmitting(false);
            setUpdatedId();
            setValue("hospitalName");
            setValue("address");
            setValue("state");
            setValue("cityId");
            setValue("phone");
            setValue("email");
            setValue("password");
            setValue("settlementPin");
            setValue("receptionistPassword");
            setValue("coordinatorPassword");
            setValue("accountNumber");
            setValue("accountHolderName");
            setValue("bankName");
            setValue("ifscCode");
            setValue("bankCity");
            setValue("upiId");
            clearErrors("hospitalName");
            clearErrors("address");
            clearErrors("state");
            clearErrors("cityId");
            clearErrors("phone");
            clearErrors("email");
            clearErrors("password");
            clearErrors("settlementPin");
            clearErrors("accountNumber");
            clearErrors("accountHolderName");
            clearErrors("bankName");
            clearErrors("ifscCode");
            clearErrors("bankCity");
            clearErrors("upiId");
            clearErrors("receptionistPassword");
            clearErrors("coordinatorPassword");
            setSelectedState(null)
            setSelectedCity(null)
            setImagesRemove([])
            return;
        } else {
            handleProductTap("Basic Info", true);
        }

        if (id) {
            (async () => {
                try {
                    const res = data?.find(i => i?._id === id)
                    if (res) {
                        setResData(res);
                        setValue("hospitalName", res.hospitalName);
                        setValue("email", res.email);
                        setValue("phone", res.phoneNumber);
                        setValue("address", res.address);
                        setValue("state", res.state);
                        setValue("cityId", res.cityId?.id); // Optional chaining in case `cityId` is null
                        setValue("settlementPin", res.settlementPin);
                        setValue("coordinatorPassword", res.coordinatorPassword);
                        setValue("receptionistPassword", res.receptionistPassword);
                        setValue("doctorId", res.doctorId); // If you're using a multi-select or array field
                        setValue("hospitalImages", res.hospitalImages); // For previewing or editing uploaded files
                        setValue("password", res.password); // Only if you're editing passwords (usually not prefilled)
                        setValue("accountNumber", res?.bankDetails?.accountNumber);
                        setValue("accountHolderName", res?.bankDetails?.accountHolderName);
                        setValue("bankName", res?.bankDetails?.bankName);
                        setValue("ifscCode", res?.bankDetails?.ifscCode);
                        setValue("bankCity", res?.bankDetails?.bankCity);
                        setValue("upiId", res?.bankDetails?.upiId);
                        setExistingUrls(res?.hospitalImages);
                        setSelectedState(res?.cityId?.state)
                        setSelectedCity(res?.cityId?.id)

                    }
                } catch (err) {
                    notifyError(err ? err.response?.data?.message : err.message);
                }
            })();
        }
    }, [
        id,
        data,
        setValue,
        isDrawerOpen,
        location.pathname,
        clearErrors,
        language,
        lang,
    ]);

    //generate all combination combination
    const handleGenerateCombination = () => {
        if (Object.keys(values).length === 0) {
            return notifyError("Please select a variant first!");
        }

        const result = variants?.filter(
            ({
                originalPrice,
                discount,
                price,
                quantity,
                barcode,
                sku,
                productId,
                image,
                ...rest
            }) => JSON.stringify({ ...rest }) !== "{}"
        );

        // console.log("result", result);

        setVariants(result);

        const combo = combinate(values);
        combo.map((com, i) => {
            if (JSON.stringify(variant).includes(JSON.stringify(com))) {
                return setVariant((pre) => [...pre, com]);
            } else {
                const newCom = {
                    ...com,

                    originalPrice: getNumberTwo(originalPrice),
                    price: getNumber(price),
                    quantity: Number(quantity),
                    discount: Number(originalPrice - price),
                    productId: productId && productId + "-" + (variants.length + i),
                    barcode: barcode,
                    sku: sku,
                    image: imageUrl[0] || "",
                };
                setVariants((pre) => [...pre, newCom]);
                return setVariant((pre) => [...pre, com]);
            }
        });

        setValues({});


    };
    const handleClearVariant = () => {
        setVariants([]);
        setVariant([]);
        setValues({});
        resetRef?.current?.map(
            async (v, i) => await resetRef?.current[i]?.resetSelectedValues()
        );
    };

    //for edit combination values
    const handleEditVariant = (variant) => {
        setTapValue("Combine");
    };

    //for remove combination values
    const handleRemoveVariant = (vari, ext) => {
        // console.log("handleRemoveVariant", vari, ext);
        swal({
            title: `Are you sure to delete this ${ext ? "Extra" : "combination"}!`,
            text: `(If Okay, It will be delete this ${ext ? "Extra" : "combination"
                })`,
            icon: "warning",
            buttons: true,
            dangerMode: true,
        }).then((willDelete) => {
            if (willDelete) {
                const result = variants.filter((v) => v !== vari);
                setVariants(result);
                const {
                    originalPrice,
                    price,
                    discount,
                    quantity,
                    barcode,
                    sku,
                    productId,
                    image,
                    ...rest
                } = vari;
                const res = variant.filter(
                    (obj) => JSON.stringify(obj) !== JSON.stringify(rest)
                );
                setVariant(res);
                setIsBulkUpdate(true);
                const timeOutId = setTimeout(() => setIsBulkUpdate(false), 500);
                return clearTimeout(timeOutId);
            }
        });
    };

    // handle notification for combination and extras
    const handleIsCombination = () => {
        if ((isCombination && variantTitle.length) > 0) {
            swal({
                title: "Are you sure to remove combination from this product!",
                text: "(It will be delete all your combination and extras)",
                icon: "warning",
                buttons: true,
                dangerMode: true,
            }).then((value) => {
                // console.log(value);
                if (value) {
                    setIsCombination(!isCombination);
                    setTapValue("Basic Info");
                    setVariants([]);
                    setVariant([]);
                }
            });
        } else {
            setIsCombination(!isCombination);
            setTapValue("Basic Info");
        }
    };

    //for select bulk action images
    const handleSelectImage = (img) => {
        if (openModal) {
            variants[imgId].image = img;
            setOpenModal(false);
        }
    };

    //for select individual combination image
    const handleSelectInlineImage = (id) => {
        setImgId(id);
        setOpenModal(!openModal);
    };

    //this for variant/combination list
    const handleSkuBarcode = (value, name, id) => {
        variants[id][name] = value;
    };

    const handleProductTap = (e, value, name) => {
        // console.log(e);

        if (value) {
            if (!value)
                return notifyError(
                    `${"Please save product before adding combinations!"}`
                );
        } else {
            if (!isBasicComplete)
                return notifyError(
                    `${"Please save product before adding combinations!"}`
                );
        }
        setTapValue(e);
    };

    //this one for combination list
    const handleQuantityPrice = (value, name, id, variant) => {
        if (name === "originalPrice" && Number(value) < Number(variant.price)) {
            // variants[id][name] = Number(variant.originalPrice);
            notifyError("Price must be more then or equal of originalPrice!");
            setValue("originalPrice", variant.originalPrice);
            setIsBulkUpdate(true);
            const timeOutId = setTimeout(() => setIsBulkUpdate(false), 100);
            return () => clearTimeout(timeOutId);
        }
        if (name === "price" && Number(variant.originalPrice) < Number(value)) {
            // variants[id][name] = Number(variant.originalPrice);
            notifyError("Sale Price must be less then or equal of product price!");
            setValue("price", variant.originalPrice);
            setIsBulkUpdate(true);
            const timeOutId = setTimeout(() => setIsBulkUpdate(false), 100);
            return () => clearTimeout(timeOutId);
        }
        setVariants((pre) =>
            pre.map((com, i) => {
                if (i === id) {
                    const updatedCom = {
                        ...com,
                        [name]: Math.round(value),
                    };

                    if (name === "price") {
                        updatedCom.price = getNumberTwo(value);
                        updatedCom.discount = Number(variant.originalPrice) - Number(value);
                    }
                    if (name === "originalPrice") {
                        updatedCom.originalPrice = getNumberTwo(value);
                        updatedCom.discount = Number(value) - Number(variant.price);
                    }

                    return updatedCom;
                }
                return com;
            })
        );

        const totalStock = variants.reduce(
            (pre, acc) => Number(pre) + Number(acc.quantity),
            0
        );
        setTotalStock(Number(totalStock));
    };

    //for change language in product drawer
    const handleSelectLanguage = (lang) => {
        setLanguage(lang);
        if (Object.keys(resData).length > 0) {
            setValue("title", resData.title[lang ? lang : "en"]);
            setValue("description", resData.description[lang ? lang : "en"]);
        }
    };

    //for handle product slug
    const handleProductSlug = (value) => {
        setValue("slug", value.toLowerCase().replace(/[^A-Z0-9]+/gi, "-"));
        setSlug(value.toLowerCase().replace(/[^A-Z0-9]+/gi, "-"));
    };

    return {
        tag,
        setTag,
        relTag,
        setRelTag,
        values,
        language,
        register,
        onSubmit,
        errors,
        slug,
        openModal,
        setValues,
        variants,
        imageUrl,
        setImageUrl,
        imageUrls,
        setImageUrls,
        existingUrls,
        setExistingUrls,
        handleSubmit,
        isCombination,
        variantTitle,
        attributes,
        attTitle,
        // handleAddAtt,
        productId,
        onCloseModal,
        isBulkUpdate,
        isSubmitting,
        tapValue,
        setTapValue,
        resetRefTwo,
        handleSkuBarcode,
        handleProductTap,
        selectedCategory,
        setSelectedCategory,
        setDefaultCategory,
        defaultCategory,
        handleProductSlug,
        handleSelectLanguage,
        handleIsCombination,
        handleEditVariant,
        handleRemoveVariant,
        handleClearVariant,
        handleQuantityPrice,
        handleSelectImage,
        handleSelectInlineImage,
        handleGenerateCombination,
        cuttingStyles,
        setCuttingStyles,
        selectedState,
        setSelectedState,
        selectedCity,
        setSelectedCity,
        setImagesRemove,
        imagesRemove,
        clearErrors,
        setValue
    };
}

export default useHospital;
