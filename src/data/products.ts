import { differenceInDays, format } from "date-fns";
import { collection, getDocs, addDoc, doc, deleteDoc } from "firebase/firestore";
import { db } from "../lib/firebase";

export interface Product {
  id?: string;
  nome: string;
  categoria: string;
  codigo: string;
  quantidade: number;
  unidade: string;
  preco: number;
  precoComDesconto?: number;
  descontoAplicado?: number;
  dataFabricacao: string;
  dataValidade: string;
  fornecedor: string;
  dataCadastro: string;
}

export interface Alerta {
  id: string;
  produtoId: string;
  produto: Product;
  diasRestantes: number;
  nivelAlerta: "leve" | "medio" | "critico" | "vencido";
  descontoSugerido: number;
  dataAlerta: string;
}

// ─── Utilitários de Data Seguros ──────────────────────────────────────────────

/** Converte com segurança datas de vários formatos (Firestore Timestamp, ISO, string) para 'YYYY-MM-DD' */
export function normalizeDateString(val: unknown): string {
  if (!val) return "";
  try {
    // Caso 1: Objeto Timestamp do Firestore com método toDate()
    if (typeof val === "object" && val !== null && "toDate" in val && typeof (val as { toDate: () => Date }).toDate === "function") {
      return (val as { toDate: () => Date }).toDate().toISOString().split("T")[0];
    }
    // Caso 2: Objeto Timestamp serializado com propriedade seconds
    if (typeof val === "object" && val !== null && "seconds" in val && typeof (val as { seconds: number }).seconds === "number") {
      return new Date((val as { seconds: number }).seconds * 1000).toISOString().split("T")[0];
    }
    // Caso 3: String
    if (typeof val === "string") {
      if (val.includes("T")) return val.split("T")[0];
      if (val.includes("/")) {
        const parts = val.split("/");
        if (parts.length === 3) {
          return `${parts[2]}-${parts[1].padStart(2, "0")}-${parts[0].padStart(2, "0")}`;
        }
      }
      return val.trim();
    }
    // Caso 4: Objeto Date nativo
    if (val instanceof Date && !isNaN(val.getTime())) {
      return val.toISOString().split("T")[0];
    }
  } catch {
    return "";
  }
  return "";
}

/** Formata com segurança a data para o padrão 'DD/MM/YYYY', sem risco de RangeError */
export function formatarData(dataValidade?: unknown): string {
  if (!dataValidade) return "—";
  try {
    // Timestamp do Firestore
    if (typeof dataValidade === "object" && dataValidade !== null && "toDate" in dataValidade) {
      return format((dataValidade as { toDate: () => Date }).toDate(), "dd/MM/yyyy");
    }
    if (typeof dataValidade === "object" && dataValidade !== null && "seconds" in dataValidade) {
      return format(new Date((dataValidade as { seconds: number }).seconds * 1000), "dd/MM/yyyy");
    }
    if (typeof dataValidade === "string" && dataValidade.trim()) {
      const clean = dataValidade.split("T")[0];
      const parts = clean.split("-");
      if (parts.length === 3 && parts[0].length === 4) {
        return `${parts[2].padStart(2, "0")}/${parts[1].padStart(2, "0")}/${parts[0]}`;
      }
      const d = new Date(dataValidade);
      if (!isNaN(d.getTime())) {
        return format(d, "dd/MM/yyyy");
      }
    }
    if (dataValidade instanceof Date && !isNaN(dataValidade.getTime())) {
      return format(dataValidade, "dd/MM/yyyy");
    }
  } catch {
    return "—";
  }
  return "—";
}

/** Calcula os dias restantes até a data de validade com total tolerância a falhas */
export function getDiasRestantes(dataValidade?: unknown): number {
  if (!dataValidade) return 999;
  try {
    let date: Date | null = null;
    if (typeof dataValidade === "object" && dataValidade !== null && "toDate" in dataValidade) {
      date = (dataValidade as { toDate: () => Date }).toDate();
    } else if (typeof dataValidade === "object" && dataValidade !== null && "seconds" in dataValidade) {
      date = new Date((dataValidade as { seconds: number }).seconds * 1000);
    } else if (typeof dataValidade === "string" && dataValidade.trim()) {
      const parts = dataValidade.split("T")[0].split("-");
      if (parts.length === 3 && parts[0].length === 4) {
        date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      } else {
        const d = new Date(dataValidade);
        if (!isNaN(d.getTime())) date = d;
      }
    } else if (dataValidade instanceof Date && !isNaN(dataValidade.getTime())) {
      date = dataValidade;
    }

    if (!date || isNaN(date.getTime())) return 999;
    return differenceInDays(date, new Date());
  } catch {
    return 999;
  }
}

export function getNivelAlerta(dias: number): "leve" | "medio" | "critico" | "vencido" {
  if (dias < 0) return "vencido";
  if (dias <= 7) return "critico";
  if (dias <= 15) return "medio";
  return "leve";
}

export function getDescontoSugerido(dias: number): number {
  if (dias < 0) return 50;
  if (dias <= 7) return 30;
  if (dias <= 15) return 20;
  if (dias <= 30) return 10;
  return 0;
}

export function getStatus(dias: number): { label: string; color: string } {
  if (dias < 0) return { label: "Vencido", color: "destructive" };
  if (dias <= 7) return { label: "Crítico", color: "destructive" };
  if (dias <= 15) return { label: "Próximo", color: "warning" };
  if (dias <= 30) return { label: "Atenção", color: "accent" };
  return { label: "Normal", color: "success" };
}

export const categorias = ["Laticínios", "Mercearia", "Carnes", "Padaria", "Bebidas", "Frios"];

// ─── CRUD Firestore com Normalização e Proteção ───────────────────────────────

/** Busca todos os produtos da coleção "produtos" normalizando campos para evitar crashes */
export async function getProdutos(): Promise<Product[]> {
  const snap = await getDocs(collection(db, "produtos"));
  return snap.docs.map((d) => {
    const data = d.data() as Record<string, unknown>;
    return {
      id: d.id,
      nome: String(data.nome || "Produto sem nome"),
      categoria: String(data.categoria || "Geral"),
      codigo: String(data.codigo || ""),
      quantidade: Number(data.quantidade || 0),
      unidade: String(data.unidade || "un"),
      preco: Number(data.preco || 0),
      precoComDesconto: data.precoComDesconto ? Number(data.precoComDesconto) : undefined,
      descontoAplicado: data.descontoAplicado ? Number(data.descontoAplicado) : undefined,
      dataFabricacao: normalizeDateString(data.dataFabricacao),
      dataValidade: normalizeDateString(data.dataValidade),
      fornecedor: String(data.fornecedor || ""),
      dataCadastro: normalizeDateString(data.dataCadastro) || new Date().toISOString().split("T")[0],
    };
  });
}

/** Adiciona um novo produto e retorna o ID gerado pelo Firestore. */
export async function addProduto(produto: Omit<Product, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "produtos"), produto);
  return ref.id;
}

/** Remove um produto pelo seu ID de documento. */
export async function deleteProduto(id: string): Promise<void> {
  await deleteDoc(doc(db, "produtos", id));
}