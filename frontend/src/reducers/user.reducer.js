import { userConstants } from '../actions/constantes';
const initialState = {
    users:[],
    error:null,
    createdUser : []
}
export default (state=initialState, action) => {
    switch (action.type){
        //get all users
        case userConstants.GET_ALL_USERS_REQUEST:
            state = {
                ...state,
            }
        break;
        case userConstants.GET_ALL_USERS_SUCCESS:
            state = {
                ...state,
                users: action.payload.users
            }
        break;
        case userConstants.GET_ALL_USERS_FAILURE:
            state = {
                ...state,
                error: action.payload.error
            }
        break;
        //add user
        case userConstants.ADD_USER_REQUEST:
            state = {
                ...state,
            }
        break;
        case userConstants.ADD_USER_SUCCESS:
            state = {
                ...state,
                createdUser: action.payload.createdUser
            }
        break;
        case userConstants. ADD_USER_FAILURE:
            state = {
                ...state,
                error: action.payload.error
            }
        break;
        default:console.log('default action')
    }
    return state;
}