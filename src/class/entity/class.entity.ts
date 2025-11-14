import { ClassType } from '../../utils/types';

export default class Class {
  id: string;
  type: ClassType;
  level?: number;

  constructor(data: Partial<Class>) {
      Object.assign(this, data);
  }
}