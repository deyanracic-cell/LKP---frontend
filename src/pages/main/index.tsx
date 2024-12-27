// import './styles.css'
// import { BannersContainer } from 'containers/main/banners'
// import { LegitimacyContainer } from 'containers/main/legitimacy'
// import { ServicesListContainer } from 'containers/services/servicesList'
// import { ReportsListContainer } from 'containers/services/reportsList'
// import { MainGreetingContainer } from 'containers/main/mainGreetings'
// import { MainMessagesContainer } from 'containers/main/mainMessages'
// import { useSelector } from 'react-redux'
// import { IRootState } from 'redux/reducers/state'

// const MainPage = () => {
//     const userCurrentSupplier = useSelector(
//         (state: IRootState) => state.user.currentSupplier
//     )

//     return (
//         <main
//             className={`MainPage ${
//                 userCurrentSupplier?.value ? '' : 'MainPage_vh'
//             }`}
//         >
//             <div className="MainPage__container">
//                 {/* <BannersContainer /> */}
//                 <MainGreetingContainer />
//                 <div className="MainPage__grid">
//                     <BannersContainer />
//                     <div className="MainPage__flex">
//                         <ServicesListContainer />
//                         <MainMessagesContainer />
//                     </div>
//                     <LegitimacyContainer />
//                     <ReportsListContainer />
//                     {/* ЮРИДИЧЕСКАЯ ЛЕГИТИМНОСТЬ */}
//                 </div>
//             </div>
//         </main>
//     )
// }
// export default MainPage

import './styles.css'
import { BannersContainer } from 'containers/main/banners'
import { LegitimacyContainer } from 'containers/main/legitimacy'
import { ServicesListContainer } from 'containers/services/servicesList'
import { ReportsListContainer } from 'containers/services/reportsList'
import { MainGreetingContainer } from 'containers/main/mainGreetings'
import { MainMessagesContainer } from 'containers/main/mainMessages'
import { useSelector } from 'react-redux'
import { IRootState } from 'redux/reducers/state'

const MainPage=()=> {
    const userCurrentSupplier = useSelector(
        (state: IRootState) => state.user.currentSupplier?.value
    )

    return (
        <main
            className={`MainPage ${
                userCurrentSupplier ? '' : 'MainPage_vh'
            }`}
        >
            {userCurrentSupplier ? (
                <div className="MainPage__container">
                    <MainGreetingContainer />
                    <div className="MainPage__grid">
                        <BannersContainer />
                        <div className="MainPage__flex">
                            <ServicesListContainer />
                            <MainMessagesContainer />
                        </div>
                        <LegitimacyContainer />
                        <ReportsListContainer />
                        {/* ЮРИДИЧЕСКАЯ ЛЕГИТИМНОСТЬ */}
                    </div>
                </div>
            ) : (
                <div className="MainPage__container">
                    <BannersContainer />
                </div>
            )}
        </main>
    )
}
export default MainPage
