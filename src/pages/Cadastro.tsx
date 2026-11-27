import { Link } from "react-router-dom";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProducts } from "@/contexts/ProductContext";
import { toast } from "sonner";
import { productSchema, type ProductFormData } from "@/lib/validations/productSchema";

export default function Cadastro() {
  const { addProduct, categorias } = useProducts();

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      nome: "",
      categoria: "",
      codigo: "",
      quantidade: 0,
      unidade: "un",
      preco: 0,
      dataFabricacao: "",
      dataValidade: "",
      fornecedor: "",
    },
  });

  const onSubmit = async (data: ProductFormData) => {
    try {
      await addProduct({
        nome: data.nome,
        categoria: data.categoria,
        codigo: data.codigo,
        quantidade: Number(data.quantidade),
        unidade: data.unidade,
        preco: Number(data.preco),
        dataFabricacao: data.dataFabricacao,
        dataValidade: data.dataValidade,
        fornecedor: data.fornecedor || "",
      });
      toast.success("Produto cadastrado com sucesso!", { description: data.nome });
      reset();
    } catch {
      toast.error("Erro ao cadastrar produto. Tente novamente.");
    }
  };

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
          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-4" noValidate>
            <div className="md:col-span-2 space-y-1">
              <Label htmlFor="nome">Nome do Produto</Label>
              <Input
                id="nome"
                {...register("nome")}
                aria-invalid={Boolean(errors.nome)}
                aria-describedby={errors.nome ? "nome-error" : undefined}
                placeholder="Ex: Leite Integral 1L"
              />
              {errors.nome && (
                <p id="nome-error" role="alert" className="text-xs text-destructive mt-1 font-medium">
                  {errors.nome.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="categoria">Categoria</Label>
              <Controller
                name="categoria"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger id="categoria" aria-invalid={Boolean(errors.categoria)} aria-describedby={errors.categoria ? "categoria-error" : undefined}>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {categorias.map((c) => (
                        <SelectItem key={c} value={c}>
                          {c}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.categoria && (
                <p id="categoria-error" role="alert" className="text-xs text-destructive mt-1 font-medium">
                  {errors.categoria.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="codigo">Código</Label>
              <Input
                id="codigo"
                {...register("codigo")}
                aria-invalid={Boolean(errors.codigo)}
                aria-describedby={errors.codigo ? "codigo-error" : undefined}
                placeholder="Ex: PROD-001"
              />
              {errors.codigo && (
                <p id="codigo-error" role="alert" className="text-xs text-destructive mt-1 font-medium">
                  {errors.codigo.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="quantidade">Quantidade</Label>
              <Input
                id="quantidade"
                type="number"
                {...register("quantidade", { valueAsNumber: true })}
                aria-invalid={Boolean(errors.quantidade)}
                aria-describedby={errors.quantidade ? "quantidade-error" : undefined}
              />
              {errors.quantidade && (
                <p id="quantidade-error" role="alert" className="text-xs text-destructive mt-1 font-medium">
                  {errors.quantidade.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="preco">Preço (R$)</Label>
              <Input
                id="preco"
                type="number"
                step="0.01"
                {...register("preco", { valueAsNumber: true })}
                aria-invalid={Boolean(errors.preco)}
                aria-describedby={errors.preco ? "preco-error" : undefined}
              />
              {errors.preco && (
                <p id="preco-error" role="alert" className="text-xs text-destructive mt-1 font-medium">
                  {errors.preco.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="dataFabricacao">Data de Fabricação</Label>
              <Input
                id="dataFabricacao"
                type="date"
                {...register("dataFabricacao")}
                aria-invalid={Boolean(errors.dataFabricacao)}
                aria-describedby={errors.dataFabricacao ? "dataFabricacao-error" : undefined}
              />
              {errors.dataFabricacao && (
                <p id="dataFabricacao-error" role="alert" className="text-xs text-destructive mt-1 font-medium">
                  {errors.dataFabricacao.message}
                </p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="dataValidade">Data de Validade</Label>
              <Input
                id="dataValidade"
                type="date"
                {...register("dataValidade")}
                aria-invalid={Boolean(errors.dataValidade)}
                aria-describedby={errors.dataValidade ? "dataValidade-error" : undefined}
              />
              {errors.dataValidade && (
                <p id="dataValidade-error" role="alert" className="text-xs text-destructive mt-1 font-medium">
                  {errors.dataValidade.message}
                </p>
              )}
            </div>

            <div className="md:col-span-2 space-y-1">
              <Label htmlFor="fornecedor">Fornecedor</Label>
              <Input
                id="fornecedor"
                {...register("fornecedor")}
                placeholder="Ex: Laticínios do Vale Ltda"
              />
            </div>

            <div className="md:col-span-2 flex flex-wrap gap-3 pt-2">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Salvando..." : "Salvar Produto"}
              </Button>
              <Button type="button" variant="outline" onClick={() => reset()}>
                Limpar
              </Button>
              <Button asChild variant="ghost">
                <Link to="/produtos">Ver Produtos Cadastrados</Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
