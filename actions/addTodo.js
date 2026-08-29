import readDB from "../util/readDB.js";
import writeDB from "../util/writeDB.js";

const addTodo = (dbPath, title) => {
  const data = readDB(dbPath);
  const newEntry = {
    id: Date.now(),
    title,
    status: "to-do",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  data.push(newEntry);
  writeDB(dbPath, data);
  console.log("Todo added successfully", data);
};

export default addTodo;
