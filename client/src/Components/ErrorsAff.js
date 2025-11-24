import Alert from 'react-bootstrap/Alert';
import {useSelector} from 'react-redux'

const ErrorsAff = () => {

    const err = useSelector(state=>state.ErrorReducer)

  return (
    <div>
        {
            err.map((el,i,t)=>
             <Alert variant="danger">
                {el.msg}
            </Alert>
            )
        }
    </div>
  )
}

export default ErrorsAff