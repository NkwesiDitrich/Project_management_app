export interface CurrentUserInterface {
  id: string;
  email: string;
  username: string;
  token: string;
}

export interface BoardInterface {
  id: string;
  title: string;
  userId: string;
}

export interface ColumnInterface {
  id: string;
  title: string;
}

export interface TaskInterface {
  id: string;
  title: string;
  description?: string;
  columnId: string;
  boardId: string;
}
