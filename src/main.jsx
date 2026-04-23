import React from 'react';
import ReactDOM from "react-dom/client";
import "./global.css";
import App from './App';
import { RouterProvider } from 'react-router-dom';
import myRoutes from './Routes/routes';
import AuthContextAPI from './Context/AuthContextAPI';
import FetchUserContext from './Context/FetchUserContext';
import AudioPlayerContext from './Context/AudioPlayerContext';

ReactDOM.createRoot(document.getElementById("root")).render(
    <>
      <AuthContextAPI>
        <FetchUserContext>
         <AudioPlayerContext>
          <RouterProvider router={myRoutes}/>
         </AudioPlayerContext>
        </FetchUserContext>
      </AuthContextAPI>
    </>
);