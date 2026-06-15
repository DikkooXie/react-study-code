function App() {
  return (
    <main>
      <h1>Hello React From CDN</h1>
      <Form />
    </main>
  );
}

function Form() {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");

  function hanleSubmit(event) {
    event.preventDefault(); // 如果不添加，会导致页面重新刷新（submit 事件的默认行为）

    if (username === "" || password === "") {
      alert(`"username" and "password" are required.`);
    }

    console.log("username", username);
    console.log("password", password);

    setUsername();
    setPassword();
  }

  return (
    <div className="form-content">
      <h2>Login Form</h2>
      <form onSubmit={hanleSubmit}>
        <input
          className="input"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <input
          className="input"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

// function Input(props) {
//   return (
//     <input onChange={(e) => setText()} />
//   )
// }

const appEl = document.querySelector("#app");
const root = ReactDOM.createRoot(appEl);

root.render(<App />);
