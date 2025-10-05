"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Conversion } from "@/lib/types";
import { Trash2 } from "lucide-react";

interface ConversionHistoryProps {
  history: Conversion[];
  onClearHistory: () => void;
}

export default function ConversionHistory({ history, onClearHistory }: ConversionHistoryProps) {
  if (history.length === 0) {
    return null;
  }
  
  return (
    <Card className="shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Conversion History</CardTitle>
          <CardDescription>Your last {history.length > 10 ? 10 : history.length} conversions.</CardDescription>
        </div>
        <Button variant="ghost" size="icon" onClick={onClearHistory} aria-label="Clear history">
          <Trash2 className="h-4 w-4 text-muted-foreground hover:text-destructive" />
        </Button>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[200px] w-full">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>From</TableHead>
                <TableHead>To</TableHead>
                <TableHead className="text-right">Rate (USD/BRL)</TableHead>
                <TableHead className="text-right">Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {history.map((conv) => (
                <TableRow key={conv.id} className="transition-opacity hover:opacity-80">
                  <TableCell className="font-medium">{conv.amount.toFixed(2)} {conv.fromCurrency}</TableCell>
                  <TableCell className="font-medium">{conv.result} {conv.toCurrency}</TableCell>
                  <TableCell className="text-right text-muted-foreground">{conv.rate.toFixed(4)}</TableCell>
                  <TableCell className="text-right text-muted-foreground text-xs">{conv.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
