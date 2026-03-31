import { DollarSign, TrendingUp, TrendingDown, ShoppingCart, Package, ArrowUpRight } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/format";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";

const monthlyData = [
  { mes: "Jan", receita: 12400, custo: 7800 },
  { mes: "Fev", receita: 15200, custo: 8900 },
  { mes: "Mar", receita: 18600, custo: 10200 },
  { mes: "Abr", receita: 16800, custo: 9600 },
  { mes: "Mai", receita: 22100, custo: 12100 },
  { mes: "Jun", receita: 24500, custo: 13400 },
];

const profitData = [
  { mes: "Jan", lucro: 4600 },
  { mes: "Fev", lucro: 6300 },
  { mes: "Mar", lucro: 8400 },
  { mes: "Abr", lucro: 7200 },
  { mes: "Mai", lucro: 10000 },
  { mes: "Jun", lucro: 11100 },
];

const topProducts = [
  { name: "Fone Bluetooth TWS", lucro: 3200, vendas: 245 },
  { name: "Capinha iPhone 15", lucro: 2800, vendas: 520 },
  { name: "Carregador Turbo 65W", lucro: 2100, vendas: 180 },
  { name: "Película Galaxy S24", lucro: 1900, vendas: 410 },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold">Dashboard</h2>
        <p className="text-muted-foreground text-sm">Visão geral do seu negócio na Shopee</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Receita Total"
          value={formatCurrency(109600)}
          icon={TrendingUp}
          trend="12.5% vs mês anterior"
          trendUp
          variant="profit"
        />
        <StatCard
          title="Custos Totais"
          value={formatCurrency(62000)}
          icon={TrendingDown}
          trend="8.2% vs mês anterior"
          trendUp={false}
          variant="loss"
        />
        <StatCard
          title="Lucro Líquido"
          value={formatCurrency(47600)}
          icon={DollarSign}
          trend="18.3% vs mês anterior"
          trendUp
          variant="profit"
        />
        <StatCard
          title="Total de Pedidos"
          value="1.355"
          icon={ShoppingCart}
          trend="15% vs mês anterior"
          trendUp
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="font-heading text-base">Receita vs Custo Mensal</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="mes" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Legend />
                <Bar dataKey="receita" name="Receita" fill="hsl(var(--profit))" radius={[4,4,0,0]} />
                <Bar dataKey="custo" name="Custo" fill="hsl(var(--loss))" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="animate-fade-in">
          <CardHeader>
            <CardTitle className="font-heading text-base">Evolução do Lucro</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={profitData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="mes" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} />
                <Tooltip
                  contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }}
                  formatter={(value: number) => formatCurrency(value)}
                />
                <Line type="monotone" dataKey="lucro" name="Lucro" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ fill: "hsl(var(--primary))", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="font-heading text-base flex items-center gap-2">
            <Package className="h-4 w-4" /> Ranking de Lucro por Produto
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {topProducts.map((product, i) => (
              <div key={product.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-heading font-bold text-muted-foreground w-6">#{i + 1}</span>
                  <div>
                    <p className="font-medium text-sm">{product.name}</p>
                    <p className="text-xs text-muted-foreground">{product.vendas} vendas</p>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-profit font-heading font-semibold">
                  {formatCurrency(product.lucro)}
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
