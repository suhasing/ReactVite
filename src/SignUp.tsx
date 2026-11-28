import "./Signup.css"
const SignUp = () => {
    return (
        <div className="signup-container">
            <h1>Sign Up</h1>
            <form className="signup-card">
                <label className="signup-label" htmlFor="username">Username</label>
                <input className="signup-input" type="text" id="username" name="username" required />
                <label className="signup-label" htmlFor="email">Email</label>
                <input className="signup-input" type="email" id="email" name="email" required />
                <label className="signup-label" htmlFor="password">Password</label> 
                <input className="signup-input" type="password" id="password" name="password" required />
                <button className="signup-button" type="submit">Sign Up</button>
            </form>
        </div>
    )
}
export default SignUp