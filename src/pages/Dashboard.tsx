import { Package, AlertTriangle, XCircle, BadgePercent } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { getDiasRestantes, categorias } from "@/data/products";
import { useProducts } from "@/contexts/ProductContext";

const PIE_COLORS = ["hsl(213,58%,32%)", "hsl(30,95%,55%)", "hsl(142,60%,40%)", "hsl(0,72%,51%)", "hsl(215,12%,50%)"];

export default function Dashboard() {
  const { products } = useProducts();

  const total = products.length;
  const proximos = products.filter(p => { const d = getDiasRestantes(p.dataValidade); return d >= 0 && d <= 15; }).length;
  const vencidos = products.filter(p => getDiasRestantes(p.dataValidade) < 0).length;
  const comDesconto = products.filter(p => p.descontoAplicado).length;

  const kpis = [
    { label: "Total de Produtos", value: total, icon: Package, color: "bg-primary" },
    { label: "Próximos ao Vencimento", value: proximos, icon: AlertTriangle, color: "bg-accent" },
    { label: "Produtos Vencidos", value: vencidos, icon: XCircle, color: "bg-destructive" },
    { label: "Com Desconto Aplicado", value: comDesconto, icon: BadgePercent, color: "bg-success" },
  ];

  const porCategoria = categorias.map(cat => ({
    name: cat,
    value: products.filter(p => p.categoria === cat).length,
  })).filter(c => c.value > 0);

  const porVencimento = [
    { name: "Vencido", value: products.filter(p => getDiasRestantes(p.dataValidade) < 0).length },
    { name: "≤7 dias", value: products.filter(p => { const d = getDiasRestantes(p.dataValidade); return d >= 0 && d <= 7; }).length },
    { name: "8-15 dias", value: products.filter(p => { const d = getDiasRestantes(p.dataValidade); return d > 7 && d <= 15; }).length },
    { name: "16-30 dias", value: products.filter(p => { const d = getDiasRestantes(p.dataValidade); return d > 15 && d <= 30; }).length },
    { name: ">30 dias", value: products.filter(p => getDiasRestantes(p.dataValidade) > 30).length },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Visão geral do controle de validade do estoque</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <Card key={i} className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="flex items-center gap-4 p-5">
              <div className={`${kpi.color} text-white rounded-lg p-3`}>
                <kpi.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-bold">{kpi.value}</p>
                <p className="text-xs text-muted-foreground">{kpi.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-md">
          <CardHeader><CardTitle className="text-base">Produtos por Categoria</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={porCategoria}>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="value" fill="hsl(213,58%,32%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardHeader><CardTitle className="text-base">Produtos por Vencimento</CardTitle></CardHeader>
          <CardContent className="flex justify-center">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={porVencimento} cx="50%" cy="50%" innerRadius={55} outerRadius={95} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                  {porVencimento.map((_, i) => (
                    <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
