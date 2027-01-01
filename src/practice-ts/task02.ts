interface IUser {
  id: number;
  name: string;
  email: string;
  password: string;
  phone?: string;
}

interface IAdmin extends IUser {
  role: string;
  permissions: string[];
}

const user1: IUser = { id: 1, name: 'Анна', email: 'anna@mail.com', password: 'qwerty1' };
const user2: IUser = { id: 2, name: 'Дана', email: 'dana@mail.com', password: 'qwerty2', phone: '+77001112233' };

const admin1: IAdmin = { id: 3, name: 'Амина', email: 'amina@mail.com', password: 'admin1', role: 'admin', permissions: ['read', 'write'] };
const admin2: IAdmin = { id: 4, name: 'Мария', email: 'maria@mail.com', password: 'admin2', role: 'moderator', permissions: ['read'] };

function printUserInfo(user: IUser | IAdmin): void {
  const { password, ...info } = user;
  console.log(info);
}

printUserInfo(user1);
printUserInfo(user2);
printUserInfo(admin1);
printUserInfo(admin2);

export {};
