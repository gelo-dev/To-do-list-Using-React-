import React,  { useState } from 'react'


function ToDoList(){
    const [ task ,  setTasks ]  = useState(["Eat Breakfast" , "Take Walk" , "Study"])
    const [newTask , setNewTasks ] = useState("");

    function handleInputChange(event){
        setNewTasks(event.target.value);
        
    }
    function addTasks(){
        if(newTask.trim() !== ""){
              setTasks(task => [...task, newTask]);
                setNewTasks("")
        }
    }
    function deleteTasks(index){
        console.log(index);        
        const updatedTask = task.filter((el , i) => i !== index);
        setTasks(updatedTask)

        

    }
    function moveTaskUp(index){
        if(index > 0){
            const updatedTasks = [...task];
            [updatedTasks[index], updatedTasks[index-1]]= [updatedTasks[index -1], updatedTasks[index]]
            setTasks(updatedTasks)
        }

        
    }
    function moveTaskDown(index){
        if(index < task.length -1){
            const updatedTasks = [...task]; //[ 0"Eat Breakfast" , 1"Take Walk" , 2"Study"]


            [updatedTasks[index], updatedTasks[index +1]]= [updatedTasks[index +1], updatedTasks[index]]
            setTasks(updatedTasks)
        }
    }



    return (
            <div className="to-do-list">
                <h1>To Do List</h1>

                <div>
                    <input
                        type='text'
                        placeholder='Enter a task'
                        value={newTask}
                        onChange={handleInputChange}>
                        </input>
                        <button
                            className='add-button'
                            onClick={addTasks}> ADD</button>
                </div>

                <ol>
                {task.map((task,index)=>
                    <li key={index}>
                        <span className='text'>{task}</span>
                        <button
                            className='delete-button'
                            onClick={() => deleteTasks(index)}> Delete
                        </button>
                        <button
                            className='move-button'
                            onClick={() => moveTaskUp(index)}> ⬆
                        </button>
                        <button
                            className='move-button'
                            onClick={() => moveTaskDown(index)}> ⬇
                        </button>
                    </li>
                        
                )} 
                </ol>

            </div>
                

    );

}
export default ToDoList;
