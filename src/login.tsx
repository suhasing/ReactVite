import { useState, type FormEvent } from "react"
import { useNavigate } from "react-router-dom"
import "./login.css"

const Login = () => {
    const [ isLoggInError, setIsLoggInError ] = useState(false)
    const navigate = useNavigate();
    const [loginForm, setLoginForm] = useState({
        username: '',
        password: ''
    })
    const loginSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (loginForm.username === 'admin' && loginForm.password === 'admin') {
            navigate('/dashboard')
            setIsLoggInError(false)
        } else{
         setIsLoggInError(true)
        }
    }

    return (
        <main className="login-page">
            <form className="login-card" onSubmit={loginSubmit}>
                <div className="login-mark" aria-hidden="true">A</div>
                <p className="login-eyebrow">WELCOME BACK</p>
                <h1 className="login-title">Sign in to your account</h1>
                <p className="login-subtitle">Enter your details to continue.</p>

                <label className="login-label" htmlFor="username">Username</label>
                <input
                    className="login-input"
                    type="text"
                    onChange={(event) => setLoginForm({ ...loginForm, username: event.target.value })}
                    name="username"
                    id="username"
                    autoComplete="username"
                    required
                />

                <label className="login-label" htmlFor="password">Password</label>
                <input
                    className="login-input"
                    type="password"
                    onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })}
                    name="password"
                    id="password"
                    autoComplete="current-password"
                    required
                />

                <button className="login-button" type="submit">Sign in</button>
                <div className="login-error" style={{ display: isLoggInError ? 'block' : 'none' }}>Invalid username or password</div>
                
                <div className="login-footer">
                    <p className="login-subtitle">Don't have an account? <a href="/signup">Sign up</a></p>
                </div>
            </form>
        </main>
    )
}

export default Login