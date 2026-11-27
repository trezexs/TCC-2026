import { describe, it, expect } from "vitest";
import { productSchema } from "@/lib/validations/productSchema";

describe("RQ03 - Validação de Produto com Schema Zod", () => {
  const validProduct = {
    nome: "Leite Integral 1L",
    categoria: "Laticínios",
    codigo: "LEITE-001",
    quantidade: 50,
    unidade: "un",
    preco: 5.49,
    dataFabricacao: "2026-01-10",
    dataValidade: "2026-06-10",
    fornecedor: "Laticínios Vale",
  };

  it("1. Deve aceitar produto válido com todos os campos e datas corretas", () => {
    const result = productSchema.safeParse(validProduct);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.nome).toBe("Leite Integral 1L");
      expect(result.data.preco).toBe(5.49);
    }
  });

  it("2. Deve rejeitar nome com menos de 2 caracteres ou mais de 100 caracteres", () => {
    const curto = productSchema.safeParse({ ...validProduct, nome: "A" });
    expect(curto.success).toBe(false);

    const longo = productSchema.safeParse({ ...validProduct, nome: "A".repeat(101) });
    expect(longo.success).toBe(false);

    const espacos = productSchema.safeParse({ ...validProduct, nome: "   " });
    expect(espacos.success).toBe(false);
  });

  it("3. Deve rejeitar código com caracteres especiais fora da expressão regular", () => {
    const invalidoArroba = productSchema.safeParse({ ...validProduct, codigo: "PROD@123" });
    expect(invalidoArroba.success).toBe(false);

    const invalidoEspaco = productSchema.safeParse({ ...validProduct, codigo: "PROD 123" });
    expect(invalidoEspaco.success).toBe(false);

    const valido = productSchema.safeParse({ ...validProduct, codigo: "PROD_123-A" });
    expect(valido.success).toBe(true);
  });

  it("4. Deve rejeitar quantidade negativa ou fracionária", () => {
    const negativa = productSchema.safeParse({ ...validProduct, quantidade: -1 });
    expect(negativa.success).toBe(false);

    const fracionaria = productSchema.safeParse({ ...validProduct, quantidade: 3.5 });
    expect(fracionaria.success).toBe(false);

    const zero = productSchema.safeParse({ ...validProduct, quantidade: 0 });
    expect(zero.success).toBe(true);
  });

  it("5. Deve rejeitar preço igual a zero ou negativo", () => {
    const zero = productSchema.safeParse({ ...validProduct, preco: 0 });
    expect(zero.success).toBe(false);

    const negativo = productSchema.safeParse({ ...validProduct, preco: -10.5 });
    expect(negativo.success).toBe(false);

    const positivo = productSchema.safeParse({ ...validProduct, preco: 0.01 });
    expect(positivo.success).toBe(true);
  });

  it("6. Deve rejeitar data de validade anterior à data de fabricação", () => {
    const anterior = productSchema.safeParse({
      ...validProduct,
      dataFabricacao: "2026-05-10",
      dataValidade: "2026-05-01",
    });
    expect(anterior.success).toBe(false);
    if (!anterior.success) {
      expect(anterior.error.issues[0].message).toContain("posterior ou igual");
    }

    const mesmaData = productSchema.safeParse({
      ...validProduct,
      dataFabricacao: "2026-05-10",
      dataValidade: "2026-05-10",
    });
    expect(mesmaData.success).toBe(true);
  });
});
