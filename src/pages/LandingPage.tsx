import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Card, CardContent } from '../components/ui/Card';
import { leadService } from '../services/leadService';
import { CheckCircle2, ShieldCheck, Star } from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  phone: string;
  treatment: string;
  hasImplants: string;
}

export default function LandingPage() {
  const { register, handleSubmit, reset } = useForm<FormValues>();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data: FormValues) => {
    setIsSubmitting(true);
    await leadService.saveLead(data);
    setIsSubmitting(false);
    setIsSubmitted(true);
    reset();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <header className="px-6 py-4 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-8 h-8 text-primary" />
            <span className="text-xl font-bold text-slate-900">Dr. Premium Implantes</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Value Proposition */}
        <div className="space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Recupere o seu <span className="text-primary">Sorriso e Autoestima</span> Hoje Mesmo
            </h1>
            <p className="text-lg text-slate-600">
              Especialistas em implantes dentários com tecnologia de ponta. Tratamento rápido, indolor e com resultados naturais.
            </p>
          </div>

          <ul className="space-y-4">
            {[
              "Avaliação Completa e Escaneamento 3D",
              "Profissionais Altamente Qualificados",
              "Materiais Premium de Alta Durabilidade"
            ].map((benefit, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                <span className="text-slate-800 font-medium">{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4 bg-white p-4 rounded-lg shadow-sm w-max border border-slate-100">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => (
                <div key={i} className={`w-10 h-10 rounded-full border-2 border-white bg-slate-200`} />
              ))}
            </div>
            <div>
              <div className="flex text-amber-400">
                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-sm font-medium text-slate-700">Mais de 2.000 pacientes felizes</p>
            </div>
          </div>
        </div>

        {/* Lead Form Form */}
        <div>
          <Card className="w-full max-w-md mx-auto shadow-xl border-slate-200 bg-white">
            <div className="bg-primary/5 p-6 border-b border-primary/10">
              <h2 className="text-2xl font-bold text-slate-900 text-center">
                Agende sua Avaliação
              </h2>
              <p className="text-center text-slate-500 text-sm mt-1">
                Deixe seus dados e entraremos em contato rapidamente pelo WhatsApp.
              </p>
            </div>
            <CardContent className="p-6">
              {isSubmitted ? (
                <div className="text-center py-8 space-y-4">
                  <div className="mx-auto w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Sucesso!</h3>
                  <p className="text-slate-600">Nossa equipe já recebeu os seus dados e chamará você no WhatsApp em breve.</p>
                  <Button className="mt-4 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50" onClick={() => setIsSubmitted(false)}>Enviar novo contato</Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Nome Completo</label>
                    <Input {...register('name', { required: true })} placeholder="João da Silva" />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Seu Melhor E-mail</label>
                    <Input type="email" {...register('email', { required: true })} placeholder="joao@email.com" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">WhatsApp</label>
                    <Input type="tel" {...register('phone', { required: true })} placeholder="(11) 99999-9999" />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Tratamento de Interesse</label>
                    <select 
                      {...register('treatment', { required: true })}
                      className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      <option value="">Selecione uma opção...</option>
                      <option value="implante-unitario">Implante Unitário</option>
                      <option value="protocolo">Protocolo (Carga Imediata)</option>
                      <option value="protese">Prótese Fixa/Móvel</option>
                      <option value="outro">Outros Tratamentos</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700">Já usou implante ou prótese?</label>
                    <select 
                      {...register('hasImplants', { required: true })}
                      className="flex h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                    >
                      <option value="">Selecione...</option>
                      <option value="sim">Sim</option>
                      <option value="nao">Não</option>
                    </select>
                  </div>

                  <Button type="submit" className="w-full text-md font-bold h-12 mt-2" disabled={isSubmitting}>
                    {isSubmitting ? 'Enviando...' : 'Quero Agendar Minha Avaliação'}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
