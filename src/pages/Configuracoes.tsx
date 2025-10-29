import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes"; // Adicione este import se estiver usando next-themes
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";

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

  // Collapsible state for each card to allow minimizing
  const [openHorario, setOpenHorario] = useState<boolean>(true);
  const [openWhatsapp, setOpenWhatsapp] = useState<boolean>(true);
  const [openTema, setOpenTema] = useState<boolean>(true);
  const [openLimites, setOpenLimites] = useState<boolean>(true);
  const [selectedRole, setSelectedRole] = useState<string>("professor");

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

  // Limites de agendamento por categoria (declarados antes do return)
  type Limite = { enabled: boolean; minBeforeDays: number; maxAheadDays: number };
  const defaultLimites: Record<string, Limite> = {
    professor: { enabled: true, minBeforeDays: 1, maxAheadDays: 15 },
    admin: { enabled: false, minBeforeDays: 0, maxAheadDays: 0 },
    coordenacao: { enabled: true, minBeforeDays: 0, maxAheadDays: 30 },
  };

  const [limites, setLimites] = useState<Record<string, Limite>>(defaultLimites);

  // Load saved limits from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem("limitesAgendamento");
      if (raw) {
        const parsed = JSON.parse(raw);
        setLimites((prev) => ({ ...prev, ...parsed }));
      }
    } catch (e) {
      // ignore parse errors
    }
  }, []);

  const saveLimites = () => {
    try {
      localStorage.setItem("limitesAgendamento", JSON.stringify(limites));
    } catch (e) {
      // handle storage error
    }
  };

  const updateLimite = (role: string, patch: Partial<Limite>) => {
    setLimites((prev) => ({ ...prev, [role]: { ...prev[role], ...patch } }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Configurações</h1>
        <p className="text-muted-foreground">Ajuste as configurações do sistema</p>
      </div>

      <Collapsible open={openHorario} onOpenChange={setOpenHorario}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between w-full">
              <CardTitle>Horários de Funcionamento</CardTitle>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" aria-label="Alternar horários">
                  <ChevronDown className={`h-4 w-4 transition-transform ${openHorario ? "rotate-180" : ""}`} />
                </Button>
              </CollapsibleTrigger>
            </div>
          </CardHeader>
          <CollapsibleContent>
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
          </CollapsibleContent>
        </Card>
      </Collapsible>

      <Collapsible open={openWhatsapp} onOpenChange={setOpenWhatsapp}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between w-full">
              <CardTitle>Integração WhatsApp</CardTitle>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" aria-label="Alternar WhatsApp">
                  <ChevronDown className={`h-4 w-4 transition-transform ${openWhatsapp ? "rotate-180" : ""}`} />
                </Button>
              </CollapsibleTrigger>
            </div>
          </CardHeader>
          <CollapsibleContent>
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
          </CollapsibleContent>
        </Card>
      </Collapsible>

      <Collapsible open={openTema} onOpenChange={setOpenTema}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between w-full">
              <CardTitle>Tema do Sistema</CardTitle>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" aria-label="Alternar tema">
                  <ChevronDown className={`h-4 w-4 transition-transform ${openTema ? "rotate-180" : ""}`} />
                </Button>
              </CollapsibleTrigger>
            </div>
          </CardHeader>
          <CollapsibleContent>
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
          </CollapsibleContent>
        </Card>
      </Collapsible>

      {/* Limites de Agendamento */}
      <Collapsible open={openLimites} onOpenChange={setOpenLimites}>
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between w-full">
              <CardTitle>Limites de Agendamento</CardTitle>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" aria-label="Alternar limites">
                  <ChevronDown className={`h-4 w-4 transition-transform ${openLimites ? "rotate-180" : ""}`} />
                </Button>
              </CollapsibleTrigger>
            </div>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">Defina limites mínimos e máximos de agendamento por categoria. Se "Ativar limites" estiver desligado, a categoria não terá restrições de data.</p>

              <div className="md:flex md:items-start md:gap-4">
                <div className="md:w-48">
                  <Label>Categoria</Label>
                  <Select value={selectedRole} onValueChange={(v) => setSelectedRole(v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="professor">Professor</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                      <SelectItem value="coordenacao">Coordenação</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex-1 border rounded-md p-3">
                  {(() => {
                    const cfg = limites[selectedRole];
                    if (!cfg) return <p>Categoria inválida</p>;
                    return (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="capitalize font-medium">{selectedRole === 'coordenacao' ? 'Coordenação' : selectedRole}</div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">Ativar</span>
                            <Switch
                              checked={cfg.enabled}
                              onCheckedChange={(v: boolean) => updateLimite(selectedRole, { enabled: v })}
                            />
                          </div>
                        </div>

                        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 items-end ${!cfg.enabled ? 'opacity-60' : ''}`}>
                          <div>
                            <Label className="mb-1">Dia mínimo antes</Label>
                            <Input
                              type="number"
                              min={0}
                              value={String(cfg.minBeforeDays)}
                              disabled={!cfg.enabled}
                              onChange={(e) => updateLimite(selectedRole, { minBeforeDays: Number(e.target.value) })}
                            />
                            <p className="text-xs text-muted-foreground mt-1">Dias de antecedência exigidos.</p>
                          </div>
                          <div>
                            <Label className="mb-1">Dia máximo à frente</Label>
                            <Input
                              type="number"
                              min={0}
                              value={String(cfg.maxAheadDays)}
                              disabled={!cfg.enabled}
                              onChange={(e) => updateLimite(selectedRole, { maxAheadDays: Number(e.target.value) })}
                            />
                            <p className="text-xs text-muted-foreground mt-1">Máximo de dias a partir de hoje que pode reservar.</p>
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button onClick={saveLimites}>Salvar Limites</Button>
                <Button variant="outline" onClick={() => setLimites(defaultLimites)}>Restaurar Padrões</Button>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>
      </div>
  );
};

export default Configuracoes;
