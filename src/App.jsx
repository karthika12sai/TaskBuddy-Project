import React, { useEffect, useState } from 'react'
import TaskList from './Component/TaskList'
import ProgressTracker from './Component/ProgressTracker'
import TaskFrim from './Component/TaskFrim'
import './style.css'
export default function App(){
  const [tasks , setTasks] = useState([]);
  useEffect(()=>{
    localStorage.setItem('tasks',JSON.stringify(tasks))
  });

const addTask = (task)=>{
  setTasks([...tasks,task]);
}
const updateTask = (updatedTask, index)=>{
  const newtask = [...tasks];
  newtask[index] = updatedTask;
  setTasks(newtask);


} 
const deleteTask = (index)=>{
  setTasks(tasks.filter((_, i) => i != index))

}

const clearTasks = () =>{
  setTasks([]);
}
 
return (
    <div className='box'>
      <header>
        <h1 className='title'>TaskBuddy</h1>
        <p className='tagline'>You Friendly Task Manager</p>
      </header>
      <TaskFrim addTask = {addTask}/>
      <TaskList tasks = {tasks}updateTask = {updateTask}deleteTask ={deleteTask}/>
      <ProgressTracker tasks = {tasks}/>
      {tasks.length>0 && ( <button className='clear-btn' onClick={clearTasks}>Clear All Task</button>)}
     
    </div>
  )

}

