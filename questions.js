const CATEGORIES = [
  {
    name: "Derechos y obligaciones",
    color: "#3688e8",
    questions: [
      {
        question: "¿Qué derecho tienen todas las personas trabajadoras en materia de prevención?",
        options: [
          "Elegir qué normas de seguridad cumplir.",
          "Recibir una protección eficaz de su seguridad y salud.",
          "Evitar cualquier formación preventiva."
        ],
        answer: 1
      },
      {
        question: "¿Qué norma es la básica en España sobre prevención de riesgos laborales?",
        options: [
          "La Ley 31/1995 de Prevención de Riesgos Laborales.",
          "El Real Decreto 485/1997.",
          "La Directiva europea 89/391 como única norma."
        ],
        answer: 0
      },
      {
        question: "¿Quién debe asumir el coste de las medidas preventivas?",
        options: [
          "La persona trabajadora.",
          "La empresa.",
          "Los compañeros del mismo departamento."
        ],
        answer: 1
      },
      {
        question: "Si una persona trabajadora detecta un riesgo, ¿qué debe hacer?",
        options: [
          "Informar inmediatamente.",
          "Esperar a que ocurra un accidente.",
          "Ocultarlo para no retrasar el trabajo."
        ],
        answer: 0
      },
      {
        question: "¿Cómo debe utilizar una persona trabajadora las máquinas y herramientas?",
        options: [
          "Como le resulte más rápido, aunque no siga las instrucciones.",
          "Solo cuando esté vigilada.",
          "Correctamente y siguiendo las normas de seguridad."
        ],
        answer: 2
      },
      {
        question: "¿Qué debe hacer con los dispositivos de seguridad de una máquina?",
        options: [
          "No desactivarlos.",
          "Quitarlos si dificultan el trabajo.",
          "Desactivarlos durante las tareas sencillas."
        ],
        answer: 0
      },
      {
        question: "¿Qué debe hacer la persona trabajadora con los EPI que le facilita la empresa?",
        options: [
          "Guardarlos para las inspecciones.",
          "Utilizarlos correctamente.",
          "Compartirlos siempre, aunque no sean adecuados."
        ],
        answer: 1
      },
      {
        question: "¿Qué significa que la prevención es cosa de todos?",
        options: [
          "Que solo el encargado debe preocuparse por la seguridad.",
          "Que la empresa puede dejar de organizar la prevención.",
          "Que todas las personas deben colaborar para mantener condiciones seguras."
        ],
        answer: 2
      },
      {
        question: "¿Qué derecho reconoce la Ley de Prevención de Riesgos Laborales?",
        options: [
          "Una protección eficaz en seguridad y salud.",
          "Elegir no cumplir las normas preventivas.",
          "Cobrar un extra por utilizar equipos de protección."
        ],
        answer: 0
      },
      {
        question: "¿Qué derecho recoge el Estatuto de los Trabajadores según la presentación?",
        options: [
          "Trabajar sin evaluación de riesgos.",
          "La integridad física y una prevención adecuada.",
          "Rechazar cualquier instrucción de seguridad."
        ],
        answer: 1
      },
      {
        question: "¿Qué deben hacer las personas trabajadoras para proteger también a sus compañeros?",
        options: [
          "Ignorar las conductas inseguras ajenas.",
          "Usar las máquinas sin avisar de los fallos.",
          "Cuidar la propia seguridad y la de las demás personas."
        ],
        answer: 2
      },
      {
        question: "¿Qué debe hacer una persona trabajadora si observa que un compañero ha desactivado una protección?",
        options: [
          "Comunicar la situación para evitar un riesgo.",
          "Imitarlo para trabajar más rápido.",
          "No intervenir nunca, aunque exista peligro."
        ],
        answer: 0
      },
      {
        question: "¿Qué organismo internacional aparece en el marco normativo de prevención?",
        options: [
          "La OMS como única autoridad laboral.",
          "La Organización Internacional del Trabajo (OIT).",
          "La FIFA."
        ],
        answer: 1
      },
      {
        question: "¿Qué establece la Constitución española en relación con la seguridad laboral, según la presentación?",
        options: [
          "Que cada trabajador debe pagar su prevención.",
          "Que la prevención es voluntaria.",
          "Que los poderes públicos velan por la seguridad y salud de las personas trabajadoras."
        ],
        answer: 2
      },
      {
        question: "¿Qué debe hacer una persona trabajadora para colaborar con la prevención?",
        options: [
          "Cooperar para mantener unas condiciones de trabajo seguras.",
          "Evitar comunicar los peligros.",
          "Usar los equipos de cualquier manera."
        ],
        answer: 0
      }
    ]
  },
  {
    name: "Riesgos laborales y condiciones de trabajo",
    color: "#e45a50",
    questions: [
      {
        question: "¿Qué es una condición de trabajo?",
        options: [
          "Cualquier característica que puede influir en los riesgos para la seguridad y la salud.",
          "Solo el horario de entrada y salida.",
          "Únicamente el salario que recibe una persona."
        ],
        answer: 0
      },
      {
        question: "¿Qué es un factor de riesgo laboral?",
        options: [
          "Una lesión que ya se ha producido.",
          "Una condición que puede provocar un daño.",
          "Una medida que elimina todos los peligros."
        ],
        answer: 1
      },
      {
        question: "¿Qué es un riesgo laboral?",
        options: [
          "La posibilidad de sufrir un daño derivado del trabajo.",
          "El daño que ya ha ocurrido.",
          "Una norma de la empresa."
        ],
        answer: 0
      },
      {
        question: "¿Cuál de estos es un ejemplo de agente físico?",
        options: [
          "Un virus.",
          "Un disolvente.",
          "El ruido."
        ],
        answer: 2
      },
      {
        question: "¿Cuál de estos es un agente biológico?",
        options: [
          "Una bacteria.",
          "Una vibración.",
          "Un producto ácido."
        ],
        answer: 0
      },
      {
        question: "Trabajar cerca de una máquina que produce mucho ruido es un riesgo relacionado con…",
        options: [
          "La organización del trabajo.",
          "Las condiciones ambientales.",
          "La señalización de emergencia."
        ],
        answer: 1
      },
      {
        question: "Realizar siempre las mismas tareas puede relacionarse con…",
        options: [
          "La monotonía en la organización del trabajo.",
          "Un riesgo eléctrico.",
          "Una enfermedad causada por metales."
        ],
        answer: 0
      },
      {
        question: "¿En qué grupo se incluyen los riesgos por contacto eléctrico?",
        options: [
          "Carga mental.",
          "Condiciones de seguridad.",
          "Agentes biológicos."
        ],
        answer: 1
      },
      {
        question: "¿Qué tipo de carga puede ser física o mental?",
        options: [
          "La carga de trabajo.",
          "La señalización.",
          "La protección colectiva."
        ],
        answer: 0
      },
      {
        question: "¿Cuál de estas situaciones es un ejemplo de riesgo por organización del trabajo?",
        options: [
          "Una escalera sin protección.",
          "Un producto químico irritante.",
          "Trabajar a turnos y con un ritmo elevado."
        ],
        answer: 2
      },
      {
        question: "¿Cuál de estos elementos forma parte de las condiciones de seguridad?",
        options: [
          "Las instalaciones eléctricas.",
          "La monotonía.",
          "El trabajo nocturno."
        ],
        answer: 0
      },
      {
        question: "Una persona manipula una sustancia contaminante. ¿Qué condición de trabajo está implicada?",
        options: [
          "La relación social con sus compañeros.",
          "La utilización de agentes.",
          "La carga mental exclusivamente."
        ],
        answer: 1
      },
      {
        question: "¿Cuál de estos ejemplos corresponde a un riesgo por agentes químicos?",
        options: [
          "Inhalar vapores de un disolvente.",
          "Trabajar con una escalera defectuosa.",
          "Tener un ritmo de trabajo monótono."
        ],
        answer: 0
      },
      {
        question: "¿Qué relación existe entre condición de trabajo, riesgo y daño?",
        options: [
          "Son tres nombres para lo mismo.",
          "El daño siempre aparece antes que el riesgo.",
          "Una condición puede generar un factor de riesgo, que supone la posibilidad de sufrir un daño."
        ],
        answer: 2
      },
      {
        question: "¿Cuál de estas situaciones corresponde a un riesgo por equipos de trabajo?",
        options: [
          "Una máquina con cuchillas sin protección adecuada.",
          "Una jornada con turnos rotativos.",
          "Una relación laboral conflictiva."
        ],
        answer: 0
      }
    ]
  },
    {
    name: "Accidentes, enfermedades y otras patologías",
    color: "#36a66a",
    questions: [
      {
        question: "Según la definición presentada, ¿qué es un accidente de trabajo?",
        options: [
          "Cualquier enfermedad que aparece durante las vacaciones.",
          "Una lesión corporal producida con ocasión o como consecuencia del trabajo por cuenta ajena.",
          "Cualquier problema personal fuera del trabajo."
        ],
        answer: 1
      },
      {
        question: "¿Qué relación debe existir para que una lesión sea accidente laboral?",
        options: [
          "Una relación de causa-efecto entre el trabajo y la lesión.",
          "Que la lesión ocurra siempre en casa.",
          "Que la empresa haya elegido el horario."
        ],
        answer: 0
      },
      {
        question: "Si una lesión ocurre en el tiempo y lugar de trabajo, ¿qué establece la presunción legal?",
        options: [
          "Que nunca puede ser laboral.",
          "Que se presume accidente laboral, salvo prueba en contrario.",
          "Que solo cuenta si hay testigos."
        ],
        answer: 1
      },
      {
        question: "¿Qué es un accidente in itinere?",
        options: [
          "El que ocurre durante una tarea encomendada fuera del centro.",
          "El que sucede al ir o volver del trabajo siguiendo el trayecto habitual y en un tiempo razonable.",
          "El que ocurre durante una pausa en casa."
        ],
        answer: 1
      },
      {
        question: "¿Qué es un accidente en misión?",
        options: [
          "El que ocurre durante un desplazamiento o tarea encargada por la empresa.",
          "El que sucede al ir de vacaciones.",
          "El que ocurre por una actividad voluntaria ajena al trabajo."
        ],
        answer: 0
      },
      {
        question: "¿Qué diferencia principal hay entre accidente de trabajo y enfermedad profesional?",
        options: [
          "El accidente suele ser repentino y la enfermedad profesional se desarrolla lentamente.",
          "La enfermedad profesional siempre aparece en un solo día.",
          "No existe ninguna diferencia."
        ],
        answer: 0
      },
      {
        question: "¿Qué norma recoge el cuadro de enfermedades profesionales mencionado en la presentación?",
        options: [
          "El Real Decreto 1299/2006.",
          "El Real Decreto 485/1997.",
          "La Constitución de 1978."
        ],
        answer: 0
      },
      {
        question: "La silicosis se relaciona con…",
        options: [
          "La exposición a ruido intenso.",
          "La inhalación de sustancias y agentes, como polvo de sílice.",
          "La monotonía de las tareas."
        ],
        answer: 1
      },
      {
        question: "La hipoacusia puede estar relacionada con…",
        options: [
          "La exposición a agentes físicos, como el ruido.",
          "El trabajo nocturno exclusivamente.",
          "La falta de señalización verde."
        ],
        answer: 0
      },
      {
        question: "¿Qué es la fatiga laboral?",
        options: [
          "Una disminución de la capacidad física y mental.",
          "Una lesión causada siempre por un corte.",
          "Una señal de obligación."
        ],
        answer: 0
      },
      {
        question: "¿Qué describe la insatisfacción laboral?",
        options: [
          "Un estado de bienestar completo.",
          "Un malestar provocado por el trabajo que puede afectar al rendimiento.",
          "Una protección individual."
        ],
        answer: 1
      },
      {
        question: "¿Qué es el estrés laboral según la presentación?",
        options: [
          "La tensión provocada cuando las demandas del trabajo superan la capacidad para afrontarlas.",
          "Una lesión corporal causada por una caída.",
          "Una señal acústica de emergencia."
        ],
        answer: 0
      },
      {
        question: "¿Qué significa burnout o síndrome del quemado?",
        options: [
          "Una enfermedad causada por agentes químicos.",
          "Desgaste emocional, despersonalización y menor realización personal.",
          "Una caída durante el trayecto al trabajo."
        ],
        answer: 1
      },
      {
        question: "¿Qué es el mobbing?",
        options: [
          "Una presión psicológica extrema, sistemática y prolongada sobre una persona en el trabajo.",
          "Una medida de protección colectiva.",
          "Una enfermedad respiratoria causada por polvo."
        ],
        answer: 0
      },
      {
        question: "Una trabajadora se corta la mano con un cúter mientras realiza una tarea laboral. ¿Qué daño sería?",
        options: [
          "Una enfermedad profesional de desarrollo lento.",
          "Un accidente de trabajo, si existe relación con la tarea.",
          "Una patología ajena al trabajo en todos los casos."
        ],
        answer: 1
      }
    ]
  },
  {
    name: "Prevención y protección",
    color: "#e8b83e",
    questions: [
      {
        question: "¿Cuál es el objetivo de las técnicas de prevención?",
        options: [
          "Actuar sobre las causas para eliminar los riesgos y evitar daños.",
          "Actuar únicamente después de un accidente.",
          "Sustituir todas las obligaciones de la empresa."
        ],
        answer: 0
      },
      {
        question: "¿Sobre qué actúan las técnicas de protección?",
        options: [
          "Sobre las posibles consecuencias de los riesgos.",
          "Sobre el salario de la persona trabajadora.",
          "Sobre la duración de las vacaciones."
        ],
        answer: 0
      },
      {
        question: "¿Qué técnica preventiva busca evitar los accidentes laborales?",
        options: [
          "Ergonomía.",
          "Seguridad en el trabajo.",
          "Medicina del trabajo."
        ],
        answer: 1
      },
      {
        question: "¿Cuál es la finalidad de la higiene industrial?",
        options: [
          "Prevenir enfermedades profesionales identificando y controlando contaminantes.",
          "Organizar los turnos de vacaciones.",
          "Diseñar señales gestuales."
        ],
        answer: 0
      },
      {
        question: "¿Qué técnica adapta el trabajo a las características fisiológicas y psicológicas de la persona?",
        options: [
          "Ergonomía.",
          "Señalización.",
          "Protección contra incendios."
        ],
        answer: 0
      },
      {
        question: "¿Qué estudia la psicosociología aplicada al trabajo?",
        options: [
          "Solo los equipos de protección individual.",
          "La organización del trabajo, el contenido de las tareas y las relaciones laborales.",
          "La resistencia de los materiales."
        ],
        answer: 1
      },
      {
        question: "¿Cuál es una función de la medicina del trabajo?",
        options: [
          "Vigilar la salud y contribuir al tratamiento y rehabilitación.",
          "Instalar barandillas en todas las escaleras.",
          "Clasificar las señales por colores."
        ],
        answer: 0
      },
      {
        question: "¿Qué tipo de protección debe priorizarse?",
        options: [
          "La individual, siempre.",
          "La colectiva, antes que la individual.",
          "Ninguna, si existe formación."
        ],
        answer: 1
      },
      {
        question: "¿Qué caracteriza a la protección colectiva?",
        options: [
          "Protege simultáneamente a varias personas trabajadoras.",
          "Protege únicamente a quien la compra.",
          "Solo se utiliza fuera del centro de trabajo."
        ],
        answer: 0
      },
      {
        question: "¿Cuál de estos es un ejemplo de protección colectiva?",
        options: [
          "Unos guantes.",
          "Unas gafas de seguridad.",
          "Una barandilla que evita caídas."
        ],
        answer: 2
      },
      {
        question: "¿Para qué sirve un resguardo de una máquina?",
        options: [
          "Para crear una barrera material que protege frente a sus partes peligrosas.",
          "Para aumentar la velocidad de la máquina.",
          "Para indicar la salida de emergencia."
        ],
        answer: 0
      },
      {
        question: "¿Qué hace un interruptor diferencial?",
        options: [
          "Reduce el ruido de una máquina.",
          "Desconecta automáticamente la instalación para evitar contactos eléctricos peligrosos.",
          "Protege frente a caídas desde altura."
        ],
        answer: 1
      },
      {
        question: "¿Qué son los equipos de protección individual (EPI)?",
        options: [
          "Equipos que lleva o sujeta la persona trabajadora para protegerse de riesgos.",
          "Medidas que protegen a todo un edificio sin que nadie las lleve.",
          "Documentos de evaluación de riesgos."
        ],
        answer: 0
      },
      {
        question: "¿Quién debe proporcionar los EPI adecuados y de forma gratuita?",
        options: [
          "La persona trabajadora.",
          "La empresa.",
          "El fabricante del uniforme por obligación directa al trabajador."
        ],
        answer: 1
      },
      {
        question: "Si existe riesgo de caída desde altura, ¿qué EPI puede proteger a la persona?",
        options: [
          "Unos tapones auditivos.",
          "Unas gafas de montura universal.",
          "Un arnés o cinturón de seguridad adecuado."
        ],
        answer: 2
      }
    ]
  },
    {
    name: "Señalización y responsabilidades",
    color: "#9666c9",
    questions: [
      {
        question: "¿Qué finalidad tiene la señalización de seguridad?",
        options: [
          "Llamar la atención sobre riesgos y dar indicaciones relacionadas con la seguridad.",
          "Sustituir todas las medidas preventivas.",
          "Decorar los espacios de trabajo."
        ],
        answer: 0
      },
      {
        question: "¿Qué norma regula las disposiciones mínimas sobre señalización en los lugares de trabajo?",
        options: [
          "La Ley 31/1995.",
          "El Real Decreto 485/1997.",
          "El Real Decreto 1299/2006."
        ],
        answer: 1
      },
      {
        question: "¿Cuál de estas es una forma de señalización de seguridad?",
        options: [
          "Una señal gestual.",
          "Un contrato laboral.",
          "Una evaluación médica."
        ],
        answer: 0
      },
      {
        question: "¿Qué indican las señales de prohibición?",
        options: [
          "Un comportamiento obligatorio.",
          "La ubicación de primeros auxilios.",
          "Un comportamiento que puede provocar peligro y está prohibido."
        ],
        answer: 2
      },
      {
        question: "¿Qué indican las señales de obligación?",
        options: [
          "Que debe seguirse un comportamiento determinado por seguridad.",
          "Que existe una salida de emergencia.",
          "Que está prohibido acercarse siempre."
        ],
        answer: 0
      },
      {
        question: "¿Para qué sirven las señales de advertencia?",
        options: [
          "Para señalar únicamente los extintores.",
          "Para avisar de la proximidad y naturaleza de un riesgo o peligro.",
          "Para indicar que una zona es de descanso."
        ],
        answer: 1
      },
      {
        question: "¿Qué información ofrecen las señales de lucha contra incendios?",
        options: [
          "La ubicación de los equipos contra incendios.",
          "La ubicación de los vestuarios.",
          "Los riesgos ergonómicos del puesto."
        ],
        answer: 0
      },
      {
        question: "¿Qué indican las señales de salvamento o socorro?",
        options: [
          "Las zonas donde está prohibido entrar.",
          "Las salidas de emergencia, primeros auxilios o teléfonos de salvamento.",
          "Los equipos de protección auditiva."
        ],
        answer: 1
      },
      {
        question: "¿Cómo se transmite una señal acústica?",
        options: [
          "Mediante un sonido o señal sonora.",
          "Mediante una forma geométrica impresa.",
          "Con movimientos de las manos exclusivamente."
        ],
        answer: 0
      },
      {
        question: "¿Qué caracteriza a una señal gestual?",
        options: [
          "Se transmite con luces intermitentes.",
          "Utiliza brazos o manos de forma codificada.",
          "Se comunica mediante un texto escrito."
        ],
        answer: 1
      },
      {
        question: "Una empresa incumple la normativa preventiva. ¿Qué responsabilidad puede tener?",
        options: [
          "Administrativa.",
          "Deportiva.",
          "Académica."
        ],
        answer: 0
      },
      {
        question: "Si una conducta negligente de la empresa causa daños, ¿qué responsabilidad puede dar lugar a una indemnización?",
        options: [
          "Disciplinaria.",
          "Civil.",
          "Únicamente informativa."
        ],
        answer: 1
      },
      {
        question: "¿Cuándo puede existir responsabilidad penal en prevención?",
        options: [
          "Cuando se pone en peligro grave la vida, salud o integridad de las personas.",
          "Cuando se coloca una señal nueva.",
          "Cuando se realiza una formación gratuita."
        ],
        answer: 0
      },
      {
        question: "¿Qué puede ocurrir si una persona trabajadora incumple sus obligaciones preventivas?",
        options: [
          "Nunca puede tener consecuencias.",
          "Puede recibir una sanción disciplinaria según el régimen de la empresa.",
          "La empresa pierde automáticamente todas sus responsabilidades."
        ],
        answer: 1
      },
      {
        question: "¿Qué es el recargo de prestaciones mencionado en la presentación?",
        options: [
          "Un recargo del 30 % al 50 % en prestaciones de la Seguridad Social cuando un accidente o enfermedad se debe a falta de medidas preventivas.",
          "Una multa que paga siempre la persona trabajadora.",
          "Una señal que indica una zona peligrosa."
        ],
        answer: 0
      }
    ]
  }
];