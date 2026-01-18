import React, { useEffect, useState } from 'react'
import { Card } from '@windmill/react-ui'
import {
  Pagination,
  Table,
  TableCell,
  TableContainer,
  TableFooter,
  TableHeader,
  TableBody, TableRow, Input
} from "@windmill/react-ui";
import axios from 'axios';
import { SERVER } from '../constant/constant'
import { config } from '../App';
import ProfileImg from "../assets/img/profile.png"
import { toast } from 'react-toastify';
import CloudIcon from '../assets/img/cloud.png'
import Loader from '../components/Loader';
import CardItemTwo from '../components/Cards/CardComp';
import { FiHome } from 'react-icons/fi';

function Dashboard() {
  const [loading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [cnt, setCnt] = useState(0)

  useEffect(() => {
    fetchDoctors()
  }, [])
  const fetchDoctors = async () => {
    setIsLoading(true)
    await axios.get(`${SERVER}/v1/hospital/patient`, config).then(res => {
      if (res.data) {
        setData(res.data?.data);
        setCnt(res.data?.totalOpCount)
      }
    }).catch(err => {
      console.log(err);

    }).finally(() => {
      setIsLoading(false)
    })
  }

  if (loading) {
    return (
      <Loader />
    )
  }


  return (
    <div className="p-6 space-y-10">

      <div className="grid gap-2 mb-8 xl:grid-cols-4 md:grid-cols-2">
        <div></div>
        <div></div>
        <div></div>

        <CardItemTwo
          mode={'light'}
          title2="Ops Count Till Date"
          Icon={FiHome}
          price={cnt}
          className="text-white dark:text-orange-100 bg-orange-400"
        />
      </div>


      {data?.map((dept, idx) => (
        <div key={idx}>
          <h2 className="text-xl font-bold mb-4">{dept?.specializationName}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {dept?.doctors?.map((doctor, i) => (
              <DoctorCard
                key={i}
                doctor={doctor}
              />

            ))}
          </div>
          {idx !== dept?.doctors.length - 1 && (
            <hr className="my-6 border-t border-gray-300" />
          )}
        </div>
      ))}
    </div>
  )
}

export default Dashboard



function DoctorCard({ doctor }) {
  return (
    <Card
      // style={{ backgroundColor: '#A3C3FF' }}
      className={`w-full bg-secondary dark:bg-secondary text-white flex flex-col items-center p-4 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary-500`}
    >
      <div className="relative mb-3">
        <div className="rounded-full bg-primary-100  p-1">
          <img
            crossOrigin='anonymous'
            src={doctor?.profilePic ? `${SERVER}${doctor?.profilePic}` : ProfileImg} // Use doctor's image URL if available, else default
            alt={doctor?.name || 'Doctor Profile'}
            className="object-cover h-12 w-12  rounded-full"
          />
        </div>

      </div>

      <h3 className="text-lg font-semibold  text-center text-black">
        {doctor?.name}
      </h3>


    </Card>

  );
}