import { Command } from "commander";
import addTodo from "./actions/addTodo.js";
import deleteTodo from "./actions/deleteTodo.js";
import listTodos from "./actions/listTodos.js";
import updateTodo from "./actions/updateTodo.js";

const program = new Command();
const dbPath = "./db.json";

program
  .name("to-do list cli")
  .description("CLI to make CRAD operations For To-Do list")
  .version("1.0.0");

program
  .command("add")
  .description("Add a new to-do item")
  .option("-t , --title <string>", "indicates the title of entry")
  .action((str) => {
    addTodo(dbPath, str.title);
  });

program
  .command("list")
  .description("list all to-do item")
  .option(
    "-s, --status [string]",
    "list with one of the values ['to-do',  'in progress' ,'done']",
  )
  .action((str) => {
    listTodos(dbPath, str.status);
  });

program
  .command("edit")
  .description("edit a to-do item")
  .option("-t , --title [string]", "editing title of the entry")
  .option(
    "-s , --status [string]",
    "editing status of the entry with one of this values ['to-do','in progress','done']",
  )
  .option("-i , --id <number>", "id of the entry to update")
  .action((str) => {
    if (!str.title && !str.status) {
      console.log(
        "Please provide at least one of the following options: (-t/--title, -s/--status)",
      );
      return;
    }
    updateTodo(dbPath, str.id, str.title, str.status);
  });

program
  .command("delete")
  .description("delete a to-do item")
  .argument("<number>", "id of the entry to delete")
  .action((id) => {
    deleteTodo(dbPath, id);
  });

program.parse();
