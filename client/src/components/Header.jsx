import { useEffect, useState } from 'react'
import './css/Header.css'
import { createTask } from '../store/actions/task.actions'
import { fetchUsers, fetchMe, userLogout } from '../store/actions/user.actions'
import { useDispatch } from 'react-redux'

function Header ({ refreshTasks, isTeamPopUpOpen, setIsTeamPopUpOpen }) {

  const [ isUserSettingsOpen, setIsUserSettingsOpen ] = useState(false)

  const [ isTaskPopUpOpen, setIsTaskPopUpOpen ] = useState(false)
  const [ isStatusOpen, setIsStatusOpen ] = useState(false)
  const [ isPriorityOpen, setIsPriorityOpen ] = useState(false)
  const [ isAssignee, setIsAssignee ] = useState(false)

  // To handle the datePciker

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

  //* To handle the form data 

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
  
  const handleFormData = async (e) => {

    e.preventDefault()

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

      const res = await dispatch(createTask(taskData))

      if(res.status == 'OK') {
        setIsTaskPopUpOpen(false)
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

  //* To receive data from the api to fetch users

  const [ users, setUsers ] = useState([])

  useEffect(() => {

    dispatch(fetchUsers())
      .then(response => setUsers(response.data))

  }, [])

  const [ me, setMe ] = useState([])

  useEffect(() => {

    dispatch(fetchMe())
      .then(response => setMe(response.data))

  }, [])

  // To handle the logout

  async function handleLogout () {

    try { 

      const res = await dispatch(userLogout())

      if(res.status == 'OK') {
        window.location.href = "/credentials";
      }

    } catch (error) {

    }

  }

  return (
    <header>

      <div>

        <div>

          <div className='red-square'></div>

          <span>TASK MANAGEMENT SYSTEM</span>

        </div>

        <h1 className='page-name'>TASKBOARD</h1>
        
      </div>

      <div>

        <button className='team-button' onClick={() => {
          isTeamPopUpOpen ? setIsTeamPopUpOpen(false) : setIsTeamPopUpOpen(true)
        }}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-layout-list w-4 h-4" aria-hidden="true" x-file-name="Dashboard" x-line-number="39" x-column="12" x-component="LayoutList" x-id="Dashboard_39_12" x-dynamic="false"><rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect><path d="M14 4h7"></path><path d="M14 9h7"></path><path d="M14 15h7"></path><path d="M14 20h7"></path></svg>
          TEAM
        </button>

        <button className='new-task-button' onClick={() => {setIsTaskPopUpOpen(true)}}>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus w-4 h-4" aria-hidden="true"><path d="M5 12h14"></path><path d="M12 5v14"></path></svg>
          NEW TASK
        </button>

        <div className='user-settings-container'>
          <button className="user-settings" onClick={() => setIsUserSettingsOpen(true)} >
            <img src={me.profilePic?.length > 0 ? `${import.meta.env.VITE_PHOTO_URL}/${me.profilePic}` : `${import.meta.env.VITE_PHOTO_URL}/default-avatar.png` } alt="" />
            <div>
              <span>{me.name}</span>
              <span>{me.area}</span>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down w-3 h-3 text-[#666660]" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
          </button>

          {
            isUserSettingsOpen &&
            <div className='status-select-overlay' onClick={() => {setIsUserSettingsOpen(false)}} />
          }

          {isUserSettingsOpen &&
            <div className='user-settings-pop-up'>
              <span>{me.email}</span>
              <hr />
              <button onClick={() => handleLogout()}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-log-out w-3.5 h-3.5 mr-2" aria-hidden="true" x-file-name="UserMenu" x-line-number="63" x-column="12" x-component="LogOut" x-id="UserMenu_63_12" x-dynamic="false"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" x2="9" y1="12" y2="12"></line></svg>
                LOGOUT
              </button>
            </div>
          }
        </div>

      </div>

      {isTaskPopUpOpen &&
        <div id="new-task-popup" className='new-task-popup'>

          <div className='header'>

            <h2>NEW TASK</h2>

            <p>FILL IN THE DETAILS TO CREATE A NEW TASK</p>

          </div>

          <form action="" onSubmit={handleFormData}>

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
              <input type="text" name='task-title' placeholder='Enter task title...' onChange={(e) => {setTaskTitle(e.target.value)}} />
            </div>

            <div className='form-field'>
              <label htmlFor="task-description">Description *</label>
              <textarea type="text" name='task-description' placeholder='Describe the task...' onChange={(e) => {setTaskDescription(e.target.value)}} />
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
                <input name='category' className='category-input' type="text" placeholder='e.g. Frontend' onChange={(e) => {setCategory(e.target.value)}} />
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
                <input name='tags' className='tags-input' type="text" placeholder='tag1, tag2... ' onChange={(e) => {setTags(e.target.value)}} />
              </div>

            </div>
            
            <footer>

              <button type='button' className='cancel-task' onClick={() => {
                setIsTaskPopUpOpen(false)
                setAssigneeToName('')
                setAssigneeTo('')
                setDateValue(null)
                setSelectedDate(new Date())
                setStatus('TO DO')
                setPriority('MEDIUM')
              }}>CANCEL</button>

              <button type='submit' className='create-task'>CREATE TASK</button>

            </footer>

          </form>

          <button className='close-create-task-popup' onClick={() => {
            setPriority('MEDIUM')
            setStatus('TO DO')
            setIsTaskPopUpOpen(false)
            setAssigneeToName('')
            setAssigneeTo('')
            setDateValue(null)
            setSelectedDate(new Date())
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x h-4 w-4" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>
          </button>

        </div>
      }

    </header>
  )

}

export default Header
