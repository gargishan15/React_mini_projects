import { useState } from "react"

export default function TodoList(){

    let [todos, setTodos] = useState(["sample task"])
    let [newTodo, setNewTodo] = useState("");

    let addNewTask = () =>{
        console.log("we have addded a new task")
    }

    let updateTaskValue = (event)=>{
        console.log(event.target);
    }
    return (
        <div>
            <input type="text" placeholder="add a task"  value={newTodo} onChange={updateTaskValue}/>
            <br /><br />
            <button onClick={addNewTask}>Add task</button>
            <br /><br /><br /><br />
            <hr />
            <h4>TODO LIST</h4>
            <ul>
                {
                    todos.map((todo) =>{

                    })
                }
                
            </ul>
        </div>
    )
}