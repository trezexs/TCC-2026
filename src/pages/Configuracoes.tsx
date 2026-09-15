import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

export default function Configuracoes() {
  return (
    <div className="max-w-2xl space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold">Configurações</h1>
        <p className="text-muted-foreground text-sm mt-1">Ajuste os parâmetros do sistema</p>
      </div>

      <Card className="border-0 shadow-md">
        <CardHeader><CardTitle className="text-base">Parâmetros de Alerta</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Alerta Leve (dias)</Label>
              <Input type="number" defaultValue={30} />
            </div>
            <div>
              <Label>Desconto Leve (%)</Label>
              <Input type="number" defaultValue={10} />
            </div>
            <div>
              <Label>Alerta Médio (dias)</Label>
              <Input type="number" defaultValue={15} />
            </div>
            <div>
              <Label>Desconto Médio (%)</Label>
              <Input type="number" defaultValue={20} />
            </div>
            <div>
              <Label>Alerta Crítico (dias)</Label>
              <Input type="number" defaultValue={7} />
            </div>
            <div>
              <Label>Desconto Crítico (%)</Label>
              <Input type="number" defaultValue={30} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-0 shadow-md">
        <CardHeader><CardTitle className="text-base">Notificações</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Alertas por e-mail</Label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label>Alerta sonoro no sistema</Label>
            <Switch defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label>Relatório semanal automático</Label>
            <Switch />
          </div>
        </CardContent>
      </Card>

      <Button onClick={() => toast.success("Configurações salvas!")}>Salvar Configurações</Button>
    </div>
  );
}
