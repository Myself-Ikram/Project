export const calculateCartDetails = (products) => {
    const { totalAmount, totalMRPPrice } = products.reduce((acc, currentItem) => {
        const itemPrice = currentItem.productId?.price || 0;
        const itemMRP = currentItem.productId?.mrp || 0;
        const itemQuantity = currentItem.quantity || 0;

        acc.totalAmount += (itemQuantity * itemPrice);
        acc.totalMRPPrice += (itemQuantity * itemMRP);

        return acc;
    }, { totalAmount: 0, totalMRPPrice: 0 });

    const totalAmountSaved = totalMRPPrice - totalAmount;

    return {
        amount: totalAmount,
        totalMRPPrice,
        totalAmountSaved
    };
};

export function calculateTotalGST(productsArray) {
    let totalGst = 0;

    productsArray.forEach((item) => {
        const product = item.productId;
        const quantity = item.quantity;
        const price = product.price;
        const gstPercentage = product.gstPercentage || 0;

        const gstAmount = (price * quantity * gstPercentage) / 100;
        totalGst += gstAmount;
    });

    return parseFloat(totalGst.toFixed(2)); // Round to 2 decimal places
}

export function calculateCouponDiscount(totalAmount, coupon) {
    if (!coupon || !coupon.status) return 0;

    const now = new Date();
    const start = new Date(coupon.startDate);
    const end = new Date(coupon.endDate);

    if (now < start || now > end) return 0;

    if (totalAmount < coupon.minOrderValue) return 0;

    const discount = (totalAmount * coupon.discountValue) / 100;
    return Math.min(discount, coupon.maxDiscount);
}
