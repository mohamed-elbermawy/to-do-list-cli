import readDB from "../util/readDB.js";

const listTodos = (dbPath, status) => {
  const data = readDB(dbPath);
  if (status) {
    const filteredData = data.filter((todo) => todo.status === status);
    console.log("Filtered Todos", filteredData);
    return;
  }
  console.log("All Todos", data);
};

export default listTodos;
