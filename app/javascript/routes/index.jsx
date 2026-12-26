import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "../components/Home";
import { ShowChat } from "../components/ShowChat";
import { CreateProfile } from "../components/CreateProfile";
import { Profile } from "../components/Profile";
import { EditProfile } from "../components/EditProfile";

export default (
  <Router>
    <Routes>
      <Route path="/profile/new" element={ <CreateProfile/> }/>
      <Route path="/chat/:id" element={ <ShowChat/> }/>
      <Route path="/" element={<Home />} />
      <Route path="/profile" element={<Profile/>}/>
      <Route path="/profile/edit" element={ <EditProfile/>}/>
    </Routes>
  </Router>
);