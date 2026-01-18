import {
  Badge,
  Table,
  TableCell,
  TableContainer,
  TableHeader,
} from "@windmill/react-ui";
import React, { useState } from "react";
import { BiArrowBack } from "react-icons/bi"; // Importing back arrow icon
import { useTranslation } from "react-i18next";
import { useParams, useLocation } from "react-router";
import { Link } from 'react-router-dom'
import PageTitle from "@/components/Typography/PageTitle";
import { SERVER_URL } from "@/constant/constant";

const ProductDetails = () => {
  const location = useLocation();
  // const navigate = useNavigate();
  const product = location.state?.product;
  const { t } = useTranslation();
  const { id } = useParams();
  const [activeImage, setActiveImage] = useState(product?.product_images[0] || "");

  if (!product) {
    return <p>{t("NoProductFound")}</p>;
  }

  return (
    <>
      <div className="flex items-center space-x-3">
        <Link to="/products" className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700">
          <BiArrowBack className="h-6 w-6 text-gray-700 dark:text-gray-300" />
        </Link>
        <PageTitle>{"Product Details"}</PageTitle>
      </div>
      {/* <PageTitle>{"Product Details"}</PageTitle> */}
      <div className="inline-block overflow-y-auto h-full align-middle transition-all transform">
        <div className="flex flex-col lg:flex-row md:flex-row w-full overflow-hidden">
          <div className="flex-shrink-0 flex flex-col items-center justify-center h-auto">
            <img
              src={`${SERVER_URL}${activeImage}`}
              alt="product"
              className="h-64 w-64 object-cover mb-2"
            />
          </div>
          <div className="w-full flex flex-col p-5 md:p-8 text-left">
            <h2 className="text-heading text-lg md:text-xl lg:text-2xl font-semibold font-serif dark:text-gray-400">
              {product.product_name}
            </h2>
            <p className="uppercase font-serif font-medium text-gray-500 dark:text-gray-400 text-sm">
              {t("Category")}: {product.product_category.title}
            </p>
            <div className="font-serif product-price font-bold dark:text-gray-400 mt-2">
              <span className="text-2xl text-green-700">₹ {product.price}</span>
            </div>
            <div className="mt-3">
              {product.quantity > 0 ? (
                <Badge type="success">{t("InStock")}</Badge>
              ) : (
                <Badge type="danger">{t("OutOfStock")}</Badge>
              )}
            </div>
            <p className="text-sm leading-6 text-gray-500 dark:text-gray-400 md:leading-7 mt-3">
              {product.description}
            </p>
            <div className="flex flex-row mt-3">
              {product.tags.map((tag, i) => (
                <span
                  key={i}
                  className="bg-gray-200 mr-2 border-0 text-gray-500 rounded-full inline-flex items-center justify-center px-2 py-1 text-xs font-semibold font-serif mt-2 dark:bg-gray-700 dark:text-gray-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
