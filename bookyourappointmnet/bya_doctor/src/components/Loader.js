import React from 'react'
import { ClockLoader } from "react-spinners"
function Loader() {
    return (
        <div className='flex items-center justify-center' style={{ height: '80vh' }}>
            <ClockLoader color={'#F84171'} speedMultiplie={50}
            />
        </div>
    )
}

export default Loader