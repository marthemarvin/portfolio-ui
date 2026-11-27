// One user with their orders, from the backend's N+1 practice endpoints.
export interface UserWithOrders {
  id: number;
  firstName: string;
  lastName: string;
  orders: Order[];
}

export interface Order {
  id: number;
  userId: number;
  product: string;
  amount: number;
  createdAt: string;
  updatedAt: string;
}
