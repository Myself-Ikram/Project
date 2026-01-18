import { useState, useEffect } from "react";

const personData = [
    { person_id: 1, person_name: "John Doe", person_age: 28, person_email: "john@example.com", person_role: "Admin", account_status: "Active" },
    { person_id: 2, person_name: "Jane Smith", person_age: 32, person_email: "jane@example.com", person_role: "User", account_status: "Active" },
    { person_id: 3, person_name: "Bob Johnson", person_age: 45, person_email: "bob@example.com", person_role: "Manager", account_status: "Active" },
    { person_id: 4, person_name: "Alice Williams", person_age: 24, person_email: "alice@example.com", person_role: "User", account_status: "Inactive" },
    { person_id: 5, person_name: "Charlie Brown", person_age: 36, person_email: "charlie@example.com", person_role: "Developer", account_status: "Active" },
    { person_id: 6, person_name: "Diana Prince", person_age: 29, person_email: "diana@example.com", person_role: "Admin", account_status: "Active" },
    { person_id: 7, person_name: "Ethan Hunt", person_age: 41, person_email: "ethan@example.com", person_role: "Manager", account_status: "Inactive" },
    { person_id: 8, person_name: "Fiona Green", person_age: 27, person_email: "fiona@example.com", person_role: "User", account_status: "Active" },
    { person_id: 9, person_name: "George Wilson", person_age: 38, person_email: "george@example.com", person_role: "Developer", account_status: "Active" },
    { person_id: 10, person_name: "Hannah Baker", person_age: 31, person_email: "hannah@example.com", person_role: "User", account_status: "Inactive" },
    { person_id: 11, person_name: "Ian Cooper", person_age: 26, person_email: "ian@example.com", person_role: "Intern", account_status: "Active" },
];

// Header configuration
const personHeaders = [
    { display: "ID", key: "person_id" },
    { display: "Full Name", key: "person_name" },
    { display: "Age", key: "person_age" },
    { display: "Email", key: "person_email" },
    { display: "Role", key: "person_role" },
    { display: "Status", key: "account_status" },
];

const CustomTable = ({
    title = "Table Title",
    // Now accepts array of objects with {display: "Header Name", key: "data_key"}
    headers = personHeaders,
    data = personData,
    defaultPageLimit = 10,
    pageLimitOptions = [5, 10, 20, 50, 100],
}) => {
    const [currentPage, setCurrentPage] = useState(1);
    const [searchTerm, setSearchTerm] = useState("");
    const [filteredData, setFilteredData] = useState(data);
    const [rowsPerPage, setRowsPerPage] = useState(defaultPageLimit);

    // Calculate total pages
    const totalPages = Math.ceil(filteredData.length / rowsPerPage);

    // Handle search
    useEffect(() => {
        const filtered = data.filter((item) =>
            headers.some((header) => {
                const value = item[header.key];
                return (
                    value &&
                    value.toString().toLowerCase().includes(searchTerm.toLowerCase())
                );
            })
        );
        setFilteredData(filtered);
        setCurrentPage(1); // Reset to first page when searching
    }, [searchTerm, data, headers]);

    // Get current items
    const indexOfLastItem = currentPage * rowsPerPage;
    const indexOfFirstItem = indexOfLastItem - rowsPerPage;
    const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

    // Change page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    // Generate page numbers
    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxVisiblePages = 5;

        if (totalPages <= maxVisiblePages) {
            for (let i = 1; i <= totalPages; i++) {
                pageNumbers.push(i);
            }
        } else {
            const leftOffset = Math.floor(maxVisiblePages / 2);
            let startPage = currentPage - leftOffset;
            let endPage = currentPage + leftOffset;

            if (startPage < 1) {
                startPage = 1;
                endPage = maxVisiblePages;
            }

            if (endPage > totalPages) {
                endPage = totalPages;
                startPage = totalPages - maxVisiblePages + 1;
            }

            // Always show first page
            if (startPage > 1) {
                pageNumbers.push(1);
                if (startPage > 2) {
                    pageNumbers.push("...");
                }
            }

            for (let i = startPage; i <= endPage; i++) {
                pageNumbers.push(i);
            }

            // Always show last page
            if (endPage < totalPages) {
                if (endPage < totalPages - 1) {
                    pageNumbers.push("...");
                }
                pageNumbers.push(totalPages);
            }
        }

        return pageNumbers;
    };

    return (
        <div className="flex flex-col w-full p-4 space-y-4 bg-white dark:bg-white rounded-lg shadow">
            {/* Table Title and Controls */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <h2 className="text-2xl font-bold text-gray-800">{title}</h2>

                <div className="flex flex-col sm:flex-row gap-4">
                    {/* Rows per page selector */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-gray-800">Rows per page</span>
                        </label>
                        <select
                            className="select select-bordered bg-white text-gray-800"
                            value={rowsPerPage}
                            onChange={(e) => {
                                setRowsPerPage(Number(e.target.value));
                                setCurrentPage(1);
                            }}
                        >
                            {pageLimitOptions.map(option => (
                                <option key={option} value={option}>{option}</option>
                            ))}
                        </select>
                    </div>

                    {/* Search */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text text-gray-800">Search</span>
                        </label>
                        <div className="input-group">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="input input-bordered bg-white text-gray-800"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Table Container */}
            <div className="overflow-x-auto">
                <table className="table w-full bg-white dark:bg-white text-gray-800">
                    {/* Table Head */}
                    <thead>
                        <tr>
                            {headers.map((header, index) => (
                                <th key={index} className="bg-white dark:bg-white text-gray-800">{header.display}</th>
                            ))}
                        </tr>
                    </thead>
                    {/* Table Body */}
                    <tbody>
                        {currentItems.length > 0 ? (
                            currentItems.map((item, rowIndex) => (
                                <tr key={rowIndex} className="bg-white dark:bg-white text-gray-800">
                                    {headers.map((header, colIndex) => (
                                        <td key={colIndex} className="bg-white dark:bg-white text-gray-800">{item[header.key] || "-"}</td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={headers.length} className="text-center py-4 bg-white dark:bg-white text-gray-800">
                                    No data found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination */}
            {filteredData.length > rowsPerPage && (
                <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
                    <div className="text-sm text-gray-800">
                        Showing {indexOfFirstItem + 1} to{" "}
                        {Math.min(indexOfLastItem, filteredData.length)} of{" "}
                        {filteredData.length} entries
                    </div>
                    <div className="join">
                        <button
                            className="join-item btn"
                            onClick={() => paginate(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                        >
                            «
                        </button>
                        {getPageNumbers().map((number, index) =>
                            number === "..." ? (
                                <button key={index} className="join-item btn btn-disabled">
                                    {number}
                                </button>
                            ) : (
                                <button
                                    key={index}
                                    className={`join-item btn ${currentPage === number ? "btn-active" : ""
                                        }`}
                                    onClick={() => paginate(number)}
                                >
                                    {number}
                                </button>
                            )
                        )}
                        <button
                            className="join-item btn"
                            onClick={() => paginate(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                        >
                            »
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CustomTable;