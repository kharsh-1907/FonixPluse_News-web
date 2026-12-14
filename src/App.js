import './App.css';

import React, { Component } from 'react'
import Navbar from './Components/Navbar';
import About from './Components/About';
import News from './Components/News';
import { Routes, Route } from "react-router-dom";
import Topscroll from './Components/Topscroll';



export default class App extends Component {
  render() {
    return (
      <>
        <Navbar/>
        <Topscroll/>
        <Routes>
          <Route path='/About' element={<About/>}/>
          <Route path="/" element={<News  key="general" pagesize={8} category="general" />} />
          <Route path="/business" element={<News key="business" pagesize={8} category="business" />} />
          <Route path="/sports" element={<News key="sports" pagesize={8} category="sports" />} />
          <Route path="/science" element={<News key="science" pagesize={8} category="science" />} />
          <Route path="/technology" element={<News key="technology" pagesize={8} category="technology" />} />
          <Route path="/entertainment" element={<News key="entertainment" pagesize={8} category="entertainment" />} />
        </Routes>
      </>
    )
  }
}
