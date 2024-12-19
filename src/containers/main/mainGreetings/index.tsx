import { MainGreetingsComponent } from "components/main/mainGreetings";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";

export const MainGreetingContainer = () => {
    const user = useSelector((state: IRootState) => state.user)
    return (
        <>
            {user.currentSupplier?.value && (
                <MainGreetingsComponent userName={user.name} />
            )}
        </>
    )
    
}
 
