import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProducts } from "@/contexts/ProductContext";
import { toast } from "sonner";

const emptyForm = { nome: "", categoria: "", codigo: "", quantidade: "", unidade: "un", preco: "", dataFabricacao: "", dataValidade: "", fornecedor: "" };

export default function Cadastro() {
  const [form, setForm] = useState(emptyForm);
  const { addProduct, categorias } = useProducts();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      nome: form.nome,
      categoria: form.categoria,
      codigo: form.codigo,
      quantidade: Number(form.quantidade),
      unidade: form.unidade,
      preco: Number(form.preco),
      dataFabricacao: form.dataFabricacao,
      dataValidade: form.dataValidade,
      fornecedor: form.fornecedor,
    });
    toast.success("Produto cadastrado com sucesso!", { description: form.nome });
    setForm(emptyForm);
  };

  const update = (field: string, value: string) => setForm(prev => ({ ...prev, [field]: value }));

  return (
    <div className="max-w-3xl space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold">Cadastro de Produtos</h1>
        <p className="text-muted-foreground text-sm mt-1">Adicione novos produtos ao sistema de controle de validade</p>
      </div>

      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-base">Dados do Produto</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="nome">Nome do Produto</Label>
              <Input id="nome" value={form.nome} onChange={e => update("nome", e.target.value)} required />
            </div>
            <div>
              <Label>Categoria</Label>
              <Select value={form.categoria} onValueChange={v => update("categoria", v)}>
                <SelectTrigger><SelectValue placeholder="Selecione" /></SelectTrigger>
                <SelectContent>
                  {categorias.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="codigo">Código</Label>
              <Input id="codigo" value={form.codigo} onChange={e => update("codigo", e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="quantidade">Quantidade</Label>
              <Input id="quantidade" type="number" value={form.quantidade} onChange={e => update("quantidade", e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="preco">Preço (R$)</Label>
              <Input id="preco" type="number" step="0.01" value={form.preco} onChange={e => update("preco", e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="dataFabricacao">Data de Fabricação</Label>
              <Input id="dataFabricacao" type="date" value={form.dataFabricacao} onChange={e => update("dataFabricacao", e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="dataValidade">Data de Validade</Label>
              <Input id="dataValidade" type="date" value={form.dataValidade} onChange={e => update("dataValidade", e.target.value)} required />
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="fornecedor">Fornecedor</Label>
              <Input id="fornecedor" value={form.fornecedor} onChange={e => update("fornecedor", e.target.value)} required />
            </div>
            <div className="md:col-span-2 flex gap-3 pt-2">
              <Button type="submit">Salvar Produto</Button>
              <Button type="button" variant="outline" onClick={() => setForm(emptyForm)}>Limpar</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
