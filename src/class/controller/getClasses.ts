import BaseError, { InternalServerError, NotFoundError, UnprocessableEntityError } from '../../utils/errors';
import { ClassType } from '../../utils/types';
import { getClasses } from '../service/class.service';

const VALID_TYPES = ['salsa', 'bachata', 'reggaeton']

export async function handler(event){
  const filterValue = event.queryStringParameters?.filter ?? '';

  if(filterValue && !VALID_TYPES.includes(filterValue)) {
    return new UnprocessableEntityError().toJSON();
  }

  try {
    const data = await getClasses({filter: filterValue as ClassType });
    if (data) {
      return {
        body: data
      }
    }
    return new NotFoundError('Could not fetch classes').toJSON();
  } catch (error) {
    console.log(error);
    if (error instanceof BaseError) {
      return error.toJSON();
    }
    return new InternalServerError('Could not retrieve classes').toJSON();
  }
}