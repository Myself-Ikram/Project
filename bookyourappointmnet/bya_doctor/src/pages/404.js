import React, { useEffect } from 'react'
import { useHistory } from 'react-router-dom'
import { ForbiddenIcon } from '../icons'

function Page404() {
  const history = useHistory()

  useEffect(() => {
    const timer = setTimeout(() => {
      history.replace('/') // Redirect to login page and clear stack
    }, 5000)

    return () => clearTimeout(timer) // Cleanup on unmount
  }, [history])

  return (
    <div className="flex flex-col items-center text-center p-8">
      <ForbiddenIcon className="w-16 h-16 mt-8 text-red-500" aria-hidden="true" />
      <h1 className="text-4xl font-bold text-gray-700 dark:text-gray-200 mt-4">Action Prohibited</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">
        You are not allowed to access this page.
      </p>
      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
        Redirecting to login in 5 seconds...
      </p>
    </div>
  )
}

export default Page404
