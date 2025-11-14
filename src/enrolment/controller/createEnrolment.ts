import BaseError, { BadRequestError, InternalServerError } from '../../utils/errors';
import { createEnrolmentForSession } from '../service/enrolment.service';

export async function handler(event){
  const classScheduleId = event.pathParameters.classScheduleId;

  try {
    const body = JSON.parse(event.body)

    if (!body.email) {
      return new BadRequestError('Email must be supplied').toJSON();
    }

    await createEnrolmentForSession({classScheduleId, email: body.email});

    return {
      statusCode: 204
    }
  } catch (error) {
    console.log(error);
    if (error instanceof BaseError) {
      return error.toJSON();
    }
    return new InternalServerError('Could not create enrolment').toJSON();
  }
}