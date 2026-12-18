export interface CourseType {
  id: number;
  title: string;
  start_date: Date | string;
  end_date: Date | string;
  duration: number;
  fees: number;
  batch_count: number;
  eligible_streams: string[];
}