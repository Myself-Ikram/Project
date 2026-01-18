import { useTranslation } from "react-i18next";
import { Button, Select } from "@windmill/react-ui";

//internal import

import Error from "@/components/form/others/Error";
import PageTitle from "@/components/Typography/PageTitle";
import useSettingSubmit from "@/hooks/useSettingSubmit";
import spinnerLoadingImage from "@/assets/img/spinner.gif";
import InputAreaTwo from "@/components/form/input/InputAreaTwo";
import AnimatedContent from "@/components/common/AnimatedContent";
import { Input, Label } from '@windmill/react-ui';
import TermsEditor from "@/components/Terms";
import { useEffect, useState } from "react";
import { FiTrash2, FiPlus, FiDownload } from "react-icons/fi";
import { SERVER } from "@/constant/constant";
import axios from 'axios'
import { notifyError, notifySuccess } from "@/utils/toast";
import { config, mulConfig } from "@/App";

const Setting = () => {
  const { errors, register, isSave, isSubmitting, onSubmit, handleSubmit } =
    useSettingSubmit();

  const { t } = useTranslation();
  const [articles, setArticles] = useState([]);
  const [articles2, setArticles2] = useState([]);

  const [banners, setBanners] = useState([]);
  const [agreement, setAgreement] = useState(null);

  // ✅ Fetch image data
  const fetchImages = async () => {
    try {
      const [articlesRes, articles2Res, bannersRes, agreementRes] = await Promise.all([
        axios.get(SERVER + "/v1/admin/access-control/settings/article", config),
        axios.get(SERVER + "/v1/admin/access-control/settings/article2", config),

        axios.get(SERVER + "/v1/admin/access-control/settings/banner", config),
        axios.get(SERVER + "/v1/admin/access-control/agreement", config),
      ]);

      setArticles(articlesRes.data?.data || []);
      setArticles2(articles2Res.data?.data || []);
      setBanners(bannersRes.data?.data || []);
      setAgreement(agreementRes?.data?.data?.agreement || []);
    } catch (err) {
      console.error("Fetching data failed", err);
    }
  };
  useEffect(() => {
    fetchImages();
  }, []);

  // ✅ Delete image
  const handleDelete = async (type, id) => {

    try {
      await axios.delete(`${SERVER}/v1/admin/access-control/settings/${type}/${id}`, config);
      fetchImages(); // refresh list
      notifySuccess("Image delete successfully!")
    } catch (err) {
      console.error("Delete failed", err);
      notifyError(err?.response?.data?.message)

    }
  };


  const handleUpload = async (e, type) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;

    const formData = new FormData();
    files.forEach(file => formData.append("images", file));

    try {
      await axios.post(`${SERVER}/v1/admin/access-control/settings/${type}`, formData, mulConfig);
      fetchImages();
      e.target.value = "";  // 👈 Clear the input after successful upload
      notifySuccess("Images uploaded successfully!");
    } catch (err) {
      console.error("Upload failed", err);
      notifyError("Failed to upload images.");
    }
  };


  // ✅ Upload PDF Document
  const handleUploadAgreement = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("agreement", file);

    try {
      if (agreement) {
        await axios.post(`${SERVER}/v1/admin/access-control/agreement`, formData, mulConfig);
        notifySuccess("Agreement Document updated successfully!");
      } else {
        await axios.post(`${SERVER}/v1/admin/access-control/agreement`, formData, mulConfig);
        notifySuccess("Agreement Document uploaded successfully!");
      }
      fetchImages(); // Refresh list
    } catch (err) {
      console.error("Upload failed", err);
      notifyError("Failed to upload Agreement Document.");
    }
  };


  const renderImageGrid = (items, type) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-8">
      {items.map((item) => {
        console.log(item)
        return (
          <div key={item._id} className="relative group">
            <img src={`${SERVER}${item?.imageUrl}`} crossOrigin='anonymous' alt={type} className="w-full h-32  rounded-lg border" />
            <button
              type="button"
              onClick={() => handleDelete(type, item?.uuid)}
              className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-80 hover:opacity-100 transition"
            >
              <FiTrash2 size={16} />
            </button>
          </div>
        )
      })}
      {/* Upload Button */}
      <label className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg h-32 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition">
        <input
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => handleUpload(e, type)}
        />

        <FiPlus size={24} className="text-gray-600 dark:text-gray-300" />
      </label>
    </div>
  );
  return (
    <>
      <PageTitle>{t("Setting")}</PageTitle>
      <AnimatedContent>
        <div className="sm:container md:p-6 p-4 w-full mx-auto bg-white  dark:bg-gray-800 dark:text-gray-200 rounded-lg">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-12 font-sans">
              <div className="col-span-12 md:col-span-12 lg:col-span-12 mr-3">
                <div className="lg:px-6 pt-4 lg:pl-40 lg:pr-40 md:pl-5 md:pr-5 flex-grow scrollbar-hide w-full max-h-full pb-0">

                  <div className="grid md:grid-cols-5 items-center sm:grid-cols-12 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
                    <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1 sm:col-span-2">
                      {t("GlobalContactNumber")}
                    </label>
                    <div className=" sm:col-span-3">
                      <InputAreaTwo
                        required={true}
                        register={register}
                        label="Phone"
                        name="contact"
                        type="text"
                        placeholder="Contact Number"
                      />
                      <Error errorName={errors.contact} />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-5 items-center sm:grid-cols-12 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
                    <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1 sm:col-span-2">
                      {t("FooterEmail")}
                    </label>
                    <div className=" sm:col-span-3">
                      <InputAreaTwo
                        required={true}
                        register={register}
                        label="Email"
                        name="email"
                        type="text"
                        placeholder="Email"
                      />
                      <Error errorName={errors.email} />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-5 items-center sm:grid-cols-12 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
                    <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1 sm:col-span-2">
                      {'Address'}
                    </label>
                    <div className=" sm:col-span-3">
                      <InputAreaTwo
                        register={register}
                        label="address"
                        name="address"
                        type="text"
                        placeholder="Address"
                      />
                      <Error errorName={errors.address} />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-5 items-center sm:grid-cols-12 gap-3 md:gap-5 xl:gap-6 lg:gap-6 mb-6">
                    <label className="block text-sm font-semibold text-gray-600 dark:text-gray-400 mb-1 sm:col-span-2">
                      {'Convenience Fee'}
                    </label>
                    <div className=" sm:col-span-3">
                      <InputAreaTwo
                        register={register}
                        label="Convenience Fee"
                        name="convenienceFee"
                        type="number"
                        placeholder="Convenience Fee"
                      />
                      <Error errorName={errors.convenienceFee} />
                    </div>
                  </div>

                  <div className="flex flex-row-reverse pb-6">
                    {isSubmitting ? (
                      <Button disabled={true} type="button" className="h-12">
                        <img
                          crossOrigin='anonymous'
                          src={spinnerLoadingImage}
                          alt="Loading"
                          width={20}
                          height={10}
                        />{" "}
                        <span className="font-serif ml-2 font-light">
                          Processing
                        </span>
                      </Button>
                    ) : (
                      <Button type="submit" className="h-12 px-8">
                        {isSave ? "Save" : "Update"}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </AnimatedContent>




      <AnimatedContent>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg mt-8">
          <h2 className="text-lg font-semibold mb-4 text dark:text-white
          "
          >Banners (Height: 285, Width: 135)</h2>
          {renderImageGrid(banners, "banner")}
        </div>
      </AnimatedContent>
      <AnimatedContent>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg mb-6 mt-8">
          <h2 className="text-lg font-semibold mb-4 dark:text-white
          ">Articles (Height: 360, Width: 360)</h2>
          {renderImageGrid(articles, "article")}
        </div>
      </AnimatedContent>
      <AnimatedContent>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg mb-6 mt-8">
          <h2 className="text-lg font-semibold mb-4 dark:text-white
          ">Articles(2) (Height: 135, Width: 285)</h2>
          {renderImageGrid(articles2, "article2")}
        </div>
      </AnimatedContent>

      {/* ✅ Agreement Section */}
      <AnimatedContent>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg mb-6 mt-8">
          <h2 className="text-lg font-semibold mb-4 dark:text-white">Agreement Document</h2>

          {agreement ? (
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500 dark:text-gray-300">
                Document is available. Click to download.
              </p>

              <a
                href={`${SERVER}${agreement}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg flex items-center gap-2"
              >
                <FiDownload />
                View/Download
              </a>

            </div>
          ) : (
            <p className="text-sm text-red-500">No agreement document found. Please upload one.</p>
          )}

          <div className="mt-4">
            <label className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg h-32 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition">
              <input
                type="file"
                accept="application/pdf"
                hidden
                onChange={handleUploadAgreement}
              />
              <FiPlus size={24} className="text-gray-600 dark:text-gray-300" />
              <span className="ml-2 text-gray-600 dark:text-gray-300">
                Upload Agreement Document
              </span>
            </label>
          </div>
        </div>
      </AnimatedContent>

      <AnimatedContent>
        <TermsEditor />
      </AnimatedContent>
    </>
  );
};
export default Setting;


