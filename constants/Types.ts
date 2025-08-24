export type Todo = {
    id : number,
    date : Date,
    name : string,
    location: string,
    status : TodoStatus,
    description: string
}


export enum TodoStatus {
  InProgress = 0,
  Completed,
  Cancelled,
}

export type TodoSerialized = Omit<Todo, "date"> & {
  date: string;
};