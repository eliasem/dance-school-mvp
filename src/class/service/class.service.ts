import { ClassType } from '../../utils/types';
import DataClient from '../datasource/sqlite-client';
import Class from '../entity/class.entity';

type Options = {
  filter?: ClassType
}

export async function getClasses({filter}: Options = {}) {
  const dataClient = new DataClient();

  let data;
  if(filter) {
    data = await dataClient.filterByType(filter);
  } else {
    data = await dataClient.listClass();
  }

  return data.map((value) => new Class({
    id: value.id,
    type: value.type,
    level: value.level,
  }))
}

export async function getClassById(id: string) {
  const dataClient = new DataClient();

  const data = await dataClient.getClassById(id);
  
  return new Class({
    id: data.id,
    type: data.type,
    level: data.level,
  })
}