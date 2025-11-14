import { ClassTime, ClassType } from '../../utils/types';

enum Day {
  Monday = 1,
  Tuesday = 2,
  Wednesday = 3,
  Thursday = 4,
  Friday = 5
}

export default class ClassSession {
  id: string;
  type: ClassType;
  level?: number;
  day: Day;
  time: ClassTime;
  maxSpots: number;

  constructor(data: Partial<ClassSession>) {
      Object.assign(this, data);
  }
}