import { useState, useMemo } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";

// Simule equipamentos cadastrados (depois pode vir de contexto, props ou API)
const equipamentosCadastrados = [
  { id: 1, nome: "Projetor" },
  { id: 2, nome: "Lousa" },
  { id: 3, nome: "Ar Condicionado" },
  { id: 4, nome: "Computadores" },
  { id: 5, nome: "Sistema de Som" },
  { id: 6, nome: "Microfone" },
  { id: 7, nome: "Tablet" },
  { id: 8, nome: "Caixa de Som" },
  // ...outros equipamentos cadastrados...
];

const Salas = () => {
  const [salas, setSalas] = useState([
    { id: 1, nome: "Sala 101", capacidade: 30, tipo: "Sala de Aula", equipamentos: ["Projetor", "Lousa"] },
    { id: 2, nome: "Sala 203", capacidade: 40, tipo: "Sala de Aula", equipamentos: ["Projetor", "Ar Condicionado"] },
    { id: 3, nome: "Auditório A", capacidade: 150, tipo: "Auditório", equipamentos: ["Sistema de Som", "Projetor"] },
    { id: 4, nome: "Lab 305", capacidade: 25, tipo: "Laboratório", equipamentos: ["Computadores", "Projetor"] },
    { id: 5, nome: "Sala 102", capacidade: 35, tipo: "Sala de Aula", equipamentos: ["Lousa"] },
    { id: 6, nome: "Sala 204", capacidade: 45, tipo: "Sala de Aula", equipamentos: ["Projetor"] },
    { id: 7, nome: "Lab 306", capacidade: 20, tipo: "Laboratório", equipamentos: ["Computadores"] },
    { id: 8, nome: "Sala 301", capacidade: 50, tipo: "Sala de Aula", equipamentos: ["Ar Condicionado"] },
    { id: 9, nome: "Auditório B", capacidade: 200, tipo: "Auditório", equipamentos: ["Sistema de Som"] },
    { id: 10, nome: "Sala 401", capacidade: 28, tipo: "Sala de Aula", equipamentos: ["Projetor", "Lousa", "Ar Condicionado"] },
    { id: 11, nome: "Sala 402", capacidade: 32, tipo: "Sala de Aula", equipamentos: ["Lousa"] },
    { id: 12, nome: "Lab 307", capacidade: 18, tipo: "Laboratório", equipamentos: ["Computadores", "Projetor"] },
  ]);
  const [filtroNome, setFiltroNome] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroEquipamento, setFiltroEquipamento] = useState("");
  const [equipamentosSelecionados, setEquipamentosSelecionados] = useState<number[]>([]);

  // Função para alternar seleção dos equipamentos
  const toggleEquipamento = (id: number) => {
    setEquipamentosSelecionados((prev) =>
      prev.includes(id)
        ? prev.filter((eid) => eid !== id)
        : [...prev, id]
    );
  };

  const tipos = useMemo(() => [...new Set(salas.map(s => s.tipo))], [salas]);
  const equipamentos = useMemo(
    () => [...new Set(salas.flatMap(s => s.equipamentos))],
    [salas]
  );

  const salasFiltradas = salas.filter(sala =>
    sala.nome.toLowerCase().includes(filtroNome.toLowerCase()) &&
    (filtroTipo ? sala.tipo === filtroTipo : true) &&
    (filtroEquipamento ? sala.equipamentos.includes(filtroEquipamento) : true)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gerenciamento de Salas</h1>
          <p className="text-muted-foreground">Cadastro e controle de salas disponíveis</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nova Sala
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cadastrar Nova Sala</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="nome">Nome da Sala</Label>
                <Input id="nome" placeholder="Ex: Sala 101" />
              </div>
              <div>
                <Label htmlFor="capacidade">Capacidade</Label>
                <Input id="capacidade" type="number" placeholder="Ex: 30" />
              </div>
              <div>
                <Label htmlFor="tipo">Tipo</Label>
                <Input id="tipo" placeholder="Ex: Sala de Aula" />
              </div>
              <div>
                <Label>Equipamentos Padrões</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-2 mt-2">
                  {equipamentosCadastrados.map(eq => (
                    <label key={eq.id} className="flex items-center gap-2 text-sm">
                      <Checkbox
                        checked={equipamentosSelecionados.includes(eq.id)}
                        onCheckedChange={() => toggleEquipamento(eq.id)}
                        id={`eq-${eq.id}`}
                      />
                      {eq.nome}
                    </label>
                  ))}
                </div>
                <small className="text-xs text-muted-foreground">
                  Selecione os equipamentos padrões para esta sala.
                </small>
              </div>
              <Button className="w-full">Cadastrar Sala</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle>Filtros de Busca</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <Label>Nome</Label>
              <Input
                placeholder="Buscar por nome"
                value={filtroNome}
                onChange={e => setFiltroNome(e.target.value)}
              />
            </div>
            <div>
              <Label>Tipo</Label>
              <select
                className="w-full border rounded h-10 px-2"
                value={filtroTipo}
                onChange={e => setFiltroTipo(e.target.value)}
              >
                <option value="">Todos</option>
                {tipos.map(tipo => (
                  <option key={tipo} value={tipo}>{tipo}</option>
                ))}
              </select>
            </div>
            <div>
              <Label>Equipamento</Label>
              <select
                className="w-full border rounded h-10 px-2"
                value={filtroEquipamento}
                onChange={e => setFiltroEquipamento(e.target.value)}
              >
                <option value="">Todos</option>
                {equipamentos.map(eq => (
                  <option key={eq} value={eq}>{eq}</option>
                ))}
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid de Salas */}
      <div className="w-full">
        <div
          style={{
            maxHeight: "420px",
            overflowY: "auto",
            borderRadius: "0.5rem",
            border: "1px solid #e5e7eb",
          }}
          className="bg-card text-card-foreground"
        >
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Capacidade</TableHead>
                <TableHead>Equipamentos</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {salasFiltradas.map((sala) => (
                <TableRow key={sala.id}>
                  <TableCell>{sala.nome}</TableCell>
                  <TableCell>{sala.tipo}</TableCell>
                  <TableCell>{sala.capacidade}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-1">
                      {sala.equipamentos.map((eq, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
                        >
                          {eq}
                        </span>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Pencil className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
              {salasFiltradas.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                    Nenhuma sala encontrada com os filtros selecionados.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default Salas;
