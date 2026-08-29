import isValidId from "../util/isValidId.js";
import readDB from "../util/readDB.js";
import writeDB from "../util/writeDB.js";

const deleteTodo = (dbPath, id) => {
  console.log(dbPath, id);

  if (!isValidId(id)) {
    console.log("Invalid id");
    return;
  }

  const data = readDB(dbPath);
  const index = data.findIndex((todo) => todo.id == Number(id));

  if (index === -1) {
    console.log(`Sorry, Todo with id ${id} not found`);
    return;
  }

  const updatedData = data.filter((todo) => todo.id !== Number(id));
  writeDB(dbPath, updatedData);
  console.log(`Todo with id ${id} deleted successfully`);
  console.log(updatedData);
};

export default deleteTodo;
