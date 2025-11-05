import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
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

type EquipmentItem = {
  id: number;
  nome: string;
  categoria?: string;
  patrimonio?: string;
};

type SalaType = {
  id: number;
  nome: string;
  tipo?: string; // categoria da sala (Geral, Sala de Aula, Laboratorio, Auditorio...)
  capacidade?: number;
  equipamentos: EquipmentItem[];
};

const initialSalas: SalaType[] = [
  { id: 1, nome: "Sala 101", tipo: "Sala de Aula", capacidade: 30, equipamentos: [{ id: 1001, nome: "Projetor Epson", categoria: "Audiovisual", patrimonio: "P-1001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 2, nome: "Sala 203", tipo: "Sala de Aula", capacidade: 40, equipamentos: [{ id: 2001, nome: "Ar Condicionado", categoria: "Infra", patrimonio: "AC-2001" }] },
  { id: 3, nome: "Auditório A", tipo: "Auditorio", capacidade: 150, equipamentos: [{ id: 3001, nome: "Sistema de Som", categoria: "Audiovisual", patrimonio: "S-3001" }] },
];

const defaultCategories = ["Geral", "Sala de Aula", "Laboratorio", "Auditorio"];

const Salas = () => {
  const [salas, setSalas] = useState<SalaType[]>(initialSalas);

  // categorias gerenciáveis
  const [categories, setCategories] = useState<string[]>(() => {
    // merge defaults with any existing tipos in initialSalas
    const fromSalas = Array.from(new Set(initialSalas.map(s => s.tipo).filter(Boolean) as string[]));
    const merged = Array.from(new Set([...defaultCategories, ...fromSalas]));
    return merged;
  });
  const [newCategory, setNewCategory] = useState("");

  // Dialogs: category dialog (lista de salas da categoria) e room dialog (detalhes / equipamentos)
  const [categoryDialogOpen, setCategoryDialogOpen] = useState(false);
  const [dialogCategory, setDialogCategory] = useState<string | null>(null);

  const [roomDialogOpen, setRoomDialogOpen] = useState(false);
  const [dialogSalaId, setDialogSalaId] = useState<number | null>(null);

  // active sala (quando abrir gerenciador de equipamentos)
  const [activeSala, setActiveSala] = useState<SalaType | null>(null);

  // inputs para criar sala (usado dentro category dialog)
  const [novoNomeSala, setNovoNomeSala] = useState("");
  const [novaCapacidade, setNovaCapacidade] = useState<number | "">("");

  // mini-grid filter (quando muitas salas)
  const [filtroSala, setFiltroSala] = useState("");
  const salasNaCategoriaFiltradas = useMemo(() => {
    if (!dialogCategory) return [];
    const list = dialogCategory === "Geral" ? salas.filter(s => !s.tipo) : salas.filter(s => s.tipo === dialogCategory);
    if (!filtroSala.trim()) return list;
    return list.filter(s => s.nome.toLowerCase().includes(filtroSala.toLowerCase()));
  }, [salas, dialogCategory, filtroSala]);
  
  // inputs para equipamento (usado dentro activeSala view)
  const [novoEqNome, setNovoEqNome] = useState("");
  const [novoEqCategoria, setNovoEqCategoria] = useState("");
  const [novoEqPatrimonio, setNovoEqPatrimonio] = useState("");

  const salasVisiveis = useMemo(() => salas, [salas]);

  // helpers
  const getSalaById = (id?: number | null) => salas.find(s => s.id === id) ?? null;

  // categories
  const handleAddCategory = () => {
    const c = newCategory.trim();
    if (!c) return;
    if (!categories.includes(c)) setCategories(p => [...p, c]);
    setNewCategory("");
  };
  const handleDeleteCategory = (c: string) => {
    if (defaultCategories.includes(c)) return; // proteger defaults
    const confirmKey = window.prompt(`Digite CONFIRMAR para remover a categoria "${c}" e mover suas salas para "Geral":`);
    if (confirmKey !== "CONFIRMAR") return;
    setSalas(prev => prev.map(s => s.tipo === c ? { ...s, tipo: undefined } : s));
    setCategories(prev => prev.filter(x => x !== c));
    if (dialogCategory === c) { setDialogCategory(null); setCategoryDialogOpen(false); }
  };

  // salas
  const handleAddSalaInCategory = (category?: string) => {
    const name = novoNomeSala.trim();
    if (!name) return;
    const id = Math.max(0, ...salas.map(s => s.id)) + 1;
    const sala: SalaType = {
      id,
      nome: name,
      tipo: category ?? undefined,
      capacidade: Number(novaCapacidade) || undefined,
      equipamentos: [],
    };
    setSalas(p => [sala, ...p]);
    setNovoNomeSala("");
    setNovaCapacidade("");
    // remain in category dialog and show new sala (no auto-open)
  };

  const handleRemoveSala = (id: number) => {
    if (!window.confirm("Remover sala? Esta ação também removerá os equipamentos vinculados.")) return;
    setSalas(p => p.filter(s => s.id !== id));
    if (activeSala?.id === id) setActiveSala(null);
    if (dialogSalaId === id) setDialogSalaId(null);
  };

  // open category dialog (lista de salas)
  const openCategoryDialog = (category: string) => {
    setDialogCategory(category);
    setCategoryDialogOpen(true);
    setNovoNomeSala("");
    setNovaCapacidade("");
  };

  // open room details (equipment manager)
  const openRoomDialog = (salaId: number) => {
    setDialogSalaId(salaId);
    setRoomDialogOpen(true);
  };

  const handleOpenSalaEquipment = (s: SalaType) => {
    setActiveSala(s);
    setRoomDialogOpen(false);
    setCategoryDialogOpen(false);
  };

  // equipamentos
  const handleAddEquipmentToSala = (salaId: number) => {
    const nome = novoEqNome.trim();
    if (!nome) return;
    const newId = Math.max(0, ...salas.flatMap(s => s.equipamentos.map(e => e.id))) + 1;
    const eq: EquipmentItem = { id: newId, nome, categoria: novoEqCategoria || undefined, patrimonio: novoEqPatrimonio || undefined };
    setSalas(prev => prev.map(s => s.id === salaId ? { ...s, equipamentos: [eq, ...s.equipamentos] } : s));
    setActiveSala(prev => prev && prev.id === salaId ? { ...prev, equipamentos: [eq, ...prev.equipamentos] } : prev);
    setNovoEqNome("");
    setNovoEqCategoria("");
    setNovoEqPatrimonio("");
  };

  const handleRemoveEquipment = (salaId: number, equipId: number) => {
    setSalas(prev => prev.map(s => s.id === salaId ? { ...s, equipamentos: s.equipamentos.filter(e => e.id !== equipId) } : s));
    setActiveSala(prev => prev && prev.id === salaId ? { ...prev, equipamentos: prev.equipamentos.filter(e => e.id !== equipId) } : prev);
  };

  // layout
  if (activeSala) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => setActiveSala(null)}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Sala — {activeSala.nome}</h1>
            <p className="text-muted-foreground">Gerencie os equipamentos desta sala</p>
          </div>
        </div>

        <Card>
          <CardHeader><CardTitle>Adicionar equipamento</CardTitle></CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-2 items-end">
              <div>
                <Label>Nome</Label>
                <Input value={novoEqNome} onChange={e => setNovoEqNome(e.target.value)} />
              </div>
              <div>
                <Label>Categoria</Label>
                <Input value={novoEqCategoria} onChange={e => setNovoEqCategoria(e.target.value)} />
              </div>
              <div>
                <Label>Patrimônio</Label>
                <Input value={novoEqPatrimonio} onChange={e => setNovoEqPatrimonio(e.target.value)} />
              </div>
              <div className="flex gap-2">
                <Button onClick={() => handleAddEquipmentToSala(activeSala.id)} className="w-full"><Plus className="mr-2 h-4 w-4" />Adicionar</Button>
                <Button variant="outline" onClick={() => { setNovoEqNome(""); setNovoEqCategoria(""); setNovoEqPatrimonio(""); }} className="w-full">Limpar</Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="w-full">
          <div style={{ maxHeight: "520px", overflowY: "auto", borderRadius: "0.5rem", border: "1px solid #e5e7eb" }} className="bg-card text-card-foreground mt-2">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID</TableHead>
                  <TableHead>Nome</TableHead>
                  <TableHead>Categoria</TableHead>
                  <TableHead>Patrimônio</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {activeSala.equipamentos.map(eq => (
                  <TableRow key={eq.id}>
                    <TableCell>{eq.id}</TableCell>
                    <TableCell className="font-medium">{eq.nome}</TableCell>
                    <TableCell>{eq.categoria ?? "—"}</TableCell>
                    <TableCell>{eq.patrimonio ?? "—"}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon"><Pencil className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" onClick={() => handleRemoveEquipment(activeSala.id, eq.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {activeSala.equipamentos.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-muted-foreground py-8">Nenhum equipamento nesta sala.</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    );
  }

  // main view: categories grid + ability to add category; clicking a category opens category dialog
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Salas</h1>
          <p className="text-muted-foreground">Entre nas categorias, cadastre salas e depois abra uma sala para cadastrar equipamentos e patrimônios.</p>
        </div>
        <div className="flex items-center gap-2">
          <Input placeholder="Nova categoria" value={newCategory} onChange={e => setNewCategory(e.target.value)} />
          <Button onClick={handleAddCategory}>Adicionar categoria</Button>
        </div>
      </div>

      <Card>
        <CardHeader><CardTitle>Categorias</CardTitle></CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map(c => (
              <div key={c} role="button" onClick={() => openCategoryDialog(c)} className="border rounded-lg p-6 cursor-pointer hover:shadow-lg flex flex-col justify-between">
                <div>
                  <div className="font-semibold text-lg">{c}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {c === "Geral" ? salas.filter(s => !s.tipo).length : salas.filter(s => s.tipo === c).length} salas
                  </div>
                </div>
                <div className="mt-4 text-xs text-muted-foreground">Clique para abrir</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* category dialog: lista salas da categoria e formulário para cadastrar salas nessa categoria */}
      <Dialog open={categoryDialogOpen} onOpenChange={setCategoryDialogOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="truncate">{dialogCategory ?? "Categoria"}</DialogTitle>
          </DialogHeader>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* form lateral */}
            <div className="lg:col-span-1">
              <Card>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <Label>Nome da sala</Label>
                      <Input value={novoNomeSala} onChange={e => setNovoNomeSala(e.target.value)} placeholder="Ex: Sala 101" />
                    </div>
                    <div>
                      <Label>Categoria</Label>
                      <Input value={dialogCategory ?? ""} disabled />
                    </div>
                    <div>
                      <Label>Capacidade</Label>
                      <Input type="number" value={novaCapacidade} onChange={e => setNovaCapacidade(Number(e.target.value) || "")} placeholder="Ex: 30" />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={() => handleAddSalaInCategory(dialogCategory ?? undefined)} className="flex-1">Adicionar sala</Button>
                      <Button variant="ghost" onClick={() => { setNovoNomeSala(""); setNovaCapacidade(""); }}>Limpar</Button>
                    </div>
                    {!defaultCategories.includes(dialogCategory ?? "") && dialogCategory && (
                      <div className="mt-2">
                        <Button variant="destructive" onClick={() => handleDeleteCategory(dialogCategory)}>Remover categoria</Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* lista filtrável em maior espaço */}
            <div className="lg:col-span-2">
              <div className="mb-3 flex gap-2">
                <Input placeholder="Filtrar salas..." value={filtroSala} onChange={e => setFiltroSala(e.target.value)} />
                <Button variant="ghost" onClick={() => setFiltroSala("")}>Limpar</Button>
              </div>

              <div className="bg-card rounded-md p-2" style={{ maxHeight: 420, overflowY: "auto" }}>
                {salasNaCategoriaFiltradas.length === 0 ? (
                  <div className="text-sm text-muted-foreground p-4">Nenhuma sala nesta categoria.</div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-2 gap-4">
                    {salasNaCategoriaFiltradas.map(s => (
                      <div key={s.id} className="border rounded-lg p-4 flex flex-col justify-between min-h-[120px]">
                        <div>
                          <div className="font-semibold text-base truncate">{s.nome}</div>
                          <div className="text-xs text-muted-foreground mt-2">Capacidade: {s.capacidade ?? "—"}</div>
                          <div className="text-xs text-muted-foreground mt-1">{s.equipamentos.length} equipamentos</div>
                        </div>
                        <div className="mt-3 flex gap-2">
                          <Button size="sm" className="flex-1" onClick={() => handleOpenSalaEquipment(s)}>Abrir</Button>
                          <Button size="sm" variant="ghost" onClick={() => handleRemoveSala(s.id)}>Remover</Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <Button variant="ghost" onClick={() => setCategoryDialogOpen(false)}>Fechar</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* room dialog: exibe detalhes da sala selecionada (apenas leitura) e botão Abrir para gerenciar equipamentos */}
      <Dialog open={roomDialogOpen} onOpenChange={setRoomDialogOpen}>
        <DialogContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold">{getSalaById(dialogSalaId)?.nome ?? "Sala"}</h3>
                <p className="text-sm text-muted-foreground">Detalhes e ações</p>
              </div>
              <div className="flex gap-2">
                <Button onClick={() => { const s = getSalaById(dialogSalaId); if (s) handleOpenSalaEquipment(s); }}>Abrir</Button>
                {dialogSalaId && <Button variant="ghost" onClick={() => { handleRemoveSala(dialogSalaId); setRoomDialogOpen(false); }}>Remover</Button>}
              </div>
            </div>

            <Card>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-end">
                  <div>
                    <Label>Nome</Label>
                    <Input value={getSalaById(dialogSalaId)?.nome ?? ""} disabled />
                  </div>
                  <div>
                    <Label>Capacidade</Label>
                    <Input value={String(getSalaById(dialogSalaId)?.capacidade ?? "")} disabled />
                  </div>
                  <div>
                    <Label>Equipamentos</Label>
                    <div className="text-sm text-muted-foreground">{getSalaById(dialogSalaId)?.equipamentos.length ?? 0} itens</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Salas;
