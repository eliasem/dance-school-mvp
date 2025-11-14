import { open } from 'sqlite';
import sqlite3 from 'sqlite3';
import { addDays, addWeeks, format, getWeek, getYear, startOfWeek } from 'date-fns';

const DB_PATH = './my_database.db';
const INSERT_SQL = 'INSERT OR IGNORE INTO class_schedule (id, class_session_id, date) VALUES (?, ?, ?)';

async function run() {
  let db;

  try {
    db = await open({
      filename: DB_PATH,
      driver: sqlite3.Database
    });
    console.log('Connected to the SQLite database.');
    const classData = await db.all('SELECT id, class_id, day, time, max_spots FROM class_session');
    populateWeek(db, classData, 0);
    populateWeek(db, classData, 1);
    populateWeek(db, classData, 2);
    populateWeek(db, classData, 3);

    console.log('Generated class sessions for the next 4 weeks');

  } finally {
    db?.close((err) => {
      if (err) {
        return console.error(err.message);
      }
      console.log("Database connection closed.");
    });
  }
}

async function populateWeek(db, sessions, weekOffset: number){
  const date = addWeeks(new Date(), weekOffset);
  const weekNumber = getWeek(date) ;
  const year = getYear(date)
  const startOfThisWeek = startOfWeek(date, { weekStartsOn: 0 });

  const schdule = sessions.map((session) => ({
    id: `${year}-${weekNumber}-${session.day}-${session.id}`,
    classSessionId: session.id,
    date: format(addDays(startOfThisWeek, session.day), 'yyyy-MM-dd')
  }))

  for(const s in schdule) {
    await db.run(INSERT_SQL, [schdule[s].id, schdule[s].classSessionId, schdule[s].date])
  }
}

run()