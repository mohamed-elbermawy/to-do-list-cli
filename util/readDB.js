import fs from "fs";

const readDB = (dbPath) => {
  const data = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(data);
};

export default readDB;
