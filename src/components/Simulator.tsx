import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, User, Building2, AlertTriangle, Send, CheckCircle2, RotateCcw, ChevronRight } from "lucide-react";
import { SCENARIOS } from "../constants";
import { Scenario, Feedback } from "../types";
import { evaluateResponse } from "../services/geminiService";

export default function Simulator() {
  const [currentScenario, setCurrentScenario] = React.useState<Scenario | null>(null);
  const [userResponse, setUserResponse] = React.useState("");
  const [feedback, setFeedback] = React.useState<Feedback | null>(null);
  const [loading, setLoading] = React.useState(false);

  const handleStartScenario = (scenario: Scenario) => {
    setCurrentScenario(scenario);
    setFeedback(null);
    setUserResponse("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentScenario || !userResponse.trim()) return;

    setLoading(true);
    const result = await evaluateResponse(currentScenario, userResponse);
    setFeedback(result);
    setLoading(false);
  };

  const handleReset = () => {
    setCurrentScenario(null);
    setFeedback(null);
    setUserResponse("");
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] p-4 md:p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-serif italic text-[#141414] mb-2"
          >
            Simulador de Atención al Cliente
          </motion.h1>
          <p className="text-[#5A5A40] text-sm uppercase tracking-widest font-medium">
            Gestión Administrativa • Protocolo • Comunicación Asertiva
          </p>
        </header>

        <AnimatePresence mode="wait">
          {!currentScenario ? (
            <motion.div
              key="intro"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {SCENARIOS.map((scenario, index) => (
                <motion.button
                  key={scenario.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleStartScenario(scenario)}
                  className="bg-white p-6 rounded-2xl border border-[#D1D1CB] text-left hover:border-[#141414] hover:shadow-xl transition-all group relative overflow-hidden"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2 bg-[#F5F5F0] rounded-lg group-hover:bg-[#141414] group-hover:text-white transition-colors">
                      <Building2 size={20} />
                    </div>
                    <span className="text-[10px] uppercase tracking-tighter text-[#8E8E85] font-bold">
                      {scenario.type}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif mb-2 text-[#141414] font-medium">{scenario.title}</h3>
                  <p className="text-sm text-[#5A5A40] line-clamp-2 mb-4">{scenario.conflict}</p>
                  <div className="flex items-center text-[10px] font-bold uppercase tracking-widest text-[#141414] group-hover:gap-2 transition-all">
                    COMENZAR <ChevronRight size={12} />
                  </div>
                </motion.button>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="scenario"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, shadow: -20 }}
              className="space-y-6"
            >
              {/* Back Button */}
              <button 
                onClick={handleReset}
                className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#5A5A40] hover:text-[#141414] transition-colors mb-4"
              >
                <RotateCcw size={14} /> Cambiar de caso
              </button>

              <div className="bg-white rounded-3xl p-8 border border-[#D1D1CB] shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-[#8E8E85] uppercase tracking-widest leading-none">
                      <Building2 size={12} /> Entorno de Trabajo
                    </div>
                    <p className="text-[#141414] leading-relaxed">{currentScenario.environment}</p>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-[#8E8E85] uppercase tracking-widest leading-none">
                      <User size={12} /> Perfil del Cliente
                    </div>
                    <p className="text-[#141414] leading-relaxed">{currentScenario.clientProfile}</p>
                  </div>
                </div>

                <div className="bg-[#FFF9F5] border border-[#FFE7D6] rounded-2xl p-6 mb-8 relative">
                   <div className="absolute -top-3 left-6 px-3 bg-[#FF6321] text-white text-[10px] font-bold uppercase tracking-widest py-1 rounded-full">
                    El Conflicto
                  </div>
                  <p className="text-[#141414] font-serif text-lg italic leading-snug">
                    "{currentScenario.initialMessage}"
                  </p>
                </div>

                {!feedback ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-center gap-2 text-[10px] font-bold text-[#8E8E85] uppercase tracking-widest">
                      <MessageSquare size={12} /> Tu Respuesta (Alumno)
                    </div>
                    <textarea
                      value={userResponse}
                      onChange={(e) => setUserResponse(e.target.value)}
                      placeholder="Escribe aquí cómo responderías al cliente siguiendo el protocolo..."
                      className="w-full h-32 p-4 rounded-xl border border-[#D1D1CB] focus:border-[#141414] focus:ring-0 outline-none resize-none transition-colors"
                      disabled={loading}
                    />
                    <button
                      type="submit"
                      disabled={loading || !userResponse.trim()}
                      className="w-full bg-[#141414] text-white py-4 rounded-xl font-bold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[#2A2A2A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <div className="flex gap-1">
                          <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce"></span>
                          <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.2s]"></span>
                          <span className="w-1.5 h-1.5 bg-white rounded-full animate-bounce [animation-delay:0.4s]"></span>
                        </div>
                      ) : (
                        <>ENVIAR RESPUESTA PARA EVALUACIÓN <Send size={16} /></>
                      )}
                    </button>
                  </form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                  >
                    <div className="border-t border-[#D1D1CB] pt-8">
                      <div className="flex items-end gap-4 mb-8">
                        <div className="text-6xl font-serif font-black text-[#141414]">{feedback.score}</div>
                        <div className="flex flex-col mb-1">
                          <span className="text-[10px] font-bold text-[#8E8E85] uppercase tracking-widest">Puntuación Total</span>
                          <div className="flex gap-1 mt-1">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <div key={s} className={`h-1 w-8 rounded-full ${s <= feedback.score / 20 ? 'bg-[#FF6321]' : 'bg-[#E4E3E0]'}`}></div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="p-5 bg-[#F5F5F0] rounded-2xl">
                          <h4 className="text-[10px] font-black uppercase tracking-widest text-[#5A5A40] mb-3">Asertividad</h4>
                          <p className="text-sm leading-relaxed">{feedback.assertiveness}</p>
                        </div>
                        <div className="p-5 bg-[#F5F5F0] rounded-2xl">
                          <h4 className="text-[10px] font-black uppercase tracking-widest text-[#5A5A40] mb-3">Protocolo</h4>
                          <p className="text-sm leading-relaxed">{feedback.protocol}</p>
                        </div>
                        <div className="p-5 bg-[#F5F5F0] rounded-2xl">
                          <h4 className="text-[10px] font-black uppercase tracking-widest text-[#5A5A40] mb-3">Resolución</h4>
                          <p className="text-sm leading-relaxed">{feedback.conflictResolution}</p>
                        </div>
                      </div>

                      <div className="bg-[#F0F7F0] border border-[#D6E7D6] rounded-2xl p-6">
                        <div className="flex items-center gap-2 text-[#2D5A27] text-[10px] font-bold uppercase tracking-widest mb-3">
                          <CheckCircle2 size={14} /> Consejos de Mejora
                        </div>
                        <p className="text-[#2D5A27] text-sm leading-relaxed italic">
                         "{feedback.improvementTips}"
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                       <button
                        onClick={() => { setFeedback(null); setUserResponse(""); }}
                        className="flex-1 border border-[#141414] text-[#141414] py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#F5F5F0] transition-colors"
                      >
                        Intentar de nuevo
                      </button>
                      <button
                        onClick={handleReset}
                        className="flex-1 bg-[#141414] text-white py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#2A2A2A] transition-colors"
                      >
                        Siguiente Caso
                      </button>
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <footer className="mt-20 text-center pb-10">
        <p className="text-[10px] font-bold text-[#8E8E85] uppercase tracking-[0.2em]">
          Plataforma de Entrenamiento de Comunicación para Gestión Administrativa
        </p>
      </footer>
    </div>
  );
}
