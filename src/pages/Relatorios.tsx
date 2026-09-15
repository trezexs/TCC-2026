import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FileDown } from "lucide-react";
import { getDiasRestantes, getDescontoSugerido, formatarData } from "@/data/products";
import { useProducts } from "@/contexts/ProductContext";
import { toast } from "sonner";

export default function Relatorios() {
  const { products } = useProducts();

  const lista = Array.isArray(products) ? products : [];

  const proximosVencer = lista
    .filter(p => {
      const d = getDiasRestantes(p.dataValidade);
      return d >= 0 && d <= 30;
    })
    .sort((a, b) => getDiasRestantes(a.dataValidade) - getDiasRestantes(b.dataValidade));

  const vencidos = lista.filter(p => getDiasRestantes(p.dataValidade) < 0);

  const perdasEvitadas = proximosVencer.reduce((acc, p) => {
    const desconto = getDescontoSugerido(getDiasRestantes(p.dataValidade));
    const preco = Number(p.preco || 0);
    const qtd = Number(p.quantidade || 0);
    return acc + (preco * qtd * (desconto / 100));
  }, 0);

  const handleExport = () => toast.info("Relatório preparado para download (em breve).");

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Relatórios</h1>
          <p className="text-muted-foreground text-sm mt-1">Análises e relatórios de controle de validade</p>
        </div>
        <Button variant="outline" onClick={handleExport}>
          <FileDown className="h-4 w-4 mr-2" /> Exportar
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-0 shadow-md">
          <CardContent className="p-5 text-center">
            <p className="text-3xl font-bold text-primary">{proximosVencer.length}</p>
            <p className="text-sm text-muted-foreground mt-1">Próximos a vencer</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-5 text-center">
            <p className="text-3xl font-bold text-destructive">{vencidos.length}</p>
            <p className="text-sm text-muted-foreground mt-1">Produtos vencidos</p>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md">
          <CardContent className="p-5 text-center">
            <p className="text-3xl font-bold text-success">R$ {perdasEvitadas.toFixed(2)}</p>
            <p className="text-sm text-muted-foreground mt-1">Perdas evitáveis (estimativa)</p>
          </CardContent>
        </Card>
      </div>

      <Card className="border-0 shadow-md">
        <CardHeader><CardTitle className="text-base">Produtos Próximos a Vencer</CardTitle></CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead>Produto</TableHead>
                <TableHead>Validade</TableHead>
                <TableHead className="text-center">Dias</TableHead>
                <TableHead className="text-center">Estoque</TableHead>
                <TableHead className="text-center">Desconto Sugerido</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {proximosVencer.map((p, index) => {
                const dias = getDiasRestantes(p.dataValidade);
                return (
                  <TableRow key={p.id || `vencer-${index}`}>
                    <TableCell className="font-medium">{p.nome}</TableCell>
                    <TableCell>{formatarData(p.dataValidade)}</TableCell>
                    <TableCell className="text-center tabular-nums font-semibold">{dias}</TableCell>
                    <TableCell className="text-center">{p.quantidade ?? 0} {p.unidade || "un"}</TableCell>
                    <TableCell className="text-center text-accent font-bold">{getDescontoSugerido(dias)}%</TableCell>
                  </TableRow>
                );
              })}
              {proximosVencer.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-6 text-muted-foreground">
                    Nenhum produto próximo ao vencimento
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {vencidos.length > 0 && (
        <Card className="border-0 shadow-md">
          <CardHeader><CardTitle className="text-base">Produtos Vencidos</CardTitle></CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead>Produto</TableHead>
                  <TableHead>Validade</TableHead>
                  <TableHead className="text-center">Dias Vencido</TableHead>
                  <TableHead className="text-center">Estoque</TableHead>
                  <TableHead className="text-center">Perda Estimada</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vencidos.map((p, index) => {
                  const dias = getDiasRestantes(p.dataValidade);
                  const preco = Number(p.preco || 0);
                  const qtd = Number(p.quantidade || 0);
                  return (
                    <TableRow key={p.id || `vencido-${index}`}>
                      <TableCell className="font-medium">{p.nome}</TableCell>
                      <TableCell>{formatarData(p.dataValidade)}</TableCell>
                      <TableCell className="text-center tabular-nums font-semibold text-destructive">{Math.abs(dias)}</TableCell>
                      <TableCell className="text-center">{qtd} {p.unidade || "un"}</TableCell>
                      <TableCell className="text-center font-semibold text-destructive">R$ {(preco * qtd).toFixed(2)}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
