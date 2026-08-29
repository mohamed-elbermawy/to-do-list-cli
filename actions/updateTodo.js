import isValidId from "../util/isValidId.js";
import readDB from "../util/readDB.js";
import writeDB from "../util/writeDB.js";

const updateTodo = (dbPath, id, title, status) => {
  if (!isValidId(id)) {
    console.log("Invalid id");
    return;
  }

  const data = readDB(dbPath);
  const index = data.findIndex((todo) => todo.id === Number(id));

  if (index === -1) {
    console.log(`Sorry, Todo with id ${id} not found`);
    return;
  }

  data[index].title = title || data[index].title;
  data[index].status = status || data[index].status;
  data[index].updatedAt = new Date().toISOString();
  writeDB(dbPath, data);
  console.log(`Todo with id ${id} updated successfully`);
  console.log(data);
};

export default updateTodo;
