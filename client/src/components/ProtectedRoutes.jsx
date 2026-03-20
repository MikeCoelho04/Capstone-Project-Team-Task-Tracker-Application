import { useState, useEffect } from "react"
import { useDispatch } from "react-redux"
import { userLoginCheck } from "../store/actions/user.actions"
import { Navigate } from "react-router"

function ProtectedRoutes ({ children }) {

  const [ isAuth, setIsAuth ] = useState(null)

  const dispatch = useDispatch()

  useEffect(() => {

    dispatch(userLoginCheck())
      .then(() => setIsAuth(true))
      .catch(() => setIsAuth(false)) 

  }, [dispatch])

  if(isAuth === null) {
    return <div>Loading...</div>
  }

  if(isAuth === false) {
    return <Navigate to='/credentials' replace />
  }

  return children

}

export default ProtectedRoutes
