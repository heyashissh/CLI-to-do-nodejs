import readline from "readline";
import fs from "fs";

const File_Name = "todos.json";

let todos = [];

if (fs.existsSync(File_Name)) {
    const data = fs.readFileSync(File_Name, "utf-8");
    todos = JSON.parse(data);
}

const saveTodos = () => {
    fs.writeFileSync(File_Name, JSON.stringify(todos, null, 2));
};

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const showMenu = () => {
    console.log("\n1: Add a Task");
    console.log("2: View a Task");
    console.log("3: Exit");

    rl.question("Choose an option: ", handleInput);
};

const handleInput = (option) => {

    if (option === "1") {

        rl.question("Enter the Task: ", (Task) => {
            todos.push(Task);
            saveTodos();
            console.log("Task added:", Task);
            showMenu();
        });
    } else if (option === "2") {
        console.log("\nYour todo list");
        if (todos.length === 0) {
            console.log("No tasks found.");
        } else {
            todos.forEach((task, index) => {
                console.log(`${index + 1}. ${task}`);
            });
        }
        showMenu();
    } else if (option === "3") {
        console.log("Good Bye");
        rl.close();

    } else {

        console.log("Invalid option. Please try again");

        showMenu();
    }
};

showMenu();