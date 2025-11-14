import BaseError, { InternalServerError, NotFoundError, UnprocessableEntityError } from '../../utils/errors';
import { ClassType } from '../../utils/types';
import { getClassSchedule } from '../service/classSchedule.service';

const VALID_TYPES = ['salsa', 'bachata', 'reggaeton']

export async function handler(event){
  const filterValue = event.queryStringParameters?.filter ?? '';

  if(filterValue && !VALID_TYPES.includes(filterValue)) {
    return new UnprocessableEntityError().toJSON();
  }

  try {
    const data = await getClassSchedule({filter: filterValue as ClassType });
    if (data) {
      return {
        body: data
      }
    }
    return new NotFoundError('Could not fetch class sessions').toJSON();
  } catch (error) {
    if (error instanceof BaseError) {
      return error.toJSON();
    }
    return new InternalServerError('Could not retrieve class sessions').toJSON();
  }
}