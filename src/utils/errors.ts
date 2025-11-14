export default class BaseError extends Error {
  public statusCode: number;

  constructor(message: string, statusCode = 500){
    super(message);
    this.name = 'Base Error';
    this.statusCode = statusCode
  }

  toJSON(){
    const { statusCode, message } = this;
    return {
      statusCode,
      body: JSON.stringify({ 
        error : message
      })
    }
  }
}

export class UnprocessableEntityError extends BaseError {
  constructor(message = 'Unprocessable Entity') {
    super(message, 422)
    this.name = 'Unprocessable Entity Error';
  }
}

export class BadRequestError extends BaseError {
  constructor(message = 'Bad Request') {
    super(message, 400)
    this.name = 'Bad Request Error';
  }
}

export class NotFoundError extends BaseError {
  constructor(message = 'Not Found') {
    super(message, 404)
    this.name = 'Not Found Error';
  }
}

export class InternalServerError extends BaseError {
  constructor(message = 'Internal Server') {
    super(message, 500)
    this.name = 'Internal Server Error';
  }
}