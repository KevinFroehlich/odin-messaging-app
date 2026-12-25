import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../components/Home";
import { ShowChat } from "../components/ShowChat";

export default (
  <Router>
    <Routes>
      <Route path="/chat/:id" element={ <ShowChat/> }/>
      <Route path="/" element={<Home />} />
    </Routes>
  </Router>
);