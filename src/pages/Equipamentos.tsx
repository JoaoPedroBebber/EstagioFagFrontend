import { useState, useMemo } from "react";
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
import { Badge } from "@/components/ui/badge";

type Sala = { id: number; nome: string };
type Equip = {
  id: number;
  nome: string;
  salaId: number;
  patrimonio: string;
  categoria: string;
  quantidade: number;
  disponivel: number;
};
type LoanRecord = {
  id: number;
  equipId: number;
  quantidade: number;
  emprestadoPor?: string;
  data: string;
  devolvido: boolean;
  devolvidoEm?: string | null;
};

const initialEquipamentos: Equip[] = [
  { id: 1, nome: "Projetor Epson", salaId: 1, patrimonio: "P-1001", categoria: "Audiovisual", quantidade: 2, disponivel: 2 },
  { id: 3, nome: "Sistema de Som", salaId: 1, patrimonio: "S-1001", categoria: "Audiovisual", quantidade: 5, disponivel: 4 },
  { id: 6, nome: "Projetor BenQ", salaId: 1, patrimonio: "P-1002", categoria: "Audiovisual", quantidade: 7, disponivel: 5 },
  { id: 9, nome: "Tablet Samsung", salaId: 1, patrimonio: "T-1001", categoria: "Informática", quantidade: 6, disponivel: 4 },
  { id: 11, nome: "Projetor Sony", salaId: 1, patrimonio: "P-1003", categoria: "Audiovisual", quantidade: 4, disponivel: 2 },
  { id: 15, nome: "Tablet Apple", salaId: 1, patrimonio: "T-1002", categoria: "Informática", quantidade: 3, disponivel: 1 },
  { id: 17, nome: "Caixa JBL", salaId: 1, patrimonio: "CJ-1001", categoria: "Audiovisual", quantidade: 6, disponivel: 4 },
];

