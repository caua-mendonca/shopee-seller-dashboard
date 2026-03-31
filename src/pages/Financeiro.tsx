import { DollarSign, TrendingUp, TrendingDown, ShoppingCart, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatCurrency, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";

const productFinancials = [
  { name: "Fone Bluetooth TWS", receita: 7787, custo: 2587, taxas: 1245, ads: 125, lucro: 3830 },
  { name: "Capinha iPhone 15", receita: 3735, custo: 945, taxas: 597, ads: 30, lucro: 2163 },
  { name: "Carregador Turbo 65W", receita: 2697, custo: 960, taxas: 431, ads: 40, lucro: 1266 },
];

const totals = productFinancials.reduce(
  (acc, p) => ({
    receita: acc.receita + p.receita,
    custo: acc.custo + p.custo,
    taxas: acc.taxas + p.taxas,
    ads: acc.ads + p.ads,
    lucro: acc.lucro + p.lucro,
  }),
  { receita: 0, custo: 0, taxas: 0, ads: 0, lucro: 0 }
);

const pieData = [
  { name: "Custo Produto", value: totals.custo, color: "hsl(var(--loss))" },
  { name: "Taxas Shopee", value: totals.taxas, color: "hsl(var(--warning))" },
  { name: "Anúncios", value: totals.ads, color: "hsl(var(--primary))" },
  { name: "Lucro", value: totals.lucro, color: "hsl(var(--profit))" },
];

export default function Financeiro() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold">Relatório Financeiro</h2>
        <p className="text-sm text-muted-foreground">Visão detalhada de receitas, custos e lucros</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Receita Total" value={formatCurrency(totals.receita)} icon={TrendingUp} variant="profit" />
        <StatCard title="Custos + Taxas" value={formatCurrency(totals.custo + totals.taxas)} icon={TrendingDown} variant="loss" />
        <StatCard title="Investimento Ads" value={formatCurrency(totals.ads)} icon={DollarSign} variant="loss" />
        <StatCard title="Lucro Líquido" value={formatCurrency(totals.lucro)} icon={DollarSign} variant="profit" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base">Lucro por Produto</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productFinancials} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} tickFormatter={(v) => `R$${v}`} />
                <YAxis type="category" dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} width={130} />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} formatter={(v: number) => formatCurrency(v)} />
                <Bar dataKey="lucro" name="Lucro" fill="hsl(var(--profit))" radius={[0,4,4,0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base">Composição dos Gastos</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
                  {pieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} formatter={(v: number) => formatCurrency(v)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="animate-fade-in">
        <CardHeader><CardTitle className="font-heading text-base">Detalhamento por Produto</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead className="text-right">Receita</TableHead>
                <TableHead className="text-right">Custo</TableHead>
                <TableHead className="text-right">Taxas</TableHead>
                <TableHead className="text-right">Ads</TableHead>
                <TableHead className="text-right">Lucro</TableHead>
                <TableHead className="text-right">Margem</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {productFinancials.map(p => {
                const margin = (p.lucro / p.receita) * 100;
                return (
                  <TableRow key={p.name}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell className="text-right text-profit">{formatCurrency(p.receita)}</TableCell>
                    <TableCell className="text-right text-loss">{formatCurrency(p.custo)}</TableCell>
                    <TableCell className="text-right text-loss">{formatCurrency(p.taxas)}</TableCell>
                    <TableCell className="text-right text-loss">{formatCurrency(p.ads)}</TableCell>
                    <TableCell className={cn("text-right font-semibold", p.lucro >= 0 ? "text-profit" : "text-loss")}>
                      {formatCurrency(p.lucro)}
                    </TableCell>
                    <TableCell className={cn("text-right", margin >= 0 ? "text-profit" : "text-loss")}>
                      {formatPercent(margin)}
                    </TableCell>
                  </TableRow>
                );
              })}
              <TableRow className="font-bold border-t-2">
                <TableCell>TOTAL</TableCell>
                <TableCell className="text-right text-profit">{formatCurrency(totals.receita)}</TableCell>
                <TableCell className="text-right text-loss">{formatCurrency(totals.custo)}</TableCell>
                <TableCell className="text-right text-loss">{formatCurrency(totals.taxas)}</TableCell>
                <TableCell className="text-right text-loss">{formatCurrency(totals.ads)}</TableCell>
                <TableCell className="text-right text-profit">{formatCurrency(totals.lucro)}</TableCell>
                <TableCell className="text-right text-profit">{formatPercent((totals.lucro / totals.receita) * 100)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
