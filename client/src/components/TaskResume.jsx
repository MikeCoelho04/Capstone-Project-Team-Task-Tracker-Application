import './css/TaskResume.css'
import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { fetchTasks } from '../store/actions/task.actions'

function TaskResume () {

  const dispatch = useDispatch()
  const [ tasks, setTasks ] = useState([])

  useEffect(() => {

    dispatch(fetchTasks())
      .then(response => setTasks(response.data))

  }, [])

  const toDoTasksCount = tasks.filter(task => task.status === 'TO DO').length
  const inProgressTasksCount = tasks.filter(task => task.status === 'IN PROGRESS').length
  const doneTasksCount = tasks.filter(task => task.status === 'DONE').length
  const highPriorityTasksCount = tasks.filter(task => task.priority === 'HIGH').length
  const urgentTasksCount = tasks.filter(task => task.priority === 'URGENT').length


  return(

    <div id='task-resume'>

      <div className='task-resume-card white'>

        <div>

          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layers w-4 h-4" aria-hidden="true" x-file-name="StatsBar" x-line-number="23" x-column="12" x-component="icon" x-id="StatsBar_23_12" x-dynamic="false"><path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"></path><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"></path><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"></path></svg>

          <span>{tasks.length}</span>

        </div>

        <span>TOTAL</span>

      </div>

      <div className='task-resume-card white'>

        <div>

          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-list-todo w-4 h-4" aria-hidden="true" x-file-name="StatsBar" x-line-number="23" x-column="12" x-component="icon" x-id="StatsBar_23_12" x-dynamic="false"><rect x="3" y="5" width="6" height="6" rx="1"></rect><path d="m3 17 2 2 4-4"></path><path d="M13 6h8"></path><path d="M13 12h8"></path><path d="M13 18h8"></path></svg>

          <span>{toDoTasksCount}</span>

        </div>

        <span>TO DO</span>

      </div>

      <div className='task-resume-card yellow'>

        <div>

          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-clock w-4 h-4" aria-hidden="true" x-file-name="StatsBar" x-line-number="23" x-column="12" x-component="icon" x-id="StatsBar_23_12" x-dynamic="false"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>

          <span>{inProgressTasksCount}</span>

        </div>

        <span>IN PROGRESS</span>

      </div>

      <div className='task-resume-card green'>

        <div>

          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check w-4 h-4" aria-hidden="true" x-file-name="StatsBar" x-line-number="23" x-column="12" x-component="icon" x-id="StatsBar_23_12" x-dynamic="false"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>

          <span>{doneTasksCount}</span>

        </div>

        <span>DONE</span>

      </div>

      <div className='task-resume-card red white-color'>

        <div>

          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-triangle-alert w-4 h-4" aria-hidden="true" x-file-name="StatsBar" x-line-number="23" x-column="12" x-component="icon" x-id="StatsBar_23_12" x-dynamic="false"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path></svg>

          <span>{urgentTasksCount}</span>

        </div>

        <span>URGENT</span>

      </div>

      <div className='task-resume-card blue white-color'>

        <div>

          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-up-right w-4 h-4" aria-hidden="true" x-file-name="StatsBar" x-line-number="23" x-column="12" x-component="icon" x-id="StatsBar_23_12" x-dynamic="false"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></svg>

          <span>{highPriorityTasksCount}</span>

        </div>

        <span>HIGH PRI</span>

      </div>

    </div>

  )

}

export default TaskResume