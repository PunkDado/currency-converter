"use client";

import { useState, useEffect, useTransition, useCallback } from 'react';
import { ArrowRightLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getExchangeRate } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { Conversion } from '@/lib/types';
import ConversionHistory from './ConversionHistory';
import { UsaFlagIcon } from './icons/UsaFlagIcon';
import { BrazilFlagIcon } from './icons/BrazilFlagIcon';

type Currency = 'USD' | 'BRL';

const currencyInfo = {
  USD: { name: 'US Dollar', symbol: '$', icon: UsaFlagIcon },
  BRL: { name: 'Brazilian Real', symbol: 'R$', icon: BrazilFlagIcon },
};

export default function CurrencyConverter() {
  const [amount, setAmount] = useState('100');
  const [fromCurrency, setFromCurrency] = useState<Currency>('USD');
  const [toCurrency, setToCurrency] = useState<Currency>('BRL');
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [convertedAmount, setConvertedAmount] = useState('');
  const [history, setHistory] = useState<Conversion[]>([]);
  const [isFetchingRate, startFetchingRate] = useTransition();
  const [isClient, setIsClient] = useState(false);

  const { toast } = useToast();

  const fetchRate = useCallback(() => {
    startFetchingRate(async () => {
      const { data, error } = await getExchangeRate();
      if (error || !data) {
        toast({ variant: 'destructive', title: 'Error', description: error || 'Could not fetch exchange rate.' });
        setExchangeRate(5.25); // Fallback rate
        return;
      }
      setExchangeRate(data.rate);
    });
  }, [toast]);

  useEffect(() => {
    setIsClient(true);
    fetchRate();
    const interval = setInterval(fetchRate, 60000);

    if (typeof window !== 'undefined') {
      try {
        const storedHistory = localStorage.getItem('conversionHistory');
        if (storedHistory) setHistory(JSON.parse(storedHistory));
      } catch (error) {
        console.error("Failed to parse history from localStorage", error);
      }
    }

    return () => clearInterval(interval);
  }, [fetchRate]);

  useEffect(() => {
    if (exchangeRate === null) return;
    
    const numericAmount = parseFloat(amount);
    if (isNaN(numericAmount)) {
      setConvertedAmount('');
      return;
    }

    let result;
    if (fromCurrency === toCurrency) {
      result = numericAmount;
    } else if (fromCurrency === 'USD') { // USD to BRL
      result = numericAmount * exchangeRate;
    } else { // BRL to USD
      result = numericAmount / exchangeRate;
    }
    setConvertedAmount(result.toFixed(2));
  }, [amount, fromCurrency, toCurrency, exchangeRate]);

  useEffect(() => {
    if (isClient) {
      localStorage.setItem('conversionHistory', JSON.stringify(history));
    }
  }, [history, isClient]);

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (/^\d*\.?\d*$/.test(value)) {
      setAmount(value);
    }
  };

  const handleSaveToHistory = () => {
    const numericAmount = parseFloat(amount);
    if (!exchangeRate || isNaN(numericAmount) || numericAmount <= 0) return;

    const newConversion: Conversion = {
      id: new Date().toISOString() + Math.random(),
      fromCurrency,
      toCurrency,
      amount: numericAmount,
      result: convertedAmount,
      rate: exchangeRate,
      date: new Date().toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' }),
    };

    if (history.length === 0 || history[0].amount !== newConversion.amount || history[0].fromCurrency !== newConversion.fromCurrency) {
      setHistory(prev => [newConversion, ...prev].slice(0, 10));
    }
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setAmount(convertedAmount);
  };
  
  const handleClearHistory = () => setHistory([]);

  const FromIcon = currencyInfo[fromCurrency].icon;
  const ToIcon = currencyInfo[toCurrency].icon;

  return (
    <div className="space-y-8">
      <Card className="overflow-hidden shadow-lg border-primary/20">
        <CardHeader className="bg-primary text-primary-foreground p-6">
          <CardTitle className="text-2xl font-bold">Currency Converter BR</CardTitle>
          <CardDescription className="text-primary-foreground/80">
            Real-time conversion between US Dollars and Brazilian Reais.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="grid sm:grid-cols-[1fr_auto_1fr] items-center gap-4">
            <div className="space-y-2">
              <Label htmlFor="from-amount" className="font-medium">Amount</Label>
              <div className="relative">
                <Input
                  id="from-amount"
                  type="text"
                  value={amount}
                  onChange={handleAmountChange}
                  onBlur={handleSaveToHistory}
                  className="w-full text-2xl font-bold h-14 pl-12 pr-4 bg-transparent"
                  placeholder="0.00"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                  {currencyInfo[fromCurrency].symbol}
                </div>
              </div>
               <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FromIcon className="w-5 h-5 rounded-full" />
                  <span>{currencyInfo[fromCurrency].name}</span>
               </div>
            </div>

            <div className="text-center">
              <Button
                variant="outline"
                size="icon"
                onClick={handleSwap}
                className="mt-6 rounded-full border-2 bg-background hover:bg-accent hover:text-accent-foreground transition-transform duration-300 ease-in-out hover:rotate-180"
                aria-label="Swap currencies"
              >
                <ArrowRightLeft className="h-5 w-5" />
              </Button>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="to-amount" className="font-medium">Converted Amount</Label>
              <div className="relative">
                 <Input
                  id="to-amount"
                  type="text"
                  value={convertedAmount}
                  readOnly
                  className="w-full text-2xl font-bold h-14 pl-12 pr-4 bg-secondary/50 border-0"
                  placeholder="0.00"
                />
                 <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">
                  {currencyInfo[toCurrency].symbol}
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ToIcon className="w-5 h-5 rounded-full" />
                  <span>{currencyInfo[toCurrency].name}</span>
               </div>
            </div>
          </div>
        </CardContent>
        <CardFooter className="bg-muted/50 p-4 flex items-center justify-center text-sm font-medium text-muted-foreground transition-colors duration-300">
          {isFetchingRate && exchangeRate === null ? (
            <div className="flex items-center"><Loader2 className="h-4 w-4 animate-spin mr-2" /> <span>Fetching latest rate...</span></div>
          ) : exchangeRate !== null ? (
            <p>
              Current Rate: 1 USD ≈ {exchangeRate.toFixed(4)} BRL
            </p>
          ) : (
            <p>Could not load exchange rate.</p>
          )}
        </CardFooter>
      </Card>

      {isClient && <ConversionHistory history={history} onClearHistory={handleClearHistory} />}
    </div>
  );
}
