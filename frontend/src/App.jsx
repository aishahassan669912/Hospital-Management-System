import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from "./components/Navbar";
import Blogs from "./components/Blogs";
import Doctors from "./components/Doctors";
import Signup from "./Pages/Signup";   // ✅ Case-sensitive fix
import Login from "./Pages/Login";
import Services from "./components/Services";
import About from "./Pages/About";
import Contact from "./models/Contact";
import ContactList from "./models/ContactList";
import Footer from "./components/Footer";

function App() {
  return (
    <Routes>
      <Route path="/navbar" element={<Navbar />} />
      <Route path="/blogs" element={<Blogs />} />
      <Route path="/doctors" element={<Doctors />} />
      <Route path="/signup" element={<Signup />} />       <Route path="/login" element={<Login />} />
      <Route path="/services" element={<Services />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/contactlist" element={<ContactList />} />
      <Route path="/footer" element={<Footer />} />
    </Routes>
  );
}

export default App;
