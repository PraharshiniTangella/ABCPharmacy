export interface Medicine {
  id: string;
  fullName: string;
  expiryDate: string;
  quantity: number;
  price: number;
  brand: string;

  isExpiringSoon: boolean;
  isLowStock: boolean;
}