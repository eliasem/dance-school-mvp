import { ClassType, ClassTime } from '../../utils/types';

export default class ClassSchedule {
  id: string;
  classId: string;
  classSessionId: string;
  type: ClassType;
  level?: number;
  date: string;
  time: ClassTime;
  maxSpots: number;

  constructor(data: Partial<ClassSchedule>) {
    Object.assign(this, data);
  }
}

export class ClassScheduleDetails extends ClassSchedule {
  remainingSpots: number;

  constructor(data: Partial<ClassScheduleDetails>) {
    super(data)
    Object.assign(this, data);
  }
}