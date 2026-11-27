import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("ErrorBoundary capturou um erro não tratado:", error, errorInfo);
    this.setState({ errorInfo });
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-background">
          <Card
            role="alert"
            aria-live="assertive"
            aria-atomic="true"
            className="w-full max-w-lg shadow-lg border-destructive/30"
          >
            <CardHeader className="flex flex-row items-center gap-3">
              <div className="p-2.5 rounded-full bg-destructive/10 text-destructive">
                <AlertTriangle className="h-6 w-6" />
              </div>
              <div>
                <CardTitle className="text-xl">Ops! Algo deu errado ao carregar</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  Ocorreu um erro inesperado durante a exibição desta página.
                </p>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {this.state.error && (
                <div className="p-3 bg-muted rounded-md text-xs font-mono text-destructive break-all max-h-40 overflow-auto">
                  {this.state.error.toString()}
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <Button onClick={this.handleReset} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  Recarregar Página
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    window.location.href = "/";
                  }}
                >
                  Ir para o Início
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

