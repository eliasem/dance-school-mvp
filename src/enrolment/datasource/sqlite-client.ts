import { open } from 'sqlite';
import { Database } from 'sqlite3';

type Record = {
  class_schedule_id: string;
  email: string;
}

const DB_NAME = 'my_database.db';

const SELECT_SQL = 'SELECT class_schedule_id, email FROM enrolment where class_schedule_id = ?'
const INSERT_SQL = 'INSERT INTO enrolment (class_schedule_id, email) VALUES (?, ?)';

export  default class Datasource {
  private db: Database;

  close() {
    if(!this.db) return;

    this.db.close()
  }

  async getEnrolmentsByClassScheduleId(class_schedule_id): Promise<Record[]>{
    const db = await open({
      filename: DB_NAME,
      driver: Database
    });
    const classData = await db.all(SELECT_SQL, [class_schedule_id]);

    await db.close();

    return classData;
  }

  async createEnrolment(class_schedule_id, email): Promise<void>{
    const db = await open({
      filename: DB_NAME,
      driver: Database
    });
    await db.all(INSERT_SQL, [class_schedule_id, email]);

    await db.close();
  } 
}