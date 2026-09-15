import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trash2, Plus, Tags } from "lucide-react";
import { useProducts } from "@/contexts/ProductContext";
import { toast } from "sonner";

export default function Categorias() {
  const { categorias, addCategoria, deleteCategoria, products } = useProducts();
  const [nome, setNome] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nome.trim();
    if (!trimmed) return;
    if (categorias.some(c => c.toLowerCase() === trimmed.toLowerCase())) {
      toast.error("Categoria já existe!");
      return;
    }
    addCategoria(trimmed);
    toast.success("Categoria cadastrada!", { description: trimmed });
    setNome("");
  };

  const handleDelete = (cat: string) => {
    const usada = products.some(p => p.categoria === cat);
    if (usada) {
      toast.error("Não é possível excluir!", { description: "Existem produtos cadastrados nesta categoria." });
      return;
    }
    deleteCategoria(cat);
    toast.success("Categoria excluída!", { description: cat });
  };

  return (
    <div className="max-w-2xl space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold">Cadastro de Categorias</h1>
        <p className="text-muted-foreground text-sm mt-1">Gerencie as categorias de produtos do sistema</p>
      </div>

      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Plus className="h-4 w-4" /> Nova Categoria
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="flex gap-3 items-end">
            <div className="flex-1">
              <Label htmlFor="catNome">Nome da Categoria</Label>
              <Input id="catNome" value={nome} onChange={e => setNome(e.target.value)} placeholder="Ex: Laticínios, Bebidas..." required />
            </div>
            <Button type="submit">Adicionar</Button>
          </form>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Tags className="h-4 w-4" /> Categorias Cadastradas ({categorias.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Categoria</TableHead>
                <TableHead className="text-center">Produtos</TableHead>
                <TableHead className="text-center">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categorias.map(cat => {
                const count = products.filter(p => p.categoria === cat).length;
                return (
                  <TableRow key={cat} className="hover:bg-muted/30">
                    <TableCell className="font-medium">{cat}</TableCell>
                    <TableCell className="text-center tabular-nums">{count}</TableCell>
                    <TableCell className="text-center">
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(cat)}>
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
              {categorias.length === 0 && (
                <TableRow>
                  <TableCell colSpan={3} className="text-center py-8 text-muted-foreground">
                    Nenhuma categoria cadastrada
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
