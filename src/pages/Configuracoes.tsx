import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import { useTheme } from "next-themes"; // Adicione este import se estiver usando next-themes

const horariosPadrao = {
  manha: [
    { inicio: "07:00", fim: "07:50" },
    { inicio: "08:00", fim: "08:50" },
  ],
  tarde: [
    { inicio: "13:00", fim: "13:50" },
    { inicio: "14:00", fim: "14:50" },
  ],
  noite: [
    { inicio: "19:00", fim: "19:50" },
    { inicio: "20:00", fim: "20:50" },
  ],
};

const horariosSabado = {
  manha: [
    { inicio: "08:00", fim: "08:50" },
    { inicio: "09:00", fim: "09:50" },
  ],
};

const Configuracoes = () => {
  const [horarios, setHorarios] = useState({
    semana: { ...horariosPadrao },
    sabado: { ...horariosSabado },
  });
  const { theme, setTheme } = useTheme(); // Hook do next-themes

  const handleHorarioChange = (
    dia: "semana" | "sabado",
    periodo: string,
    idx: number,
    campo: string,
    valor: string
  ) => {
    setHorarios((prev) => ({
      ...prev,
      [dia]: {
        ...prev[dia],
        [periodo]: prev[dia][periodo].map((h, i) =>
          i === idx ? { ...h, [campo]: valor } : h
        ),
      },
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Configurações</h1>
        <p className="text-muted-foreground">Ajuste as configurações do sistema</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Horários de Funcionamento</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="font-semibold mb-2">Segunda a Sexta</h3>
            {["manha", "tarde", "noite"].flatMap((periodo) =>
              horarios.semana[periodo].map((h, idx) => (
                <div
                  key={`${periodo}-${idx}`}
                  className="flex items-center gap-1 mb-1"
                >
                  <Label className="w-20">{`Horário ${idx + 1 + (periodo === "tarde" ? 2 : periodo === "noite" ? 4 : 0)}`}</Label>
                  <Input
                    type="time"
                    className="w-24"
                    value={h.inicio}
                    onChange={e =>
                      handleHorarioChange("semana", periodo, idx, "inicio", e.target.value)
                    }
                  />
                  <span>-</span>
                  <Input
                    type="time"
                    className="w-24"
                    value={h.fim}
                    onChange={e =>
                      handleHorarioChange("semana", periodo, idx, "fim", e.target.value)
                    }
                  />
                </div>
              ))
            )}
          </div>
          <Separator />
          <div>
            <h3 className="font-semibold mb-2">Sábado</h3>
            {horarios.sabado.manha.map((h, idx) => (
              <div key={`sabado-${idx}`} className="flex items-center gap-1 mb-1">
                <Label className="w-20">{`Horário ${idx + 1}`}</Label>
                <Input
                  type="time"
                  className="w-24"
                  value={h.inicio}
                  onChange={e =>
                    handleHorarioChange("sabado", "manha", idx, "inicio", e.target.value)
                  }
                />
                <span>-</span>
                <Input
                  type="time"
                  className="w-24"
                  value={h.fim}
                  onChange={e =>
                    handleHorarioChange("sabado", "manha", idx, "fim", e.target.value)
                  }
                />
              </div>
            ))}
          </div>
          <Button>Salvar Horários</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Integração WhatsApp</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="whatsapp">Número do WhatsApp</Label>
            <Input id="whatsapp" placeholder="+55 11 99999-9999" />
          </div>
          <div>
            <Label htmlFor="mensagem">Mensagem de Confirmação</Label>
            <Input
              id="mensagem"
              placeholder="Sua reserva foi confirmada para..."
              defaultValue="Olá! Sua reserva foi confirmada."
            />
          </div>
          <Button>Configurar WhatsApp</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tema do Sistema</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <Button
              variant={theme === "light" ? "default" : "outline"}
              onClick={() => setTheme("light")}
            >
              Tema Claro
            </Button>
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              onClick={() => setTheme("dark")}
            >
              Tema Escuro
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Configuracoes;
