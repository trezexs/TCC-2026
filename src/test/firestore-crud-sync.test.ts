import { describe, it, expect, vi } from "vitest";

// Mocking firebase/firestore
const mockDoc = vi.fn((_db, coll, id) => ({ collection: coll, id }));
const mockCollection = vi.fn((_db, name) => ({ name }));
const mockAddDoc = vi.fn(async (_ref, data) => ({ id: "mock-id-123", ...data }));
const mockUpdateDoc = vi.fn(async () => {});
const mockDeleteDoc = vi.fn(async () => {});
const mockOnSnapshot = vi.fn((_ref, callback) => {
  // Simula emissão imediata de um snapshot
  callback({
    docs: [
      {
        id: "prod-abc",
        data: () => ({
          nome: "Iogurte Natural 170g",
          categoria: "Laticínios",
          codigo: "IOG-170",
          quantidade: 15,
          unidade: "un",
          preco: 3.5,
          dataFabricacao: "2026-05-10",
          dataValidade: "2026-06-10",
          fornecedor: "Laticínios do Sul",
        }),
      },
    ],
  });
  return vi.fn(); // Função de unsubscribe
});

vi.mock("firebase/firestore", () => ({
  getFirestore: vi.fn(),
  initializeFirestore: vi.fn(),
  persistentLocalCache: vi.fn(),
  persistentMultipleTabManager: vi.fn(),
  collection: (...args: unknown[]) => mockCollection(...args),
  doc: (...args: unknown[]) => mockDoc(...args),
  addDoc: (...args: unknown[]) => mockAddDoc(...args),
  updateDoc: (...args: unknown[]) => mockUpdateDoc(...args),
  deleteDoc: (...args: unknown[]) => mockDeleteDoc(...args),
  onSnapshot: (...args: unknown[]) => mockOnSnapshot(...args),
  getDocs: vi.fn(),
  query: vi.fn(),
  orderBy: vi.fn(),
  limit: vi.fn(),
  startAfter: vi.fn(),
}));

vi.mock("@/lib/firebase", () => ({
  db: { app: {} },
}));

import {
  addProduto,
  updateProduto,
  deleteProduto,
  subscribeToProdutos,
} from "@/data/products";

describe("Operações de CRUD e Sincronização em Tempo Real (Firestore)", () => {
  it("Cadastro: addProduto deve salvar o produto na coleção 'produtos' e retornar o ID", async () => {
    const novoProduto = {
      nome: "Queijo Minas Padrão",
      categoria: "Laticínios",
      codigo: "QJO-01",
      quantidade: 10,
      unidade: "un",
      preco: 25.9,
      dataFabricacao: "2026-05-01",
      dataValidade: "2026-07-01",
      fornecedor: "Queijaria Serra",
      dataCadastro: "2026-05-01",
    };

    const id = await addProduto(novoProduto);
    expect(id).toBe("mock-id-123");
    expect(mockAddDoc).toHaveBeenCalled();
  });

  it("Edição: updateProduto deve atualizar documento no Firestore com campos higienizados", async () => {
    const dadosAtualizados = {
      nome: "Queijo Minas Padrão Meia Cura",
      quantidade: 8,
      preco: 27.5,
    };

    await updateProduto("mock-id-123", dadosAtualizados);
    expect(mockDoc).toHaveBeenCalledWith(expect.anything(), "produtos", "mock-id-123");
    expect(mockUpdateDoc).toHaveBeenCalledWith(
      expect.objectContaining({ id: "mock-id-123" }),
      expect.objectContaining({
        nome: "Queijo Minas Padrão Meia Cura",
        quantidade: 8,
        preco: 27.5,
      })
    );
  });

  it("Exclusão: deleteProduto deve invocar deleteDoc com a referência correta do documento", async () => {
    await deleteProduto("mock-id-123");
    expect(mockDoc).toHaveBeenCalledWith(expect.anything(), "produtos", "mock-id-123");
    expect(mockDeleteDoc).toHaveBeenCalled();
  });

  it("Sincronização: subscribeToProdutos deve escutar onSnapshot e retornar lista normalizada e unsubscribe", () => {
    let produtosCarregados: unknown[] = [];
    const unsubscribe = subscribeToProdutos((prods) => {
      produtosCarregados = prods;
    });

    expect(mockOnSnapshot).toHaveBeenCalled();
    expect(produtosCarregados).toHaveLength(1);
    expect((produtosCarregados[0] as { nome: string }).nome).toBe("Iogurte Natural 170g");
    expect(typeof unsubscribe).toBe("function");
  });
});
