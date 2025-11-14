import fs from 'fs';
import path from 'path';
import { open } from 'sqlite';
import sqlite3 from 'sqlite3';

const SQL_DIR = './scripts/migration'; // The directory containing your .sql files
const DB_PATH = './my_database.db';

// Function to execute a single SQL file
async function executeSqlFile(db: sqlite3.Database, filePath: string) {

  const sqlScript = fs.readFileSync(filePath, 'utf8');

  console.log(`Executing: ${path.basename(filePath)}`);

  await db.exec(sqlScript);
  console.log(`Finished: ${path.basename(filePath)}`);
}

// Main function to read directory and execute files
async function runAllSqlFiles() {
  let db;

  try {
    db = await open({
      filename: DB_PATH,
      driver: sqlite3.Database
    });
    console.log('Connected to the SQLite database.');

    // Read directory synchronously for simplicity in this async function structure
    const files = fs.readdirSync(SQL_DIR);
    
    // Filter and sort files to ensure a specific execution order (e.g., alphabetically)
    const sqlFiles = files
      .filter(file => file.endsWith('.sql'))
      .sort((a, b) => a.localeCompare(b)); // Sort by name

    // Execute files sequentially using a for...of loop for async/await compatibility
    for (const file of sqlFiles) {
      const filePath = path.join(SQL_DIR, file);
      await executeSqlFile(db, filePath);
    }

    console.log('All SQL scripts executed successfully.');

  } catch (err) {
    console.error('Error reading directory or executing files:', err);
  } finally {
    db?.close((err) => {
      if (err) {
        return console.error(err.message);
      }
      console.log("Database connection closed.");
    });
  }
}

runAllSqlFiles();