import "./styles.css";
import { useState } from "react";
import type LoginFormInput from "./contracts/LoginFormInput";

export default function App() {
  const initalForm: LoginFormInput = { username: "", password: "" };

  const [formData, setFormData] = useState(initalForm);

  function handleInputChange(input, value) {
    setFormData({ ...formData, [input]: value });
    console.log(formData);
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("submitted");
    console.log(e.currentTarget);
  };

  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <pre>{JSON.stringify(formData)}</pre>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username: </label>
        <input
          type="input"
          maxLength="20"
          placeholder="Enter username"
          onChange={(e) => handleInputChange("username", e.target.value)}
        />
        <label htmlFor="password">Password: </label>
        <input
          type="password"
          maxLength="20"
          placeholder="Enter password"
          onChange={(e) => handleInputChange("password", e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
