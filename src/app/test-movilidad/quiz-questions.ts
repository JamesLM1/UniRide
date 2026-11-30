type Question = {
  id: string;
  topic: string;
  prompt: string;
} & (
  | {kind: 'email' | 'comment'}
  | {kind: 'choice' | 'multiple' | 'scale'; options: readonly string[]}
);

export const difficultyTips = [
  'Revisa el tiempo de viaje antes de salir y deja un margen para el tráfico.',
  'Suma el costo de ida, vuelta y transbordos para comparar tu gasto con otras opciones.',
  'Elige puntos de encuentro públicos y comparte tu itinerario con una persona de confianza.',
  'Compara rutas y confirma los puntos de conexión antes de viajar.',
  'Ten a mano una ruta alternativa por si tu viaje se cancela.',
  'Confirma la hora y el punto de encuentro antes de salir.',
];

export const questions: readonly Question[] = [
  {
    id: 'email', topic: 'Sobre ti', kind: 'email',
    prompt: 'Correo electrónico',
  },
  {
    id: 'attendance', topic: 'Tu rutina', kind: 'choice',
    prompt: '¿Cuántos días a la semana asistes presencialmente a tu universidad?',
    options: ['1 día', '2 días', '3 días', '4 días', '5 o más días'],
  },
  {
    id: 'transport', topic: 'Tu ruta', kind: 'choice',
    prompt: '¿Cuál es tu principal medio de transporte para llegar al campus?',
    options: ['Bus o combi', 'Metropolitano o corredor', 'Tren eléctrico', 'Taxi o aplicativo', 'Vehículo propio', 'Viaje compartido', 'Bicicleta o caminando'],
  },
  {
    id: 'planning', topic: 'Tu ruta', kind: 'choice',
    prompt: '¿Cómo te organizas para salir hacia tu campus?',
    options: ['Decido cómo ir al momento de salir', 'Tengo una ruta, pero la hora varía', 'Planeo mi ruta y mi hora de salida'],
  },
  {
    id: 'duration', topic: 'Tu tiempo', kind: 'choice',
    prompt: '¿Cuánto tiempo tardas normalmente en llegar a tu universidad?',
    options: ['Menos de 30 minutos', '30 a 59 minutos', '60 a 89 minutos', '90 a 119 minutos', '2 horas o más'],
  },
  {
    id: 'cost', topic: 'Tus gastos', kind: 'choice',
    prompt: '¿Sabes cuánto te cuesta un viaje completo al campus?',
    options: ['Casi nunca lo calculo', 'Tengo un monto aproximado', 'Calculo los pasajes y los transbordos'],
  },
  {
    id: 'difficulty', topic: 'Tu experiencia', kind: 'choice',
    prompt: '¿Cuál es la principal dificultad que enfrentas durante tu traslado?',
    options: ['Tráfico y demoras', 'Gastos de transporte', 'Inseguridad', 'Falta de rutas disponibles', 'Cancelaciones imprevistas', 'Coordinación de horarios'],
  },
  {
    id: 'stress', topic: 'Tu experiencia', kind: 'scale',
    prompt: '¿Qué tan estresante consideras tu traslado diario?',
    options: ['1', '2', '3', '4', '5'],
  },
  {
    id: 'punctuality', topic: 'Tu tiempo', kind: 'choice',
    prompt: '¿Con qué frecuencia llegas tarde debido al transporte?',
    options: ['Nunca', 'Rara vez', 'Una vez por semana', 'Varias veces por semana', 'Casi todos los días'],
  },
  {
    id: 'cancellation', topic: 'Plan B', kind: 'choice',
    prompt: '¿Qué haces si se cancela el viaje que tenías previsto?',
    options: ['Busco otra opción en el momento', 'Tengo una alternativa en mente', 'Tengo una ruta alternativa lista'],
  },
  {
    id: 'carpool', topic: 'Viajes compartidos', kind: 'choice',
    prompt: '¿Compartirías un viaje con otros estudiantes universitarios verificados?',
    options: ['Sí', 'Tal vez dependiendo de las condiciones', 'No'],
  },
  {
    id: 'features', topic: 'Viajes compartidos', kind: 'multiple',
    prompt: '¿Qué funcionalidades te resultarían más útiles en UniRide?',
    options: ['Buscar viajes por universidad y distrito', 'Ver estudiantes verificados', 'Consultar horarios y aportes', 'Recibir notificaciones', 'Contar con un Plan B', 'Chat para coordinar viajes'],
  },
  {
    id: 'comment', topic: 'Tu experiencia', kind: 'comment',
    prompt: '¿Qué mejorarías de tu experiencia de transporte universitario?',
  },
];
