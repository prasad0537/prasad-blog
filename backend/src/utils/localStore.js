import fs from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

const dataDir = path.join(process.cwd(), "data");

export async function appendLocalRecord(fileName, record) {
  await fs.mkdir(dataDir, { recursive: true });
  const filePath = path.join(dataDir, fileName);

  let records = [];
  try {
    records = JSON.parse(await fs.readFile(filePath, "utf8"));
  } catch {
    records = [];
  }

  const savedRecord = {
    id: randomUUID(),
    ...record,
    createdAt: new Date().toISOString()
  };

  records.push(savedRecord);
  await fs.writeFile(filePath, JSON.stringify(records, null, 2));
  return savedRecord;
}
