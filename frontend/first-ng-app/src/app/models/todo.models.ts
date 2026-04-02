export interface TodoModel {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
  createdAt?: Date;
}
