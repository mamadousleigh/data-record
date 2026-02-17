import React, { useState } from 'react'

const ToDoList = () => {
  const [tasks,setTask]=useState([])
  const [newTask,setNewTask]=useState('')

  const handleTaskChange=(e)=>{
    setNewTask(e.target.value)
  }

  const addTask=()=>{
    if(newTask.trim()!==''){
      setTask([...tasks,newTask])
      setNewTask('')
    }

  }

  const deleteTask=(index)=>{
      const updateTask=tasks.filter((_,i)=>i !==index);
      setTask(updateTask)
  }
  const moveUpChange=(index)=>{
   if(index>0){
     const updatedTask=[...tasks];
    [updatedTask[index],updatedTask[index-1]]=
    [updatedTask[index-1],updatedTask[index]];
    setTask(updatedTask)
   }

  }
  const moveDownChange=(index)=>{
    if(index<tasks.length-1){
      const updatedTask=[...tasks];
      [updatedTask[index+1],updatedTask[index]]=
      [updatedTask[index],updatedTask[index +1]]
      setTask(updatedTask)
    }
  }
  return (
    <div className='to-do-list'>
      <h1>To Do List</h1>
        <input type="text" onChange={handleTaskChange} value={newTask} placeholder='Enter task...'/>
        <button className='add-btn' onClick={addTask}> add task</button>

        <ol>
            {tasks.map((task,index)=><li key={index}><span className='text'>{task}</span>
            
            <button className='delete-btn' onClick={()=>deleteTask(index)}>delete</button>
            <button className='move-up-btn' onClick={()=>moveUpChange(index)}>☝️</button>
            <button className='move-down-btn' onClick={()=>moveDownChange(index)}>👇</button>
            </li>)}
        </ol>
    </div>
  )
}

export default ToDoList