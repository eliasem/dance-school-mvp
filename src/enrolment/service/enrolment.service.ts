import { getClassScheduleById } from '../../classSchedule/service/classSchedule.service';
import { BadRequestError } from '../../utils/errors';
import DataClient from '../datasource/sqlite-client';
import Enrolment from '../entity/class.entity';

type Parameters = {
  classScheduleId: string,
  email: string,
}

export async function createEnrolmentForSession({classScheduleId, email}: Parameters) {
  const classSchedule = await getClassScheduleById(classScheduleId);

  if (classSchedule === null) {
    throw new BadRequestError().toJSON();
  }
  
  const dataClient = new DataClient();
  const classEnrolments = await dataClient.getEnrolmentsByClassScheduleId(classScheduleId);

  if (classEnrolments.length === classSchedule.maxSpots) {
    throw new BadRequestError('Class is full. No available spots').toJSON();
  } 

  try {
    await dataClient.createEnrolment(classScheduleId, email);
  } catch (error) {
    console.log(error)
    throw new BadRequestError('Enrolment already exists').toJSON();
  }
}

export async function getEnrolmentsByClassScheduleId(id: string) {
  const dataClient = new DataClient();

  const data = await dataClient.getEnrolmentsByClassScheduleId(id);
  
  return data.map((value) => new Enrolment({
    classScheduleId: value.class_schedule_id,
    email: value.email
  }))
}