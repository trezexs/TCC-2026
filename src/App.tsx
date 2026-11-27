import React, { Suspense, lazy } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ProductProvider } from "@/contexts/ProductContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import AuthGuard from "@/components/AuthGuard";
import AppLayout from "@/components/AppLayout";
import ErrorBoundary from "@/components/ErrorBoundary";
import { Loader2 } from "lucide-react";

// RQ06: Divisão de código por rota (Code splitting com React.lazy e Suspense)
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const Cadastro = lazy(() => import("@/pages/Cadastro"));
const Produtos = lazy(() => import("@/pages/Produtos"));
const Categorias = lazy(() => import("@/pages/Categorias"));
const Alertas = lazy(() => import("@/pages/Alertas"));
const Relatorios = lazy(() => import("@/pages/Relatorios"));
const Configuracoes = lazy(() => import("@/pages/Configuracoes"));
const Login = lazy(() => import("@/pages/Login"));
const NotFound = lazy(() => import("@/pages/NotFound"));

const queryClient = new QueryClient();

function RouteLoader() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}

const App = () => (
  <ErrorBoundary>
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Suspense fallback={<RouteLoader />}>
              <Routes>
                <Route path="/login" element={<Login />} />
                <Route
                  path="/*"
                  element={
                    <AuthGuard>
                      <ProductProvider>
                        <AppLayout>
                          <Suspense fallback={<RouteLoader />}>
                            <Routes>
                              <Route path="/" element={<Dashboard />} />
                              <Route path="/cadastro" element={<Cadastro />} />
                              <Route path="/produtos" element={<Produtos />} />
                              <Route path="/categorias" element={<Categorias />} />
                              <Route path="/alertas" element={<Alertas />} />
                              <Route path="/relatorios" element={<Relatorios />} />
                              <Route path="/configuracoes" element={<Configuracoes />} />
                              <Route path="*" element={<NotFound />} />
                            </Routes>
                          </Suspense>
                        </AppLayout>
                      </ProductProvider>
                    </AuthGuard>
                  }
                />
              </Routes>
            </Suspense>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;
