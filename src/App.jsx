import { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Main from "./components/Main";

function App() {
  const [id, setId] = useState("");
  const [advice, setAdvice] = useState("");

  return (
    <div className="container">
      <Header id={id} />
      <Main advice={advice} />
      <Footer setId={setId} setAdvice={setAdvice} />
    </div>
  );
}

export default App;
