import './css/TaskFilter.css'
import { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { fetchUsers } from '../store/actions/user.actions'

function TaskFilter ({ tasks, searchTerm, setSearchTerm, statusFilter, setStatusFilter, priorityFilter, setPriorityFilter, membersFilter, setMembersFilter, membersFilterName, setMembersFilterName, categoryFilter, setCategoryFilter }) {

  const [ isStatusFilterOpen, setIsStatusFilterOpen ] = useState(false)
  const [ isPriorityFilterOpen, setIsPriorityFilterOpen ] = useState(false)
  const [ isMembersFilterOpen, setIsMembersFilterOpen ] = useState(false)
  const [ isCategoryFilterOpen, setIsCategoryFilterOpen ] = useState(false)

  const [ users, setUsers ] = useState([])
  const dispatch = useDispatch()

  useEffect(() => {

    dispatch(fetchUsers())
      .then(response => setUsers(response.data))

  }, [])

  const categories = [...new Set(tasks.map((task) => task.category).filter(Boolean))]

  let displayClearButton = false

  if(searchTerm.trim().length != 0 || statusFilter != 'ALL STATUS' || priorityFilter != 'ALL PRIORITY' || membersFilter != 'ALL MEMBERS' || categoryFilter != 'ALL CATEGORIES') {
    displayClearButton = true
  } else {
    displayClearButton = false
  }

  return (

    <div id="task-filter">

      <div className='filter search-bar'>

        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666660]" aria-hidden="true"><path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle></svg>

        <input value={searchTerm} type="text" placeholder='Search tasks, tags...' onChange={(e) => setSearchTerm(e.target.value)} />

      </div>

      <div className='filter-container'>

        <button className='filter' onClick={() => setIsStatusFilterOpen(true)}>
        
          {statusFilter}
        
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 opacity-50" aria-hidden="true" x-file-name="select" x-line-number="22" x-column="4" x-component="Icon" x-id="select_22_4" x-dynamic="false" x-excluded="true"><path d="m6 9 6 6 6-6"></path></svg>
        </button>

        {isStatusFilterOpen &&
          <div className='status-select-overlay' onClick={() => {setIsStatusFilterOpen(false)}} />
        }

        {isStatusFilterOpen &&
          <div id="status-select">

            <div value="ALL STATUS" className={`status-first-choice ${statusFilter === 'ALL STATUS' ? 'checked' : ''} `} onClick={(e) => {
              setStatusFilter('ALL STATUS')
              setIsStatusFilterOpen(false)
              }}>
                
              <span>ALL STATUS</span>
              <svg className='first-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>

            <div value="TO DO" className={`status-first-choice ${statusFilter === 'TO DO' ? 'checked' : ''} `} onClick={(e) => {
              setStatusFilter('TO DO')
              setIsStatusFilterOpen(false)
              }}>
                
              <span>TO DO</span>
              <svg className='first-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>

            <div value="IN PROGRESS" className={`status-second-choice ${statusFilter === 'IN PROGRESS' ? 'checked' : ''} `} onClick={(e) => {
              setStatusFilter('IN PROGRESS')
              setIsStatusFilterOpen(false)
            }}>

              <span>IN PROGRESS</span>
              <svg className='second-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>
            
            <div value="DONE" className={`status-third-choice ${statusFilter === 'DONE' ? 'checked' : ''} `} onClick={(e) => {
              setStatusFilter('DONE')
              setIsStatusFilterOpen(false)  
            }}>

              <span>DONE</span>
              <svg className='third-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>

          </div>
        }

      </div>
      
      <div className="filter-container">

        <button className='filter' onClick={() => setIsPriorityFilterOpen(true)}>
        
          {priorityFilter}
        
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 opacity-50" aria-hidden="true" x-file-name="select" x-line-number="22" x-column="4" x-component="Icon" x-id="select_22_4" x-dynamic="false" x-excluded="true"><path d="m6 9 6 6 6-6"></path></svg>
        </button>

        {isPriorityFilterOpen &&
          <div className='status-select-overlay' onClick={() => {setIsPriorityFilterOpen(false)}} />
        }

        {isPriorityFilterOpen &&
          <div id="status-select">

            <div value="ALL PRIORITY" className={`status-first-choice ${priorityFilter === 'ALL PRIORITY' ? 'checked' : ''} `} onClick={(e) => {
              setPriorityFilter('ALL PRIORITY')
              setIsPriorityFilterOpen(false)
              }}>
                
              <span>ALL PRIORITY</span>
              <svg className='first-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>

            <div value="LOW" className={`status-first-choice ${priorityFilter === 'LOW' ? 'checked' : ''} `} onClick={(e) => {
              setPriorityFilter('LOW')
              setIsPriorityFilterOpen(false)
              }}>
                
              <span>LOW</span>
              <svg className='first-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>

            <div value="MEDIUM" className={`status-second-choice ${priorityFilter === 'MEDIUM' ? 'checked' : ''} `} onClick={(e) => {
              setPriorityFilter('MEDIUM')
              setIsPriorityFilterOpen(false)
            }}>

              <span>MEDIUM</span>
              <svg className='second-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>
            
            <div value="HIGH" className={`status-third-choice ${priorityFilter === 'HIGH' ? 'checked' : ''} `} onClick={(e) => {
              setPriorityFilter('HIGH')
              setIsPriorityFilterOpen(false)  
            }}>

              <span>HIGH</span>
              <svg className='third-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>

            <div value="URGENT" className={`status-third-choice ${priorityFilter === 'URGENT' ? 'checked' : ''} `} onClick={(e) => {
              setPriorityFilter('URGENT')
              setIsPriorityFilterOpen(false)  
            }}>

              <span>URGENT</span>
              <svg className='third-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>

          </div>
        }

      </div>
      
      <div className="filter-container">

        <button className='filter' onClick={() => setIsMembersFilterOpen(true)}>
        
          {membersFilterName}
        
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 opacity-50" aria-hidden="true" x-file-name="select" x-line-number="22" x-column="4" x-component="Icon" x-id="select_22_4" x-dynamic="false" x-excluded="true"><path d="m6 9 6 6 6-6"></path></svg>
        </button>

        {isMembersFilterOpen &&
          <div className='status-select-overlay' onClick={() => {setIsMembersFilterOpen(false)}} />
        }

        {isMembersFilterOpen &&
          <div id="status-select">

            <div value='ALL MEMBERS' className={`status-first-choice ${membersFilterName === 'ALL MEMBERS' ? 'checked' : ''} `} onClick={(e) => {
              setMembersFilter('ALL MEMBERS')
              setMembersFilterName('ALL MEMBERS')
              setIsMembersFilterOpen(false)
              }}>
                
              <span>ALL MEMBERS</span>
              <svg className='first-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>

            {users.map((user) => (

              <div key={user._id} value={user.name} className={`status-first-choice ${membersFilterName === user.name ? 'checked' : ''} `} onClick={(e) => {
                setMembersFilter(user._id)
                setMembersFilterName(user.name)
                setIsMembersFilterOpen(false)
                }}>
                  
                <span>{user.name}</span>
                <svg className='first-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
              </div>

            ))}

          </div>
        }

      </div>
      
      <div className="filter-container">

        <button className='filter' onClick={() => setIsCategoryFilterOpen(true)}>
        
          {categoryFilter}
        
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-down h-4 w-4 opacity-50" aria-hidden="true" x-file-name="select" x-line-number="22" x-column="4" x-component="Icon" x-id="select_22_4" x-dynamic="false" x-excluded="true"><path d="m6 9 6 6 6-6"></path></svg>
        </button>

        {isCategoryFilterOpen &&
          <div className='status-select-overlay' onClick={() => {setIsCategoryFilterOpen(false)}} />
        }

        {isCategoryFilterOpen &&
          <div id="status-select">

            <div value='ALL CATEGORIES' className={`status-first-choice ${categoryFilter === 'ALL CATEGORIES' ? 'checked' : ''} `} onClick={(e) => {
              setCategoryFilter('ALL CATEGORIES')
              setIsCategoryFilterOpen(false)
              }}>
                
              <span>ALL CATEGORIES</span>
              <svg className='first-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
            </div>

            {categories.map((category) => (

              <div key={category} value={category} className={`status-first-choice ${categoryFilter === category ? 'checked' : ''} `} onClick={(e) => {
                setCategoryFilter(category)
                setIsCategoryFilterOpen(false)
                }}>
                  
                <span>{category}</span>
                <svg className='first-choice-check-mark check-mark' xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check h-4 w-4" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>
              </div>

            ))}

          </div>
        }

      </div>
      
      {displayClearButton &&
        <button className='filter clear-filter-button' onClick={() => {
        setSearchTerm('')
        setStatusFilter('ALL STATUS')
        setPriorityFilter('ALL PRIORITY')
        setMembersFilter('ALL MEMBERS')
        setMembersFilterName('ALL MEMBERS')
        setCategoryFilter('ALL CATEGORIES')
      }}>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-x w-3 h-3" aria-hidden="true"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></svg>  
        CLEAR
        </button>
      }

    </div>

  )

}

export default TaskFilter