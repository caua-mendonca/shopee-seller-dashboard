import { useState } from "react";
import { Plus, Star, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { formatCurrency } from "@/lib/format";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface Supplier {
  id: string;
  productId: string;
  name: string;
  unitCost: number;
  minQty: number;
  freightCost: number;
  notes: string;
}

const products = [
  { id: "1", name: "Fone Bluetooth TWS" },
  { id: "2", name: "Capinha iPhone 15" },
  { id: "3", name: "Carregador Turbo 65W" },
  { id: "4", name: "Película Galaxy S24" },
];

const initialSuppliers: Supplier[] = [
  { id: "s1", productId: "1", name: "Fornecedor China A", unitCost: 18.5, minQty: 50, freightCost: 3.5, notes: "Entrega 15-20 dias" },
  { id: "s2", productId: "1", name: "Fornecedor Nacional B", unitCost: 28.0, minQty: 10, freightCost: 5.0, notes: "Entrega 3-5 dias" },
  { id: "s3", productId: "1", name: "Fornecedor China C", unitCost: 15.9, minQty: 100, freightCost: 4.0, notes: "Melhor preço, lote mínimo alto" },
  { id: "s4", productId: "2", name: "Fornecedor SP", unitCost: 4.5, minQty: 30, freightCost: 2.0, notes: "" },
  { id: "s5", productId: "2", name: "Fornecedor Shenzhen", unitCost: 2.8, minQty: 100, freightCost: 3.5, notes: "" },
];

export default function Fornecedores() {
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [selectedProduct, setSelectedProduct] = useState("1");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", unitCost: 0, minQty: 1, freightCost: 0, notes: "" });
  const { toast } = useToast();

  const productSuppliers = suppliers.filter(s => s.productId === selectedProduct);
  const bestSupplier = productSuppliers.length > 0
    ? productSuppliers.reduce((best, s) => (s.unitCost + s.freightCost) < (best.unitCost + best.freightCost) ? s : best)
    : null;

  const addSupplier = () => {
    if (!form.name) { toast({ title: "Erro", description: "Nome é obrigatório.", variant: "destructive" }); return; }
    setSuppliers(prev => [...prev, { ...form, id: Date.now().toString(), productId: selectedProduct }]);
    setForm({ name: "", unitCost: 0, minQty: 1, freightCost: 0, notes: "" });
    setShowForm(false);
    toast({ title: "Fornecedor adicionado!" });
  };

  const removeSupplier = (id: string) => {
    setSuppliers(prev => prev.filter(s => s.id !== id));
    toast({ title: "Fornecedor removido!" });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-heading font-bold">Fornecedores</h2>
          <p className="text-sm text-muted-foreground">Compare fornecedores por produto</p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedProduct} onValueChange={setSelectedProduct}>
            <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
            <SelectContent>
              {products.map(p => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button onClick={() => setShowForm(!showForm)}><Plus className="mr-2 h-4 w-4" /> Adicionar</Button>
        </div>
      </div>

      {showForm && (
        <Card className="animate-fade-in">
          <CardHeader><CardTitle className="font-heading text-base">Novo Fornecedor</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Nome *</Label>
                <Input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Nome do fornecedor" />
              </div>
              <div className="space-y-2">
                <Label>Custo Unitário (R$)</Label>
                <Input type="number" value={form.unitCost} onChange={e => setForm(f => ({ ...f, unitCost: Number(e.target.value) }))} />
              </div>
              <div className="space-y-2">
                <Label>Qtd. Mínima</Label>
                <Input type="number" value={form.minQty} onChange={e => setForm(f => ({ ...f, minQty: Number(e.target.value) }))} />
              </div>
              <div className="space-y-2">
                <Label>Frete (R$)</Label>
                <Input type="number" value={form.freightCost} onChange={e => setForm(f => ({ ...f, freightCost: Number(e.target.value) }))} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Observações</Label>
              <Textarea value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
            </div>
            <Button onClick={addSupplier}>Salvar Fornecedor</Button>
          </CardContent>
        </Card>
      )}

      <Card className="animate-fade-in">
        <CardHeader>
          <CardTitle className="font-heading text-base">
            Comparação de Fornecedores — {products.find(p => p.id === selectedProduct)?.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {productSuppliers.length === 0 ? (
            <p className="text-center py-8 text-muted-foreground">Nenhum fornecedor cadastrado para este produto.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Fornecedor</TableHead>
                  <TableHead className="text-right">Custo Unit.</TableHead>
                  <TableHead className="text-right">Frete</TableHead>
                  <TableHead className="text-right">Custo Total</TableHead>
                  <TableHead className="text-right">Qtd. Mín.</TableHead>
                  <TableHead>Obs.</TableHead>
                  <TableHead className="w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {productSuppliers.map(s => {
                  const isBest = bestSupplier?.id === s.id;
                  const totalCost = s.unitCost + s.freightCost;
                  return (
                    <TableRow key={s.id} className={cn(isBest && "bg-profit/5")}>
                      <TableCell className="font-medium flex items-center gap-2">
                        {isBest && <Star className="h-4 w-4 text-warning fill-warning" />}
                        {s.name}
                        {isBest && <Badge className="bg-profit text-xs">Melhor custo</Badge>}
                      </TableCell>
                      <TableCell className="text-right">{formatCurrency(s.unitCost)}</TableCell>
                      <TableCell className="text-right">{formatCurrency(s.freightCost)}</TableCell>
                      <TableCell className={cn("text-right font-semibold", isBest ? "text-profit" : "")}>{formatCurrency(totalCost)}</TableCell>
                      <TableCell className="text-right">{s.minQty}</TableCell>
                      <TableCell className="text-xs text-muted-foreground max-w-32 truncate">{s.notes || "—"}</TableCell>
                      <TableCell>
                        <Button variant="ghost" size="icon" onClick={() => removeSupplier(s.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
