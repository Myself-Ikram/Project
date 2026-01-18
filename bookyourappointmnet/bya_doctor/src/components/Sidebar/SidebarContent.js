import React from 'react'
import routes from '../../routes/sidebar'
import { NavLink, Route } from 'react-router-dom'
import * as Icons from '../../icons'
import SidebarSubmenu from './SidebarSubmenu'
import { Button } from '@windmill/react-ui'
import { BiLogOut } from 'react-icons/bi'
import Logo from '../../assets/img/logo.png'
import { Allowed_Routes } from "../../constant/constant"
import { useHistory } from 'react-router-dom';

// Example: Getting userType (adjust as needed)
// const userType = localStorage.getItem('userType') // or from props/context

function Icon({ icon, ...props }) {
  const Icon = Icons[icon]
  return <Icon {...props} />
}

function SidebarContent() {
  const history = useHistory();

  const handleLogout = () => {
    localStorage.removeItem('type');
    history.replace('/login'); // replaces current route so back won't work
  };
  const type = localStorage.getItem('type')
  const allowedRouteNames = type === 'Hospital' ? null : Allowed_Routes[type] || []
  const filteredRoutes = type === 'Hospital'
    ? routes
    : routes.filter(route =>
      !route.name || allowedRouteNames.includes(route.name)
    )



  return (
    <div className="py-4 text-white">
      <div className='ml-6'>
        <a className="ml-6 text-lg font-bold " href="#">
          <img src={Logo} style={{ height: 50, width: 120 }} />
        </a>
      </div>
      <ul className="mt-6">
        {filteredRoutes.map((route) =>
          route.routes ? (
            <SidebarSubmenu route={route} key={route.name} />
          ) : (
            <li className="relative px-6 py-3" key={route.name}>
              <NavLink
                exact
                to={route.path}
                className="inline-flex items-center w-full text-sm font-semibold transition-colors duration-150 hover:text-secondary"
                activeClassName="text-secondary"
              >
                <Route path={route.path} exact={route.exact}>
                  <span
                    className="absolute inset-y-0 left-0 w-1 bg-primary rounded-tr-lg rounded-br-lg"
                    aria-hidden="true"
                  ></span>
                </Route>
                <img src={route?.img} className="w-5 h-5" />
                <span className="ml-4">{route.name}</span>
              </NavLink>
            </li>
          )
        )}
      </ul>
      <div className="px-6 my-6">
        <Button className='bg-red-600' onClick={handleLogout} style={{ backgroundColor: '#e02424' }} >
          <BiLogOut size={20} /> &nbsp;&nbsp;
          Logout
        </Button>
      </div>
    </div>
  )
}

export default SidebarContent
