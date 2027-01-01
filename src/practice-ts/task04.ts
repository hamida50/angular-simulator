type Status = 'pending' | 'completed' | 'cancelled';

interface Order {
  id: number;
  amount: number;
  status: Status;
}

const orders: Order[] = [
  { id: 1, amount: 15000, status: 'completed' },
  { id: 2, amount: 8000, status: 'pending' },
  { id: 3, amount: 22000, status: 'completed' },
  { id: 4, amount: 5000, status: 'cancelled' },
];

const revenue: number = orders
  .filter((order) => order.status === 'completed')
  .reduce((sum, order) => sum + order.amount, 0);

const pendingOrders: Order[] = orders.filter((order) => order.status === 'pending');

function changeStatus(list: Order[], id: number, status: Status): Order[] {
  return list.map((order) => (order.id === id ? { ...order, status } : order));
}

const lines: string[] = orders.map(
  (order) => `Заказ №${order.id} — ${order.amount} руб. — ${order.status}`,
);

console.log('Выручка:', revenue);
console.log('Ожидающие заказы:', pendingOrders);
console.log('После изменения:', changeStatus(orders, 2, 'completed'));
console.log(lines);

export {};
