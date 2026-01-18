import ReactTagInput from "@pathofdev/react-tag-input";
import { Select } from "@windmill/react-ui";
import {
  Button,
  Input,
  TableCell,
  TableContainer,
  TableHeader,
  Textarea,
  Table,
} from "@windmill/react-ui";
import Multiselect from "multiselect-react-dropdown";
import React, { useEffect, useState } from "react";
import { Scrollbars } from "react-custom-scrollbars-2";
import { MultiSelect } from "react-multi-select-component";
import { Modal } from "react-responsive-modal";
import "react-responsive-modal/styles.css";
import { useTranslation } from "react-i18next";
import { FiX } from "react-icons/fi";

//internal import

import Title from "@/components/form/others/Title";
import Error from "@/components/form/others/Error";
import InputArea from "@/components/form/input/InputArea";
import LabelArea from "@/components/form/selectOption/LabelArea";
import DrawerButton from "@/components/form/button/DrawerButton";
import InputValue from "@/components/form/input/InputValue";
import useProductSubmit from "@/hooks/useProductSubmit";
import ActiveButton from "@/components/form/button/ActiveButton";
import UploaderThree from "@/components/image-uploader/UploaderThree";
import axios from "axios";
import { SERVER_URL } from "@/constant/constant";
import MultiUploader2 from "../image-uploader/MultiUploader2";


const ProductDrawer = ({ id, cat, data, fetchProducts }) => {
  const [categories, setCategories] = useState([])
  const fetchCategories = async () => {

    await axios.get(`${SERVER_URL}/categories`).then(res => {
      const categoryData = Array.isArray(res.data) ? res.data : []; // Ensure it's an array
      setCategories(categoryData.map(i => ({ id: i?._id, name: i?.title })));
      setTimeout(() => {
        console.log(res.data, 'sdsd');
      }, 2000)

    }).catch(err => {
      console.log(err.message);
      setTimeout(() => {
        console.log(err.message);

      }, 2000)

    })

  }
  useEffect(() => {
    fetchCategories()
  }, [])

  const { t } = useTranslation();

  const {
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
    // show, setShow,
    openModal,
    attribue,
    setValues,
    variants,
    imageUrl,
    setImageUrl,
    imageUrls,
    setImageUrls,
    existingUrls,
    setExistingUrls,
    handleSubmit,
    onCloseModal,
    isSubmitting,
    tapValue,
    handleProductSlug,
    handleSelectLanguage,

    handleSelectImage,

  } = useProductSubmit(id, data, fetchProducts);

  const [show, setShow] = useState(false)
  useEffect(() => {

    if (id) {
      const res = data?.find(i => i?._id === id);
      setShow(false)
    }
  }, [id])



  return (
    <>
      <Modal
        open={openModal}
        onClose={onCloseModal}
        center
        closeIcon={
          <div className="absolute top-0 right-0 text-red-500  active:outline-none text-xl border-0">
            <FiX className="text-3xl" />
          </div>
        }
      >
        <div className="cursor-pointer">
          <UploaderThree
            imageUrl={imageUrl}
            setImageUrl={setImageUrl}
            handleSelectImage={handleSelectImage}
          />
        </div>
      </Modal>

      <div className="w-full relative p-6 border-b border-gray-100 bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300">
        {id ? (
          <Title
            register={register}
            handleSelectLanguage={handleSelectLanguage}
            title={t("UpdateProduct")}
            description={t("UpdateProductDescription")}
          />
        ) : (
          <Title
            register={register}
            handleSelectLanguage={handleSelectLanguage}
            title={"Add Product"}
            description={t("AddProductDescription")}
          />
        )}
      </div>

      <div className="text-sm font-medium text-center text-gray-500 border-b border-gray-200 dark:text-gray-400 dark:border-gray-600 dark:bg-gray-700">

        <ul className="flex flex-wrap -mb-px">
          <li className="mr-2">
            <ActiveButton
              tapValue={tapValue}
              activeValue="Basic Info"
            />
          </li>


        </ul>
      </div>

      <Scrollbars className="track-horizontal thumb-horizontal w-full md:w-7/12 lg:w-8/12 xl:w-8/12 relative dark:bg-gray-700 dark:text-gray-200">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="block" id="block">
          <div className="px-6 pt-8 flex-grow w-full h-full max-h-full pb-40 md:pb-32 lg:pb-32 xl:pb-32">

            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={t("ProductTitleName")} />
              <div className="col-span-8 sm:col-span-4">
                <Input
                  {...register(`product_name`, {
                    required: "TItle is required!",
                  })}
                  name="product_name"
                  type="text"
                  placeholder={t("ProductTitleName")}
                  onBlur={(e) => handleProductSlug(e.target.value)}
                />
                <Error errorName={errors.product_name} />
              </div>
            </div>
            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={t("ProductDescription")} />
              <div className="col-span-8 sm:col-span-4">
                <Textarea
                  className="border text-sm  block w-full bg-gray-100 border-gray-200"
                  {...register("description", {
                    required: "Description is required!",
                  })}
                  name="description"
                  placeholder={t("ProductDescription")}
                  rows="4"
                  spellCheck="false"
                />
                <Error errorName={errors.description} />
              </div>
            </div>
            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 relative mb-10">
              <LabelArea label={"Role"} />
              <div className="col-span-8 sm:col-span-4 ">
                <Select
                  name="option"
                  {...register(`option`, {
                    required: `Option is required!`,
                  })}
                >
                  {Array.isArray(categories) &&
                    categories.map(i => (
                      <option key={i.id} value={i.name}>{i.name}</option>
                    ))}
                </Select>
                <Error errorName={errors.option} />
              </div>
            </div>
            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={t("ProductImage")} />
              <div className="col-span-8 sm:col-span-4">
                <MultiUploader2
                  product
                  folder="product"
                  imageUrls={imageUrls}
                  setImageUrls={setImageUrls}
                  existingUrls={existingUrls}
                  setExistingUrls={setExistingUrls}
                />

              </div>
            </div>



            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={"Quantity"} />
              <div className="col-span-8 sm:col-span-4">
                <InputArea
                  register={register}
                  label={"Quantity"}
                  name="quantity"
                  type="number"
                  placeholder={"Qunatity"}
                />
                <Error errorName={errors.quantity} />
              </div>
            </div>

            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label={t("ProductTag")} />
              <div className="col-span-8 sm:col-span-4">
                <ReactTagInput
                  placeholder={t("ProductTagPlaseholder")}
                  tags={tag}
                  onChange={(newTags) => {
                    setTag(newTags)
                    console.log(newTags)
                  }}
                />
              </div>
            </div>



            <div className="grid grid-cols-6 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
              <LabelArea label="Product Price" />
              <div className="col-span-8 sm:col-span-4">
                <InputValue
                  register={register}
                  maxValue={2000}
                  minValue={1}
                  label="Original Price"
                  name="originalPrice"
                  type="number"
                  placeholder="OriginalPrice"
                  defaultValue={0.0}
                  required={true}
                  product
                  currency={'₹'}
                />
                <Error errorName={errors.originalPrice} />
              </div>
            </div>

          </div>
          <DrawerButton id={id} title="Product" isSubmitting={isSubmitting} />
        </form>


      </Scrollbars>
    </>
  );
};

export default React.memo(ProductDrawer);
