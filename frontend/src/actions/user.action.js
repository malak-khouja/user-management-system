import axios from 'axios';
import { userConstants } from './constantes'; 

export const listerUsers = () => {

    return async (dispatch) => {

        dispatch({ type : userConstants.GET_ALL_USERS_REQUEST });
        try{
            const res = await axios.get('http://localhost:3000/user/getall');
            if (res.status === 200) {
                dispatch({ 
                    type : userConstants.GET_ALL_USERS_SUCCESS,
                    payload : {users : res.data }
                })
            }
        }catch(error){
            dispatch({
                type : userConstants.GET_ALL_USERS_FAILURE,
                payload : { error : error.response }
            })
        }
    } 
}

export const addUser = (data) => {

    return async (dispatch) => {

        dispatch({ type : userConstants.ADD_USER_REQUEST });
        try{
            const res = await axios.post('http://localhost:3000/user/add',data);
            if (res.status === 200) {
                dispatch({ 
                    type : userConstants.ADD_USER_SUCCESS,
                    payload : {createdUser : res.data }
                })
            }
        }catch(error){
            dispatch({
                type : userConstants.ADD_USER_FAILURE,
                payload : { error : error.response }
            })
        }
    } 
}

