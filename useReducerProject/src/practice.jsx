import { useEffect, useRef, useState } from "react";

import "./App.css";

function App() {

  const [task, setTask] = useState("");

  const inputRef = useRef("");

  let debounceTimer = useRef(null);

  function addTheTask(e) {}

  function userInput(e) {

    console.log(`Added the task!!!`);
    inputRef.current = e.target.value;
    triggerDebouncer();

  }

  function triggerDebouncer() {

    if (debounceTimer.current) clearTimeout(debounceTimer.current);

    debounceTimer.current = setTimeout(() => {
      setTask(inputRef.current);
    }, 3000);

  }

  useEffect(() => {

    if (!task) return;
  
  }, [task]);

  return (
    <>
      <div className="toDo">
        <h1>To Do's</h1>
        <input type="checkbox"></input>
        <input
          type="text"
          onChange={userInput}
          value={task}
          placeholder="Add the task..."
        ></input>
        <button onClick={addTheTask} className="add_btn">
          ADD
        </button>
      </div>
      <div className="existingTasks">
        <button>EDIT</button>
        <button>DELETE</button>
      </div>
    </>
  );
}

export default App;
