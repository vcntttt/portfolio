---
summary: Prototipo académico web y móvil para coordinar acompañamientos estudiantiles en CERETI de la UCT. Junto a dos compañeros de cuarto año lideré la arquitectura, los estándares y el trabajo de seis estudiantes de segundo año.
technologyGroups:
  - name: Aplicación móvil
    items:
      - React Native
      - Expo
      - TypeScript
  - name: Aplicación web
    items:
      - React
      - Vite
      - TanStack Router
      - Tailwind CSS
  - name: Backend y autenticación
    items:
      - Convex
      - Better Auth
  - name: Proceso e infraestructura
    items:
      - Linear
      - GitHub Actions
      - Docker
      - Kubero
---

## Un problema real de inclusión y continuidad

CERETIME fue el proyecto semestral de Taller de Integración IV en la Universidad Católica de Temuco, un ramo que une a estudiantes de cuarto año con un equipo de segundo año para construir un sistema completo en cuatro meses. Elegimos abordar una necesidad concreta dentro de la propia universidad: cómo coordina sus procesos CERETI, el Centro de Recursos Tecnológicos Inclusivos que acompaña a estudiantes con discapacidad y necesidades de acceso.

El proyecto fue un prototipo académico, sin relación oficial con la unidad ni operación con datos reales. Durante el Sprint 0 de planificación, el equipo de CERETI tuvo la cordialidad de reunirse varias veces con nosotros para explicarnos cómo trabajan en el día a día y dónde se producen los cuellos de botella. Después de esa etapa inicial cerramos el contacto operativo y continuamos el desarrollo de forma autónoma como ejercicio del ramo.

Escuchar al equipo cambió cómo entendimos el problema. Agendar una hora es solo una parte del proceso. En ese momento la coordinación estaba desordenada, lo que dificultaba dar continuidad desde que un estudiante pide apoyo hasta que cierra un acompañamiento. Por eso modelamos el dominio alrededor del acompañamiento y las necesidades de acceso de cada persona, dejando fuera diagnósticos clínicos y certificados médicos. Un estudiante puede tener varios acompañamientos activos o históricos, cada uno con profesionales asignados, reservas sin cruces de agenda, registros de seguimiento con acuerdos y tareas, y notas internas visibles solo para profesionales autorizados.

También tratamos la accesibilidad y la privacidad como requisitos base del diseño. Definimos cuatro roles con permisos diferenciados, incluyendo una vista minimizada para practicantes que solo muestra los acompañamientos asignados, notificaciones que evitan exponer información sensible fuera de sesión y resguardo de datos personales alineado con la Ley 21.719, con aviso de privacidad, bitácora de auditoría y exportación controlada de datos.

![Flujo del dominio de acompañamiento en CERETIME](../../assets/ceretime/dominio-acompanamiento.svg)

## Arquitectura en cuatro capas y límites entre equipos

Construimos un monorepo compartido en TypeScript sobre un mismo backend. El equipo de cuarto año se hizo cargo de `apps/mobile`, desarrollada con Expo y React Native, mientras que el equipo de segundo año asumió `apps/web`, con React, Vite y TanStack Router, junto con el backend reactivo y la base de datos en `convex/`. El acceso institucional funciona con cuentas Google mediante Better Auth, separando el portal estudiantil `@alu.uct.cl` del personal habilitado `@uct.cl`, y el despliegue de producción publica la web y una instancia propia de Convex sobre Kubero con Docker.

Para evitar que la lógica de negocio quedara dispersa entre pantallas y consultas, definimos una arquitectura en cuatro capas: Presentación, Aplicación, Dominio e Infraestructura. Las reglas del dominio viven sin dependencias de Convex ni de React, los casos de uso declaran puertos para sus dependencias externas y Presentación construye los adaptadores manteniendo una sola transacción atómica en el servidor. Cada verificación de identidad y autorización se resuelve en el backend sobre el recurso afectado, nunca confiando en lo que oculta la interfaz.

El reparto de responsabilidades en el repositorio fue estricto. Cuarto año modificaba solo la aplicación móvil y segundo año trabajaba sobre web y backend. Esa frontera evitó arreglos silenciosos sobre código ajeno y obligó a ambos equipos a coordinarse mediante contratos explícitos, un glosario compartido del dominio, un sistema de diseño documentado y decisiones de arquitectura versionadas.

![Arquitectura del sistema y límites de ownership entre TI4 y TI2](../../assets/ceretime/arquitectura-equipos.svg)

## Coordinar a seis estudiantes de segundo año como seniors

El mayor desafío del semestre estuvo en la ingeniería del equipo. Tres estudiantes de cuarto año asumimos el rol de seniors frente a seis estudiantes de segundo año que llegaban con bases técnicas dispares y sin experiencia previa en TypeScript estricto, monorepos compartidos, pruebas automatizadas ni flujos de revisión de código.

Organizamos el semestre en un Sprint 0 de planificación y tres sprints de desarrollo, con Linear como fuente de verdad operativa para ambos equipos. Cada pull request debía pasar cuatro validaciones obligatorias en GitHub Actions, cubriendo lint con Oxlint, formato con Oxfmt, verificación de tipos, pruebas y compilación para web, backend y móvil. Además, `main` exigía aprobación humana que se invalidaba ante cada nuevo push.

La regla operativa en Linear quedó explícita desde el inicio. Cuarto año revisaba sobre el commit vigente, explicaba el criterio técnico y cuidaba la integración de contratos, mientras segundo año implementaba y corregía su propio código en su rama. Nunca reescribimos sus cambios por ellos para salvar una entrega. A mitad de semestre también retiramos una revisión automática por IA que generaba ruido sin orientación útil, reforzando la revisión humana enfocada en explicar el impacto de cada hallazgo y cómo verificar la corrección.

![Flujo de trabajo y revisión entre TI4, TI2 y CI/CD](../../assets/ceretime/workflow-equipos.svg)

## Fricciones reales y ajustes sobre la marcha

Trabajar con un flujo exigente sacó a la luz los mismos tropiezos que aparecen en equipos profesionales: tareas que se estancaban cerca del cierre de sprint, entregas acumuladas en los últimos días, saltos sobre la documentación bajo presión de tiempo y fricciones cuando una especificación quedaba abierta a interpretación.

Para corregir el rumbo sin absorber su trabajo, ajustamos el proceso sobre la marcha. Adelantamos el seguimiento semanal desde los primeros días de cada sprint, afinamos los criterios de aceptación en Linear y abrimos espacio para que el propio equipo de segundo año definiera y estimara sus tareas sobre los contratos compartidos. Darles voz en la planificación redujo los bloqueos y aumentó su autonomía en el cierre del proyecto.

Al terminar el semestre, el proceso se reflejó en entregas concretas:

- **224 issues completadas** en Linear entre ambos equipos a lo largo de los tres sprints de desarrollo.
- **226 pull requests fusionadas** en el monorepo, de las cuales **152** fueron desarrolladas e integradas por los seis estudiantes de segundo año.
- **224 archivos de pruebas** automatizadas, distribuidos en 118 en backend, 57 en web y 49 en móvil, junto con despliegue automático a producción tras cada integración verificada en `main`.

## Alcance y cierre

CERETIME cerró al terminar el semestre como prototipo académico. No pasó a uso institucional y decidimos no mantener el repositorio público.

El verdadero resultado estuvo en la forma de trabajar. En cuatro meses, seis estudiantes de segundo año pasaron de una base técnica inicial a colaborar en un monorepo en TypeScript con arquitectura por capas, autorización en servidor, pruebas automatizadas, integración continua y revisiones de código reales.
