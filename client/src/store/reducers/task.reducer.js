import {
  TASKS_LOADING,
  TASKS_SUCCESS,
  TASKS_FAILED,
} from '../actions/task.actions'

const initialState = {
  loading: false,
  data: [],
  error: null
}

const taskReducer = (state = initialState, action) => {

  switch(action.type) {

    case TASKS_LOADING:
      return {
        ...state,
        loading: action.payload
      }

    case TASKS_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload
      }

    case TASKS_FAILED:
      return {
        ...state,
        loading: false,
        error: action.payload
      }

    default:
      return state

  }

}

export default taskReducer