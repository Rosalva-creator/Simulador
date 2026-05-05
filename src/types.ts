export enum ScenarioType {
  GESTORIA = "Gestoría",
  DEPARTAMENTO_COMPRAS = "Departamento de Compras",
  CLINICA = "Recepción de Clínica",
  DEPARTAMENTO_ATC = "Atención al Cliente",
  ADMINISTRACION_PUBLICA = "Administración Pública",
  AGENCIA_SEGUROS = "Agencia de Seguros",
  CENTRO_EDUCATIVO = "Centro Educativo",
  TALLER_MECANICO = "Taller Mecánico",
}

export interface Scenario {
  id: string;
  type: ScenarioType;
  title: string;
  environment: string;
  clientProfile: string;
  conflict: string;
  initialMessage: string;
}

export interface Feedback {
  score: number; // 0-100
  assertiveness: string;
  protocol: string;
  conflictResolution: string;
  improvementTips: string;
}
