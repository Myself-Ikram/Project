import React, { useContext, Suspense, useEffect, lazy } from 'react'
import { Switch, Route, Redirect, useLocation } from 'react-router-dom'
import routes from '../routes'

import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import Main from '../containers/Main'
import ThemedSuspense from '../components/ThemedSuspense'
import { SidebarContext } from '../context/SidebarContext'
import { Allowed_Paths } from '../constant/constant'

const Page404 = lazy(() => import('../pages/404'))

function Layout() {

  const { isSidebarOpen, closeSidebar } = useContext(SidebarContext)
  const location = useLocation()
  const userType = localStorage.getItem('type') // e.g., 'admin', 'receptionist'

  useEffect(() => {
    closeSidebar()
  }, [location])

  // Allowed paths logic
  const allowedPaths = Allowed_Paths[userType] === 'all'
    ? null // means allow all
    : Allowed_Paths[userType] || []

  const filteredRoutes = allowedPaths
    ? routes.filter(route => allowedPaths.some(path => route.path.startsWith(path)))
    : routes

  return (
    <div
      className={`flex h-screen bg-white ${isSidebarOpen && 'overflow-hidden'}`}
    >
      <Sidebar />

      <div className="flex flex-col flex-1 w-full">
        <Header />
        <Main>
          <Suspense fallback={<ThemedSuspense />}>
            <Switch>
              {filteredRoutes.map((route, i) =>
                route.component ? (
                  <Route
                    key={i}
                    exact
                    path={`/app${route.path}`}
                    render={(props) => <route.component {...props} />}
                  />
                ) : null
              )}
              <Redirect exact from="/app" to="/app/dashboard" />
              <Route component={Page404} />
            </Switch>
          </Suspense>
        </Main>
      </div>
    </div>
  )
}

export default Layout
