import { useState } from "react";
import Child from "./Child";
import Display from "./Display";

function Parent() {
  const [message, setMessage] = useState("Hello React!");

  console.log("Current State:", message);

  return (
    <div className="card">
      <h2>Parent Component</h2>

      <Child
        message={message}
        updateMessage={setMessage}
      />

      <Display message={message} />
    </div>
  );
}

export default Parent;