import dayjs from "dayjs";
import { useLocation } from "react-router-dom";

import { useParams } from "react-router";
import ReactToPrint from "react-to-print";
import React, { useContext, useEffect, useRef, useState } from "react";
import { FiPrinter } from "react-icons/fi";
import { IoCloudDownloadOutline } from "react-icons/io5";
import {
  TableCell,
  TableHeader,
  Table,
  TableContainer,
  WindmillContext,
} from "@windmill/react-ui";
import { useTranslation } from "react-i18next";
import { PDFDownloadLink } from "@react-pdf/renderer";

//internal import
import useAsync from "@/hooks/useAsync";
import Status from "@/components/table/Status";
import OrderServices from "@/services/OrderServices";
import Invoice from "@/components/invoice/Invoice";
import PageTitle from "@/components/Typography/PageTitle";
import useUtilsFunction from "@/hooks/useUtilsFunction";
import InvoiceForDownload from "@/components/invoice/InvoiceForDownload";
import axios from "axios";
import { SERVER } from "@/constant/constant";
import logo from "@/assets/img/logo/logo.png";

const OrderInvoice = () => {
  const location = useLocation();
  const order = location.state?.order;
  console.log(order, 'sdsd');

  const { t } = useTranslation();
  const { mode } = useContext(WindmillContext);
  const { id } = useParams();
  const printRef = useRef();

  const { data, loading, error } = useAsync(() =>
    OrderServices.getOrderById(id)
  );

  const {
    showDateFormat,
    getNumberTwo,
  } = useUtilsFunction();
  const [details, setDetails] = useState({})

  const fetchDetails = async () => {
    await axios.get(`${SERVER}/api/contactus`).then(res => {
      if (res.data) {
        setDetails(res.data?.[0])
      }
    }).catch(err => {
      console.log(err?.message);

    })
  }
  useEffect(() => {
    fetchDetails()
  }, [])
  console.log({ details });

  return (
    <>
      <PageTitle> {t("InvoicePageTittle")} </PageTitle>

      <div
        ref={printRef}
        className="bg-white dark:bg-gray-800 mb-4 p-6 lg:p-8 rounded-xl shadow-sm overflow-hidden"
      >
        {!loading && (
          <div className="">
            <div className="flex lg:flex-row md:flex-row flex-col lg:items-center justify-between pb-4 border-b border-gray-50 dark:border-gray-700 dark:text-gray-300">
              <h1 className="font-bold font-serif text-xl uppercase">
                {t("InvoicePageTittle")}
              </h1>
              <div className="lg:text-right text-left">
                <h2 className="lg:flex lg:justify-end text-lg font-serif font-semibold mt-4 lg:mt-0 lg:ml-0 md:mt-0">
                  {mode === "dark" ? (
                    <div style={{ backgroundColor: 'white', width: 110, borderRadius: 10 }} className="ml-6 p-2" >
                      <img src={logo} alt="kachabazar" width={'110'} />

                    </div>
                  ) : (
                    <img src={logo} alt="kachabazar" width="135" className="pl-6" />
                  )}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                  {details?.address}  <br />
                  {details?.phoneNumber} <br />{" "}
                  <span> {details?.email}  </span> <br />
                  {/* www.nonvegelite.com */}
                </p>
              </div>
            </div>
            <div className="flex lg:flex-row md:flex-row flex-col justify-between pt-4">
              <div className="mb-3 md:mb-0 lg:mb-0 flex flex-col">
                <span className="font-bold font-serif text-sm uppercase text-gray-600 dark:text-gray-500 block">
                  {t("InvoiceDate")}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400 block">
                  {showDateFormat(order?.createdAt)}
                </span>
              </div>
              <div className="mb-3 md:mb-0 lg:mb-0 flex flex-col">
                <span className="font-bold font-serif text-sm uppercase text-gray-600 dark:text-gray-500 block">
                  {t("InvoiceNo")}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400 block">
                  #{order?._id?.slice(-6)}
                </span>
              </div>
              <div className="flex flex-col lg:text-right text-left">
                <span className="font-bold font-serif text-sm uppercase text-gray-600 dark:text-gray-500 block">
                  {t("InvoiceTo")}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400 block">
                  {order?.address?.[0]?.fullName} <br />
                  {data?.userId?.email}{" "}
                  <span className="ml-2"> {order?.address?.[0]?.phoneNumber}</span>
                  <br />
                  {order?.address?.[0]?.houseNo},
                  {order?.address?.[0]?.buildingName}, {order?.address?.[0]?.area}
                  <br />
                  {order?.address?.[0]?.city}, {order?.address?.[0]?.state}<br />
                  {order?.address?.[0]?.pincode}
                </span>
              </div>
            </div>
          </div>
        )}
        <div>
          <TableContainer className="my-8">
            <Table>
              <TableHeader>
                <tr>
                  <TableCell>{t("Sr")}</TableCell>
                  <TableCell>Product Title</TableCell>
                  <TableCell className="text-center">
                    {t("Quantity")}
                  </TableCell>
                  <TableCell className="text-center">
                    {t("ItemPrice")}
                  </TableCell>
                  <TableCell className="text-right">{t("Amount")}</TableCell>
                </tr>
              </TableHeader>
              <Invoice
                data={order?.products}
                currency={"₹"}
                getNumberTwo={getNumberTwo}
              />
            </Table>
          </TableContainer>

        </div>

        <div className="border rounded-xl border-gray-100 p-8 py-6 bg-gray-50 dark:bg-gray-900 dark:border-gray-800">
          <div className="flex lg:flex-row md:flex-row flex-col justify-between">
            <div className="mb-3 md:mb-0 lg:mb-0  flex flex-col sm:flex-wrap">
              <span className="mb-1 font-bold font-serif text-sm uppercase text-gray-600 dark:text-gray-500 block">
                {t("InvoicepaymentMethod")}
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 font-semibold font-serif block">
                {order?.paymentMethod?.toUpperCase()}
              </span>
            </div>
            <div className="mb-3 md:mb-0 lg:mb-0  flex flex-col sm:flex-wrap">
              <span className="mb-1 font-bold font-serif text-sm uppercase text-gray-600 dark:text-gray-500 block">
                Shipping
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 font-semibold font-serif block">
                {'₹'}
                {details?.deliveryCost}
              </span>
            </div>

            <div className="mb-3 md:mb-0 lg:mb-0  flex flex-col sm:flex-wrap">
              <span className="mb-1 font-bold font-serif text-sm uppercase text-gray-600 dark:text-gray-500 block">
                CGST({details?.CGST}%)
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 font-semibold font-serif block">
                {'₹'}
                {getNumberTwo(order?.CGST)}
              </span>
            </div>
            <div className="mb-3 md:mb-0 lg:mb-0  flex flex-col sm:flex-wrap">
              <span className="mb-1 font-bold font-serif text-sm uppercase text-gray-600 dark:text-gray-500 block">
                SGST({details?.SGST}%)
              </span>
              <span className="text-sm text-gray-500 dark:text-gray-400 font-semibold font-serif block">
                {'₹'}
                {getNumberTwo(order?.SGST)}
              </span>
            </div>
            <div className="flex flex-col sm:flex-wrap">
              <span className="mb-1 font-bold font-serif text-sm uppercase text-gray-600 dark:text-gray-500 block">
                {t("InvoiceTotalAmount")}
              </span>
              <span className="text-xl font-serif font-bold text-red-500 dark:text-emerald-500 block">
                {'₹'}
                {/* {order?.totalAmount} */}
                {getNumberTwo(order?.totalAmount)}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="mb-4 mt-3 flex justify-end">

        {/* <ReactToPrint
          trigger={() => (
            <button className="flex items-center text-sm leading-5 transition-colors duration-150 font-medium focus:outline-none px-5 py-2 rounded-md text-white bg-emerald-500 border border-transparent active:bg-emerald-600 hover:bg-emerald-600  w-auto">
              {t("PrintInvoice")}
              <span className="ml-2">
                <FiPrinter />
              </span>
            </button>
          )}
          content={() => printRef.current}
          documentTitle="Invoice"
        /> */}
        <PDFDownloadLink
          document={
            <InvoiceForDownload
              t={t}
              data={order}
              details={details}
              currency={'₹'}
              getNumberTwo={getNumberTwo}
              showDateFormat={showDateFormat}
            />
          }
          fileName="Invoice"
        >
          {({ blob, url, loading, error }) =>
            loading ? (
              "Loading..."
            ) : (
              <button className="flex items-center text-sm leading-5 transition-colors duration-150 font-medium focus:outline-none px-5 py-2 rounded-md text-white bg-emerald-500 border border-transparent active:bg-emerald-600 hover:bg-emerald-600  w-auto cursor-pointer">
                Download Invoice
                <span className="ml-2 text-base">
                  <IoCloudDownloadOutline />
                </span>
              </button>
            )
          }
        </PDFDownloadLink>
      </div>


    </>
  );
};

export default OrderInvoice;
