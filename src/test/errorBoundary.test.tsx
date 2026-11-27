import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";
import { ErrorBoundary } from "@/components/ErrorBoundary";

function ProblematicComponent({ shouldThrow }: { shouldThrow: boolean }) {
  if (shouldThrow) {
    throw new Error("Simulação de falha crítica de renderização");
  }
  return <div>Conteúdo renderizado com sucesso</div>;
}

describe("RQ02 - Resiliência do ErrorBoundary", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("1. Deve renderizar os filhos normalmente quando nenhuma exceção for lançada", () => {
    render(
      <ErrorBoundary>
        <ProblematicComponent shouldThrow={false} />
      </ErrorBoundary>
    );

    expect(screen.getByText("Conteúdo renderizado com sucesso")).toBeInTheDocument();
  });

  it("2. Deve interceptar erro de renderização e exibir interface de contingência com role alert", () => {
    render(
      <ErrorBoundary>
        <ProblematicComponent shouldThrow={true} />
      </ErrorBoundary>
    );

    expect(screen.getByRole("alert")).toBeInTheDocument();
    expect(screen.getByText(/Ops! Algo deu errado/i)).toBeInTheDocument();
    expect(screen.getByText(/Recarregar Página/i)).toBeInTheDocument();
  });
});
