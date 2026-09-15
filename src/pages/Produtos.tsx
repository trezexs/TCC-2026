import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Search, Trash2, Loader2, AlertCircle, PlusCircle, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getDiasRestantes, getStatus, getDescontoSugerido, formatarData } from "@/data/products";
import { useProducts } from "@/contexts/ProductContext";
import { toast } from "sonner";

export default function Produtos() {
  const { products, loading, error, refreshProducts, deleteProduct, categorias } = useProducts();
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [statusFiltro, setStatusFiltro] = useState("todos");

  const filtered = useMemo(() => {
    const lista = Array.isArray(products) ? products : [];
    const buscaLimpa = (busca || "").trim().toLowerCase();

    return lista.filter(p => {
      if (!p) return false;
      const nomeLimpo = String(p.nome || "").toLowerCase();
      const codigoLimpo = String(p.codigo || "").toLowerCase();

      const matchBusca = !buscaLimpa || nomeLimpo.includes(buscaLimpa) || codigoLimpo.includes(buscaLimpa);
      const matchCat = categoria === "todas" || p.categoria === categoria;
      const dias = getDiasRestantes(p.dataValidade);
      const st = getStatus(dias);
      const matchStatus = statusFiltro === "todos" ||
        (statusFiltro === "normal" && st.color === "success") ||
        (statusFiltro === "proximo" && (st.color === "warning" || st.color === "accent")) ||
        (statusFiltro === "vencido" && st.color === "destructive" && dias < 0);

      return matchBusca && matchCat && matchStatus;
    });
  }, [busca, categoria, statusFiltro, products]);

  const handleDelete = async (id?: string, nome?: string) => {
    if (!id) {
      toast.error("ID do produto inválido.");
      return;
    }
    try {
      await deleteProduct(id);
      toast.success("Produto excluído!", { description: nome || "Item removido com sucesso." });
    } catch (err) {
      console.error("Erro ao excluir produto:", err);
      toast.error("Falha ao excluir o produto do banco de dados.");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Consulta de Produtos</h1>
          <p className="text-muted-foreground text-sm mt-1">Visualize todos os produtos cadastrados e sua situação de validade</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => refreshProducts()} disabled={loading} title="Atualizar dados">
            <RefreshCw className={`h-4 w-4 mr-1.5 ${loading ? "animate-spin" : ""}`} />
            Atualizar
          </Button>
          <Button asChild size="sm">
            <Link to="/cadastro">
              <PlusCircle className="h-4 w-4 mr-1.5" />
              Novo Produto
            </Link>
          </Button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20 text-destructive flex items-start gap-3 text-sm">
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold">Erro ao carregar dados do Firebase</p>
            <p className="text-xs text-muted-foreground mt-0.5">{error}</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => refreshProducts()} className="shrink-0 text-xs">
            Tentar novamente
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-wrap gap-2.5 sm:gap-3 items-end">
        <div className="w-full md:w-44">
          <Select value={categoria} onValueChange={setCategoria}>
            <SelectTrigger><SelectValue placeholder="Categoria" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="todas">Todas Categorias</SelectItem>
              {Array.isArray(categorias) && categorias.map(c => (
                <SelectItem key={c} value={c}>{c}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="w-full md:w-44">
          <Select value={statusFiltro} onValueChange={setStatusFiltro}>
            <SelectTrigger><SelectValue placeholder="Status" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos Status</SelectItem>
              <SelectItem value="normal">Normal</SelectItem>
              <SelectItem value="proximo">Próximo</SelectItem>
              <SelectItem value="vencido">Vencido</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="relative w-full sm:col-span-2 md:flex-1 min-w-[160px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Buscar por nome ou código..." value={busca} onChange={e => setBusca(e.target.value)} className="pl-9" />
        </div>
      </div>

      <div className="bg-card rounded-lg border shadow-sm overflow-x-auto -mx-1 sm:mx-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead>Produto</TableHead>
              <TableHead>Categoria</TableHead>
              <TableHead>Validade</TableHead>
              <TableHead className="text-center">Estoque</TableHead>
              <TableHead className="text-center">Dias Restantes</TableHead>
              <TableHead className="text-center">Desconto Sugerido</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-center">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-12 text-muted-foreground">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    <span>Carregando produtos do banco de dados...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : filtered.length > 0 ? (
              filtered.map((p, index) => {
                const dias = getDiasRestantes(p.dataValidade);
                const status = getStatus(dias);
                const desconto = getDescontoSugerido(dias);
                const itemKey = p.id || `prod-${index}`;

                return (
                  <TableRow key={itemKey} className="hover:bg-muted/30">
                    <TableCell>
                      <div>
                        <span className="font-medium">{p.nome}</span>
                        <span className="block text-xs text-muted-foreground">{p.codigo || "—"}</span>
                      </div>
                    </TableCell>
                    <TableCell>{p.categoria || "—"}</TableCell>
                    <TableCell>{formatarData(p.dataValidade)}</TableCell>
                    <TableCell className="text-center">{p.quantidade ?? 0} {p.unidade || "un"}</TableCell>
                    <TableCell className="text-center font-semibold tabular-nums">
                      {dias < 0 ? `${Math.abs(dias)} dias atrás` : `${dias} dias`}
                    </TableCell>
                    <TableCell className="text-center">
                      {desconto > 0 ? (
                        <span className="text-accent font-bold">{desconto}%</span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      <StatusBadge status={status} />
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                        onClick={() => handleDelete(p.id, p.nome)}
                        title="Excluir produto"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })
            ) : (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-10 text-muted-foreground">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <p>Nenhum produto encontrado</p>
                    {products.length === 0 && !loading && (
                      <Button asChild variant="outline" size="sm" className="mt-1">
                        <Link to="/cadastro">Cadastrar primeiro produto</Link>
                      </Button>
                    )}
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <p className="text-sm text-muted-foreground">
        Mostrando {filtered.length} de {products.length} produtos
      </p>
    </div>
  );
}

function StatusBadge({ status }: { status: { label: string; color: string } }) {
  const colorMap: Record<string, string> = {
    success: "bg-success text-success-foreground",
    warning: "bg-warning text-warning-foreground",
    accent: "bg-accent text-accent-foreground",
    destructive: "bg-destructive text-destructive-foreground",
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${colorMap[status.color] || "bg-muted text-muted-foreground"}`}>
      {status.label}
    </span>
  );
}
