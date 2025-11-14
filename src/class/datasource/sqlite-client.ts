import { open } from 'sqlite';
import { Database } from 'sqlite3';
import { ClassType } from '../../utils/types';

type Record = {
  id: string;
  type: ClassType;
  level?: number;
}

const DB_NAME = 'my_database.db';

export  default class Datasource {
  private db: Database;

  close() {
    if(!this.db) return;

    this.db.close()
  }

  async listClass(): Promise<Record[]>{
    const db = await open({
      filename: DB_NAME,
      driver: Database
    });
    const classData = await db.all('SELECT id, type, level FROM class');

    await db.close();

    return classData;
  }

  async getClassById(id): Promise<Record>{
    const db = await open({
      filename: DB_NAME,
      driver: Database
    });
    const classData = await db.all('SELECT id, type, level FROM class where id = ?', [id]);

    await db.close();

    return classData[0];
  }

  async filterByType(type: ClassType) {
    const db = await open({
      filename: DB_NAME,
      driver: Database
    });
    const classData = await db.all('SELECT id, type, level FROM class where type = ?', [type]);

    await db.close();

    return classData;
  } 
}