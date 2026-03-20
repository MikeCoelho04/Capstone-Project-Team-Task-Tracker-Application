import { useState } from 'react'
import './css/LoginRegister.css'
import { useDispatch } from 'react-redux'
import { createUser, loginUser } from '../store/actions/user.actions'

function LoginRegister () {

  const dispatch = useDispatch()

  const [ login, setLogin ] = useState(true)
  const [ register, setRegister ] = useState(false)

  const [ name, setName ] = useState('')
  const [ email, setEmail ] = useState('')
  const [ password, setPassword ] = useState('')
  const [ area, setArea ] = useState('')
  const [ profilePic, setProfilePic ] = useState('')

  function clearFormValues () {

    setName('')
    setEmail('')
    setPassword('')
    setArea('')
    setProfilePic('')

  }

  const [ loginErrors, setLoginErrors ] = useState(false)
  const [ backendLoginErros, setBackendLoginErrors ] = useState('')

  function handleLoginErros () {

    const errors = {}

    setLoginErrors({})

    if(email.length == 0 || password.length == 0) {

      errors.error = 'Email and password are required'

    }

    setLoginErrors(errors)
    return errors

  }

  async function handleLogin (e) {

    e.preventDefault()

    const errors = handleLoginErros()

    console.log(errors)

    if(Object.keys(errors).length > 0) {
      return
    }

    const formData = {}

    formData.email = email
    formData.password = password

    try {

      const res = await dispatch(loginUser(formData))

      if (res.status == 'OK') {
        window.location.href = "/dashboard";
      }

    } catch(error) {

      console.log(error)

      setBackendLoginErrors(error)

    }


  }

  const [ registerErrors, setRegisterErrors ] = useState(false)
  const [ backendRegisterErrors, setBackendRegisterErrors ] = useState('')

  function handleRegisterErrors () {

    const errors = {}

    setRegisterErrors({})

    if(name.length == 0) {

      errors.name = 'Name is required'

    }

    if(email.length == 0) {

      errors.email = 'Email is required'

    } else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

      errors.email = 'A valid email is required'

    }

    if(password.length == 0) {

      errors.password = 'Password is required'

    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d(?=.*[A-Za-z\d]))/.test(password)) {

      errors.password = `Password needs to've 6 charc, one upper/lower case, one number and a special character`

    }

    if(area.length == 0) {

      errors.area = 'Area is required'

    }

    setRegisterErrors(errors)
    return errors

  }

  
  async function handleRegister (e) {
    
    e.preventDefault()

    handleRegisterErrors()

    const errors = handleRegisterErrors()

    if(Object.keys(errors).length > 0) {
      return
    }

    const formData = new FormData()

    formData.append('name', name)
    formData.append('email', email)
    formData.append('password', password)
    formData.append('area', area)

    if(profilePic?.[0]) {
      formData.append('profilePic', profilePic[0])
    }

    try {

      const res = await dispatch(createUser(formData))

      console.log(res.status)

      if (res.status == 'OK') {
        window.location.href = "/dashboard";
      }

    } catch (error) {
      
      console.log(error)

      setBackendRegisterErrors(error)

    }

  }
  
  return(

    <div className="global-container">

      <div>

        <div className="top-part">

          <div className='logo'>

            <div></div>

            <span>Task Management System</span>

          </div>

          <h1>TASKBOARD</h1>

          <span>Sign in to manage your team's tasks.</span>

        </div>

        <div className="bottom-part">

          <div className='type-of-login'>

            <button type='button' className={login ? 'selected-method' : ''} onClick={() => {
              setLogin(true)
              setRegister(false)
              clearFormValues()
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-log-in w-3.5 h-3.5" aria-hidden="true" x-file-name="AuthPage" x-line-number="85" x-column="14" x-component="LogIn" x-id="AuthPage_85_14" x-dynamic="false"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"></path><polyline points="10 17 15 12 10 7"></polyline><line x1="15" x2="3" y1="12" y2="12"></line></svg>
              LOGIN
            </button>

            <button type='button' className={register ? 'selected-method' : ''} onClick={() => {
              setRegister(true)
              setLogin(false)
              clearFormValues()
            }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-plus w-3.5 h-3.5" aria-hidden="true" x-file-name="AuthPage" x-line-number="95" x-column="14" x-component="UserPlus" x-id="AuthPage_95_14" x-dynamic="false"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" x2="19" y1="8" y2="14"></line><line x1="22" x2="16" y1="11" y2="11"></line></svg>
              Sign Up
            </button>

          </div>

          {login && 

            <form className='login-register-form' action="" onSubmit={(e) => {handleLogin(e)}}>

              {(loginErrors.error || backendLoginErros) &&
                <div className='input-error'>
                  {loginErrors.error && `* ${loginErrors.error}`} {loginErrors.error && <br />}
                  {backendLoginErros && `* ${backendLoginErros}`} {backendLoginErros && <br />}
                </div>
              }

              <div>
                <label htmlFor="">EMAIL *</label>
                <input type="text" placeholder='you@example.com' onChange={(e) => {setEmail(e.target.value)}} />
              </div>

              <div>
                <label htmlFor="">PASSWORD *</label>
                <input type="password" name="" id="" placeholder='password' onChange={(e) => {setPassword(e.target.value)}} />
              </div>

              <button type='submit'> 
                SIGN IN 
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right w-4 h-4" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </button>

            </form>

          }

          {register &&
          
            <form className='login-register-form' onSubmit={(e) => {handleRegister(e)}} enctype="multipart/form-data">

              {(registerErrors.name || registerErrors.email || registerErrors.password || registerErrors.area || backendRegisterErrors) &&
                <div className='input-error'>
                  {registerErrors.name && `* ${registerErrors.name}`} {registerErrors.name && <br />}
                  {registerErrors.email && `* ${registerErrors.email}`} {registerErrors.email && <br />}
                  {registerErrors.password && `* ${registerErrors.password}`} {registerErrors.password && <br />}
                  {registerErrors.area && `* ${registerErrors.area}`} {registerErrors.area && <br />}
                  {(backendRegisterErrors == 'This name is already in use. Please choose another one' || backendRegisterErrors == 'This email is already in use. Please choose another one') && `* ${backendRegisterErrors}`} {(backendRegisterErrors == 'This name is already in use. Please choose another one' || backendRegisterErrors == 'This email is already in use. Please choose another one') && <br />}
                </div>
              }

              <div>
                <label htmlFor="">NAME *</label>
                <input type="text" placeholder='Your name' onChange={(e) => {setName(e.target.value)}} />
              </div>

              <div>
                <label htmlFor="">Email *</label>
                <input type="text" placeholder='you@example.com' onChange={(e) => {setEmail(e.target.value)}} />
              </div>

              <div>
                <label htmlFor="">PASSWORD *</label>
                <input type="password" placeholder='password' onChange={(e) => {setPassword(e.target.value)}} />
              </div>

              <div>
                <label htmlFor="">AREA *</label>
                <input type="text" placeholder='Designer' onChange={(e) => {setArea(e.target.value)}} />
              </div>

              <div>
                <label htmlFor="">Profile Pic</label>
                <input type="file" onInput={(e) => {setProfilePic(e.target.files)}} />
              </div>

              <button type='submit'> 
                CREATE ACCOUNT
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-right w-4 h-4" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
              </button>

            </form>  

          }

        </div>

        {login &&
          
          <div className="footer">

            Don't have an account? <span onClick={() => {
              setRegister(true)
              setLogin(false)
              clearFormValues()
            }}>Sign Up</span>

          </div>

        }

        {register &&
        
          <div className="footer">

            Already have an account?<span onClick={() => {
              setLogin(true)
              setRegister(false)
              clearFormValues()
            }}>Sign In</span>

          </div>
        
        }


      </div>

    </div>

  )

}

export default LoginRegister