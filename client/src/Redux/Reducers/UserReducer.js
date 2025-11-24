import { CURRENTUSER, FAIL, LOGIN, LOGOUT, REGISTER } from "../ActionsTypes/UserTypes"

const initialState = {
    connectedUser : {},
    errors : []
}

const UserReducer=(state = initialState, action)=>{
    switch (action.type) {

        case FAIL : return {...state,  errors : action.payload, connectedUser : {}}
        
        case REGISTER : 
        localStorage.setItem('token', action.payload.token)
        return {...state, connectedUser : action.payload.newUser, errors : []}

        case LOGIN : 
        localStorage.setItem('token', action.payload.token)
        return {...state, connectedUser : action.payload.found, errors : []}

        case CURRENTUSER : return {...state, connectedUser : action.payload}

        case LOGOUT : 
        localStorage.removeItem('token')
        return {...state, connectedUser : {}, errors : []}

        default: return state
    }
}

export default UserReducer