import React from "react";

function App() {

  const [getTodo, hnadleTodo]  = React.useState({
      todo: "" 
    }
  );

  // to save tasks 
   const [array, setArray] = React.useState([]);

  // when you  write 
  function handleChanges(event){
    const {name, value} = event.target;
    hnadleTodo(prevValue => {
      // ES6
      return{
        ...prevValue,
        [name]: value
      }
    });
    console.log(name, value);
  }

  // when you click 
  function handleTheAdding(){
    setArray((prevArray )=>{
      return [...prevArray, getTodo.todo]
    });
    
      hnadleTodo({ todo: "" });
      console.log("from te array", array);

  }


   return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <div className="form">
        <input onChange={handleChanges} name="todo" type="text" value={getTodo.todo} />
        <button onClick={handleTheAdding}>
          <span>Add</span>
        </button>
      </div>
      <div>
        <ul>
          {
            array.map((value, index) => {
              return (
                <>
                <li key={index} >{value}</li>
                </>
              )
            })
          }
        </ul>
      </div>
    </div>
  );
}

export default App;
