import { useState } from "react";
import { Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatCard } from "@/components/StatCard";
import { formatCurrency, formatDate } from "@/lib/format";
import { useToast } from "@/hooks/use-toast";
import { DollarSign, TrendingUp, TrendingDown, Package } from "lucide-react";

interface Sale {
  id: string;
  productId: string;
  date: string;
  qty: number;
  price: number;
}

const products = [
  { id: "1", name: "Fone Bluetooth TWS", cost: 19.9 },
  { id: "2", name: "Capinha iPhone 15", cost: 6.3 },
  { id: "3", name: "Carregador Turbo 65W", cost: 32.0 },
];

const initialSales: Sale[] = [
  { id: "v1", productId: "1", date: "2025-03-25", qty: 5, price: 59.9 },
  { id: "v2", productId: "1", date: "2025-03-26", qty: 8, price: 59.9 },
  { id: "v3", productId: "2", date: "2025-03-25", qty: 15, price: 24.9 },
  { id: "v4", productId: "3", date: "2025-03-27", qty: 3, price: 89.9 },
];

export default function Vendas() {
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [selectedProduct, setSelectedProduct] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ productId: "1", date: new Date().toISOString().split("T")[0], qty: 1, price: 0 });
  const { toast } = useToast();

  const filtered = selectedProduct === "all" ? sales : sales.filter(s => s.productId === selectedProduct);

  const totalUnits = filtered.reduce((s, v) => s + v.qty, 0);
  const totalRevenue = filtered.reduce((s, v) => s + v.qty * v.price, 0);
  const totalCost = filtered.reduce((s, v) => {
    const p = products.find(p => p.id === v.productId);
    return s + v.qty * (p?.cost || 0);
  }, 0);
  const totalProfit = totalRevenue - totalCost;

  const addSale = () => {
    if (form.qty <= 0 || form.price <= 0) { toast({ title: "Erro", description: "Preencha todos os campos.", variant: "destructive" }); return; }
    setSales(prev => [...prev, { ...form, id: Date.now().toString() }]);
    setShowForm(false);
    toast({ title: "Venda registrada!" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold">Vendas</h2>
          <p className="text-sm text-muted-foreground">Registre e acompanhe suas vendas</p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedProduct} onValueChange={setSelectedProduct}>
            <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os Produtos</SelectItem>
              {products.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button onClick={() => setShowForm(!showForm)}><Plus className="mr-2 h-4 w-4" /> Nova Venda</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Unidades Vendidas" value={totalUnits.toString()} icon={Package} />
        <StatCard title="Receita Total" value={formatCurrency(totalRevenue)} icon={TrendingUp} variant="profit" />
        <StatCard title="Custo Total" value={formatCurrency(totalCost)} icon={TrendingDown} variant="loss" />
        <StatCard title="Lucro Líquido" value={formatCurrency(totalProfit)} icon={DollarSign} variant={totalProfit >= 0 ? "profit" : "loss"} />
      </div>

      {showForm && (
        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base">Registrar Venda</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Produto</Label>
                <Select value={form.productId} onValueChange={v => setForm(f => ({ ...f, productId: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{products.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Data</Label>
                <Input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
              </div>
              <div className="space-y-2">
                <Label>Quantidade</Label>
                <Input type="number" value={form.qty} onChange={e => setForm(f => ({ ...f, qty: Number(e.target.value) }))} min={1} />
              </div>
              <div className="space-y-2">
                <Label>Preço Venda (R$)</Label>
                <Input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: Number(e.target.value) }))} />
              </div>
            </div>
            <Button className="mt-4" onClick={addSale}>Salvar Venda</Button>
          </CardContent>
        </Card>
      )}

      <Card className="animate-fade-in">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead className="text-right">Qtd</TableHead>
                <TableHead className="text-right">Preço Unit.</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(sale => (
                <TableRow key={sale.id}>
                  <TableCell>{formatDate(sale.date)}</TableCell>
                  <TableCell className="font-medium">{products.find(p => p.id === sale.productId)?.name}</TableCell>
                  <TableCell className="text-right">{sale.qty}</TableCell>
                  <TableCell className="text-right">{formatCurrency(sale.price)}</TableCell>
                  <TableCell className="text-right font-semibold">{formatCurrency(sale.qty * sale.price)}</TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow><TableCell colSpan={5} className="text-center py-8 text-muted-foreground">Nenhuma venda registrada.</TableCell></TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
