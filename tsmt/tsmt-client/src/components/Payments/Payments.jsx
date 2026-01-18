import React from 'react'

// Sample data with Indian names and amounts in INR
const paymentHistory = [
    {
        transactionId: 'TXN123456789',
        name: 'Priya Sharma',
        amount: '₹12,500.00',
        date: '2023-10-26',
        status: 'Paid',
    },
    {
        transactionId: 'TXN987654321',
        name: 'Rahul Kumar',
        amount: '₹5,750.50',
        date: '2023-10-25',
        status: 'Pending',
    },
    {
        transactionId: 'TXN555555555',
        name: 'Anjali Singh',
        amount: '₹18,000.00',
        date: '2023-10-24',
        status: 'Paid',
    },
    {
        transactionId: 'TXN111222333',
        name: 'Vikram Mehta',
        amount: '₹2,100.00',
        date: '2023-10-23',
        status: 'Failed',
    },
    {
        transactionId: 'TXN444555666',
        name: 'Sunita Gupta',
        amount: '₹45,000.00',
        date: '2023-10-22',
        status: 'Paid',
    },
]

// Helper function to get the badge color based on status
const getStatusBadge = (status) => {
    switch (status) {
        case 'Paid':
            return 'badge-success' // Green for success
        case 'Pending':
            return 'badge-warning' // Yellow for warning
        case 'Failed':
            return 'badge-error' // Red for error
        default:
            return 'badge-ghost' // Default neutral color
    }
}

function Payments() {
    return (
        <div className="min-h-screen bg-base-200 p-4 sm:p-6 lg:p-8">
            <div className="container mx-auto">
                <h1 className="text-3xl font-bold mb-6 text-base-content">
                    Payment History
                </h1>

                {/* DaisyUI Table */}
                <div className="overflow-x-auto rounded-lg shadow">
                    <table className="table w-full table-zebra">
                        {/* Table Head */}
                        <thead className="bg-base-300 text-base-content">
                            <tr>
                                <th className="p-4">Transaction ID</th>
                                <th className="p-4">Name</th>
                                <th className="p-4 text-right">Amount</th>
                                <th className="p-4 text-center">Date</th>
                                <th className="p-4 text-center">Status</th>
                            </tr>
                        </thead>
                        {/* Table Body */}
                        <tbody>
                            {paymentHistory.map((payment, index) => (
                                <tr key={index} className="hover">
                                    <td className="p-4 font-mono text-sm">
                                        {payment.transactionId}
                                    </td>
                                    <td className="p-4 font-semibold">{payment.name}</td>
                                    <td className="p-4 text-right font-medium">{payment.amount}</td>
                                    <td className="p-4 text-center">{payment.date}</td>
                                    <td className="p-4 text-center">
                                        <span
                                            className={`badge ${getStatusBadge(
                                                payment.status,
                                            )} text-white py-3 px-4 rounded-full text-xs font-bold`}
                                        >
                                            {payment.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Payments
