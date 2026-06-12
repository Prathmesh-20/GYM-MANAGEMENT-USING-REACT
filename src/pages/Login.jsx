function Login() {
  return (
    <div className="login-container">
      <div className="login-overlay">
        <div className="login-box">
          <h1>Welcome Back</h1>
          <p>Login to access your fitness journey</p>

          <form className="form">
            <input type="email" placeholder="Enter Email" />
            <input type="password" placeholder="Enter Password" />

            <button type="submit">Login</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;