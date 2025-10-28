import { useState } from "react";
import { Plus, Minus, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";

const horariosFixos = [
  { label: "Horário 1", inicio: "07:00", fim: "07:50" },
  { label: "Horário 2", inicio: "08:00", fim: "08:50" },
  { label: "Horário 3", inicio: "13:00", fim: "13:50" },
  { label: "Horário 4", inicio: "14:00", fim: "14:50" },
  { label: "Horário 5", inicio: "19:00", fim: "19:50" },
  { label: "Horário 6", inicio: "20:00", fim: "20:50" },
];

const Reservas = () => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [horariosSelecionados, setHorariosSelecionados] = useState<number[]>([]);
  const [equipamentosSelecionados, setEquipamentosSelecionados] = useState<string[]>([]);
  const [quantidadeEquipamento, setQuantidadeEquipamento] = useState<{ [key: string]: number }>({});
  const [reservas] = useState([
    {
      id: 1,
      sala: "Sala 101",
      data: "2025-01-15",
      horario: "08:00 - 10:00",
      solicitante: "Prof. João Silva",
      status: "confirmada",
    },
    {
      id: 2,
      sala: "Sala 203",
      data: "2025-01-15",
      horario: "10:00 - 12:00",
      solicitante: "Prof. Maria Santos",
      status: "confirmada",
    },
    {
      id: 3,
      sala: "Auditório A",
      data: "2025-01-16",
      horario: "14:00 - 16:00",
      solicitante: "Prof. Carlos Lima",
      status: "pendente",
    },
    {
      id: 4,
      sala: "Sala 101",
      data: "2025-01-20",
      horario: "14:00 - 16:00",
      solicitante: "Prof. Ana Silva",
      status: "confirmada",
    },
  ]);

  // Get dates with reservations
  const reservationDates = reservas.map(r => new Date(r.data).toDateString());
  
  // Filter reservations by selected date
  const filteredReservas = selectedDate 
    ? reservas.filter(r => new Date(r.data).toDateString() === selectedDate.toDateString())
    : reservas;

  // Função para alternar seleção dos horários
  const toggleHorario = (idx: number) => {
    setHorariosSelecionados((prev) =>
      prev.includes(idx) ? prev.filter(i => i !== idx) : [...prev, idx]
    );
  };

  // Simula equipamentos disponíveis (pode vir do contexto/API depois)
  const equipamentosDisponiveis = [
    { id: 1, nome: "Projetor" },
    { id: 2, nome: "Notebook" },
    { id: 3, nome: "Microfone" },
    { id: 4, nome: "Caixa de Som" },
    { id: 5, nome: "Tablet" },
  ];

  // Função para incrementar quantidade
  const incrementar = (equipamentoId: string) => {
    setQuantidadeEquipamento(prev => ({
      ...prev,
      [equipamentoId]: (prev[equipamentoId] || 0) + 1
    }));
  };

  // Função para decrementar quantidade
  const decrementar = (equipamentoId: string) => {
    setQuantidadeEquipamento(prev => ({
      ...prev,
      [equipamentoId]: Math.max((prev[equipamentoId] || 0) - 1, 0)
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Sistema de Reservas</h1>
          <p className="text-muted-foreground">Gerencie as reservas de salas</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nova Reserva
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Criar Nova Reserva</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="sala">Sala</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma sala" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sala101">Sala 101</SelectItem>
                    <SelectItem value="sala203">Sala 203</SelectItem>
                    <SelectItem value="auditorioA">Auditório A</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="data">Data</Label>
                <Input id="data" type="date" />
              </div>
              <div>
                <Label>Horários</Label>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-2">
                  {horariosFixos.map((h, idx) => (
                    <label key={idx} className="flex items-center gap-2 text-sm">
                      <Checkbox
                        checked={horariosSelecionados.includes(idx)}
                        onCheckedChange={() => toggleHorario(idx)}
                        id={`horario-${idx}`}
                      />
                      {h.label} ({h.inicio} - {h.fim})
                    </label>
                  ))}
                </div>
                <small className="text-xs text-muted-foreground">
                  Selecione um ou mais horários para a reserva.
                </small>
              </div>
              <div>
                <Label htmlFor="solicitante">Solicitante</Label>
                <Input id="solicitante" placeholder="Nome do solicitante" />
              </div>
              <div>
                <Label>Equipamentos Necessários</Label>
                <div 
                  className="border rounded-md p-3"
                  style={{
                    maxHeight: "200px",
                    overflowY: "auto",
                  }}
                >
                  <div className="grid gap-4">
                    {equipamentosDisponiveis.map((eq) => (
                      <div key={eq.id} className="flex items-center justify-between">
                        <span className="text-sm">{eq.nome}</span>
                        <div className="flex items-center gap-2">
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => decrementar(eq.nome)}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <Input
                            type="number"
                            min="0"
                            value={quantidadeEquipamento[eq.nome] || 0}
                            onChange={(e) => {
                              const value = parseInt(e.target.value) || 0;
                              setQuantidadeEquipamento(prev => ({
                                ...prev,
                                [eq.nome]: Math.max(0, value)
                              }));
                            }}
                            className="w-16 text-center h-8 px-2"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => incrementar(eq.nome)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <small className="text-xs text-muted-foreground mt-1 block">
                  Selecione a quantidade de cada equipamento necessário
                </small>
              </div>
              <Button className="w-full">Criar Reserva</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Calendar View */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5" />
              Calendário
            </CardTitle>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
              modifiers={{
                reserved: (date) => reservationDates.includes(date.toDateString()),
              }}
              modifiersStyles={{
                reserved: {
                  backgroundColor: 'hsl(var(--primary))',
                  color: 'hsl(var(--primary-foreground))',
                  fontWeight: 'bold',
                }
              }}
            />
          </CardContent>
        </Card>

        {/* Reservations List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarIcon className="h-5 w-5" />
              {selectedDate 
                ? `Reservas - ${selectedDate.toLocaleDateString("pt-BR")}` 
                : "Todas as Reservas"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div
              style={{
                maxHeight: "420px",
                overflowY: "auto",
                borderRadius: "0.5rem",
                border: "1px solid #e5e7eb",
                padding: "1rem"
              }}
              className="bg-card text-card-foreground space-y-4"
            >
              {filteredReservas.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Nenhuma reserva encontrada para esta data
                </p>
              ) : (
                filteredReservas.map((reserva) => (
                  <Card key={reserva.id} className="border-l-4 border-l-primary">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="space-y-1">
                          <h3 className="font-semibold text-lg">{reserva.sala}</h3>
                          <p className="text-sm text-muted-foreground">
                            {new Date(reserva.data).toLocaleDateString("pt-BR")} • {reserva.horario}
                          </p>
                          <p className="text-sm">
                            <span className="font-medium">Solicitante:</span> {reserva.solicitante}
                          </p>
                        </div>
                        <Badge
                          variant={reserva.status === "confirmada" ? "default" : "secondary"}
                          className={
                            reserva.status === "confirmada"
                              ? "bg-success hover:bg-success/90"
                              : "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
                          }
                        >
                          {reserva.status === "confirmada" ? "Confirmada" : "Pendente"}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Reservas;
