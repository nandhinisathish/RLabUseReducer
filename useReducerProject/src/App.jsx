import { useReducer, useState } from "react";
import "./App.css";

function taskReducer(state, action) {

  let updatedList = {};

  switch (action.type) {
    case "AddTheTask":
      updatedList = {
        id: Date.now(),
        description: action.payload.description,
        ischeckboxSelected: false,
        isEditing: false,
      };

      return [...state, updatedList];

    case "HandleCheckboxToggle":
      updatedList = state.map((eachTask) =>
        eachTask.id === Number(action.payload.id)
          ? { ...eachTask, ischeckboxSelected: !eachTask.ischeckboxSelected }
          : eachTask
      );
      return updatedList;

    case "DeleteTheTask":
      updatedList = state.filter(
        (eachTask) => eachTask.id !== action.payload.id
      );
      return updatedList;

    case "EditTheTask":
      updatedList = state.map((eachTask) =>
        eachTask.id === Number(action.payload.id)
          ? {
              ...eachTask,
              tempDescription: action.payload.description,
              isEditing: !eachTask.isEditing,
            }
          : eachTask
      );
      return updatedList;

    case "UpdateTheEditedTask":
      updatedList = state.map((eachTask) =>
        eachTask.id === Number(action.payload.id)
          ? { ...eachTask, tempDescription: action.payload.tempDescription }
          : eachTask
      );
      return updatedList;

    case "SaveTheTask":
      updatedList = state.map((eachTask) =>
        eachTask.id === Number(action.payload.id)
          ? {
              ...eachTask,
              description: action.payload.tempDescription,
              isEditing: !eachTask.isEditing,
            }
          : eachTask
      );
      return updatedList;

    default:
      return state;
  }
}

function App() {
  const [task, setTask] = useState("");
  const [taskList, dispatch] = useReducer(taskReducer, []);

  return (
    <>
      <div className="mainContainer">

        <div className="heading">
          <h1>ToDO List</h1>
        </div>

        <div className="newTask">
          <input
            type="text"
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button
            type="button"
            onClick={() => {
              dispatch({ type: "AddTheTask", payload: { description: task } });
              setTask("");
            }}
          >
            Add
          </button>
        </div>

        <div className="existingTask">
          <ul>
            {taskList.map((eachTask, index) => (

              <li key={index}>
                
                <input
                  type="checkbox"
                  onChange={() =>
                    dispatch({
                      type: "HandleCheckboxToggle",
                      payload: {
                        id: eachTask.id,
                        ischeckboxSelected: eachTask.ischeckboxSelected,
                      },
                    })
                  }
                />

                {eachTask.isEditing ? (
                  
                  <>
                    <input
                      type="text"
                      value={eachTask.tempDescription}
                      onChange={(e) =>
                        dispatch({
                          type: "UpdateTheEditedTask",
                          payload: {
                            id: eachTask.id,
                            tempDescription: e.target.value,
                          },
                        })
                      }
                    />

                    <button
                      onClick={() =>
                        dispatch({
                          type: "SaveTheTask",
                          payload: { id: eachTask.id, tempDescription: eachTask.tempDescription},
                        })
                      }
                    >
                      Save
                    </button>

                  </>
                ) : (
                  <>
                    <span>{eachTask.description}</span>
                    <button
                      onClick={() =>
                        dispatch({
                          type: "EditTheTask",
                          payload: {
                            id: eachTask.id,
                            description: eachTask.description,
                          },
                        })
                      }
                    >
                      Edit
                    </button>
                  </>
                )}

                <button
                  disabled={!eachTask.ischeckboxSelected}
                  onClick={() =>
                    dispatch({
                      type: "DeleteTheTask",
                      payload: { id: eachTask.id },
                    })
                  }
                >
                  Delete
                </button>

              </li>
              
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}

export default App;
