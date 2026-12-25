'use client';

import { timeOf } from '@/content/course';
import { LAB_IDS, labHref, LABS, taskKey, type LabId } from '@/content/labs';
import { useProgress } from '@/lib/use-progress';
import { Link, useDict } from './lang';

/** Every lab, at the time of the lesson it belongs to. */
export function LabRows({ titles }: { titles: Record<LabId, string> }) {
  const { course } = useDict();
  const { labs } = useProgress();
  return (
    <div className="rows">
      {LAB_IDS.map((id) => {
        const { lesson, tasks } = LABS[id];
        const done = tasks.filter((_, i) => labs.includes(taskKey(id, i))).length;
        return (
          <Link key={id} className="row" href={labHref(id)}>
            <time>{timeOf(lesson)}</time>
            <span>{titles[id]}</span>
            <i>{course.labDone(done, tasks.length)}</i>
          </Link>
        );
      })}
    </div>
  );
}
