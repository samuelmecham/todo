let todoArray = [];
const text = document.getElementById("text");
const addTaskButton = document.getElementById("add-task-btn");
const saveTaskButton = document.getElementById("save-todo-btn");
const listBox = document.getElementById("listBox");
const saveInd = document.getElementById("saveIndex");

// Challenge: Try and using your addTaskButton with a "keydown" eventlistener
// and create a way to use the enter key to submit a new list item.

addTaskButton.addEventListener('keydown', function(event) {
    if(event.key ==="Enter")
        console.log("finaly works")
    //it works? you have to press the add task butten to selectit from how you told me to do it and then it will just be empty so kinde of pointlis 
    //however the problum is not sumething that i can just change becuse it spessifyse using add task button and it just triggers the on click event fore some reason
    
});


addTaskButton.addEventListener("click", (e) => {
  e.preventDefault(); // This prevents the page from reloading.  done
  // start by setting a variable named todo to equal localstorage.getitem("todo")   done
  // Add code below this line   done
  let todo = localStorage.getItem("todo")

  // check if todo is null, if it is set todoArray = []   done
  // else set todoArray to JSON.parse() your variable passed into the parse method.   done
  if (todo == null){
    todoArray = []
  }
  else{
    todoArray = JSON.parse(todo)
  }

  // check if text.value is empty, alert that the input is empty and return   done
  if (text.value == ""){
    alert("input is empty")
  }

  // now that you've parsed the value, push the text.value to the todoArray.   done
  todoArray.push(text.value)

  // set the text.value to an empty string.   done
  text.value = ""
  // get the localstorage method and use the setItem and pass in todo   done
  // and pass in JSON.stringify(todoArray).   done
  // lastly call display todo method   done
  localStorage.setItem("todo",JSON.stringify(todoArray))
    
  displayTodo()
  
});

// Add code below this comment to do the following:
// 1. when the page loads, call displayTodo() method   done

window.onload = function(){
    displayTodo()
}
// This method is already in place for you.   done
function displayTodo() {
  let todo = localStorage.getItem("todo"); 
  if (todo === null) {
    todoArray = [];
  } else {
    todoArray = JSON.parse(todo);
  }
  let htmlCode = "";
  todoArray.forEach((list, ind) => {
    htmlCode += `<div class='flex mb-4 items-center'>
          <p class='w-full text-white font-bold'>${list}</p>
          <button onclick='edit(${ind})' class='flex-no-shrink p-2 ml-4 mr-2 rounded text-white text-grey bg-green-600'>Edit</button>
          <button onclick='deleteTodo(${ind})' class='flex-no-shrink p-2 ml-2 rounded text-white bg-red-500'>Delete</button>
       </div>`;
  });
  listBox.innerHTML = htmlCode;
}

function deleteTodo(ind) {
  // call the todo and let it equal localstorage.getitem("todo")    done
  // assign the todoArray equal to JSON.parse(todo)    done
  // use the todoArray and use the splice method on the ind and pass in 1 as well.    done i think
  // set the todo in local storage and use the JSON.stringify(todoArray)    done
  // call the display todo method    done
  let todo = localStorage.getItem("todo")

  todoArray = JSON.parse(todo)
  todoArray.splice(ind, 1 )
  localStorage.todo = JSON.stringify(todoArray)
  displayTodo()
}

function edit(ind) {
  // set the saveInd.value equal to the ind    done
  // call the todo and let it equal localstorage.getitem("todo")    done
  // assign the todoArray equal to JSON.parse(todo)    done
  // assign the text.value to the array and get the index [ind].    done
  // set the addTaskButton display to none    done
  // set the saveTaskButton display to block    done
  saveInd.value = ind 
  let todo = localStorage.getItem("todo")
  todoArray = JSON.parse(todo)
  text.value = todoArray[ind]
  addTaskButton.style.display = "none"
  saveTaskButton.style.display = "block"
}


saveTaskButton.addEventListener("click", () => {
  // this is the challenge for this project
  // in this part you will need to add the following:
  // 1. call the todo and let it equal localstorage.getitem("todo")
  const todo = localStorage.getItem("todo");

  // 2. assign the todoArray equal to JSON.parse(todo)
  todoArray = JSON.parse(todo);

  // then finish out the rest of the following instructions:
  // 1. let id be the same as your saveInd.value

  const id = Number(saveInd.value);
  const newText = text.value.trim();

  if (!newText) {
    alert("text box is empty");
    return;
  }
  if (Number.isNaN(id) || id < 0 || id >= todoArray.length) {
    alert("Invalid item selected for edit.");
    return;
  }

  todoArray[id] = newText;

  // 2. switch the add and save displays to block and none respectively.
  saveTaskButton.style.display = "none";
  addTaskButton.style.display = "inline-block";

  // 3. set text value to empty
  text.value = "";

  // 4. and use the localstorage method setItem, pass in todo and stringify the array.
  localStorage.setItem("todo", JSON.stringify(todoArray));

  // 5. display todo method called.
  displayTodo();
});
