import fs from "fs";

const writeDB = (dbPath, data) => {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), "utf-8");
};

export default writeDB;
