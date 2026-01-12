import React, { useState } from "react";

const Todo = () => {


    const [userName, setUserName] = useState("");
    const [allUsers, setAllUsers] = useState([]);

  const SubmitHandler = (e) => {
    e.preventDefault();

  

    setAllUsers([...allUsers, userName]);

    setUserName("");
  };

  return (
    <>
      <form
        onSubmit={(e) => {
          SubmitHandler(e);
        }}
      >
        <input
          type="text"
          placeholder="Enter your name"
          required
          value={userName}
          onChange={(e) => {
            setUserName(e.target.value);
          }}
        />
        <button type="submit">Submit</button>
      </form>

      {allUsers.map((elem, idx)=>{
        return <ul key={idx} className="bullet"><li><h4>{elem}</h4></li></ul>
      })}
    </>
  );
};

export default Todo;
