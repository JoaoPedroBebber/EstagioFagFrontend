import { Calendar, DoorOpen, Wrench, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const Dashboard = () => {
  const stats = [
    { title: "Total de Salas", value: "24", icon: DoorOpen, color: "text-primary" },
    { title: "Reservas Hoje", value: "12", icon: Calendar, color: "text-success" },
    { title: "Equipamentos", value: "48", icon: Wrench, color: "text-accent-foreground" },
    { title: "Taxa de Ocupação", value: "68%", icon: Clock, color: "text-primary" },
  ];

  const recentReservations = [
    { sala: "Sala 101", horario: "08:00 - 10:00", solicitante: "Prof. João Silva", status: "Confirmada" },
    { sala: "Sala 203", horario: "10:00 - 12:00", solicitante: "Prof. Maria Santos", status: "Confirmada" },
    { sala: "Auditório A", horario: "14:00 - 16:00", solicitante: "Prof. Carlos Lima", status: "Pendente" },
    { sala: "Lab 305", horario: "16:00 - 18:00", solicitante: "Prof. Ana Costa", status: "Confirmada" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Visão geral do sistema de reservas</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Reservations */}
      <Card>
        <CardHeader>
          <CardTitle>Reservas Recentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentReservations.map((reservation, index) => (
              <div
                key={index}
                className="flex items-center justify-between border-b pb-3 last:border-0 last:pb-0"
              >
                <div className="space-y-1">
                  <p className="font-medium">{reservation.sala}</p>
                  <p className="text-sm text-muted-foreground">{reservation.horario}</p>
                </div>
                <div className="text-right space-y-1">
                  <p className="text-sm font-medium">{reservation.solicitante}</p>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      reservation.status === "Confirmada"
                        ? "bg-success/10 text-success"
                        : "bg-yellow-100 text-yellow-800"
                    }`}
                  >
                    {reservation.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
