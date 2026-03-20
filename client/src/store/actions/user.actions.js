import axios from 'axios'

export const USERS_LOADING = 'USERS_LOADING'
export const USERS_SUCCESS = 'USERS_SUCCESS'
export const USERS_FAILED = 'USERS_FAILED'

export const setUsersLoading = (value) => ({
  type: USERS_LOADING,
  payload: value,
})

export const setUsersSuccess = (users) => ({
  type: USERS_SUCCESS,
  payload: users,
})

export const setUsersFailed = (error) => ({
  type: USERS_FAILED,
  payload: error
})

export const fetchUsers = () => {

  return async (dispatch) => {

    try {

      dispatch(setUsersLoading(true))

      const res = await axios.get('http://localhost:3000/users', {withCredentials: true})

      return res.data

    } catch (error) {

      const message = error.response?.data?.message || error.message
      
      dispatch(setUsersFailed(message))

    } finally {

      dispatch(setUsersLoading(false))

    }

  }

}

export const loginUser = (formData) => {

  return async (dispatch) => {

    try {

      dispatch(setUsersLoading(true))

      const res = await axios.post('http://localhost:3000/login', formData, {withCredentials: true})

      return res.data

    } catch(error) {

      const message = error.response?.data?.message || error.message

      dispatch(setUsersFailed(message))

      throw message

    } finally {

      dispatch(setUsersLoading(false))

    }

  }

}

export const createUser = (formData) => {

  return async (dispatch) => {

    try {

      dispatch(setUsersLoading(true))

      const res = await axios.post('http://localhost:3000/users', formData, { withCredentials: true })
      
      return res.data

    } catch (error) {

      const message = error.response?.data?.message || error.message

      dispatch(setUsersFailed(message))

      throw message

    } finally {

      dispatch(setUsersLoading(false))

    }

  }

}

export const userLoginCheck = () => {

  return async (dispatch) => {

    try {

      dispatch(setUsersLoading(true))

      const res = await axios.get('http://localhost:3000/login/check', { withCredentials: true })

      return res.data

    } catch (error) {

      const message = error.response?.data?.message || error.message

      dispatch(setUsersFailed(message))

      throw error

    } finally {

      dispatch(setUsersLoading(false))

    }

  }

}

export const fetchMe = () => {

  return async (dispatch) => {

    try {

      dispatch(setUsersLoading(true))

      const res = await axios.get('http://localhost:3000/users/me', { withCredentials: true })

      return res.data

    } catch (error) {

      const message = error.response?.data?.message || error.message

      dispatch(setUsersFailed(message))

      throw error

    } finally {

      dispatch(setUsersLoading(false))

    }

  }

}

export const userLogout = () => {

  return async (dispatch) => {

    try {

      dispatch(setUsersLoading(true))

      const res = await axios.post('http://localhost:3000/logout', {}, { withCredentials: true })

      return res.data

    } catch (error) {

      const message = error.response?.data?.message || error.message

      dispatch(setUsersFailed(message))

      console.log(message)

      throw message

    } finally {

      dispatch(setUsersLoading(false))

    }

  }

}
