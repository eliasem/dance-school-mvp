import { open } from 'sqlite';
import { Database } from 'sqlite3';
import { ClassTime, ClassType } from '../../utils/types';

type Record = {
  id: string;
  class_id: string;
  class_session_id: string;
  type: ClassType;
  level?: number;
  date: string;
  time: ClassTime;
  max_spots: number;
}

const DB_NAME = 'my_database.db';
const LIST_SQL = 'SELECT s.id, sess.class_id, s.class_session_id, s.date, sess.time, sess.max_spots FROM class_schedule s JOIN class_session sess on s.class_session_id = sess.id';

export  default class Datasource {
  private db: Database;

  close() {
    if(!this.db) return;

    this.db.close()
  }

  async listClassSchedule(): Promise<Record[]>{
    const db = await open({
      filename: DB_NAME,
      driver: Database
    });
    const classData = await db.all(LIST_SQL);

    await db.close();

    return classData;
  }

  async getClassScheduleById(id): Promise<Record>{
    const db = await open({
      filename: DB_NAME,
      driver: Database
    });
    const classData = await db.all(`${LIST_SQL} WHERE s.id = ?`, [id]);

    await db.close();

    return classData[0];
  }
}