export interface TodoModel {
  id: string | number;
  title: string;
  completed: boolean;
  userId: number;
  createdAt?: Date;
}
