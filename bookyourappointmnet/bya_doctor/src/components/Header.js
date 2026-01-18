import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { SidebarContext } from '../context/SidebarContext'
import {

  OutlinePersonIcon,

} from '../icons'
import { FiMenu } from 'react-icons/fi'

function Header() {
  const { toggleSidebar } = useContext(SidebarContext)


  return (
    <header className="py-4 bg-secondary flex justify-between px-5">

      {/* <!-- Mobile hamburger --> */}
      <button
        className="p-1 mr-5 -ml-1 rounded-md lg:hidden focus:outline-none"
        onClick={toggleSidebar}
        aria-label="Menu"
      >
        <FiMenu className="w-6 h-6 text-white hover:text-primary" aria-hidden="true" />
      </button>
      <span></span>

      <ul className="flex justify-end items-center flex-shrink-0 space-x-6">

        {/* <!-- Theme toggler --> */}

        <li className="flex">
          <Link
            to="/app/hospital-profile"
            className="flex items-center p-2 rounded-md hover:bg-gray-200  dark:hover:bg-gray-700 focus:outline-none focus:shadow-outline-purple"
          >
            <OutlinePersonIcon className="w-6 h-6 text-white hover:text-primary" aria-hidden="true" />
          </Link>
        </li>
      </ul>
    </header>
  )
}

export default Header
