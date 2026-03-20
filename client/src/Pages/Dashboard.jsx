import Header from "../components/Header"
import TaskResume from "../components/TaskResume"
import TaskFilter from "../components/TaskFilter"
import TaskDashboard from "../components/TaskDashboard"

import { useEffect, useMemo, useState } from 'react'
import { useDispatch } from 'react-redux'
import { fetchTasks } from '../store/actions/task.actions'

function Dashboard () {

  const [ isTeamPopUpOpen, setIsTeamPopUpOpen ] = useState(true)

  const dispatch = useDispatch()
  const [ tasks, setTasks ] = useState([])

  const [ searchTerm, setSearchTerm ] = useState('')
  const [ statusFilter, setStatusFilter ] = useState('ALL STATUS')
  const [ priorityFilter, setPriorityFilter ] = useState('ALL PRIORITY')
  const [ membersFilter, setMembersFilter ] = useState('ALL MEMBERS')
  const [ membersFilterName, setMembersFilterName ] = useState('ALL MEMBERS')
  const [ categoryFilter, setCategoryFilter ] = useState('ALL CATEGORIES')

  async function refreshTasks () {

    const res = await dispatch(fetchTasks())

    setTasks(res.data)

  }

  useEffect(() => {

    dispatch(fetchTasks())
      .then(response => setTasks(response.data))

  }, [])

  const filteredTasks = useMemo(() => {
    
    const search = searchTerm.toLowerCase().trim()

    return tasks.filter((task) => {

      // For the search bar

      const titleMatch = task.taskTitle?.toLowerCase().trim().includes(search)
      const descriptionMatch = task.taskDescription?.toLowerCase().trim().includes(search)
      const categoryMatch = task.category?.toLowerCase().trim().includes(search)
      const tagsMatch = task.tags?.split(',').some(tag => tag.toLowerCase().trim().includes(search))        

      // For the buttons

      const matchesStatus = statusFilter == 'ALL STATUS' || task.status == statusFilter
      const matchesPriority = priorityFilter == 'ALL PRIORITY' || task.priority == priorityFilter
      const matchesMembers = membersFilter == 'ALL MEMBERS' || task.assigneeTo._id == membersFilter
      const matchesCategory = categoryFilter == 'ALL CATEGORIES' || task.category == categoryFilter

      return (titleMatch || descriptionMatch || categoryMatch || tagsMatch) && matchesStatus && matchesPriority && matchesMembers && matchesCategory

    })

  }, [tasks, searchTerm, statusFilter, priorityFilter, membersFilter, categoryFilter])

  function formatDate(dateString) {

    const [ month, day, year ] = dateString.split('/')

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

    const monthName = months[parseInt(month, 10) - 1]

    return `${monthName} ${day}`

  }

  function checkDueDate(dateString) {

    const [ month, day, year ] = dateString.split('/')

    const taskDate = new Date(`${year}-${month}-${day}`)
    const today = new Date()

    taskDate.setHours(0, 0, 0, 0)
    today.setHours(0, 0, 0, 0)

    return taskDate < today

  }

  function separateTags(tag) {
    
    const tags = tag?.split(',')

    return tags

  }

  return (
    <>
      <Header refreshTasks={refreshTasks} isTeamPopUpOpen={isTeamPopUpOpen} setIsTeamPopUpOpen={setIsTeamPopUpOpen}/>
      <TaskResume />
      <TaskFilter tasks={tasks} searchTerm={searchTerm} setSearchTerm={setSearchTerm} statusFilter={statusFilter} setStatusFilter={setStatusFilter} priorityFilter={priorityFilter} setPriorityFilter={setPriorityFilter} membersFilter={membersFilter} setMembersFilter={setMembersFilter} membersFilterName={membersFilterName} setMembersFilterName={setMembersFilterName} categoryFilter={categoryFilter} setCategoryFilter={setCategoryFilter} />
      <TaskDashboard tasks={filteredTasks} formatDate={formatDate} checkDueDate={checkDueDate} separateTags={separateTags} refreshTasks={refreshTasks} isTeamPopUpOpen={isTeamPopUpOpen} />
    </>
  )

}

export default Dashboard