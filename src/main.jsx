import React, { lazy } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./index.css";
import Layout from "./ui/Layout";
import Home from "./pages/Home";
import Board from "./pages/Board";
import Course from "./pages/Course";
import { Tool, Tools } from "./pages/Tools";
import Hub from "./pages/pearson/Hub";
import NotFound from "./pages/NotFound";

// These bring the lesson text with them, so they load when first needed.
const Topic = lazy(() => import("./pages/Topic"));
const Lesson = lazy(() => import("./pages/Lesson"));
const Playground = lazy(() => import("./pages/pearson/Playground"));
const CommandSet = lazy(() => import("./pages/pearson/CommandSet"));
const PastPapers = lazy(() => import("./pages/pearson/PastPapers"));
const Practise = lazy(() => import("./pages/Practise"));

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="tools" element={<Tools />} />
          <Route path="tools/:tool" element={<Tool />} />
          <Route path="pearson/igcse-computer-science">
            <Route index element={<Hub />} />
            <Route path="playground" element={<Playground />} />
            <Route path="command-set" element={<CommandSet />} />
            <Route path="past-papers" element={<PastPapers />} />
          </Route>
          <Route path=":board" element={<Board />} />
          <Route path=":board/tools" element={<Tools />} />
          <Route path=":board/tools/:tool" element={<Tool />} />
          <Route path=":board/:course" element={<Course />} />
          <Route path=":board/:course/practise" element={<Practise />} />
          <Route path=":board/:course/:topic" element={<Topic />} />
          <Route path=":board/:course/:topic/:lesson" element={<Lesson />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
