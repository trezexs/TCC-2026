import { useState, useMemo, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search, Trash2, Pencil, Loader2, AlertCircle, PlusCircle, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { getDiasRestantes, getStatus, getDescontoSugerido, formatarData, type Product } from "@/data/products";
import { useProducts } from "@/contexts/ProductContext";
import { toast } from "sonner";

export default function Produtos() {
  const { products, loading, error, refreshProducts, updateProduct, deleteProduct, categorias } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const [busca, setBusca] = useState("");
  const [categoria, setCategoria] = useState("todas");
  const [statusFiltro, setStatusFiltro] = useState(() => searchParams.get("status") || "todos");

  // Estados para Edição de Produto
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);
  const [editForm, setEditForm] = useState({
    nome: "",
    categoria: "",
    codigo: "",
    quantidade: 0,
    unidade: "un",
    preco: 0,
    dataFabricacao: "",
    dataValidade: "",
    fornecedor: "",
  });

  // Estados para Confirmação de Exclusão
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const s = searchParams.get("status");
    if (s && s !== statusFiltro) {
      setStatusFiltro(s);
    }
  }, [searchParams, statusFiltro]);

  const handleStatusFilterChange = (val: string) => {
    setStatusFiltro(val);
    setSearchParams(val === "todos" ? {} : { status: val });
  };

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
      const matchStatus = statusFiltro === "todos" ||
        (statusFiltro === "normal" && dias > 30) ||
        (statusFiltro === "proximo" && dias >= 0 && dias <= 30) ||
        (statusFiltro === "vencido" && dias < 0);

      return matchBusca && matchCat && matchStatus;
    });
  }, [busca, categoria, statusFiltro, products]);

  // Abertura do Modal de Edição
  const handleOpenEdit = (prod: Product) => {
    setProductToEdit(prod);
    setEditForm({
      nome: prod.nome || "",
      categoria: prod.categoria || "Geral",
      codigo: prod.codigo || "",
      quantidade: prod.quantidade ?? 0,
      unidade: prod.unidade || "un",
      preco: prod.preco ?? 0,
      dataFabricacao: prod.dataFabricacao || "",
      dataValidade: prod.dataValidade || "",
      fornecedor: prod.fornecedor || "",
    });
    setIsEditDialogOpen(true);
  };

  // Submissão da Edição com Validação
  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productToEdit?.id) return;

    if (!editForm.nome.trim()) {
      toast.error("O nome do produto é obrigatório.");
      return;
    }
    if (!editForm.codigo.trim()) {
      toast.error("O código do produto é obrigatório.");
      return;
    }
    if (!editForm.dataValidade) {
      toast.error("A data de validade é obrigatória.");
      return;
    }
    if (editForm.dataFabricacao && editForm.dataValidade < editForm.dataFabricacao) {
      toast.error("A data de validade não pode ser anterior à data de fabricação.");
      return;
    }
    if (Number(editForm.quantidade) < 0) {
      toast.error("A quantidade em estoque não pode ser negativa.");
      return;
    }
    if (Number(editForm.preco) <= 0) {
      toast.error("O preço do produto deve ser maior que zero.");
      return;
    }

    setSavingEdit(true);
    try {
      await updateProduct(productToEdit.id, {
        nome: editForm.nome.trim(),
        categoria: editForm.categoria,
        codigo: editForm.codigo.trim(),
        quantidade: Number(editForm.quantidade),
        unidade: editForm.unidade,
        preco: Number(editForm.preco),
        dataFabricacao: editForm.dataFabricacao,
        dataValidade: editForm.dataValidade,
        fornecedor: editForm.fornecedor.trim(),
      });
      toast.success("Produto atualizado com sucesso!", { description: editForm.nome });
      setIsEditDialogOpen(false);
    } catch (err) {
      console.error("Erro ao atualizar produto:", err);
      toast.error("Erro ao salvar alterações no Firebase.");
    } finally {
      setSavingEdit(false);
    }
  };

  // Abertura do Diálogo de Exclusão
  const handleOpenDelete = (prod: Product) => {
    setProductToDelete(prod);
    setIsDeleteDialogOpen(true);
  };

  // Confirmação de Exclusão no Firestore
  const handleConfirmDelete = async () => {
    if (!productToDelete?.id) return;
    setDeleting(true);
    try {
      await deleteProduct(productToDelete.id);
      toast.success("Produto excluído!", { description: productToDelete.nome || "Item removido com sucesso." });
      setIsDeleteDialogOpen(false);
    } catch (err) {
      console.error("Erro ao excluir produto:", err);
      toast.error("Falha ao excluir o produto do banco de dados.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Consulta de Produtos</h1>
          <p className="text-muted-foreground text-sm mt-1">Visualize todos os produtos cadastrados e sua situação de validade</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Sincronizado em tempo real
          </div>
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
          <Select value={statusFiltro} onValueChange={handleStatusFilterChange}>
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
              <TableHead scope="col">Produto</TableHead>
              <TableHead scope="col">Categoria</TableHead>
              <TableHead scope="col">Validade</TableHead>
              <TableHead scope="col" className="text-center">Estoque</TableHead>
              <TableHead scope="col" className="text-center">Dias Restantes</TableHead>
              <TableHead scope="col" className="text-center">Desconto Sugerido</TableHead>
              <TableHead scope="col" className="text-center">Status</TableHead>
              <TableHead scope="col" className="text-center">Ações</TableHead>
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
                      <div className="flex items-center justify-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-primary hover:text-primary hover:bg-primary/10"
                          onClick={() => handleOpenEdit(p)}
                          title="Editar produto"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => handleOpenDelete(p)}
                          title="Excluir produto"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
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

      {/* Modal de Edição de Produto */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Editar Produto</DialogTitle>
            <DialogDescription>
              Atualize as informações do produto diretamente no Firestore.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSaveEdit} className="space-y-4 pt-2">
            <div className="space-y-1">
              <Label htmlFor="edit-nome">Nome do Produto *</Label>
              <Input
                id="edit-nome"
                value={editForm.nome}
                onChange={(e) => setEditForm((prev) => ({ ...prev, nome: e.target.value }))}
                placeholder="Ex: Leite Integral 1L"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="edit-categoria">Categoria</Label>
                <Select
                  value={editForm.categoria}
                  onValueChange={(val) => setEditForm((prev) => ({ ...prev, categoria: val }))}
                >
                  <SelectTrigger id="edit-categoria">
                    <SelectValue placeholder="Selecione" />
                  </SelectTrigger>
                  <SelectContent>
                    {categorias.map((c) => (
                      <SelectItem key={c} value={c}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label htmlFor="edit-codigo">Código / SKU *</Label>
                <Input
                  id="edit-codigo"
                  value={editForm.codigo}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, codigo: e.target.value }))}
                  placeholder="Ex: PROD-001"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1">
                <Label htmlFor="edit-quantidade">Quantidade *</Label>
                <Input
                  id="edit-quantidade"
                  type="number"
                  min="0"
                  value={editForm.quantidade}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, quantidade: Number(e.target.value) }))}
                  required
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="edit-unidade">Unidade</Label>
                <Input
                  id="edit-unidade"
                  value={editForm.unidade}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, unidade: e.target.value }))}
                  placeholder="Ex: un, kg, cx"
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="edit-preco">Preço (R$) *</Label>
                <Input
                  id="edit-preco"
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={editForm.preco}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, preco: Number(e.target.value) }))}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="edit-fabricacao">Data de Fabricação</Label>
                <Input
                  id="edit-fabricacao"
                  type="date"
                  value={editForm.dataFabricacao}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, dataFabricacao: e.target.value }))}
                />
              </div>

              <div className="space-y-1">
                <Label htmlFor="edit-validade">Data de Validade *</Label>
                <Input
                  id="edit-validade"
                  type="date"
                  value={editForm.dataValidade}
                  onChange={(e) => setEditForm((prev) => ({ ...prev, dataValidade: e.target.value }))}
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="edit-fornecedor">Fornecedor</Label>
              <Input
                id="edit-fornecedor"
                value={editForm.fornecedor}
                onChange={(e) => setEditForm((prev) => ({ ...prev, fornecedor: e.target.value }))}
                placeholder="Ex: Fornecedor Ltda"
              />
            </div>

            <DialogFooter className="pt-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsEditDialogOpen(false)}
                disabled={savingEdit}
              >
                Cancelar
              </Button>
              <Button type="submit" disabled={savingEdit}>
                {savingEdit ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Salvando...
                  </>
                ) : (
                  "Salvar Alterações"
                )}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Confirmação de Exclusão */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Excluir produto?</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir o produto{" "}
              <strong className="text-foreground">{productToDelete?.nome}</strong> (código: {productToDelete?.codigo})?
              Esta ação removerá o documento definitivamente do Cloud Firestore.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={(e) => {
                e.preventDefault();
                handleConfirmDelete();
              }}
              disabled={deleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {deleting ? (
                <>
                  <Loader2 className="h-4 w-4 mr-1.5 animate-spin" />
                  Excluindo...
                </>
              ) : (
                "Sim, excluir"
              )}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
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
