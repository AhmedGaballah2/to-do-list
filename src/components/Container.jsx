import "../Container.css";
import Button from "react-bootstrap/Button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

function Container() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  return (
    <>
      <div className="to-do-container d-flex justify-content-center align-items-center flex-column gap-3 w-100">
        <h2 className="w-100 fs-1 fw-bold">To-Do App!</h2>
        <p className="w-100 fs-5">Add New To-Do</p>
        <input
          className="w-100 p-2 border-1"
          type="text"
          value={task}
          placeholder="Enter a new task"
          onChange={(e) => setTask(e.target.value)}
        />
        <div className="btn-container w-100 d-flex justify-content-end">
          <button
            onClick={handleAddClick}
            className="fs-5 mt-3 p-2 px-5 btn btn-outline-light d-flex justify-content-end align-items-end"
          >
            Add
          </button>
        </div>
      </div>

      <div className="list w-100">
        <h2 className="w-100 fs-3 text-center mt-4">
          Let's get some work done!
        </h2>

        {tasks.map((t, index) => {
          return (
            <div
              key={index}
              className="inner-list d-flex justify-content-center align-items-center flex-column gap-3"
            >
              <div className="item w-100 p-2 d-flex justify-content-between align-items-center g-3 mt-4">
                <p className="p-2 m-0 fs-5">{t}</p>
                <div className="btns">
                  <button
                    onClick={() => handleDeleteClick(index)}
                    className="delete btn btn-outline-danger p-2 mx-2"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                  <button
                    onClick={handleCompleteClick}
                    className="completed btn btn-outline-success p-2 mx-2"
                  >
                    <FontAwesomeIcon icon={faCircleCheck} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );

  function handleAddClick() {
    if (task.trim() === "") return this;

    setTasks([...tasks, task]);
    setTask("");
  }

  function handleDeleteClick(removedIndex) {
    const updatedTasks = tasks.filter((_, index) => index !== removedIndex);
    setTasks(updatedTasks);
  }

  function handleCompleteClick() {}
}

export default Container;
