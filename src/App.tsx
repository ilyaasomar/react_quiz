import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import QuizHome from "./quiz/home";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center justify-center w-full ">
      <QuizHome />
    </div>
  );
}

export default App;
