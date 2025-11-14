export default class Enrolment {
  classScheduleId: string;
  email: string;

  constructor(data: Partial<Enrolment>) {
      Object.assign(this, data);
  }
}