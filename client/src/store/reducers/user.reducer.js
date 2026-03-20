import {
  USERS_LOADING,
  USERS_SUCCESS,
  USERS_FAILED,
} from '../actions/user.actions'

const initialState = {
  loading: false,
  data: [],
  error: null,
}

const userReducer = (state = initialState, action) => {

  switch(action.type) {

    case USERS_LOADING:
      return {
        ...state,
        loading: action.payload
      }

    case USERS_SUCCESS:
      return {
        ...state,
        loading: false,
        data: action.payload,
      }

    case USERS_FAILED: 
      return {
        ...state,
        loading: false,
        error: action.payload
      }

    default:
      return state

  }

}

export default userReducer