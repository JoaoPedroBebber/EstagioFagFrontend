import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "next-themes";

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

  const { theme, setTheme } = useTheme();

  // compact "list" / full-screen screens
  const [active, setActive] = useState<null | "horarios" | "whatsapp" | "tema">(null);

  // whatsapp mini state
  const [whatsappNumber, setWhatsappNumber] = useState("");
  const [whatsappMessage, setWhatsappMessage] = useState("Olá! Sua reserva foi confirmada.");

  // local edit copies for save/cancel flow
  const [localHorarios, setLocalHorarios] = useState(horarios);

  const handleHorarioChange = (
    dia: "semana" | "sabado",
    periodo: string,
    idx: number,
    campo: string,
    valor: string
  ) => {
    setLocalHorarios(prev => ({
      ...prev,
      [dia]: {
        ...prev[dia],
        [periodo]: prev[dia][periodo].map((h: any, i: number) =>
          i === idx ? { ...h, [campo]: valor } : h
        ),
      },
    }));
  };

  const openScreen = (name: "horarios" | "whatsapp" | "tema") => {
    // initialize local copies when opening
    if (name === "horarios") setLocalHorarios(horarios);
    setActive(name);
    window.scrollTo(0, 0);
  };

  const saveHorarios = () => {
    setHorarios(localHorarios);
    setActive(null);
  };

  const saveWhatsapp = () => {
    // aqui você pode persistir (API/localStorage)
    setActive(null);
  };

  if (active === "horarios") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setActive(null)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Horários — Edição</h1>
            <p className="text-sm text-muted-foreground">Ajuste os horários do sistema</p>
          </div>
        </div>

        <Card>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">Segunda a Sexta</h3>
              {["manha", "tarde", "noite"].flatMap(periodo =>
                localHorarios.semana[periodo].map((h: any, idx: number) => (
                  <div key={`${periodo}-${idx}`} className="flex items-center gap-2 mb-2">
                    <Label className="w-20">{`Horário ${idx + 1}`}</Label>
                    <Input type="time" className="w-24" value={h.inicio} onChange={e => handleHorarioChange("semana", periodo, idx, "inicio", e.target.value)} />
                    <span>-</span>
                    <Input type="time" className="w-24" value={h.fim} onChange={e => handleHorarioChange("semana", periodo, idx, "fim", e.target.value)} />
                  </div>
                ))
              )}
            </div>

            <Separator />

            <div>
              <h3 className="font-semibold mb-2">Sábado</h3>
              {localHorarios.sabado.manha.map((h: any, idx: number) => (
                <div key={`sab-${idx}`} className="flex items-center gap-2 mb-2">
                  <Label className="w-20">{`Horário ${idx + 1}`}</Label>
                  <Input type="time" className="w-24" value={h.inicio} onChange={e => handleHorarioChange("sabado", "manha", idx, "inicio", e.target.value)} />
                  <span>-</span>
                  <Input type="time" className="w-24" value={h.fim} onChange={e => handleHorarioChange("sabado", "manha", idx, "fim", e.target.value)} />
                </div>
              ))}
            </div>

            <div className="flex gap-2">
              <Button onClick={saveHorarios}>Salvar</Button>
              <Button variant="ghost" onClick={() => setActive(null)}>Cancelar</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (active === "whatsapp") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setActive(null)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Integração WhatsApp</h1>
            <p className="text-sm text-muted-foreground">Configurar número e mensagem de confirmação</p>
          </div>
        </div>

        <Card>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="whatsapp">Número do WhatsApp</Label>
              <Input id="whatsapp" placeholder="+55 11 99999-9999" value={whatsappNumber} onChange={e => setWhatsappNumber(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="mensagem">Mensagem de Confirmação</Label>
              <Input id="mensagem" value={whatsappMessage} onChange={e => setWhatsappMessage(e.target.value)} />
            </div>

            <div className="flex gap-2">
              <Button onClick={saveWhatsapp}>Salvar</Button>
              <Button variant="ghost" onClick={() => setActive(null)}>Cancelar</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (active === "tema") {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setActive(null)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Tema do Sistema</h1>
            <p className="text-sm text-muted-foreground">Escolha tema claro ou escuro</p>
          </div>
        </div>

        <Card>
          <CardContent>
            <div className="flex items-center gap-4">
              <Button variant={theme === "light" ? "default" : "outline"} onClick={() => setTheme("light")}>Tema Claro</Button>
              <Button variant={theme === "dark" ? "default" : "outline"} onClick={() => setTheme("dark")}>Tema Escuro</Button>
            </div>

            <div className="flex gap-2 mt-4">
              <Button onClick={() => setActive(null)}>Ok</Button>
              <Button variant="ghost" onClick={() => setActive(null)}>Voltar</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // default compact list view
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Configurações</h1>
        <p className="text-muted-foreground">Clique em uma configuração para abrir a tela de edição</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Horários de Funcionamento</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Segunda a Sexta & Sábado</p>
            <small className="text-xs text-muted-foreground">Horários salvos serão aplicados ao sistema</small>
          </div>
          <div>
            <Button onClick={() => openScreen("horarios")}>Abrir</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Integração WhatsApp</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Número e mensagem de confirmação</p>
            <small className="text-xs text-muted-foreground">{whatsappNumber || "Nenhum número configurado"}</small>
          </div>
          <div>
            <Button onClick={() => openScreen("whatsapp")}>Abrir</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Tema do Sistema</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Tema atual: {theme}</p>
          </div>
          <div>
            <Button onClick={() => openScreen("tema")}>Abrir</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Configuracoes;
