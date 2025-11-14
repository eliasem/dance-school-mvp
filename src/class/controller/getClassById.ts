import BaseError, { InternalServerError, NotFoundError } from '../../utils/errors';
import { getClassById } from '../service/class.service';

export async function handler(event){
  const classId = event.pathParameters.classId;

  try {
    const data = await getClassById(classId);
    if (data) {
      return {
        body: data
      }
    }
    return new NotFoundError('Could not fetch class').toJSON();
  } catch (error) {
    console.log(error);
    if (error instanceof BaseError) {
      return error.toJSON();
    }
    return new InternalServerError('Could not retrieve class').toJSON();
  }
}