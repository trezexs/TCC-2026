import { Package, AlertTriangle, XCircle, BadgePercent } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { getDiasRestantes, categorias } from "@/data/products";
import { useProducts } from "@/contexts/ProductContext";
import { useNavigate } from "react-router-dom";

interface VencimentoData {
  name: string;
  value: number;
  color: string;
  description: string;
}

export default function Dashboard() {
  const { products } = useProducts();
  const navigate = useNavigate();

  const total = products.length;
  // Próximos ao vencimento: produtos válidos entre 0 e 30 dias (faixas Crítico, Próximo e Atenção)
  const proximos = products.filter((p) => {
    const d = getDiasRestantes(p.dataValidade);
    return d >= 0 && d <= 30;
  }).length;

  // Produtos Vencidos: estritamente dias < 0
  const vencidos = products.filter(
    (p) => getDiasRestantes(p.dataValidade) < 0
  ).length;

  const comDesconto = products.filter((p) => Boolean(p.descontoAplicado)).length;

  const kpis = [
    {
      label: "Total de Produtos",
      value: total,
      icon: Package,
      color: "bg-primary",
      onClick: () => navigate("/produtos"),
    },
    {
      label: "Próximos ao Vencimento (≤30d)",
      value: proximos,
      icon: AlertTriangle,
      color: "bg-accent",
      onClick: () => navigate("/alertas"),
    },
    {
      label: "Produtos Vencidos",
      value: vencidos,
      icon: XCircle,
      color: "bg-destructive",
      onClick: () => navigate("/produtos?status=vencido"),
    },
    {
      label: "Com Desconto Aplicado",
      value: comDesconto,
      icon: BadgePercent,
      color: "bg-success",
      onClick: () => navigate("/produtos"),
    },
  ];

  const porCategoria = categorias
    .map((cat) => ({
      name: cat,
      value: products.filter((p) => p.categoria === cat).length,
    }))
    .filter((c) => c.value > 0);

  // Faixas temporais com cores semânticas corretas:
  // Vencido = Vermelho vibrante (#ef4444)
  // Crítico (≤7 dias) = Laranja (#f97316)
  // Próximo (8-15 dias) = Âmbar (#eab308)
  // Atenção (16-30 dias) = Azul (#3b82f6)
  // Normal (>30 dias) = Verde (#10b981)
  const todasFaixas: VencimentoData[] = [
    {
      name: "Vencido",
      value: products.filter((p) => getDiasRestantes(p.dataValidade) < 0).length,
      color: "#ef4444",
      description: "Vencidos (< 0 dias)",
    },
    {
      name: "≤7 dias",
      value: products.filter((p) => {
        const d = getDiasRestantes(p.dataValidade);
        return d >= 0 && d <= 7;
      }).length,
      color: "#f97316",
      description: "Crítico (1 a 7 dias)",
    },
    {
      name: "8-15 dias",
      value: products.filter((p) => {
        const d = getDiasRestantes(p.dataValidade);
        return d > 7 && d <= 15;
      }).length,
      color: "#eab308",
      description: "Próximo (8 a 15 dias)",
    },
    {
      name: "16-30 dias",
      value: products.filter((p) => {
        const d = getDiasRestantes(p.dataValidade);
        return d > 15 && d <= 30;
      }).length,
      color: "#3b82f6",
      description: "Atenção (16 a 30 dias)",
    },
    {
      name: ">30 dias",
      value: products.filter((p) => getDiasRestantes(p.dataValidade) > 30).length,
      color: "#10b981",
      description: "Em dia (> 30 dias)",
    },
  ];

  // Filtra apenas faixas com valor > 0 para desenhar fatias e labels no gráfico
  const fatiasComValor = todasFaixas.filter((f) => f.value > 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Visão geral do controle de validade do estoque
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <Card
            key={i}
            onClick={kpi.onClick}
            className="border-0 shadow-md hover:shadow-lg transition-all cursor-pointer group hover:scale-[1.01]"
          >
            <CardContent className="flex items-center gap-4 p-5">
              <div
                className={`${kpi.color} text-white rounded-lg p-3 group-hover:opacity-90 transition-opacity`}
              >
                <kpi.icon className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="text-2xl font-bold">{kpi.value}</p>
                <p className="text-xs text-muted-foreground">{kpi.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-base">Produtos por Categoria</CardTitle>
          </CardHeader>
          <CardContent>
            {porCategoria.length > 0 ? (
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={porCategoria}>
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar
                    dataKey="value"
                    fill="hsl(213,58%,32%)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-[260px] flex items-center justify-center text-muted-foreground text-sm">
                Nenhum produto cadastrado
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-base">Produtos por Vencimento</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col justify-between">
            {fatiasComValor.length > 0 ? (
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={fatiasComValor}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={80}
                      paddingAngle={fatiasComValor.length > 1 ? 3 : 0}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {fatiasComValor.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val, name) => [`${val} produto(s)`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[200px] flex items-center justify-center text-muted-foreground text-sm">
                Nenhum produto cadastrado
              </div>
            )}

            {/* Legenda clara com todas as faixas e suas cores semânticas */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-4 pt-3 border-t text-xs">
              {todasFaixas.map((item) => (
                <div key={item.name} className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-muted-foreground truncate">
                    {item.name}:
                  </span>
                  <span className="font-semibold text-foreground">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
