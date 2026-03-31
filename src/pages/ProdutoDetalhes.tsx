import { useParams, useNavigate } from "react-router-dom";
import { useMemo } from "react";
import { ArrowLeft, Package, Star, TrendingUp, TrendingDown, DollarSign, ShoppingCart, Megaphone, CheckCircle2, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { StatCard } from "@/components/StatCard";
import { formatCurrency, formatPercent, formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

// Mock data — same structure used across other pages
const allProducts = [
  { id: "1", name: "Fone Bluetooth TWS", sku: "FBT-001", category: "Eletrônicos", status: "ativo" as const, cost: 25.9 },
  { id: "2", name: "Capinha iPhone 15", sku: "CIP-002", category: "Acessórios", status: "ativo" as const, cost: 8.5 },
  { id: "3", name: "Carregador Turbo 65W", sku: "CT6-003", category: "Eletrônicos", status: "ativo" as const, cost: 32.0 },
  { id: "4", name: "Película Galaxy S24", sku: "PGS-004", category: "Acessórios", status: "inativo" as const, cost: 3.2 },
];

const allSuppliers = [
  { id: "s1", productId: "1", name: "Fornecedor China A", unitCost: 18.5, minQty: 50, freightCost: 3.5, notes: "Entrega 15-20 dias" },
  { id: "s2", productId: "1", name: "Fornecedor Nacional B", unitCost: 28.0, minQty: 10, freightCost: 5.0, notes: "Entrega 3-5 dias" },
  { id: "s3", productId: "1", name: "Fornecedor China C", unitCost: 15.9, minQty: 100, freightCost: 4.0, notes: "Melhor preço, lote mínimo alto" },
  { id: "s4", productId: "2", name: "Fornecedor SP", unitCost: 4.5, minQty: 30, freightCost: 2.0, notes: "" },
  { id: "s5", productId: "2", name: "Fornecedor Shenzhen", unitCost: 2.8, minQty: 100, freightCost: 3.5, notes: "" },
  { id: "s6", productId: "3", name: "Fornecedor MG", unitCost: 30.0, minQty: 20, freightCost: 4.0, notes: "" },
  { id: "s7", productId: "4", name: "Fornecedor RJ", unitCost: 1.5, minQty: 200, freightCost: 2.0, notes: "" },
];

const allSales = [
  { id: "v1", productId: "1", date: "2025-01-15", qty: 12, price: 59.9 },
  { id: "v2", productId: "1", date: "2025-02-10", qty: 18, price: 59.9 },
  { id: "v3", productId: "1", date: "2025-03-05", qty: 25, price: 64.9 },
  { id: "v4", productId: "1", date: "2025-03-20", qty: 30, price: 64.9 },
  { id: "v5", productId: "1", date: "2025-04-02", qty: 22, price: 59.9 },
  { id: "v6", productId: "1", date: "2025-05-14", qty: 35, price: 64.9 },
  { id: "v7", productId: "2", date: "2025-02-08", qty: 40, price: 24.9 },
  { id: "v8", productId: "2", date: "2025-03-12", qty: 55, price: 24.9 },
  { id: "v9", productId: "2", date: "2025-04-18", qty: 60, price: 27.9 },
  { id: "v10", productId: "3", date: "2025-03-01", qty: 10, price: 89.9 },
  { id: "v11", productId: "3", date: "2025-04-10", qty: 8, price: 89.9 },
  { id: "v12", productId: "4", date: "2025-02-20", qty: 80, price: 9.9 },
];

const allAds = [
  { id: "a1", productId: "1", date: "2025-03-25", spend: 50, clicks: 120, orders: 8 },
  { id: "a2", productId: "1", date: "2025-03-26", spend: 75, clicks: 180, orders: 12 },
  { id: "a3", productId: "1", date: "2025-04-01", spend: 60, clicks: 150, orders: 10 },
  { id: "a4", productId: "2", date: "2025-03-25", spend: 30, clicks: 95, orders: 6 },
  { id: "a5", productId: "3", date: "2025-03-27", spend: 40, clicks: 60, orders: 3 },
];

const COMMISSION = 0.14;
const TRANSACTION_FEE = 0.02;
const TAX_RATE = COMMISSION + TRANSACTION_FEE;

export default function ProdutoDetalhes() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const product = allProducts.find(p => p.id === id);
  const suppliers = allSuppliers.filter(s => s.productId === id);
  const sales = allSales.filter(s => s.productId === id);
  const ads = allAds.filter(a => a.productId === id);

  const bestSupplier = useMemo(() => {
    if (suppliers.length === 0) return null;
    return suppliers.reduce((best, s) =>
      (s.unitCost + s.freightCost) < (best.unitCost + best.freightCost) ? s : best
    );
  }, [suppliers]);

  const financials = useMemo(() => {
    const totalUnits = sales.reduce((s, v) => s + v.qty, 0);
    const totalRevenue = sales.reduce((s, v) => s + v.qty * v.price, 0);
    const bestCost = bestSupplier ? bestSupplier.unitCost + bestSupplier.freightCost : product?.cost || 0;
    const totalProductCost = totalUnits * bestCost;
    const totalTaxes = totalRevenue * TAX_RATE;
    const totalAdsSpend = ads.reduce((s, a) => s + a.spend, 0);
    const totalAdOrders = ads.reduce((s, a) => s + a.orders, 0);
    const netProfit = totalRevenue - totalProductCost - totalTaxes - totalAdsSpend;
    const margin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0;
    const costPerOrder = totalAdOrders > 0 ? totalAdsSpend / totalAdOrders : 0;

    return { totalUnits, totalRevenue, totalProductCost, totalTaxes, totalAdsSpend, netProfit, margin, bestCost, costPerOrder, totalAdOrders };
  }, [sales, ads, bestSupplier, product]);

  // Calculator
  const calculator = useMemo(() => {
    const cost = financials.bestCost;
    const totalCost = cost + 5 + 2; // freight subsidy + packaging
    const breakEvenPrice = totalCost / (1 - TAX_RATE);
    const recommendedPrice = (totalCost + 6) / (1 - TAX_RATE);
    const profit = recommendedPrice - totalCost - recommendedPrice * TAX_RATE;
    const margin = (profit / recommendedPrice) * 100;
    return { totalCost, breakEvenPrice, recommendedPrice, profit, margin };
  }, [financials.bestCost]);

  // Monthly sales chart data
  const monthlyData = useMemo(() => {
    const months: Record<string, { receita: number; custo: number; lucro: number }> = {};
    sales.forEach(s => {
      const month = s.date.substring(0, 7);
      if (!months[month]) months[month] = { receita: 0, custo: 0, lucro: 0 };
      const revenue = s.qty * s.price;
      const cost = s.qty * financials.bestCost;
      const taxes = revenue * TAX_RATE;
      months[month].receita += revenue;
      months[month].custo += cost + taxes;
      months[month].lucro += revenue - cost - taxes;
    });
    return Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, data]) => {
        const [y, m] = month.split("-");
        const monthNames = ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"];
        return { mes: `${monthNames[parseInt(m) - 1]}/${y.slice(2)}`, ...data };
      });
  }, [sales, financials.bestCost]);

  // Expense breakdown for pie chart
  const pieData = useMemo(() => [
    { name: "Custo Produto", value: financials.totalProductCost, color: "hsl(var(--loss))" },
    { name: "Taxas Shopee", value: financials.totalTaxes, color: "hsl(var(--warning))" },
    { name: "Anúncios", value: financials.totalAdsSpend, color: "hsl(var(--primary))" },
    { name: "Lucro", value: Math.max(financials.netProfit, 0), color: "hsl(var(--profit))" },
  ], [financials]);

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <Package className="h-16 w-16 text-muted-foreground" />
        <p className="text-lg text-muted-foreground">Produto não encontrado</p>
        <Button onClick={() => navigate("/produtos")}>Voltar para Produtos</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/produtos")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-heading font-bold">{product.name}</h2>
            <Badge variant={product.status === "ativo" ? "default" : "secondary"}>{product.status}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">SKU: {product.sku} • {product.category}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total de Pedidos" value={financials.totalUnits.toString()} icon={ShoppingCart} />
        <StatCard title="Receita Total" value={formatCurrency(financials.totalRevenue)} icon={TrendingUp} variant="profit" />
        <StatCard title="Custos + Taxas" value={formatCurrency(financials.totalProductCost + financials.totalTaxes + financials.totalAdsSpend)} icon={TrendingDown} variant="loss" />
        <StatCard title="Lucro Líquido" value={formatCurrency(financials.netProfit)} icon={DollarSign} variant={financials.netProfit >= 0 ? "profit" : "loss"} />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base">Receita vs Custo Mensal</CardTitle></CardHeader>
          <CardContent>
            {monthlyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="mes" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `R$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} formatter={(v: number) => formatCurrency(v)} />
                  <Legend />
                  <Bar dataKey="receita" name="Receita" fill="hsl(var(--profit))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="custo" name="Custo" fill="hsl(var(--loss))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center py-12 text-muted-foreground">Sem dados de vendas.</p>
            )}
          </CardContent>
        </Card>

        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base">Evolução do Lucro</CardTitle></CardHeader>
          <CardContent>
            {monthlyData.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="mes" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `R$${(v / 1000).toFixed(1)}k`} />
                  <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} formatter={(v: number) => formatCurrency(v)} />
                  <Line type="monotone" dataKey="lucro" name="Lucro" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ fill: "hsl(var(--primary))", r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center py-12 text-muted-foreground">Sem dados de vendas.</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Suppliers + Calculator */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Suppliers */}
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="font-heading text-base flex items-center gap-2">
              <Star className="h-4 w-4" /> Fornecedores
            </CardTitle>
          </CardHeader>
          <CardContent>
            {suppliers.length === 0 ? (
              <p className="text-center py-8 text-muted-foreground">Nenhum fornecedor cadastrado.</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fornecedor</TableHead>
                    <TableHead className="text-right">Unit.</TableHead>
                    <TableHead className="text-right">Frete</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {suppliers.map(s => {
                    const isBest = bestSupplier?.id === s.id;
                    const total = s.unitCost + s.freightCost;
                    return (
                      <TableRow key={s.id} className={cn(isBest && "bg-profit/5")}>
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-2">
                            {isBest && <Star className="h-3.5 w-3.5 text-warning fill-warning" />}
                            {s.name}
                            {isBest && <Badge className="bg-profit text-[10px] h-5">Melhor</Badge>}
                          </div>
                        </TableCell>
                        <TableCell className="text-right">{formatCurrency(s.unitCost)}</TableCell>
                        <TableCell className="text-right">{formatCurrency(s.freightCost)}</TableCell>
                        <TableCell className={cn("text-right font-semibold", isBest && "text-profit")}>{formatCurrency(total)}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        {/* Calculator Summary */}
        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> Calculadora de Preço</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Melhor custo (produto + frete)</span>
              <span className="font-semibold">{formatCurrency(financials.bestCost)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Custo total por unidade</span>
              <span className="font-semibold">{formatCurrency(calculator.totalCost)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Taxas Shopee</span>
              <span className="font-semibold">{formatPercent(TAX_RATE * 100)}</span>
            </div>
            <div className="border-t pt-3 flex justify-between text-sm">
              <span className="flex items-center gap-1.5"><AlertTriangle className="h-3.5 w-3.5 text-warning" /> Preço mínimo</span>
              <span className="font-heading font-semibold">{formatCurrency(calculator.breakEvenPrice)}</span>
            </div>
            <div className="border-t pt-3 p-4 rounded-lg bg-profit/5 border border-profit/20">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 className="h-4 w-4 text-profit" />
                <span className="font-heading font-semibold text-profit text-sm">Preço Recomendado</span>
              </div>
              <p className="text-2xl font-heading font-bold text-profit">{formatCurrency(calculator.recommendedPrice)}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Lucro de {formatCurrency(calculator.profit)} ({formatPercent(calculator.margin)} margem)
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Expense Breakdown + Ads ROI */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base">Composição dos Gastos</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3} dataKey="value">
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} formatter={(v: number) => formatCurrency(v)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base flex items-center gap-2"><Megaphone className="h-4 w-4" /> ROI dos Anúncios</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground">Total Investido</p>
                <p className="text-lg font-heading font-bold text-loss">{formatCurrency(financials.totalAdsSpend)}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground">Pedidos via Ads</p>
                <p className="text-lg font-heading font-bold">{financials.totalAdOrders}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground">Custo por Pedido</p>
                <p className={cn("text-lg font-heading font-bold", financials.costPerOrder > 10 ? "text-loss" : "text-profit")}>{formatCurrency(financials.costPerOrder)}</p>
              </div>
              <div className="p-3 rounded-lg bg-muted/50">
                <p className="text-xs text-muted-foreground">ROI</p>
                <p className={cn("text-lg font-heading font-bold", financials.totalAdsSpend > 0 && financials.netProfit > 0 ? "text-profit" : "text-loss")}>
                  {financials.totalAdsSpend > 0 ? formatPercent((financials.netProfit / financials.totalAdsSpend) * 100) : "—"}
                </p>
              </div>
            </div>
            {ads.length > 0 && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Data</TableHead>
                    <TableHead className="text-right">Gasto</TableHead>
                    <TableHead className="text-right">Cliques</TableHead>
                    <TableHead className="text-right">Pedidos</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ads.map(a => (
                    <TableRow key={a.id}>
                      <TableCell>{formatDate(a.date)}</TableCell>
                      <TableCell className="text-right text-loss">{formatCurrency(a.spend)}</TableCell>
                      <TableCell className="text-right">{a.clicks}</TableCell>
                      <TableCell className="text-right">{a.orders}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Sales History */}
      <Card className="animate-fade-in">
        <CardHeader><CardTitle className="font-heading text-base">Histórico de Vendas</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data</TableHead>
                <TableHead className="text-right">Qtd</TableHead>
                <TableHead className="text-right">Preço Unit.</TableHead>
                <TableHead className="text-right">Receita</TableHead>
                <TableHead className="text-right">Custo</TableHead>
                <TableHead className="text-right">Taxas</TableHead>
                <TableHead className="text-right">Lucro</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sales.length === 0 ? (
                <TableRow><TableCell colSpan={7} className="text-center py-8 text-muted-foreground">Nenhuma venda registrada.</TableCell></TableRow>
              ) : (
                sales.map(sale => {
                  const revenue = sale.qty * sale.price;
                  const cost = sale.qty * financials.bestCost;
                  const taxes = revenue * TAX_RATE;
                  const profit = revenue - cost - taxes;
                  return (
                    <TableRow key={sale.id}>
                      <TableCell>{formatDate(sale.date)}</TableCell>
                      <TableCell className="text-right">{sale.qty}</TableCell>
                      <TableCell className="text-right">{formatCurrency(sale.price)}</TableCell>
                      <TableCell className="text-right text-profit">{formatCurrency(revenue)}</TableCell>
                      <TableCell className="text-right text-loss">{formatCurrency(cost)}</TableCell>
                      <TableCell className="text-right text-loss">{formatCurrency(taxes)}</TableCell>
                      <TableCell className={cn("text-right font-semibold", profit >= 0 ? "text-profit" : "text-loss")}>{formatCurrency(profit)}</TableCell>
                    </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Financial Summary */}
      <Card className="animate-fade-in border-primary/20">
        <CardHeader><CardTitle className="font-heading text-base">Resumo Financeiro</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <SummaryItem label="Receita" value={formatCurrency(financials.totalRevenue)} variant="profit" />
            <SummaryItem label="Custo Produto" value={formatCurrency(financials.totalProductCost)} variant="loss" />
            <SummaryItem label="Taxas Shopee" value={formatCurrency(financials.totalTaxes)} variant="loss" />
            <SummaryItem label="Anúncios" value={formatCurrency(financials.totalAdsSpend)} variant="loss" />
            <SummaryItem label="Lucro Líquido" value={formatCurrency(financials.netProfit)} variant={financials.netProfit >= 0 ? "profit" : "loss"} />
            <SummaryItem label="Margem" value={formatPercent(financials.margin)} variant={financials.margin >= 0 ? "profit" : "loss"} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function SummaryItem({ label, value, variant }: { label: string; value: string; variant?: "profit" | "loss" }) {
  return (
    <div className="text-center p-3 rounded-lg bg-muted/50">
      <p className="text-xs text-muted-foreground mb-1">{label}</p>
      <p className={cn("text-sm font-heading font-bold", variant === "profit" && "text-profit", variant === "loss" && "text-loss")}>{value}</p>
    </div>
  );
}
