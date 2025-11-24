import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { currentUser } from "../Redux/Actions/UserActions"

const Profil=()=>{

    const dispatch = useDispatch()

    useEffect(()=>{
        dispatch(currentUser())
    },[])

    const connectedUser = useSelector(state => state.UserReducer.connectedUser)
    return(
        <div>
            <h1>{connectedUser.name}</h1>
        </div>
    )
}

export default Profil