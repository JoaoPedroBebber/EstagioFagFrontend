import { useState, useMemo } from "react";
import { Plus, Pencil, Trash2, Phone } from "lucide-react";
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

const Usuarios = () => {
  const [usuarios, setUsuarios] = useState([
    { id: 1, nome: "Ana Souza", telefone: "(41) 99999-1111", tipo: "Admin" },
    { id: 2, nome: "Carlos Silva", telefone: "(41) 98888-2222", tipo: "Professor" },
    { id: 3, nome: "Maria Oliveira", telefone: "(41) 97777-3333", tipo: "Coordenação" },
    { id: 4, nome: "João Santos", telefone: "(41) 96666-4444", tipo: "Administrativo" },
    { id: 5, nome: "Fernanda Lima", telefone: "(41) 95555-5555", tipo: "Professor" },
    { id: 5, nome: "Fernanda Lima", telefone: "(41) 95555-5555", tipo: "Professor" },
    { id: 5, nome: "Fernanda Lima", telefone: "(41) 95555-5555", tipo: "Professor" },
    { id: 5, nome: "Fernanda Lima", telefone: "(41) 95555-5555", tipo: "Professor" },
    { id: 5, nome: "Fernanda Lima", telefone: "(41) 95555-5555", tipo: "Professor" },
    { id: 5, nome: "Fernanda Lima", telefone: "(41) 95555-5555", tipo: "Professor" },
  ]);
  const [filtroNome, setFiltroNome] = useState("");
  const [filtroTelefone, setFiltroTelefone] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");

  const tipos = useMemo(() => [...new Set(usuarios.map(u => u.tipo))], [usuarios]);

  const usuariosFiltrados = usuarios.filter(usuario =>
    usuario.nome.toLowerCase().includes(filtroNome.toLowerCase()) &&
    usuario.telefone.includes(filtroTelefone) &&
    (filtroTipo ? usuario.tipo === filtroTipo : true)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold">Gerenciamento de Usuários</h1>
          <p className="text-muted-foreground">Cadastro e controle de usuários do sistema</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Novo Usuário
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Cadastrar Novo Usuário</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="nome">Nome</Label>
                <Input id="nome" placeholder="Ex: João da Silva" />
              </div>
              <div>
                <Label htmlFor="telefone">Telefone</Label>
                <Input id="telefone" placeholder="Ex: (41) 99999-0000" />
              </div>
              <div>
                <Label htmlFor="tipo">Tipo</Label>
                <select id="tipo" className="w-full border rounded h-10 px-2">
                  <option value="Admin">Admin</option>
                  <option value="Professor">Professor</option>
                  <option value="Coordenação">Coordenação</option>
                  <option value="Administrativo">Administrativo</option>
                </select>
              </div>
              <Button className="w-full">Cadastrar Usuário</Button>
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
              <Label>Telefone</Label>
              <Input
                placeholder="Buscar por telefone"
                value={filtroTelefone}
                onChange={e => setFiltroTelefone(e.target.value)}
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
          </div>
        </CardContent>
      </Card>

      {/* Grid de Usuários */}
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
                <TableHead>Telefone</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead className="text-center">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {usuariosFiltrados.map((usuario) => (
                <TableRow key={usuario.id}>
                  <TableCell>{usuario.nome}</TableCell>
                  <TableCell>{usuario.telefone}</TableCell>
                  <TableCell>{usuario.tipo}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex justify-center gap-2">
                      <Button variant="ghost" size="icon">
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon"
                        onClick={() => window.open(`https://wa.me/${usuario.telefone.replace(/\D/g, '')}`, '_blank')}
                      >
                        <Phone className="h-4 w-4 text-green-600" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {usuariosFiltrados.length === 0 && (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                    Nenhum usuário encontrado com os filtros selecionados.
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

export default Usuarios;