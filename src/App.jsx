import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./component/home";
import { TaskProvider } from "./context/context";
import Tasklist from "./component/tasklist";
import FilterTable from "./component/filterTable";

function App() {
  return (
    <Router>
      <TaskProvider>
        <Routes>
          <Route Component={Home} path="/" />
          <Route Component={Tasklist} path="/tasklist" />
          <Route Component={FilterTable} path="/statusTable" />
        </Routes>
      </TaskProvider>
    </Router>
  );
}

export default App;
