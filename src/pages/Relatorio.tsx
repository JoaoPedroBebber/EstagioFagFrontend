import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Save } from "lucide-react";

type Sala = { id: number; nome: string; tipo?: string; capacidade?: number };
type Equip = {
  id: number;
  nome: string;
  salaId: number;
  patrimonio: string;
  categoria: string;
};

type ReportTemplate = {
  id: string;
  nome: string;
  fields: string[];
  salaId?: number | null;
  categoria?: string | null;
  busca?: string;
  criadoEm: string;
};

const mockSalas: Sala[] = [
  { id: 1, nome: "Depósito T.I." },
  { id: 2, nome: "Sala 101", tipo: "Sala de Aula", capacidade: 30 },
  { id: 3, nome: "Auditório A", tipo: "Auditório", capacidade: 150 },
];

const mockEquips: Equip[] = [
  { id: 1, nome: "Projetor Epson", salaId: 1, patrimonio: "P-1001", categoria: "Audiovisual" },
  { id: 2, nome: "Notebook Dell", salaId: 2, patrimonio: "N-2001", categoria: "Informática" },
  { id: 3, nome: "Microfone", salaId: 3, patrimonio: "M-3001", categoria: "Audiovisual" },
  { id: 4, nome: "Tablet Samsung", salaId: 1, patrimonio: "T-1001", categoria: "Informática" },
];

const availableFields = [
  { key: "id", label: "ID" },
  { key: "nome", label: "Nome" },
  { key: "sala", label: "Sala" },
  { key: "categoria", label: "Categoria" },
  { key: "patrimonio", label: "Patrimônio" },
];

