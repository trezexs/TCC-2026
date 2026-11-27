import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import {
  normalizeDateString,
  formatarData,
  getDiasRestantes,
  getNivelAlerta,
  getDescontoSugerido,
  getStatus,
} from "@/data/products";

describe("Lógica de Produtos e Validade (products.ts)", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // Fixa a data atual de teste em 2026-06-01 à meia-noite no fuso local
    vi.setSystemTime(new Date(2026, 5, 1, 0, 0, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  describe("normalizeDateString", () => {
    it("1. Deve converter string ISO contendo T para formato YYYY-MM-DD", () => {
      expect(normalizeDateString("2026-06-15T10:30:00Z")).toBe("2026-06-15");
    });

    it("2. Deve converter formato brasileiro DD/MM/YYYY para YYYY-MM-DD", () => {
      expect(normalizeDateString("15/06/2026")).toBe("2026-06-15");
    });

    it("3. Deve converter objeto Date nativo para YYYY-MM-DD", () => {
      const date = new Date("2026-12-25T00:00:00Z");
      expect(normalizeDateString(date)).toBe("2026-12-25");
    });

    it("4. Deve tratar objeto com seconds (Firestore Timestamp) retornando YYYY-MM-DD", () => {
      const ts = { seconds: 1780000000 };
      expect(normalizeDateString(ts)).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });

    it("5. Deve retornar string vazia para valores nulos, indefinidos ou inválidos", () => {
      expect(normalizeDateString(null)).toBe("");
      expect(normalizeDateString(undefined)).toBe("");
      expect(normalizeDateString("")).toBe("");
    });
  });

  describe("formatarData", () => {
    it("6. Deve formatar string YYYY-MM-DD para DD/MM/YYYY", () => {
      expect(formatarData("2026-06-15")).toBe("15/06/2026");
    });

    it("7. Deve retornar '—' para datas indefinidas ou vazias", () => {
      expect(formatarData(undefined)).toBe("—");
      expect(formatarData("")).toBe("—");
      expect(formatarData(null)).toBe("—");
    });

    it("8. Deve formatar corretamente objeto Date nativo", () => {
      const d = new Date("2026-08-20T12:00:00");
      expect(formatarData(d)).toBe("20/08/2026");
    });
  });

  describe("getDiasRestantes", () => {
    it("9. Deve retornar número negativo para produtos vencidos", () => {
      const dias = getDiasRestantes("2026-05-25");
      expect(dias).toBeLessThan(0);
    });

    it("10. Deve retornar número positivo de dias para data futura", () => {
      const dias = getDiasRestantes("2026-06-11");
      expect(dias).toBe(10);
    });

    it("11. Deve retornar 999 para datas nulas ou inválidas como tolerância a falhas", () => {
      expect(getDiasRestantes(null)).toBe(999);
      expect(getDiasRestantes("data-invalida")).toBe(999);
    });
  });

  describe("getNivelAlerta", () => {
    it("12. Deve classificar como 'vencido' quando dias < 0", () => {
      expect(getNivelAlerta(-1)).toBe("vencido");
      expect(getNivelAlerta(-10)).toBe("vencido");
    });

    it("13. Deve classificar como 'critico' quando dias <= 7", () => {
      expect(getNivelAlerta(0)).toBe("critico");
      expect(getNivelAlerta(5)).toBe("critico");
      expect(getNivelAlerta(7)).toBe("critico");
    });

    it("14. Deve classificar como 'medio' para dias <= 15 e 'leve' para dias > 15", () => {
      expect(getNivelAlerta(8)).toBe("medio");
      expect(getNivelAlerta(15)).toBe("medio");
      expect(getNivelAlerta(16)).toBe("leve");
      expect(getNivelAlerta(45)).toBe("leve");
    });
  });

  describe("getDescontoSugerido", () => {
    it("15. Deve aplicar descontos escalonados por proximidade do vencimento e bloquear para vencidos", () => {
      // Produtos vencidos têm desconto bloqueado (0%) para cumprimento da legislação sanitária
      expect(getDescontoSugerido(-2)).toBe(0);
      expect(getDescontoSugerido(5)).toBe(30);
      expect(getDescontoSugerido(12)).toBe(20);
      expect(getDescontoSugerido(25)).toBe(10);
      expect(getDescontoSugerido(40)).toBe(0);
    });
  });

  describe("Caso de Teste CT-04: Identificação de Produto Vencido e Bloqueio Comercial Sanitário", () => {
    it("CT-04.1: Deve calcular dias restantes negativos para produtos com validade expirada", () => {
      // Produto com data de validade 2 dias antes da data do sistema (2026-06-01)
      const dias = getDiasRestantes("2026-05-30");
      expect(dias).toBe(-2);
      expect(dias).toBeLessThan(0);
    });

    it("CT-04.2: Deve retornar status 'Vencido' com indicador cromático 'destructive' (vermelho)", () => {
      const status = getStatus(-2);
      expect(status.label).toBe("Vencido");
      expect(status.color).toBe("destructive");
    });

    it("CT-04.3: Deve classificar nível de alerta estritamente como 'vencido'", () => {
      expect(getNivelAlerta(-2)).toBe("vencido");
    });

    it("CT-04.4: Deve bloquear incondicionalmente qualquer desconto promocional (retornando 0%) conforme CDC Art. 18 e ANVISA RDC 216/2004", () => {
      expect(getDescontoSugerido(-1)).toBe(0);
      expect(getDescontoSugerido(-2)).toBe(0);
      expect(getDescontoSugerido(-15)).toBe(0);
      expect(getDescontoSugerido(-60)).toBe(0);
    });
  });
});
