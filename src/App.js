import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PromptTool from "./pages/PromptTool";
import CodeGenerator from "./pages/CodeGenerator";
import Translator from "./pages/Translator";
import ApiTester from "./pages/ApiTester";
import VoiceTranslator from "./pages/VoiceTranslator";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/prompt" element={<PromptTool />} />
        <Route path="/code" element={<CodeGenerator />} />
        <Route path="/translate" element={<Translator />} />
        <Route path="/test" element={<ApiTester />} />
        <Route path="/voice" element={<VoiceTranslator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;