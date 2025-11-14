import BaseError, { NotFoundError, InternalServerError} from '../../utils/errors';
import { getClassScheduleById } from '../service/classSchedule.service';

export async function handler(event){
  const classScheduleId = event.pathParameters.classScheduleId;

  try {
    const data = await getClassScheduleById(classScheduleId);
    if (data) {
      return {
        body: data
      }
    }
    return new NotFoundError('Could not fetch class schedule').toJSON();
  } catch (error) {
    console.log(error);
    if (error instanceof BaseError) {
      return error.toJSON();
    }
    return new InternalServerError('Could not retrieve class schedule').toJSON();
  }
}