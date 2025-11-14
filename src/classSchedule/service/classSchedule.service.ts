import DataClient from '../datasource/sqlite-client';
import { getClasses, getClassById } from '../../class/service/class.service';
import ClassSchedule, {ClassScheduleDetails} from '../entity/classSchedule.entity';
import { getEnrolmentsByClassScheduleId } from '../../enrolment/service/enrolment.service';
import { ClassType } from '../../utils/types';

type Options = {
  filter?: ClassType
}

export async function getClassSchedule({filter}: Options) {
  const dataClient = new DataClient();

  const data = await dataClient.listClassSchedule();

  const classes = await getClasses();
  const classesMap = classes.reduce((map, item) => {
    return {...map, [item.id]: item}
  }, {});

  const filterData = filter
  ? data.filter(({class_id}) => classesMap[class_id].type === filter)
  : data

  return filterData.map((value) => new ClassSchedule({
    id: value.id,
    classId: value.class_id,
    classSessionId: value.class_session_id,
    date: value.date,
    maxSpots: value.max_spots,
    type: classesMap[value.class_id].type,
    level: classesMap[value.class_id].level,
  }))
}

export async function getClassScheduleById(id: string) {
  const dataClient = new DataClient();

  const data = await dataClient.getClassScheduleById(id);

  if (!data) {
    return null;
  }

  const enrolments = await getEnrolmentsByClassScheduleId(id);

  const classData = await getClassById(data.class_id);
  
  return new ClassScheduleDetails({
    id: data.id,
    classId: data.class_id,
    classSessionId: data.class_session_id,
    type: classData.type,
    level: classData.level,
    date: data.date,
    maxSpots: data.max_spots,
    remainingSpots: data.max_spots - enrolments.length
  })
}
