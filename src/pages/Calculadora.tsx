import { useState, useMemo } from "react";
import { Calculator as CalcIcon, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { formatCurrency, formatPercent } from "@/lib/format";
import { cn } from "@/lib/utils";

const products = [
  { id: "1", name: "Fone Bluetooth TWS", bestCost: 19.9 },
  { id: "2", name: "Capinha iPhone 15", bestCost: 6.3 },
  { id: "3", name: "Carregador Turbo 65W", bestCost: 32.0 },
  { id: "4", name: "Película Galaxy S24", bestCost: 3.2 },
];

export default function Calculadora() {
  const [selectedProduct, setSelectedProduct] = useState("1");
  const product = products.find(p => p.id === selectedProduct)!;

  const [costOverride, setCostOverride] = useState<number | null>(null);
  const [commission, setCommission] = useState(14);
  const [transactionFee] = useState(2);
  const [freightSubsidy, setFreightSubsidy] = useState(5);
  const [packagingCost, setPackagingCost] = useState(2);
  const [otherCosts, setOtherCosts] = useState(0);

  const productCost = costOverride ?? product.bestCost;

  const calc = useMemo(() => {
    const totalCost = productCost + freightSubsidy + packagingCost + otherCosts;
    const taxRate = (commission + transactionFee) / 100;
    const breakEvenPrice = totalCost / (1 - taxRate);
    const recommendedPrice = (totalCost + 6) / (1 - taxRate);
    const totalTaxes = recommendedPrice * taxRate;
    const profit = recommendedPrice - totalCost - totalTaxes;
    const margin = (profit / recommendedPrice) * 100;

    return { totalCost, breakEvenPrice, recommendedPrice, totalTaxes, profit, margin, taxRate };
  }, [productCost, commission, transactionFee, freightSubsidy, packagingCost, otherCosts]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-heading font-bold">Calculadora Shopee</h2>
        <p className="text-sm text-muted-foreground">Calcule preços e margens considerando todas as taxas</p>
      </div>

      <Select value={selectedProduct} onValueChange={v => { setSelectedProduct(v); setCostOverride(null); }}>
        <SelectTrigger className="w-full sm:w-72"><SelectValue /></SelectTrigger>
        <SelectContent>
          {products.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
        </SelectContent>
      </Select>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base flex items-center gap-2"><CalcIcon className="h-4 w-4" /> Custos e Taxas</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Custo de Compra (R$)</Label>
                <Input type="number" value={costOverride ?? product.bestCost} onChange={e => setCostOverride(Number(e.target.value))} />
                <p className="text-[10px] text-muted-foreground">Melhor fornecedor: {formatCurrency(product.bestCost)}</p>
              </div>
              <div className="space-y-2">
                <Label>Comissão Shopee (%)</Label>
                <Input type="number" value={commission} onChange={e => setCommission(Number(e.target.value))} min={0} max={100} />
              </div>
              <div className="space-y-2">
                <Label>Taxa Transação (%)</Label>
                <Input type="number" value={transactionFee} disabled className="opacity-60" />
              </div>
              <div className="space-y-2">
                <Label>Subsídio Frete (R$)</Label>
                <Input type="number" value={freightSubsidy} onChange={e => setFreightSubsidy(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Embalagem (R$)</Label>
                <Input type="number" value={packagingCost} onChange={e => setPackagingCost(Number(e.target.value))} />
              </div>
              <div className="space-y-2">
                <Label>Outros Custos (R$)</Label>
                <Input type="number" value={otherCosts} onChange={e => setOtherCosts(Number(e.target.value))} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base">Resultado</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <ResultRow label="Custo Total por Unidade" value={formatCurrency(calc.totalCost)} />
              <ResultRow label="Taxas Shopee" value={formatPercent(commission + transactionFee)} sub />

              <div className="border-t pt-3">
                <ResultRow label="Preço Mínimo (sem prejuízo)" value={formatCurrency(calc.breakEvenPrice)} icon={<AlertTriangle className="h-4 w-4 text-warning" />} />
              </div>

              <div className="border-t pt-3 p-4 rounded-lg bg-profit/5 border border-profit/20">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-5 w-5 text-profit" />
                  <span className="font-heading font-semibold text-profit">Preço Recomendado</span>
                </div>
                <p className="text-3xl font-heading font-bold text-profit">{formatCurrency(calc.recommendedPrice)}</p>
                <p className="text-xs text-muted-foreground mt-1">Lucro estimado de {formatCurrency(calc.profit)} ({formatPercent(calc.margin)} de margem)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ResultRow({ label, value, icon, sub }: { label: string; value: string; icon?: React.ReactNode; sub?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between", sub && "opacity-70")}>
      <span className={cn("text-sm", sub ? "text-muted-foreground" : "text-foreground")}>{label}</span>
      <span className="flex items-center gap-2 font-heading font-semibold text-sm">
        {icon}
        {value}
      </span>
    </div>
  );
}
