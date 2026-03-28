import { useState, useEffect } from 'react';
import { leadService } from '../services/leadService';
import type { Lead } from '../services/leadService';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/Card';
import { Phone, CalendarClock, ChevronRight, CheckCircle, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';

export default function CRM() {
  const [leads, setLeads] = useState<Lead[]>([]);

  // Load leads on mount
  useEffect(() => {
    setLeads(leadService.getLeads());
  }, []);

  const handleStatusChange = (id: string, newStatus: Lead['status']) => {
    const updated = leadService.updateLeadStatus(id, newStatus);
    setLeads(updated);
  };

  const COLUMNS: { id: Lead['status']; title: string; color: string; icon: any }[] = [
    { id: 'new', title: 'Novos Leads', color: 'bg-amber-100/50 border-amber-200 text-amber-800', icon: Clock },
    { id: 'contacted', title: 'Em Contato', color: 'bg-blue-100/50 border-blue-200 text-blue-800', icon: Phone },
    { id: 'scheduled', title: 'Avaliação Agendada', color: 'bg-purple-100/50 border-purple-200 text-purple-800', icon: CalendarClock },
    { id: 'closed', title: 'Paciente Fechado', color: 'bg-emerald-100/50 border-emerald-200 text-emerald-800', icon: CheckCircle },
  ];

  const getNextStatus = (currentStatus: Lead['status']) => {
    const idx = COLUMNS.findIndex(c => c.id === currentStatus);
    if (idx >= 0 && idx < COLUMNS.length - 1) return COLUMNS[idx + 1].id;
    return null;
  };

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-8">
      <div className="max-w-7xl mx-auto">
        
        <header className="mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">CRM de Vendas</h1>
            <p className="text-slate-500 mt-1">Gerencie os interessados em tratamentos odontológicos.</p>
          </div>
          <div className="text-sm font-medium text-slate-500 bg-white px-4 py-2 rounded-md shadow-sm border border-slate-200">
            Total de Leads: <span className="font-bold text-slate-900">{leads.length}</span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {COLUMNS.map(col => {
            const columnLeads = leads.filter(l => l.status === col.id).sort((a,b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
            
            return (
              <div key={col.id} className="flex flex-col gap-4">
                {/* Column Header */}
                <div className={`p-4 rounded-lg border flex items-center justify-between ${col.color}`}>
                  <div className="flex items-center gap-2">
                    <col.icon className="w-5 h-5" />
                    <h3 className="font-semibold">{col.title}</h3>
                  </div>
                  <span className="bg-white/50 px-2 py-0.5 rounded-full text-sm font-bold">
                    {columnLeads.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="space-y-4">
                  {columnLeads.length === 0 ? (
                    <div className="text-center p-6 bg-slate-50 border border-dashed border-slate-300 rounded-lg text-slate-400 text-sm">
                      Nenhum lead nesta etapa
                    </div>
                  ) : (
                    columnLeads.map(lead => (
                      <Card key={lead.id} className="shadow-sm border-slate-200 hover:shadow-md transition-shadow">
                        <CardHeader className="p-4 pb-2">
                          <div className="flex justify-between items-start">
                            <CardTitle className="text-base text-slate-900">{lead.name}</CardTitle>
                          </div>
                          <CardDescription className="text-xs">
                            {new Date(lead.createdAt).toLocaleDateString('pt-BR')} às {new Date(lead.createdAt).toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'})}
                          </CardDescription>
                        </CardHeader>
                        
                        <CardContent className="p-4 pt-0 space-y-3">
                          <div className="bg-slate-50 p-3 rounded-md border border-slate-100 space-y-1">
                            <div className="text-sm text-slate-700 flex items-center justify-between">
                              <span className="text-slate-500">Tratamento:</span> 
                              <span className="font-medium">{lead.treatment}</span>
                            </div>
                            <div className="text-sm text-slate-700 flex items-center justify-between">
                              <span className="text-slate-500">Já usa prótese?</span> 
                              <span className="font-medium capitalize">{lead.hasImplants}</span>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <a href={`https://wa.me/55${lead.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer" 
                               className="text-sm text-primary font-medium hover:underline flex items-center gap-1">
                              <Phone className="w-3 h-3" /> WhatsApp: {lead.phone}
                            </a>
                            <p className="text-sm text-slate-600 block">{lead.email}</p>
                          </div>
                          
                          {getNextStatus(lead.status) && (
                            <Button 
                              onClick={() => handleStatusChange(lead.id, getNextStatus(lead.status)!)}
                              className="w-full mt-2 h-8 text-xs flex items-center justify-center gap-1 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50"
                            >
                              Mover para próxima etapa <ChevronRight className="w-3 h-3" />
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </div>
  );
}
