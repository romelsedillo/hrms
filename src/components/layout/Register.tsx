function Register(): React.JSX.Element {
  return (
    <div className="versions">
      <form>
        <h1 className="text-blue-500">Register Component</h1>
        <input type="text" placeholder="Username" className="input" />
        <input type="password" placeholder="Password" className="input" />
        <button type="submit" className="btn">
          Register
        </button>
      </form>
    </div>
  )
}

export default Register
