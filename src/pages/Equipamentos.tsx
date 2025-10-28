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
import { Badge } from "@/components/ui/badge";

const Equipamentos = () => {
  const [equipamentos] = useState([
    { id: 1, nome: "Projetor Epson", categoria: "Audiovisual", quantidade: 15, disponivel: 12 },
    { id: 2, nome: "Notebook Dell", categoria: "Informática", quantidade: 10, disponivel: 8 },
    { id: 3, nome: "Sistema de Som", categoria: "Audiovisual", quantidade: 5, disponivel: 4 },
    { id: 4, nome: "Câmera de Vídeo", categoria: "Audiovisual", quantidade: 3, disponivel: 3 },
    { id: 5, nome: "Lousa Digital", categoria: "Audiovisual", quantidade: 8, disponivel: 6 },
    { id: 6, nome: "Projetor BenQ", categoria: "Audiovisual", quantidade: 7, disponivel: 5 },
    { id: 7, nome: "PC Lenovo", categoria: "Informática", quantidade: 12, disponivel: 10 },
    { id: 8, nome: "Microfone", categoria: "Audiovisual", quantidade: 20, disponivel: 18 },
    { id: 9, nome: "Tablet Samsung", categoria: "Informática", quantidade: 6, disponivel: 4 },
    { id: 10, nome: "Caixa de Som", categoria: "Audiovisual", quantidade: 9, disponivel: 7 },
    { id: 11, nome: "Projetor Sony", categoria: "Audiovisual", quantidade: 4, disponivel: 2 },
    { id: 12, nome: "Notebook HP", categoria: "Informática", quantidade: 8, disponivel: 6 },
    { id: 13, nome: "Projetor LG", categoria: "Audiovisual", quantidade: 5, disponivel: 5 },
    { id: 14, nome: "PC Dell", categoria: "Informática", quantidade: 14, disponivel: 12 },
    { id: 15, nome: "Tablet Apple", categoria: "Informática", quantidade: 3, disponivel: 1 },
    { id: 16, nome: "Webcam Logitech", categoria: "Audiovisual", quantidade: 10, disponivel: 9 },
    { id: 17, nome: "Caixa JBL", categoria: "Audiovisual", quantidade: 6, disponivel: 4 },
    { id: 18, nome: "Projetor Panasonic", categoria: "Audiovisual", quantidade: 2, disponivel: 1 },
    { id: 19, nome: "Notebook Acer", categoria: "Informática", quantidade: 7, disponivel: 5 },
    { id: 20, nome: "PC HP", categoria: "Informática", quantidade: 11, disponivel: 8 },
  ]);
  const [filtroNome, setFiltroNome] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("");
  const [filtroDisponivel, setFiltroDisponivel] = useState("");

  const categorias = useMemo(
    () => [...new Set(equipamentos.map(e => e.categoria))],
    [equipamentos]
  );

  const equipamentosFiltrados = equipamentos.filter(eq =>
    eq.nome.toLowerCase().includes(filtroNome.toLowerCase()) &&
    (filtroCategoria ? eq.categoria === filtroCategoria : true) &&
    (filtroDisponivel
      ? filtroDisponivel === "disponivel"
        ? eq.disponivel > 0
        : eq.disponivel === 0
      : true)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gerenciamento de Equipamentos</h1>
          <p className="text-muted-foreground">Controle de equipamentos disponíveis</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Equipamento
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cadastrar Novo Equipamento</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="nome">Nome do Equipamento</Label>
                <Input id="nome" placeholder="Ex: Projetor Epson" />
              </div>
              <div>
                <Label htmlFor="categoria">Categoria</Label>
                <Input id="categoria" placeholder="Ex: Audiovisual" />
              </div>
              <div>
                <Label htmlFor="quantidade">Quantidade Total</Label>
                <Input id="quantidade" type="number" placeholder="Ex: 10" />
              </div>
              <Button className="w-full">Cadastrar Equipamento</Button>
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
              <Label>Categoria</Label>
              <select
                className="w-full border rounded h-10 px-2"
                value={filtroCategoria}
                onChange={e => setFiltroCategoria(e.target.value)}
              >
                <option value="">Todas</option>
                {categorias.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <Label>Status</Label>
              <select
                className="w-full border rounded h-10 px-2"
                value={filtroDisponivel}
                onChange={e => setFiltroDisponivel(e.target.value)}
              >
                <option value="">Todos</option>
                <option value="disponivel">Disponível</option>
                <option value="indisponivel">Indisponível</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Grid de Equipamentos */}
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
                <TableHead>Categoria</TableHead>
                <TableHead>Quantidade Total</TableHead>
                <TableHead>Disponível</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {equipamentosFiltrados.map((eq) => (
                <TableRow key={eq.id}>
                  <TableCell className="font-medium">{eq.nome}</TableCell>
                  <TableCell>{eq.categoria}</TableCell>
                  <TableCell>{eq.quantidade}</TableCell>
                  <TableCell>{eq.disponivel}</TableCell>
                  <TableCell>
                    <Badge
                      variant={eq.disponivel > 0 ? "default" : "destructive"}
                      className={eq.disponivel > 0 ? "bg-success hover:bg-success/90" : ""}
                    >
                      {eq.disponivel > 0 ? "Disponível" : "Indisponível"}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {equipamentosFiltrados.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                    Nenhum equipamento cadastrado.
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

export default Equipamentos;
