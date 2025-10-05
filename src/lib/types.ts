export interface Conversion {
  id: string;
  fromCurrency: 'USD' | 'BRL';
  toCurrency: 'USD' | 'BRL';
  amount: number;
  result: string;
  rate: number;
  date: string;
}
