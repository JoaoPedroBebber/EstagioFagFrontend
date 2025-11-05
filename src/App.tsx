import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import React from "react";

import Layout from "@/components/Layout";
import Dashboard from "@/pages/Dashboard";
import Salas from "@/pages/Salas";
import Equipamentos from "@/pages/Equipamentos";
import Reservas from "@/pages/Reservas";
import Configuracoes from "@/pages/Configuracoes";
import Usuarios from "@/pages/Usuarios";
import Relatorio from "@/pages/Relatorio"; 
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* abrir direto no dashboard; remove rota/login */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
          <Route path="/salas" element={<Layout><Salas /></Layout>} />
          <Route path="/equipamentos" element={<Layout><Equipamentos /></Layout>} />
          <Route path="/reservas" element={<Layout><Reservas /></Layout>} />
          <Route path="/configuracoes" element={<Layout><Configuracoes /></Layout>} />
          <Route path="/usuarios" element={<Layout><Usuarios /></Layout>} />
          <Route path="/relatorio" element={<Layout><Relatorio /></Layout>} />
          <Route path="*" element={<Layout><NotFound /></Layout>} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
