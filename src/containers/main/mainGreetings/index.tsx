import { MainGreetingsComponent } from "components/main/mainGreetings";
import { useSelector } from "react-redux";
import { IRootState } from "redux/reducers/state";

export const MainGreetingContainer = () => {
    const userName = useSelector((state: IRootState) => state.user.name)
    return <MainGreetingsComponent userName={userName} />
}
 