const Equipamentos = () => {
  // fixar apenas depósito da TI
  const depositoId = 1;
  const [salas] = useState<Sala[]>([{ id: depositoId, nome: "Depósito T.I." }]);

  // equipamentos e categorias
  const [equipamentos, setEquipamentos] = useState<Equip[]>(initialEquipamentos);
  const [categories, setCategories] = useState<string[]>(() => {
    const initial = Array.from(new Set(initialEquipamentos.map((e) => e.categoria))).filter(Boolean);
    if (!initial.includes("Geral")) initial.push("Geral");
    return initial;
  });

  // UI state
  const [activeCategory, setActiveCategory] = useState<string | null>(null); // null = all minimized
  const [newCategory, setNewCategory] = useState("");
  const [openNew, setOpenNew] = useState(false);

  // filters used inside expanded category view
  const [filtroNome, setFiltroNome] = useState("");
  const [filtroPatrimonio, setFiltroPatrimonio] = useState("");

  // add new category
  const handleAddCategory = () => {
    const cat = newCategory.trim();
    if (!cat) return;
    if (!categories.includes(cat)) setCategories((p) => [...p, cat]);
    setNewCategory("");
  };

  // add equipment (always to depósito)
  const [novoNome, setNovoNome] = useState("");
  const [novoPatrimonio, setNovoPatrimonio] = useState("");
  const [novoCategoria, setNovoCategoria] = useState("");
  const [novoQuantidade, setNovoQuantidade] = useState<number | "">("");

  const handleAddEquipment = () => {
    if (!novoNome || !novoPatrimonio || !novoQuantidade) return;
    const id = Math.max(0, ...equipamentos.map((e) => e.id)) + 1;
    const quantidade = Number(novoQuantidade);
    const categoria = novoCategoria || (activeCategory ?? "Geral");
    if (!categories.includes(categoria)) setCategories((p) => [...p, categoria]);
    const novo: Equip = {
      id,
      nome: novoNome,
      salaId: depositoId,
      patrimonio: novoPatrimonio,
      categoria,
      quantidade,
      disponivel: quantidade,
    };
    setEquipamentos((p) => [novo, ...p]);
    setNovoNome("");
    setNovoPatrimonio("");
    setNovoCategoria("");
    setNovoQuantidade("");
    setOpenNew(false);
    // if user added equipment from outside category, optionally open it
    if (!activeCategory) setActiveCategory(categoria);
  };

  // remove equipment
  const handleRemove = (id: number) => setEquipamentos((p) => p.filter((e) => e.id !== id));

  // derived lists
  const categoriesToShow = useMemo(() => {
    const uniq = Array.from(new Set(categories));
    const geralIdx = uniq.indexOf("Geral");
    if (geralIdx >= 0) {
      uniq.splice(geralIdx, 1);
      uniq.unshift("Geral"); // colocar "Geral" primeiro
    }
    return uniq;
  }, [categories]);

  // items for active category (or empty if none)
  const equipamentosAtivos = useMemo(() => {
    if (!activeCategory) return [];
    return equipamentos.filter(
      (eq) =>
        eq.categoria === activeCategory &&
        eq.salaId === depositoId &&
        eq.nome.toLowerCase().includes(filtroNome.toLowerCase()) &&
        (filtroPatrimonio ? eq.patrimonio.toLowerCase().includes(filtroPatrimonio.toLowerCase()) : true)
    );
  }, [equipamentos, activeCategory, filtroNome, filtroPatrimonio]);

  // edit / manage categories: rename -> update equipments and categories
  const handleRenameCategory = (oldName: string, newNameRaw: string) => {
    const newName = newNameRaw.trim();
    if (!newName || newName === oldName) return;
    setEquipamentos((p) => p.map((e) => (e.categoria === oldName ? { ...e, categoria: newName } : e)));
    setCategories((p) => Array.from(new Set(p.map((c) => (c === oldName ? newName : c)))));
    if (activeCategory === oldName) setActiveCategory(newName);
  };

  // delete category with typed confirmation
  const handleDeleteCategory = (name: string) => {
    if (name === "Geral") {
      window.alert('A categoria "Geral" não pode ser removida.');
      return;
    }
    const confirmKey = window.prompt(`Para confirmar remoção da categoria "${name}" e mover seus equipamentos para "Geral", digite CONFIRMAR:`);
    if (confirmKey !== "CONFIRMAR") {
      return;
    }
    setEquipamentos((p) => p.map((e) => (e.categoria === name ? { ...e, categoria: "Geral" } : e)));
    setCategories((p) => p.filter((c) => c !== name));
    if (activeCategory === name) setActiveCategory(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Depósito T.I. — Estoque de Equipamentos</h1>
          <p className="text-muted-foreground">Gerencie categorias e equipamentos — clique numa categoria para abrir</p>
        </div>

        <div>
          {/* botão "Novo Equipamento" removido do cabeçalho conforme solicitado */}
        </div>
      </div>

      {/* If no category is active: show compact view with category tiles and nova categoria acima */}
      {!activeCategory && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Categorias</CardTitle>
            </CardHeader>
            <CardContent>
              {/* moved cadastro de nova categoria para cima */}
              <div className="mb-4">
                <Label>Nova categoria</Label>
                <div className="flex gap-2 mt-2">
                  <Input placeholder="Nome da categoria" value={newCategory} onChange={(e) => setNewCategory(e.target.value)} />
                  <Button onClick={handleAddCategory}>Adicionar</Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {categoriesToShow.map((c) => (
                  <div key={c} className="border rounded p-3 w-48">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{c}</div>
                      <div className="text-sm text-muted-foreground">{equipamentos.filter((e) => e.categoria === c).length}</div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button size="sm" onClick={() => { setActiveCategory(c); setFiltroNome(""); setFiltroPatrimonio(""); }}>Abrir</Button>
                      {c !== "Geral" && (
                        <Button size="sm" variant="ghost" onClick={() => handleDeleteCategory(c)}>Remover</Button>
                      )}
                    </div>
                  </div>
                ))}
                {categoriesToShow.length === 0 && <div className="text-sm text-muted-foreground">Nenhuma categoria</div>}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {/* Expanded category view (shows filters + grid for that category) */}
      {activeCategory && (
        <div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => setActiveCategory(null)}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h2 className="text-2xl font-semibold">{activeCategory}</h2>
              <p className="text-sm text-muted-foreground">Equipamentos desta categoria</p>
            </div>
            <div className="ml-auto flex gap-2">
              {/* botão de novo equipamento aparece apenas dentro da categoria expandida */}
              <Button onClick={() => setOpenNew(true)}>Novo equipamento</Button>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Filtros</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label>Nome</Label>
                  <Input placeholder="Buscar por nome" value={filtroNome} onChange={(e) => setFiltroNome(e.target.value)} />
                </div>
                <div>
                  <Label>Patrimônio</Label>
                  <Input placeholder="Buscar por patrimônio" value={filtroPatrimonio} onChange={(e) => setFiltroPatrimonio(e.target.value)} />
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="w-full">
            <div style={{ maxHeight: "520px", overflowY: "auto", borderRadius: "0.5rem", border: "1px solid #e5e7eb" }} className="bg-card text-card-foreground mt-2">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nome</TableHead>
                    <TableHead>Patrimônio</TableHead>
                    <TableHead>Categoria</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Ações</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {equipamentosAtivos.map((eq) => (
                    <TableRow key={eq.id}>
                      <TableCell className="font-medium">{eq.nome}</TableCell>
                      <TableCell>{eq.patrimonio}</TableCell>
                      <TableCell>{eq.categoria}</TableCell>
                      <TableCell>
                        <Badge variant={eq.disponivel > 0 ? "default" : "destructive"} className={eq.disponivel > 0 ? "bg-success hover:bg-success/90" : ""}>
                          {eq.disponivel > 0 ? "Disponível" : "Indisponível"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => {/* abrir diálogo empréstimo, não implementado aqui */}} disabled={eq.disponivel === 0}>
                            <Plus className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" onClick={() => handleRemove(eq.id)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                  {equipamentosAtivos.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                        Nenhum equipamento nesta categoria.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* small management actions for this category */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Gerenciar categoria</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 items-center">
                <Input className="w-64" placeholder="Renomear categoria" defaultValue={activeCategory} onBlur={(e) => handleRenameCategory(activeCategory, e.target.value)} />
                {activeCategory !== "Geral" ? (
                  <Button variant="ghost" onClick={() => handleDeleteCategory(activeCategory)}>Remover (mover p/ Geral)</Button>
                ) : (
                  <Button variant="ghost" disabled>Não removível</Button>
                )}
                <Button onClick={() => { setActiveCategory(null); }}>Minimizar</Button>
              </div>
            </CardContent>
          </Card>

          {/* Dialog para cadastrar equipamento (aberto por setOpenNew(true)) */}
          <Dialog open={openNew} onOpenChange={setOpenNew}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Cadastrar Equipamento (Depósito T.I.)</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label>Nome</Label>
                  <Input value={novoNome} onChange={(e) => setNovoNome(e.target.value)} />
                </div>
                <div>
                  <Label>Patrimônio</Label>
                  <Input value={novoPatrimonio} onChange={(e) => setNovoPatrimonio(e.target.value)} />
                </div>
                <div>
                  <Label>Categoria</Label>
                  <Input value={novoCategoria || activeCategory || ""} onChange={(e) => setNovoCategoria(e.target.value)} placeholder="Ex: Audiovisual" />
                </div>
                <div>
                  <Label>Quantidade</Label>
                  <Input type="number" value={novoQuantidade} onChange={(e) => setNovoQuantidade(Number(e.target.value) || "")} />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleAddEquipment} className="w-full">Cadastrar</Button>
                  <Button variant="ghost" onClick={() => setOpenNew(false)}>Cancelar</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      )}
    </div>
  );
};

export default Equipamentos;
