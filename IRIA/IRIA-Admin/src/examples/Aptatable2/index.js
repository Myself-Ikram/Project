import React from "react";
import PropTypes from "prop-types";
import { ReactTabulator } from "react-tabulator";
import "tabulator-tables/dist/css/tabulator.min.css";

function AptaTable2({ columns, rows }) {
    // Prepare Tabulator columns
    const tabulatorColumns = columns.map((column) => ({
        title: column,
        field: column.toLowerCase(),
        headerSort: true, // Enable sorting
    }));

    return (
        <div>
            <ReactTabulator
                columns={tabulatorColumns}
                data={rows}
                options={{
                    pagination: "local", // Enable pagination
                    paginationSize: 10, // Set page size
                    layout: "fitColumns", // Fit columns to container width
                    movableColumns: true, // Allow column reordering
                    resizableRows: true, // Enable row resizing
                }}
                className="custom-tabulator"
            />
        </div>
    );
}

// Typechecking props for AptaTable2
AptaTable2.propTypes = {
    columns: PropTypes.arrayOf(PropTypes.string).isRequired, // Array of column names
    rows: PropTypes.arrayOf(PropTypes.object).isRequired, // Array of row data objects
};

export default AptaTable2;
