import { z } from "zod";

export const productSchema = z
  .object({
    nome: z
      .string()
      .trim()
      .min(2, "O nome deve ter no mínimo 2 caracteres")
      .max(100, "O nome deve ter no máximo 100 caracteres"),
    categoria: z
      .string()
      .trim()
      .min(1, "Selecione uma categoria"),
    codigo: z
      .string()
      .trim()
      .regex(/^[A-Za-z0-9_-]+$/, "O código deve conter apenas letras, números, hífen ou sublinhado"),
    quantidade: z
      .number({ invalid_type_error: "A quantidade deve ser um número" })
      .int("A quantidade deve ser um número inteiro")
      .min(0, "A quantidade não pode ser negativa")
      .max(999999, "A quantidade máxima permitida é 999.999"),
    unidade: z.string().default("un"),
    preco: z
      .number({ invalid_type_error: "O preço deve ser um número" })
      .positive("O preço deve ser estritamente maior que zero"),
    dataFabricacao: z
      .string()
      .min(1, "Data de fabricação obrigatória"),
    dataValidade: z
      .string()
      .min(1, "Data de validade obrigatória"),
    fornecedor: z.string().trim().optional().default(""),
  })
  .refine(
    (data) => {
      if (!data.dataFabricacao || !data.dataValidade) return true;
      return new Date(data.dataValidade) >= new Date(data.dataFabricacao);
    },
    {
      message: "A data de validade deve ser posterior ou igual à data de fabricação",
      path: ["dataValidade"],
    }
  );

export type ProductFormData = z.infer<typeof productSchema>;
