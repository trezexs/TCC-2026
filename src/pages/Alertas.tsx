import { AlertTriangle, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getDiasRestantes, getNivelAlerta, getDescontoSugerido, formatarData } from "@/data/products";
import { useProducts } from "@/contexts/ProductContext";

const nivelStyle: Record<string, string> = {
  vencido: "bg-destructive text-destructive-foreground",
  critico: "bg-destructive/90 text-destructive-foreground",
  medio: "bg-warning text-warning-foreground",
  leve: "bg-accent text-accent-foreground",
};

const nivelLabel: Record<string, string> = {
  vencido: "🔴 Vencido",
  critico: "🔴 Crítico",
  medio: "🟡 Médio",
  leve: "🟢 Leve",
};

export default function Alertas() {
  const { products } = useProducts();

  const alertas = (products || [])
    .map(p => {
      const dias = getDiasRestantes(p.dataValidade);
      return { produto: p, dias, nivel: getNivelAlerta(dias), desconto: getDescontoSugerido(dias) };
    })
    .filter(a => a.dias <= 30)
    .sort((a, b) => a.dias - b.dias);

  const criticos = alertas.filter(a => a.nivel === "critico" || a.nivel === "vencido").length;
  const medios = alertas.filter(a => a.nivel === "medio").length;
  const leves = alertas.filter(a => a.nivel === "leve").length;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold">Alertas de Validade</h1>
        <p className="text-muted-foreground text-sm mt-1">Produtos que necessitam atenção quanto à data de vencimento</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="border-0 shadow-md border-l-4 border-l-destructive">
          <CardContent className="p-4 flex items-center gap-3">
            <AlertTriangle className="h-8 w-8 text-destructive" />
            <div>
              <p className="text-2xl font-bold">{criticos}</p>
              <p className="text-xs text-muted-foreground">Alertas Críticos / Vencidos</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md border-l-4 border-l-warning">
          <CardContent className="p-4 flex items-center gap-3">
            <Clock className="h-8 w-8 text-warning" />
            <div>
              <p className="text-2xl font-bold">{medios}</p>
              <p className="text-xs text-muted-foreground">Alertas Médios</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-0 shadow-md border-l-4 border-l-accent">
          <CardContent className="p-4 flex items-center gap-3">
            <Clock className="h-8 w-8 text-accent" />
            <div>
              <p className="text-2xl font-bold">{leves}</p>
              <p className="text-xs text-muted-foreground">Alertas Leves</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="bg-card rounded-lg border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Produto</TableHead>
              <TableHead>Validade</TableHead>
              <TableHead className="text-center">Estoque</TableHead>
              <TableHead className="text-center">Dias Restantes</TableHead>
              <TableHead className="text-center">Nível</TableHead>
              <TableHead className="text-center">Desconto Sugerido</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {alertas.map((a, index) => (
              <TableRow key={a.produto.id || `alerta-${index}`} className="hover:bg-muted/30">
                <TableCell>
                  <span className="font-medium">{a.produto.nome}</span>
                  <span className="block text-xs text-muted-foreground">{a.produto.codigo || "—"}</span>
                </TableCell>
                <TableCell>{formatarData(a.produto.dataValidade)}</TableCell>
                <TableCell className="text-center">{a.produto.quantidade ?? 0} {a.produto.unidade || "un"}</TableCell>
                <TableCell className="text-center font-semibold tabular-nums">
                  {a.dias < 0 ? `${Math.abs(a.dias)} dias atrás` : `${a.dias} dias`}
                </TableCell>
                <TableCell className="text-center">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${nivelStyle[a.nivel] || "bg-muted"}`}>
                    {nivelLabel[a.nivel] || a.nivel}
                  </span>
                </TableCell>
                <TableCell className="text-center">
                  <span className="text-accent font-bold text-lg">{a.desconto}%</span>
                </TableCell>
              </TableRow>
            ))}
            {alertas.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">Nenhum alerta no momento</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
