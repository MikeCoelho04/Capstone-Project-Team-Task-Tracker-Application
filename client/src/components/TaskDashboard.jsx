import './css/TaskDashboard.css'
import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchUsers } from '../store/actions/user.actions'
import { deleteTask, updateTask } from '../store/actions/task.actions'

function TaskDashboard ({ tasks, formatDate, checkDueDate, separateTags, refreshTasks, isTeamPopUpOpen }) {

  // To open/close the pop-ups

  const [ openTaskDescription, setOpenTaskDescription ] = useState([false, ''])

  const [ taskSettings, setTaskSettings ] = useState([false, ''])
  const [ editTask, setEditTask ] = useState([false, ''])

  // To configure form

  const [ isStatusOpen, setIsStatusOpen ] = useState(false)
  const [ isPriorityOpen, setIsPriorityOpen ] = useState(false)
  const [ isAssignee, setIsAssignee ] = useState(false)

    // To handle the dataPicker

  const [ isDatePickerOpen, setIsDatePickerOpen ] = useState(false)
  const [ selectedDate, setSelectedDate ] = useState(new Date())
  const [ currentMonth, setCurrentMonth ] = useState(new Date().getMonth())
  const [ currentYear, setCurrentYear ] = useState(new Date().getFullYear())

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

  const handlePrevMonth = () => {

    if(currentMonth === 0) {

      setCurrentMonth(11)
      setCurrentYear(currentYear - 1)

    } else {
      
      setCurrentMonth(currentMonth - 1)

    }

  }

  const handleNextMonth = () => {

    if(currentMonth === 11) {

      setCurrentMonth(0)
      setCurrentYear(currentYear + 1)

    } else {

      setCurrentMonth(currentMonth + 1)

    }

  }

  const getCalendarDays = (year, month) => {

    const days = []

    const firstDayOfMonth = new Date(year, month, 1)
    const lastDayOfMonth = new Date(year, month + 1, 0)
    const lastDayOfPrevMonth = new Date(year, month, 0)

    const firstWeekday = firstDayOfMonth.getDay()
    const daysInMonth = lastDayOfMonth.getDate()
    const daysInPrevMonth = lastDayOfPrevMonth.getDate()

    // Last month days

    for(let i = firstWeekday; i >=0; i--) {
      const day = daysInPrevMonth - i
      days.push({
        day,
        isCurrentMonth: false,
        date: new Date(year, month - 1 , day)
      })
    }

    // This month days

    for (let day = 1; day <= daysInMonth; day++) {
      days.push({
        day,
        isCurrentMonth: true,
        date: new Date(year, month, day)
      })
    }

    // Next month days

    const remaining = 42 - days.length

    for (let day = 1; day <= remaining; day++) {
      days.push({
        day,
        isCurrentMonth: false,
        date: new Date(year, month + 1, day)
      })
    }

    return days

  }

  const calendarDays = getCalendarDays(currentYear, currentMonth)


  const handleApplyDate = (date) => {

    setDateValue(date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }))

    setIsDatePickerOpen(false)

  }

  function parseStoredDate(dateString) {

    if(!dateString) {
      return new Date()
    }

    const [ month, day, year ] = dateString.split('/')

    return new Date(Number(year), Number(month) - 1, Number(day))

  }

  //* To receive data from the api to fetch users

  const [ users, setUsers ] = useState([])

  useEffect(() => {

    dispatch(fetchUsers())
      .then(response => setUsers(response.data))

  }, [])

  // To handle the form

  const [ taskTitle, setTaskTitle ] = useState('')
  const [ taskDescription, setTaskDescription ] = useState('')
  const [ assigneeTo, setAssigneeTo ] = useState('')
  const [ assigneeToName, setAssigneeToName ] = useState('')
  const [ dateValue, setDateValue ] = useState(null)
  const [ tags, setTags ] = useState('')
  const [ category, setCategory ] = useState('')
  const [ status, setStatus ] = useState('TO DO')
  const [ priority, setPriority ] = useState('MEDIUM')
  const dispatch = useDispatch()

  const [ taskErrors, setTaskErrors ] = useState(false)
  const [ taskBackendError, setTaskBackendError ] = useState('')

  const formDataErrors = () => {

    const errors = {}

    if(taskTitle.length == 0) {
      errors.taskTitle = 'Title is required'
    }

    if(taskDescription.length == 0) {
      errors.taskDescription = 'Description is required'
    }

    if(assigneeTo.length == 0) {
      errors.assigneeTo = 'Assignee a member is required'
    }

    if(!dateValue) {
      errors.dateValue = 'Due date is required'
    }

    if(status.length == 0) {
      errors.status = 'Status is required'
    }

    if(priority.length == 0) {
      errors.priority = 'Priority is required'
    }

    setTaskErrors(errors)

    return errors

  }

  async function handleEditTaskFormData (taskId) {

    const errors = formDataErrors()

    if(Object.keys(errors).length > 0) {
      return
    }

    let taskData = {}

    taskData = {
      taskTitle,
      taskDescription,
      assigneeTo,
      dueDate: dateValue,
      tags,
      category,
      status,
      priority,
    }

    try { 

      const res = await dispatch(updateTask(taskId, taskData))

      if(res.status == 'OK') {
        setEditTask([false], '')
        setTaskBackendError('')
        setAssigneeToName('')
        setDateValue(null)
        setStatus('TO DO')
        setPriority('MEDIUM')
        setSelectedDate(new Date())
        refreshTasks()
      }

    } catch (error) {

      setTaskBackendError(error)

    }
    
  }

  async function handleDeleteTask (taskId) {

    try {

      const res = await dispatch(deleteTask(taskId))

      if(res.status == 'OK') {
        refreshTasks()
        setTaskSettings(false, '')
      }

    } catch (error) {

    }

  }

  return (

    <main>

      <div className='dashboard'>

        {tasks.length != 0 ?

          <div className="dashboard-header">

            <div>TASK</div>

            <div>STATUS</div>

            <div>PRIORITY</div>

            <div>ASSIGNEE</div>

            <div>DUE DATE</div>

            <div>ACTIONS</div>

          </div>
        
        : true
        
        }

        <div className='dashboard-body'>

          {
          tasks.length != 0 ?
          tasks.map(task => (

            <div key={task._id}>

              <div className='item' onClick={() => {setOpenTaskDescription([true, task._id])}}>

                <div>

                  <p>{task.taskTitle}</p>

                  <div>
                    <span className='task-categorie'>{task.category}</span>

                    {(task.tags ? separateTags(task.tags) : []).map((tag) => (
                      <span key={`${task._id}${tag}`} className='task-tag'>{tag}</span>
                    ))}
                  </div>

                </div>

                <div className={task.status == 'TO DO' ? 'task-status task-status-to-do' : task.status == 'IN PROGRESS' ? 'task-status task-status-in-progress' : task.status == 'DONE' ? 'task-status task-status-done' : ''}>
                  <button>{task.status}</button>
                </div>

                <div className={task.priority == 'LOW' ? 'task-priority-low task-priority' : task.priority == 'MEDIUM' ? 'task-priority-medium task-priority' : task.priority == 'HIGH' ? 'task-priority-high task-priority' : task.priority == 'URGENT' ? 'task-priority-urgent task-priority' : ''}>
                  <button>{task.priority}</button>
                </div>

                <div className='task-assignee'>
                  <span>
                    <img src={task.assigneeTo.profilePic.length > 0 ? `${import.meta.env.VITE_PHOTO_URL}/${task.assigneeTo.profilePic}` : `${import.meta.env.VITE_PHOTO_URL}/default-avatar.png` } alt="" />
                  </span>
                  <span>{task.assigneeTo.name}</span>
                </div>

                <div className={checkDueDate(task.dueDate) ? 'task-due-date date-limit' : 'task-due-date'}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-days w-3 h-3 text-[#666660]" aria-hidden="true" x-file-name="TaskList" x-line-number="180" x-column="16" x-component="CalendarDays" x-id="TaskList_180_16" x-dynamic="true" x-source-type="external" x-source-var="tasks" x-source-editable="false" x-array-var="tasks" x-array-item-param="task"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path><path d="M8 14h.01"></path><path d="M12 14h.01"></path><path d="M16 14h.01"></path><path d="M8 18h.01"></path><path d="M12 18h.01"></path><path d="M16 18h.01"></path></svg>
                  <span>
                    {checkDueDate(task.dueDate) ? `${formatDate(task.dueDate)} !` : `${formatDate(task.dueDate)}`}
                  </span>
                </div>

                <div className="task-actions" onClick={(e) => e.stopPropagation()}>

                  <button value={task._id} onClick={(e) => {
                    e.stopPropagation()
                    setTaskSettings([true, task._id])
                  }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-ellipsis-vertical w-4 h-4 text-[#0A0A0A]" aria-hidden="true" x-file-name="TaskList" x-line-number="200" x-column="22" x-component="MoreVertical" x-id="TaskList_200_22" x-dynamic="true" x-source-type="external" x-source-var="tasks" x-source-editable="false" x-array-var="tasks" x-array-item-param="task"><circle cx="12" cy="12" r="1"></circle><circle cx="12" cy="5" r="1"></circle><circle cx="12" cy="19" r="1"></circle></svg>
                  </button>

                  {taskSettings[0] && taskSettings[1] == task._id &&
                    <div className='status-select-overlay' onClick={() => setTaskSettings([false, ''])} />
                  }

                  {taskSettings[0] && taskSettings[1] == task._id &&

                    <div className='task-settings'>
                      <span className='edit-task' onClick={() => {
                        const storedDate = parseStoredDate(task.dueDate)

                        setEditTask([true, task._id])
                        setTaskTitle(task.taskTitle)
                        setTaskDescription(task.taskDescription)
                        setStatus(task.status)
                        setPriority(task.priority)
                        setAssigneeTo(task.assigneeTo._id)
                        setAssigneeToName(task.assigneeTo.name)
                        setCategory(task.category)
                        setDateValue(task.dueDate)
                        setSelectedDate(storedDate)
                        setCurrentMonth(storedDate.getMonth())
                        setCurrentYear(storedDate.getFullYear())
                        setTags(task.tags)
                        setTaskSettings([false, ''])
                      }} >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pen-line w-3 h-3 mr-2" aria-hidden="true" x-file-name="TaskList" x-line-number="222" x-column="22" x-component="Edit3" x-id="TaskList_222_22" x-dynamic="true" x-source-type="external" x-source-var="tasks" x-source-editable="false" x-array-var="tasks" x-array-item-param="task"><path d="M12 20h9"></path><path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z"></path></svg>
                        EDIT
                      </span>
                      <hr />
                      <span className='delete-task' onClick={() => {handleDeleteTask(task._id)}}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash2 lucide-trash-2 w-3 h-3 mr-2" aria-hidden="true" x-file-name="TaskList" x-line-number="233" x-column="22" x-component="Trash2" x-id="TaskList_233_22" x-dynamic="true" x-source-type="external" x-source-var="tasks" x-source-editable="false" x-array-var="tasks" x-array-item-param="task"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" x2="10" y1="11" y2="17"></line><line x1="14" x2="14" y1="11" y2="17"></line></svg>
                        DELETE
                      </span>
                    </div>
                    
                  }

                </div>

              </div>

              {editTask[0] && editTask[1] == task._id &&

                <div id="new-task-popup" className='new-task-popup'>

                  <div className='header'>

                    <h2>EDIT TASK</h2>

                    <p>Update the task details below</p>

                  </div>

                  <form action="" onSubmit={(e) => {
                    e.preventDefault()
                    handleEditTaskFormData(task._id)
                  }}>

                    {(taskErrors.taskTitle || taskErrors.taskDescription || taskErrors.assigneeTo || taskErrors.dateValue || taskErrors.status || taskErrors.priority || taskBackendError == 'Please assigned a valid member') &&
                      <div className='input-error'>
                        {taskErrors.taskTitle && `* ${taskErrors.taskTitle}`} {taskErrors.taskTitle && <br />}
                        {taskErrors.taskDescription && `* ${taskErrors.taskDescription}`} {taskErrors.taskDescription && <br />}
                        {taskErrors.assigneeTo && `* ${taskErrors.assigneeTo}`} {taskErrors.assigneeTo && <br />}
                        {taskErrors.dateValue && `* ${taskErrors.dateValue}`} {taskErrors.dateValue && <br />}
                        {taskErrors.status && `* ${taskErrors.status}`} {taskErrors.status && <br />}
                        {taskErrors.priority && `* ${taskErrors.priority}`} {taskErrors.priority && <br />}
                        {taskBackendError == 'Please assigned a valid member' && `* ${taskBackendError}`} {taskBackendError == 'Please assigned a valid member' && <br />}
                      </div>
                    }

                    <div className='form-field'>
                      <label htmlFor="task-title">Title *</label>
                      <input defaultValue={taskTitle} type="text" name='task-title' placeholder='Enter task title...' onChange={(e) => {setTaskTitle(e.target.value)}} />
                    </div>

                    <div className='form-field'>
                      <label htmlFor="task-description">Description *</label>
                      <textarea defaultValue={task.taskDescription} type="text" name='task-description' placeholder='Describe the task...' onChange={(e) => {setTaskDescription(e.target.value)}} />
                    </div>

                    <div class='form-section'>

                      <div className="form-field">
                        
                        <label htmlFor="">Status *</label>
                        <button className='todo-button' type='button' onClick={() => {
                          setIsStatusOpen(true)}}>
                          {status}
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 opacity-50" aria-hidden="true" x-file-name="select" x-line-number="22" x-column="4" x-component="Icon" x-id="select_22_4" x-dynamic="false" x-excluded="true"><path d="m6 9 6 6 6-6"></path></svg>
                        </button>

                        {isStatusOpen &&
                          <div className='status-select-overlay' onClick={() => {setIsStatusOpen(false)}} />
                        }

                        {isStatusOpen &&
                          <div id="status-select">

                            <div value="TO DO" className={`status-first-choice ${status === 'TO DO' ? 'checked' : ''} `} onClick={(e) => {
                              setStatus('TO DO')
                              setIsStatusOpen(false)
                              }}>
                                
                              <span>TO DO</span>
                              <svg className='first-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                            </div>

                            <div value="IN PROGRESS" className={`status-second-choice ${status === 'IN PROGRESS' ? 'checked' : ''} `} onClick={(e) => {
                              setStatus('IN PROGRESS')
                              setIsStatusOpen(false)
                            }}>

                              <span>IN PROGRESS</span>
                              <svg className='second-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                            </div>
                            
                            <div value="DONE" className={`status-third-choice ${status === 'DONE' ? 'checked' : ''} `} onClick={(e) => {
                              setStatus('DONE')
                              setIsStatusOpen(false)  
                            }}>

                              <span>DONE</span>
                              <svg className='third-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                            </div>

                          </div>
                        }

                      </div>

                      <div className="form-field">
                        <label htmlFor="">Priority *</label>
                        <button type='button' onClick={() => {setIsPriorityOpen(true)}}>
                          {priority}
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 opacity-50" aria-hidden="true" x-file-name="select" x-line-number="22" x-column="4" x-component="Icon" x-id="select_22_4" x-dynamic="false" x-excluded="true"><path d="m6 9 6 6 6-6"></path></svg>
                        </button>

                        {isPriorityOpen &&
                          <div className='status-select-overlay' onClick={() => {setIsPriorityOpen(false)}} />
                        }

                        {isPriorityOpen &&
                          <div id="status-select">

                            <div value="LOW" className={`status-first-choice ${priority === 'LOW' ? 'checked' : ''} `} onClick={() => {
                              setIsPriorityOpen(false)
                              setPriority('LOW')
                              }}>
                              <span>LOW</span>
                              <svg className='first-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                            </div>

                            <div value="MEDIUM" className={`status-second-choice ${priority === 'MEDIUM' ? 'checked' : ''} `} onClick={() => {
                              setIsPriorityOpen(false)
                              setPriority('MEDIUM')
                            }}>
                              <span>MEDIUM</span>
                              <svg className='second-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                            </div>

                            <div value="HIGH" className={`status-third-choice ${priority === 'HIGH' ? 'checked' : ''} `} onClick={() => {
                              setIsPriorityOpen(false)  
                              setPriority('HIGH')
                            }}>
                              <span>HIGH</span>
                              <svg className='third-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                            </div>

                            <div value="URGENT" className={`status-third-choice ${priority === 'URGENT' ? 'checked' : ''} `} onClick={() => {
                              setIsPriorityOpen(false)  
                              setPriority('URGENT')
                            }}>
                              <span>URGENT</span>
                              <svg className='third-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                            </div>

                          </div>
                        }
                        
                      </div>

                    </div>

                    <div class='form-section'>

                      <div className="form-field">
                        <label htmlFor="">ASSIGNEE *</label>
                        <button type='button' onClick={() => {setIsAssignee(true)}}>
                          {assigneeToName || 'Unassigned'}
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 opacity-50" aria-hidden="true" x-file-name="select" x-line-number="22" x-column="4" x-component="Icon" x-id="select_22_4" x-dynamic="false" x-excluded="true"><path d="m6 9 6 6 6-6"></path></svg>
                        </button>

                        {isAssignee &&
                          <div className='status-select-overlay' onClick={() => {setIsAssignee(false)}} />
                        }

                        {isAssignee &&
                          <div id="assigned-select">

                            {
                              users.map(user => (
                                <div key={user._id} className={`status-second-choice ${assigneeTo === `${user._id}` ? 'checked' : ''} `} onClick={() => {
                                  setIsAssignee(false)
                                  setAssigneeTo(`${user._id}`)
                                  setAssigneeToName(`${user.name}`)
                                }}>
                                  <span>{user.name}</span>
                                  <svg className='second-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
                                </div>
                              ))
                            }

                          </div>
                        }

                      </div>

                      <div className="form-field">
                        <label htmlFor="category">CATEGORY</label>
                        <input defaultValue={category} name='category' className='category-input' type="text" placeholder='e.g. Frontend' onChange={(e) => {setCategory(e.target.value)}} />
                      </div>

                    </div>

                    <div class='form-section'>

                      <div className="form-field">
                        <label htmlFor="">DUE DATE *</label>
                        <button type='button' className='pick-a-date-button' onClick={() => {setIsDatePickerOpen(true)}}>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-days w-3 h-3 text-[#666660]" aria-hidden="true" x-file-name="TaskDialog" x-line-number="212" x-column="20" x-component="CalendarDays" x-id="TaskDialog_212_20" x-dynamic="false"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path><path d="M8 14h.01"></path><path d="M12 14h.01"></path><path d="M16 14h.01"></path><path d="M8 18h.01"></path><path d="M12 18h.01"></path><path d="M16 18h.01"></path></svg>
                          {dateValue || 'Pick a date'}
                        </button>

                        {isDatePickerOpen &&
                          <div className="status-select-overlay" onClick={() => {setIsDatePickerOpen(false)}}></div>
                        }

                        <div className="datepicker-container">

                          {isDatePickerOpen && 
                            <div className="datepicker">

                              <div className="datepicker-header">

                                <button type='button' className="prev" onClick={() => {handlePrevMonth()}}>
                                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left h-4 w-4 rdp-nav_icon" aria-hidden="true"><path d="m15 18-6-6 6-6"></path></svg>
                                </button>

                                <span>{months[currentMonth]} {currentYear}</span>

                                <button type='button' className='next' onClick={() => {handleNextMonth()}}>
                                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right h-4 w-4 rdp-nav_icon" aria-hidden="true"><path d="m9 18 6-6-6-6"></path></svg>
                                </button>

                              </div>

                              <div className="days">
                                
                                <span>Su</span>
                                <span>Mo</span>
                                <span>Tu</span>
                                <span>We</span>
                                <span>Th</span>
                                <span>Fr</span>
                                <span>Sa</span>

                              </div>

                              <div className="dates">

                                {calendarDays.map((item, index) => {

                                  const isToday = item.date.toDateString() === new Date().toDateString()

                                  const isSelected = item.date.toDateString() === selectedDate.toDateString()

                                  return(
                                    <button key={index} type='button' disabled={!item.isCurrentMonth} className={`${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} days-button`} onClick={() => {
                                      setSelectedDate(item.date)
                                      handleApplyDate(item.date)
                                    }} >
                                      {item.day}
                                    </button>
                                  )

                                })}

                              </div>

                            </div>
                          }

                        </div>

                      </div>

                      <div className="form-field">
                        <label htmlFor="tags">TAGS</label>
                        <input defaultValue={tags} name='tags' className='tags-input' type="text" placeholder='tag1, tag2... ' onChange={(e) => {setTags(e.target.value)}} />
                      </div>

                    </div>
                    
                    <footer>

                      <button type='button' className='cancel-task' onClick={() => {setEditTask([false, ''])}}>CANCEL</button>

                      <button type='submit' className='create-task'>UPDATE TASK</button>

                    </footer>

                  </form>

                  <button className='close-create-task-popup' onClick={() => {setEditTask([false, ''])}}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x h-4 w-4" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                  </button>

                </div>
              }

              {openTaskDescription[0] && openTaskDescription[1] == task._id &&
                <div id="new-task-popup" className='new-task-popup'>

                  <div className='header task-description-header'>

                    <div>
                      <span className={task.status == 'TO DO' ? 'task-status task-status-to-do' : task.status == 'IN PROGRESS' ? 'task-status task-status-in-progress' : task.status == 'DONE' ? 'task-status task-status-done' : ''}>
                        <button>{task.status}</button>
                      </span>
                      <span className={task.priority == 'LOW' ? 'task-priority-low task-priority' : task.priority == 'MEDIUM' ? 'task-priority-medium task-priority' : task.priority == 'HIGH' ? 'task-priority-high task-priority' : task.priority == 'URGENT' ? 'task-priority-urgent task-priority' : ''}>
                        <button>{task.priority}</button>
                      </span>
                    </div>

                    <h2>{task.taskTitle}</h2>

                  </div>

                  <form action="">

                    <div className='task-description-field'>
                      <span>Description</span>
                      <div defaultValue={task.taskDescription} type="text" name='task-description' placeholder='Describe the task...' onChange={(e) => {setTaskDescription(e.target.value)}} >
                        {task.taskDescription}
                      </div>
                    </div>

                    <div className='task-description-section'>

                      <div className='task-description-box'>
                        <span>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user w-3 h-3" aria-hidden="true"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                          Assignee
                        </span>
                        <div>
                          <img className='profile-pic' src={task.assigneeTo.profilePic.length > 0 ? `${import.meta.env.VITE_PHOTO_URL}/${task.assigneeTo.profilePic}` : `${import.meta.env.VITE_PHOTO_URL}/default-avatar.png` } alt="" />
                          {task.assigneeTo.name}
                        </div>
                      </div>

                      <div className='task-description-box'>
                        <span>
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-calendar-days w-3 h-3" aria-hidden="true" x-file-name="TaskDetail" x-line-number="129" x-column="16" x-component="CalendarDays" x-id="TaskDetail_129_16" x-dynamic="false"><path d="M8 2v4"></path><path d="M16 2v4"></path><rect width="18" height="18" x="3" y="4" rx="2"></rect><path d="M3 10h18"></path><path d="M8 14h.01"></path><path d="M12 14h.01"></path><path d="M16 14h.01"></path><path d="M8 18h.01"></path><path d="M12 18h.01"></path><path d="M16 18h.01"></path></svg>
                          DUe DAte
                        </span>
                        <div>
                          {checkDueDate(task.dueDate) ? `${formatDate(task.dueDate)}` : `${formatDate(task.dueDate)}`}, {currentYear}
                        </div>
                      </div>

                    </div>

                    <div className='task-description-field'>
                      <span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-tag w-3 h-3" aria-hidden="true" x-file-name="TaskDetail" x-line-number="145" x-column="16" x-component="Tag" x-id="TaskDetail_145_16" x-dynamic="false"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"></path><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"></circle></svg>
                        Tags
                      </span>
                      <div id='task-description-tag-container'>
                        {(task.tags ? separateTags(task.tags) : []).map((tag) => (
                          <span key={`${task._id}${tag}`} className='task-tag task-description-tag'>{tag}</span>
                        ))}
                      </div>
                    </div>

                  </form>

                  <button className='close-create-task-popup' onClick={() => {setOpenTaskDescription([false, ''])}}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x h-4 w-4" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
                  </button>

                </div>
              }

            </div>

          ))
          : 
          <div className='no-tasks-found-container'>
            <h1>NO TASKS FOUND</h1>
            <p>CREATE A TASK OR ADJUST YOUR FILTERS</p>
          </div>
          }

        </div>

      </div>
      
      {isTeamPopUpOpen &&
        <div className='team'>
          
          <div className='team-header'>

            <div>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-users w-4 h-4 text-[#0A0A0A]" aria-hidden="true" x-file-name="TeamSidebar" x-line-number="13" x-column="10" x-component="Users" x-id="TeamSidebar_13_10" x-dynamic="false"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><path d="M16 3.128a4 4 0 0 1 0 7.744"></path><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><circle cx="9" cy="7" r="4"></circle></svg>
              <span>TEAM</span>
            </div>

            <span>{users.length} MEMBERS</span>

          </div>

          <div className="team-body">

            {users.map(user => (

              <div key={user._id} className='team-member'>

                <div>
                  <span className='profile-pic'>
                    <img src={user.profilePic.length > 0 ? `${import.meta.env.VITE_PHOTO_URL}/${user.profilePic}` : `${import.meta.env.VITE_PHOTO_URL}/default-avatar.png` } alt="" />
                  </span>
                </div>

                <div className='member-description'>
                  <span>{user.name}</span>
                  <span>{user.area}</span>
                </div>

                <div className='member-tasks'>
                  <span>{tasks.filter(task => task.assigneeTo._id == user._id).length}</span>
                  <span>TASKS</span>
                </div>

              </div>

            ))}

          </div>

          <div className="team-footer">

            <div className='total-tasks'>
              <span>TOTAL TASKS</span>
              <span>{tasks.length}</span>
            </div>

            <div className='active-tasks'>
              <span>ACTIVE</span>
              <span>{tasks.filter(task => task.status == 'IN PROGRESS').length}</span>
            </div>

          </div>

        </div>
      }
    </main>

  )

}

export default TaskDashboard
