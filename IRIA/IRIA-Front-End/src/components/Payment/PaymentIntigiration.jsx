import axiosconfig from "../../Services/axiosConfig"

const CLIENT_ID = "bduat2k436";
const MERCHANT_ID = "BDUAT2K436";
const BILLDESK_UAT_URL = "https://uat1.billdesk.com/u2/payments/ve1_2/orders/create";

const initiatePayment = async () => {
  const paymentData = {
    clientId: CLIENT_ID,
    merchantId: MERCHANT_ID,
    amount: 100,
    currency: "INR",
    customerName: "John Doe"
  };
  const traceId = sessionStorage.getItem('authToken');
  try {
    const response = await axiosconfig.post(BILLDESK_UAT_URL, paymentData, {
      headers: {
        "Content-Type": "application/json",
        traceId:traceId
      },
    });

    if (response.data && response.data.paymentUrl) {
      window.location.href = response.data.paymentUrl;
    } else {
      console.error("Failed to generate payment URL");
    }
  } catch (error) {
    console.error("Error initiating payment:", error);
  }
};

const handlePaymentCallback = (paymentData) => {
  if (paymentData.status === "SUCCESS") {
    console.log("Payment successful!");
  } else {
    console.log("Payment failed.");
  }
};

export { initiatePayment, handlePaymentCallback };
