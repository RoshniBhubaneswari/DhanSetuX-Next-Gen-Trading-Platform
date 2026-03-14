import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Home from "./components/Home";
import { AppContextProvider } from './context/AppContext';

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <BrowserRouter>
    <AppContextProvider>
        <ToastContainer/>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </AppContextProvider>
    </BrowserRouter>
  </React.StrictMode>
);