import axios from 'axios'

export const TASKS_LOADING = 'TASKS_LOADING'
export const TASKS_SUCCESS = 'TASKS_SUCCESS'
export const TASKS_FAILED = 'TASKS_FAILED'

export const setTasksLoading = (value) => ({
  type: TASKS_LOADING,
  payload: value
})

export const setTasksSuccess = (tasks) => ({
  type: TASKS_SUCCESS,
  payload: tasks
})

export const setTasksFailed = (error) => ({
  type: TASKS_FAILED,
  payload: error
})

export const fetchTasks = () => {

  return async (dispatch) => {

    try {

      dispatch(setTasksLoading(true))

      const res = await axios.get('http://localhost:3000/tasks', {withCredentials: true})

      return res.data

    } catch (error) {

      const message = error.response?.data?.message || error.message

      dispatch(setTasksFailed(message))

      throw message

    } finally {

      dispatch(setTasksLoading(false))

    }

  }

}

export const createTask = (data) => {

  return async (dispatch) => {

    try {

      dispatch(setTasksLoading(true))

      const res = await axios.post('http://localhost:3000/tasks', data, {withCredentials: true})

      return res.data


    } catch (error) {

      const message = error.response?.data?.message || error.message  

      dispatch(setTasksFailed(message))

      throw message

    } finally {

      dispatch(setTasksLoading(false))

    }

  }

}

export const updateTask = (taskId, data) => {

  return async (dispatch) => {

    try {

      dispatch(setTasksLoading(true))

      const res = await axios.patch(`http://localhost:3000/task/${taskId}`, data, {withCredentials: true})

      return res.data

    } catch (error) {

      const message = error.response?.data?.message || error.message  

      dispatch(setTasksFailed(message))

      throw message

    } finally {

      dispatch(setTasksLoading(false))

    }

  }

}

export const deleteTask = (taskId) => {

  return async (dispatch) => {

    try {

      dispatch(setTasksLoading(true))

      const res = await axios.delete(`http://localhost:3000/task/${taskId}`, {withCredentials: true})

      return res.data

    } catch(error) {

      const message = error.response?.data?.message || error.message  

      dispatch(setTasksFailed(message))

      throw message

    } finally {

      dispatch(setTasksLoading(false))

    }

  }

}