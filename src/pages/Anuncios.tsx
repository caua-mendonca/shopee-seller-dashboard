import { useState } from "react";
import { Plus, Megaphone } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatCard } from "@/components/StatCard";
import { formatCurrency, formatDate } from "@/lib/format";
import { useToast } from "@/hooks/use-toast";
import { DollarSign, MousePointerClick, ShoppingCart } from "lucide-react";

interface Ad {
  id: string;
  productId: string;
  date: string;
  spend: number;
  clicks: number;
  orders: number;
}

const products = [
  { id: "1", name: "Fone Bluetooth TWS" },
  { id: "2", name: "Capinha iPhone 15" },
  { id: "3", name: "Carregador Turbo 65W" },
];

const initialAds: Ad[] = [
  { id: "a1", productId: "1", date: "2025-03-25", spend: 50, clicks: 120, orders: 8 },
  { id: "a2", productId: "1", date: "2025-03-26", spend: 75, clicks: 180, orders: 12 },
  { id: "a3", productId: "2", date: "2025-03-25", spend: 30, clicks: 95, orders: 6 },
  { id: "a4", productId: "3", date: "2025-03-27", spend: 40, clicks: 60, orders: 3 },
];

export default function Anuncios() {
  const [ads, setAds] = useState<Ad[]>(initialAds);
  const [selectedProduct, setSelectedProduct] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ productId: "1", date: new Date().toISOString().split("T")[0], spend: 0, clicks: 0, orders: 0 });
  const { toast } = useToast();

  const filtered = selectedProduct === "all" ? ads : ads.filter(a => a.productId === selectedProduct);

  const totalSpend = filtered.reduce((s, a) => s + a.spend, 0);
  const totalClicks = filtered.reduce((s, a) => s + a.clicks, 0);
  const totalOrders = filtered.reduce((s, a) => s + a.orders, 0);
  const costPerOrder = totalOrders > 0 ? totalSpend / totalOrders : 0;

  const addAd = () => {
    if (form.spend <= 0) { toast({ title: "Erro", description: "Valor investido é obrigatório.", variant: "destructive" }); return; }
    setAds(prev => [...prev, { ...form, id: Date.now().toString() }]);
    setShowForm(false);
    toast({ title: "Registro de anúncio adicionado!" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold">Shopee Ads</h2>
          <p className="text-sm text-muted-foreground">Controle seus investimentos em anúncios</p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedProduct} onValueChange={setSelectedProduct}>
            <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os Produtos</SelectItem>
              {products.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button onClick={() => setShowForm(!showForm)}><Plus className="mr-2 h-4 w-4" /> Registrar</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Investido" value={formatCurrency(totalSpend)} icon={DollarSign} variant="loss" />
        <StatCard title="Total de Cliques" value={totalClicks.toString()} icon={MousePointerClick} />
        <StatCard title="Pedidos Gerados" value={totalOrders.toString()} icon={ShoppingCart} />
        <StatCard title="Custo por Pedido" value={formatCurrency(costPerOrder)} icon={Megaphone} variant={costPerOrder > 10 ? "loss" : "profit"} />
      </div>

      {showForm && (
        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base">Registrar Investimento</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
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
                <Label>Valor (R$)</Label>
                <Input type="number" value={form.spend} onChange={e => setForm(f => ({ ...f, spend: Number(e.target.value) }))} />
              </div>
              <div className="space-y-2">
                <Label>Cliques</Label>
                <Input type="number" value={form.clicks} onChange={e => setForm(f => ({ ...f, clicks: Number(e.target.value) }))} />
              </div>
              <div className="space-y-2">
                <Label>Pedidos</Label>
                <Input type="number" value={form.orders} onChange={e => setForm(f => ({ ...f, orders: Number(e.target.value) }))} />
              </div>
            </div>
            <Button className="mt-4" onClick={addAd}>Salvar</Button>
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
                <TableHead className="text-right">Investido</TableHead>
                <TableHead className="text-right">Cliques</TableHead>
                <TableHead className="text-right">Pedidos</TableHead>
                <TableHead className="text-right">Custo/Pedido</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map(ad => (
                <TableRow key={ad.id}>
                  <TableCell>{formatDate(ad.date)}</TableCell>
                  <TableCell className="font-medium">{products.find(p => p.id === ad.productId)?.name}</TableCell>
                  <TableCell className="text-right text-loss">{formatCurrency(ad.spend)}</TableCell>
                  <TableCell className="text-right">{ad.clicks}</TableCell>
                  <TableCell className="text-right">{ad.orders}</TableCell>
                  <TableCell className="text-right font-semibold">{ad.orders > 0 ? formatCurrency(ad.spend / ad.orders) : "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
