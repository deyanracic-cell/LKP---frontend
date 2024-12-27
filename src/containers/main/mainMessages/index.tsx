import { MainMessagesComponent } from "components/main/mainMessages"
import './styles.css';
// import { useSelector } from 'react-redux'
// import { IRootState } from 'redux/reducers/state'
export const MainMessagesContainer = () => {
    // const user = useSelector((state: IRootState) => state.user)
    // return <>{user.currentSupplier?.value && <MainMessagesComponent />}</>
    return <MainMessagesComponent />

}