const Relatorio = () => {
  // static data for now
  const [salas] = useState<Sala[]>(mockSalas);
  const [equipamentos] = useState<Equip[]>(mockEquips);

  // report builder state
  const [reportName, setReportName] = useState("");
  const [selectedFields, setSelectedFields] = useState<string[]>(["nome", "sala", "patrimonio"]);
  const [filterSala, setFilterSala] = useState<number | "">("");
  const [filterCategoria, setFilterCategoria] = useState<string>("");
  const [filterBusca, setFilterBusca] = useState<string>("");

  // templates — in-memory for now
  const [templates, setTemplates] = useState<ReportTemplate[]>([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState<string | null>(null);

  const categorias = useMemo(
    () => Array.from(new Set(equipamentos.map((q) => q.categoria).filter(Boolean))),
    [equipamentos]
  );

  const toggleField = (key: string) => {
    setSelectedFields((prev) => (prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key]));
  };

  const filteredRows = useMemo(() => {
    return equipamentos
      .filter((eq) => (filterSala ? Number(filterSala) === eq.salaId : true))
      .filter((eq) => (filterCategoria ? eq.categoria?.toLowerCase().includes(filterCategoria.toLowerCase()) : true))
      .filter((eq) => {
        if (!filterBusca) return true;
        const needle = filterBusca.toLowerCase();
        return (
          String(eq.id).includes(needle) ||
          eq.nome.toLowerCase().includes(needle) ||
          eq.patrimonio.toLowerCase().includes(needle) ||
          (eq.categoria || "").toLowerCase().includes(needle) ||
          (salas.find((s) => s.id === eq.salaId)?.nome || "").toLowerCase().includes(needle)
        );
      });
  }, [equipamentos, filterSala, filterCategoria, filterBusca, salas]);

  const previewRows = useMemo(() => {
    return filteredRows.map((eq) => {
      const salaNome = salas.find((s) => s.id === eq.salaId)?.nome ?? "-";
      return {
        id: eq.id,
        nome: eq.nome,
        sala: salaNome,
        categoria: eq.categoria,
        patrimonio: eq.patrimonio,
      };
    });
  }, [filteredRows, salas]);

  const exportCsv = () => {
    if (selectedFields.length === 0) return;
    const header = selectedFields.map((f) => availableFields.find((a) => a.key === f)?.label ?? f).join(",");
    const rows = previewRows.map((r) =>
      selectedFields.map((f) => {
        const v = (r as any)[f];
        return `"${String(v ?? "").replace(/"/g, '""')}"`;
      }).join(",")
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${reportName || "relatorio"}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const saveTemplate = () => {
    const id = selectedTemplateId || `${Date.now()}`;
    const template: ReportTemplate = {
      id,
      nome: reportName || `Template ${new Date().toLocaleString()}`,
      fields: selectedFields,
      salaId: filterSala || undefined,
      categoria: filterCategoria || undefined,
      busca: filterBusca || undefined,
      criadoEm: new Date().toISOString(),
    };
    const updated = selectedTemplateId ? templates.map((t) => (t.id === id ? template : t)) : [template, ...templates];
    setTemplates(updated);
    setSelectedTemplateId(id);
  };

  const loadTemplate = (id: string) => {
    const t = templates.find((x) => x.id === id);
    if (!t) return;
    setSelectedTemplateId(t.id);
    setReportName(t.nome);
    setSelectedFields(t.fields);
    setFilterSala(t.salaId ?? "");
    setFilterCategoria(t.categoria ?? "");
    setFilterBusca(t.busca ?? "");
  };

  const removeTemplate = (id: string) => {
    const updated = templates.filter((t) => t.id !== id);
    setTemplates(updated);
    if (selectedTemplateId === id) setSelectedTemplateId(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Relatórios</h1>
        <p className="text-muted-foreground">Crie relatórios customizáveis com equipamentos e salas para apresentações.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Construtor de Relatórios</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div>
              <Label>Nome do Relatório / Template</Label>
              <Input value={reportName} onChange={(e) => setReportName(e.target.value)} placeholder="Ex: Uso salas - Março" />
            </div>

            <div>
              <Label>Filtrar por Sala</Label>
              <select className="w-full border rounded h-10 px-2" value={filterSala} onChange={(e) => setFilterSala(e.target.value ? Number(e.target.value) : "")}>
                <option value="">Todas</option>
                {salas.map((s) => <option key={s.id} value={s.id}>{s.nome}</option>)}
              </select>
            </div>

            <div>
              <Label>Categoria</Label>
              <select className="w-full border rounded h-10 px-2" value={filterCategoria} onChange={(e) => setFilterCategoria(e.target.value)}>
                <option value="">Todas</option>
                {categorias.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <Label>Busca livre</Label>
              <Input placeholder="Pesquisar por nome, patrimônio..." value={filterBusca} onChange={(e) => setFilterBusca(e.target.value)} />
            </div>

            <div>
              <Label>Campos do relatório</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {availableFields.map((f) => (
                  <label key={f.key} className="flex items-center gap-2">
                    <Checkbox checked={selectedFields.includes(f.key)} onCheckedChange={() => toggleField(f.key)} />
                    <span className="text-sm">{f.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="flex gap-2">
            <Button onClick={exportCsv} disabled={selectedFields.length === 0}><Plus className="mr-2 h-4 w-4" /> Exportar CSV</Button>
            <Button variant="outline" onClick={saveTemplate}><Save className="mr-2 h-4 w-4" /> Salvar Template</Button>
            <Button variant="ghost" onClick={() => {
              setReportName("");
              setSelectedFields(["nome","sala","patrimonio"]);
              setFilterSala("");
              setFilterCategoria("");
              setFilterBusca("");
              setSelectedTemplateId(null);
            }}>Limpar</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pré-visualização</CardTitle>
        </CardHeader>
        <CardContent>
          <div style={{ maxHeight: "44vh", overflowY: "auto" }}>
            <Table>
              <TableHeader>
                <TableRow>
                  {selectedFields.map((f) => <TableHead key={f}>{availableFields.find(a => a.key === f)?.label ?? f}</TableHead>)}
                </TableRow>
              </TableHeader>
              <TableBody>
                {previewRows.map((r) => (
                  <TableRow key={r.id}>
                    {selectedFields.map((f) => <TableCell key={f}>{(r as any)[f]}</TableCell>)}
                  </TableRow>
                ))}
                {previewRows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={selectedFields.length} className="text-center text-muted-foreground py-6">
                      Nenhum registro para os filtros aplicados.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Templates Salvos (temporário)</CardTitle>
        </CardHeader>
        <CardContent>
          {templates.length === 0 && <div className="text-sm text-muted-foreground">Nenhum template salvo.</div>}
          <div className="space-y-2">
            {templates.map((t) => (
              <div key={t.id} className="flex items-center justify-between gap-2 p-2 border rounded">
                <div>
                  <div className="font-medium">{t.nome}</div>
                  <div className="text-xs text-muted-foreground">Campos: {t.fields.join(", ")}</div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => loadTemplate(t.id)}>Carregar</Button>
                  <Button size="sm" variant="ghost" onClick={() => removeTemplate(t.id)}>Remover</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Relatorio;