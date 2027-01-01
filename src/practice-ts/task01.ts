type OrderStatus = 'pending' | 'processing' | 'completed' | 'cancelled';

const messages: Record<OrderStatus, string> = {
  pending: 'Заказ ожидает обработки',
  processing: 'Заказ обрабатывается',
  completed: 'Заказ выполнен',
  cancelled: 'Заказ отменён',
};

function getOrderMessage(status: OrderStatus): string {
  return messages[status];
}

console.log(getOrderMessage('pending'));
console.log(getOrderMessage('processing'));
console.log(getOrderMessage('completed'));
console.log(getOrderMessage('cancelled'));
