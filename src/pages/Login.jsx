function Login() {
  return (
    <div className="page">
      <h1>Member Login</h1>

      <form className="form">
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />

        <button>Login</button>
      </form>
    </div>
  );
}

export default Login;