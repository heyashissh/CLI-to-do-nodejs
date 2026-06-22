import { log } from "console";
import readline from "readline"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

const todos = [];

const showMenu = () => {
    console.log("\n1: Add a Task");
    console.log("2: View a Task");
    console.log("3: Exit");
    rl.question("Choose an option: ", handleInput)
    
}

const handleInput = (option) => {
    if(option=== "1"){
        rl.question("Enter the Task:", (Task) => {
            todos.push(Task);
            console.log("Task added: ", Task);
            showMenu()
            
        })
    }    else if(option=== "2"){
        console.log("n\ Your todo list");
        todos.forEach((task, index) =>{
            console.log((`${index+1}. ${task}`));
            
        })
        showMenu()
    } else if (option=== "3"){
        console.log('Good Bye ');
        rl.close();
    }else{
        console.log("Invalid option. please try again");
        showMenu();
        
    }
}
showMenu();