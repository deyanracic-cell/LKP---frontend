import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Fallback from "components/common/fallback";
import { IRouterProps } from "types/route";
import {
  authorizedServicesIroute,
  unauthorizedServicesIroute,
} from "base/router";
import { authorizedZone, unauthorizedZoneIroute } from "./main/routers";

export const Router: React.FC<IRouterProps> = (props: IRouterProps) => {
  const authServices = authorizedServicesIroute(props.roles);
  const authRoutes = authorizedZone(props.roles);
  const unauthServices = unauthorizedServicesIroute();
  const unauthRoutes = unauthorizedZoneIroute();
  return (
    <Suspense fallback={<Fallback />}>
      <Routes>
        {props.appInitialized && props.accessToken
          ? authRoutes.concat(authServices).map((service) => (
              <Route
                path={service.path}
                key={service.key}
                element={<service.Component />}
              />
            ))
          : props.appInitialized  ? 
          unauthRoutes.concat(unauthServices).map((service) => (
            <Route
              path={service.path}
              key={service.key}
              element={<service.Component />}
            />
          )) : ""}
      </Routes>
    </Suspense>
  );
  // return (
  //   <Suspense fallback={<Fallback />}>
  //     <Routes>
  //                               {/* <Route
  //                                   path={"/"}
  //                                   element={<div>main</div>}
  //                               />
  //     {props.appInitialized ?
  //                        props.unauthorizedZone.map(
  //                           ({ key, exact, path, Component }) => (
  //                               <Route
  //                                   key={key}
  //                                   path={path}
  //                                   element={<Component/>}
  //                               />
  //                           )
  //                       ) : ''} */}
  //   {props.appInitialized && props.accessToken ? (
  //       <Fragment>
  //           {props.authorizedZone.map(
  //               ({ key, exact, path, Component }) => (
  //                   <Route
  //                       key={key}
  //                       path={path}
  //                       element={<Component/>}
  //                   />
  //               )
  //           )}
  //       </Fragment>
  //   ) : props.appInitialized ? (
  //       <Fragment>
  //            {props.unauthorizedZone.map(
  //               ({ key, exact, path, Component }) => (
  //                   <Route
  //                       key={key}
  //                       path={path}
  //                       element={<Component/>}
  //                   />
  //               )
  //           )}
  //       </Fragment>
  //   ) : (
  //       <Fragment></Fragment>
  //   )}
  //     </Routes>
  //   </Suspense>
  // );
};
