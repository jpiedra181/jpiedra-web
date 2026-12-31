# Marco legal de accesibilidad web en España

> Archivo de REFERENCIA para el agente. Se consulta al determinar el régimen
> legal aplicable a un sujeto y al citar la base normativa en un informe.
> No es para lectura humana directa.
>
> **Verificado contra las fuentes primarias el 2026-09-02.** Todo lo que aquí
> se afirma está cotejado con el texto consolidado del BOE o del DOUE cacheado
> en `.claude/sources/` (ver §10). Lo que no se pudo verificar lleva `[VERIFICAR]`.

## 0. Cómo usar este archivo

- Léelo cuando haya que **determinar qué norma obliga** al cliente o **citar el
  marco legal** en un hallazgo o informe.
- Regla de oro: **no afirmes ningún dato legal que no esté aquí.** Si falta o
  está marcado `[VERIFICAR]`, dilo explícitamente («conviene confirmarlo con
  asesoramiento legal») en vez de rellenarlo de memoria.
- Cita siempre **norma + artículo + apartado** («Ley 11/2023, art. 13.2»), nunca
  «según la ley».
- Coletilla obligatoria en cualquier salida con contenido legal: el auditor es
  especialista en accesibilidad, **no abogado**; la aplicación a un caso
  concreto puede tener matices que requieran asesoramiento jurídico.
- Este archivo dice **quién está obligado y a qué**. El listón técnico legal
  es EN 301 549 V3.2.1, capítulo 9 (= WCAG 2.1 A/AA) hasta que V4.1.1 se cite
  en el DOUE; la auditoría evalúa a la vez WCAG 2.2 AA y 9.7 de V4.1.1 (ver
  §7 y `criterios-wcag.md`).

## 1. Jerarquía normativa

`WCAG 2.1 A/AA` (W3C, criterios técnicos) → `EN 301 549 V3.2.1` (norma europea
armonizada; su capítulo 9 «Web» incorpora WCAG 2.1 A/AA cláusula a cláusula;
adoptada en España como UNE-EN 301 549) → **derecho español** (la norma que
obliga según el sujeto).

Por qué EN 301 549 y no WCAG directamente:

- RD 1112/2018, **art. 6.1**: se presume conforme a los requisitos del art. 5 el
  contenido que cumpla las **normas armonizadas cuyas referencias se hayan
  publicado en el DOUE**. Esa norma es EN 301 549 V3.2.1 (referencia publicada
  en 2021).
- Ley 11/2023, **art. 17** (presunción de conformidad) y **art. 13.3**: los
  prestadores pueden aplicar las normas armonizadas publicadas en el DOUE para
  cumplir los requisitos.

Por tanto la conformidad técnica **siempre se mide contra EN 301 549**, y cada
hallazgo cita el criterio WCAG **y** la cláusula EN (regla: `9.` + nº de
criterio WCAG; WCAG 2.4.7 → EN 9.2.4.7).

`[Fuente: RD 1112/2018 arts. 5-6; Ley 11/2023 arts. 13.3 y 17; EN 301 549 V3.2.1 · VERIFICADO]`

**Estado de WCAG 2.2 / EN 301 549 V4.1.1 (a 2026-10-08):** ETSI publicó la
V4.1.1 en septiembre de 2026 (portada: «EN 301 549 V4.1.1 (2026-09)»;
AccessibleEU lo anunció el 7-9-2026). Incorpora WCAG 2.2 y **todavía no está
citada en el DOUE**. Hasta que se cite, el listón legal es 2.1 AA (V3.2.1).
Ver §7.

## 2. Determinación del régimen aplicable

Árbol de decisión (7 dictámenes). Evaluar en este orden de prioridad. Los
datos de entrada (forma jurídica, tamaño, sector, financiación) vienen del
intake, nunca se infieren de la web.

1. **Sector público** (RD 1112/2018, art. 2: AGE, CCAA, entidades locales,
   sector público institucional del art. 2.2 de la Ley 39/2015, asociaciones de
   Administraciones; también la Administración de Justicia; órganos
   constitucionales y legislativos autonómicos vía DA 2ª) → **Dictamen A** ·
   RD 1112/2018, régimen completo (§3).
2. **Asimilados por la DA 1ª del RD 1112/2018**: webs y apps que reciban
   **financiación pública para su diseño o mantenimiento** (letra a); webs de
   entidades que **gestionen servicios públicos** por concesión u otra vía
   contractual, en especial educativos, sanitarios, culturales, deportivos y de
   servicios sociales (letra b); **centros privados educativos, de formación y
   universitarios sostenidos total o parcialmente con fondos públicos** (letra
   c) → **Dictamen E** · régimen híbrido: arts. 5 y 6 del RD 1112/2018 (el
   deber técnico, exigido a través de la Administración que financia o
   contrata) y, si además presta servicios cubiertos por la Ley 11/2023, art.
   13 de esta. Las sociedades mercantiles estatales (Paradores y similares) son
   dictamen E, no A.
3. **Comercializa productos cubiertos** (Ley 11/2023, art. 2.1: equipos
   informáticos de consumo y sus sistemas operativos; terminales de pago;
   cajeros, expendedoras de billetes, máquinas de facturación, terminales
   interactivos de información, gestores de turno; terminales de consumo para
   comunicaciones electrónicas y para acceso a comunicación audiovisual;
   lectores electrónicos) → **Dictamen C** · Ley 11/2023 (productos: requisitos
   del Anexo I secciones I y II, art. 3.1; obligaciones de fabricantes,
   representantes, importadores y distribuidores, arts. 7-10; declaración UE de
   conformidad y marcado CE, arts. 18-20). El rol del agente modula las
   obligaciones. La exención de microempresa **no** cubre productos (art. 3.3
   solo habla de servicios).
4. **Presta servicios cubiertos a consumidores** (Ley 11/2023, art. 2.2) **y NO
   es microempresa** → **Dictamen B** · Ley 11/2023 (servicios: Anexo I
   secciones III y IV, art. 3.1; información de cumplimiento en las
   condiciones generales, art. 13.2). Servicios cubiertos, literal:
   - a) comunicaciones electrónicas (salvo transmisión máquina a máquina);
   - b) acceso a servicios de comunicación audiovisual;
   - c) transporte aéreo, autobús regular, ferrocarril y marítimo de viajeros:
     sitios web, apps, billetes electrónicos, información de viaje en tiempo
     real, terminales interactivos (el urbano, suburbano y regional solo
     terminales);
   - d) servicios bancarios para consumidores;
   - e) libros electrónicos y sus programas especializados;
   - f) **servicios de comercio electrónico**;
   - g) suministro eléctrico, de agua y de gas a consumidores: sitios web y apps;
   - h) agencias de viajes y turoperadores: sitios web y apps;
   - i) redes sociales.
   Además, art. 2.3: respuesta a comunicaciones de emergencia al 112.
5. **Presta servicios cubiertos Y es microempresa** → **Dictamen D** · exenta
   de los requisitos de accesibilidad de los servicios y de «cualquier
   obligación relativa al cumplimiento de dichos requisitos» (art. 3.3).
   **Microempresa** (Ley 11/2023, Anexo VII «Definiciones», apartado 16): «una empresa que emplea a
   menos de 10 personas y cuyo volumen de negocios anual no supera los 2
   millones de euros **o** cuyo balance anual total no supera los 2 millones de
   euros». Pierde la exención si crece. Ojo: la exención es de la Ley 11/2023;
   el RD 193/2023 (§5) no exime a microempresas.
6. **Sin servicios/productos cubiertos, pero la web tiene financiación pública**
   (Kit Digital, Next Generation, subvenciones al diseño o mantenimiento) →
   **Dictamen F** · DA 1ª.a) del RD 1112/2018: cumplimiento técnico de los
   arts. 5 y 6 (= EN 301 549 / WCAG 2.1 AA), exigido por la Administración
   financiadora. Incumplir es incumplir las condiciones de la ayuda (reintegro
   según las bases de la convocatoria; comprobar cada convocatoria).
7. **Ninguno de los anteriores** → **Dictamen G** · sin obligación directa hoy
   por RD 1112/2018 ni Ley 11/2023. **Pero no «sin obligación»:** ver §5, RD
   193/2023 art. 14.2, que alcanza a cualquier web privada cuyo contenido se
   refiera a bienes y servicios a disposición del público, con calendario
   2029/2030. Y los pliegos públicos y clientes B2B grandes suelen exigirla
   contractualmente.

`[Fuente: RD 1112/2018 arts. 2-3, DA 1ª, DA 2ª; Ley 11/2023 arts. 2, 3, 13 y Anexo VII.16 · VERIFICADO 2026-09-02]`

### Exclusiones de contenido (aplican a los dictámenes B/C/D y, por analogía, al modelo de declaración)

Ley 11/2023, **art. 2.4**: quedan fuera del título I estos contenidos de webs y apps:

- a) multimedia pregrabado de base temporal publicado antes del 28-06-2025;
- b) formatos de archivo de ofimática publicados antes del 28-06-2025;
- c) mapas y cartografía en línea, si la información esencial se da de forma
  accesible cuando son mapas de navegación;
- d) contenidos de terceros no financiados, desarrollados ni controlados por el
  agente económico;
- e) contenidos de archivo: solo contenidos que no se actualizan ni editan
  después del 28-06-2025.

Se usan para clasificar hallazgos como «fuera del ámbito» en el documento de
cumplimiento; **no** para dejar de evaluarlos en la auditoría (se evalúan y se
etiquetan).

## 3. RD 1112/2018 — sector público y asimilados

- Transpone la Directiva (UE) 2016/2102.
- **Ámbito**: subjetivo art. 2; objetivo art. 3 (sitios web con independencia del
  dispositivo, y apps móviles).
- **Requisitos técnicos, art. 5**: contenidos perceptibles, operables,
  comprensibles y robustos; accesibilidad integrada en diseño, gestión,
  mantenimiento y actualización (5.2). **Presunción de conformidad, art. 6**:
  cumplir las normas armonizadas publicadas en el DOUE (EN 301 549).
- **Carga desproporcionada, art. 7**: excepción justificada; la falta de
  prioridad, tiempo o conocimientos no son motivos legítimos (exposición de
  motivos y art. 7).
- **Mecanismo de comunicación, art. 10**: dos modalidades: a) comunicaciones
  sobre requisitos de accesibilidad; b) solicitudes de información accesible y
  quejas. Art. 12: se registran conforme a la Ley 39/2015 (12.1); **respuesta
  en 20 días hábiles** (12.3); contenido mínimo de la respuesta (12.5). Los
  apartados 12.1, 12.3, 12.4 y 12.6 **no son legislación básica** (STC
  100/2019, ver §3.1).
- **Procedimiento de reclamación, art. 13**: cabe si la solicitud o queja se
  desestima, no se está de acuerdo, la respuesta no cumple el art. 12.5 o no
  hay respuesta en plazo (13.1); se dirige a la Unidad responsable de
  accesibilidad o a su superior (13.2), que responde en dos meses (13.4). El
  inciso «de veinte días hábiles» del 13.1 y los apartados 13.2 a 13.6 **no
  son legislación básica** (STC 100/2019, ver §3.1).
- **Declaración de accesibilidad, art. 15**; modelo: DT única → el de la
  Comisión Europea, es decir, la Decisión de Ejecución (UE) 2018/1523 (§8).
  El 15.3 y la DT única están afectados por la STC 100/2019 (ver §3.1); el
  15.1 y el 15.2, no.
- **Unidad responsable de accesibilidad, art. 16** (el 16.2 no es legislación
  básica, ver §3.1).
- **Revisión de la accesibilidad, art. 17**: en diseño, antes de la puesta en
  funcionamiento y periódica (17.1-17.2); **debe abarcar todos los requisitos
  y combinar revisión automática y revisión manual experta, con informe de
  revisión** (17.3). Esto es lo que legitima una auditoría manual completa
  frente a un escáner. Las revisiones deben respetar las condiciones mínimas
  que la metodología europea exija a las revisiones en profundidad (17.4,
  segunda frase; la primera no es básica, §3.1). **Primera revisión (17.6)**:
  webs, antes de dos años desde la entrada en vigor del RD; apps, antes de tres
  años. Las fechas que da la PAe están en §3.2.
- **Seguimiento e informes, arts. 18-19**: el Observatorio de Accesibilidad Web
  (skill `revision-oaw`).
- **Vigencia (DF 5ª)**: en vigor el 20-09-2018. Para sitios web, los arts.
  10.2.b), 12 y 13 aplican desde el 20-09-2019 y, para las webs ya publicadas,
  desde el 20-09-2020. Apps móviles: desde el 23-06-2021.
- **DA 1ª**: extiende arts. 5 y 6 a webs con financiación pública, gestores de
  servicios públicos y centros educativos concertados (ver §2, dictámenes E y F).
- **Sanciones**: el RD no fija multas propias; la responsabilidad es
  administrativa y disciplinaria, y para los asimilados de la DA 1ª opera vía
  las condiciones de la financiación o del contrato.

`[Fuente: texto consolidado BOE-A-2018-12699 · VERIFICADO 2026-09-02; arts. 17.4 y 17.6 añadidos el 2026-12-22]`

### 3.1 STC 100/2019 — qué parte del RD 1112/2018 no es legislación básica

Sentencia 100/2019, de 18 de julio, del Pleno del Tribunal Constitucional
(BOE-A-2019-11912, BOE de 12-08-2019). Conflicto positivo de competencia
259-2019, planteado por el Gobierno Vasco y estimado en parte. El texto
consolidado del RD recoge el fallo en una nota bajo cada precepto afectado:

| Precepto | Qué regula | Fallo |
|---|---|---|
| Art. 12, apartados 1, 3, 4 y 6 | Registro conforme a la Ley 39/2015; respuesta en 20 días hábiles; suspensión del plazo para aclaraciones; silencio | No básico |
| Art. 13.1, inciso «de veinte días hábiles» | Plazo sin respuesta tras el que cabe reclamar | No básico |
| Art. 13, apartados 2 a 6 | A quién se dirige la reclamación; dato en la declaración; respuesta en dos meses; suspensión; silencio | No básico |
| Art. 15.3, inciso «de aplicación en todo el territorio nacional» | Alcance de las instrucciones ministeriales sobre la declaración | **Inconstitucional y nulo** |
| Art. 15.3, resto | Orden ministerial con instrucciones para generar y publicar las declaraciones | No básico |
| Art. 16.2 | Modelo de funcionamiento de la Unidad responsable | No básico |
| Art. 17.4, primera frase | Orden ministerial con modelo y condiciones para las revisiones | No básico |
| Art. 19.3, inciso sobre la definición ministerial de modelos, condicionantes y procedimientos | Coordinación de los informes | No básico |
| DA 2ª, inciso «de las Asambleas legislativas de las comunidades autónomas» | Aplicación del RD a los parlamentos autonómicos | **Inconstitucional y nulo** |
| DT única | Modelo de declaración por defecto (el europeo) mientras no haya modelo ministerial | No básico |

«No básico» = la nota del BOE dice que el precepto «invade las competencias
autonómicas y carece de carácter de legislación básica». No se anula: sigue en
el texto consolidado.

El fallo inadmite el conflicto sobre el art. 8.3.a) y b) y lo desestima en todo
lo demás: siguen siendo básicos los arts. 10.2, 11, 12.2, 12.5, el resto del
13.1, el 16.1 y el 16.3. Los arts. 15.1, 15.2 y 17.1 a 17.3 no estaban
impugnados.

Cómo usarlo:

- **Se puede afirmar de cualquier organismo público**: debe ofrecer el
  mecanismo de comunicación (art. 10); la respuesta debe incluir lo que pide el
  art. 12.5; la persona puede reclamar si su solicitud se desestima, no está de
  acuerdo o no recibe respuesta (art. 13.1); la declaración debe contener lo
  del art. 15.2.
- **No afirmar como obligación general** los 20 días hábiles (12.3), los dos
  meses (13.4) ni que la reclamación va a la Unidad responsable (13.2).
  Fórmula: «el RD fija 20 días hábiles (art. 12.3), pero ese apartado no es
  legislación básica (STC 100/2019): la comunidad autónoma puede haber regulado
  otro plazo».
- Según la sentencia, regular estos procedimientos corresponde a las
  comunidades autónomas para sus propios sitios web y los de las entidades que
  dependen de ellas (FJ 5 d), y la organización de los entes locales
  corresponde a los propios entes, dentro de una legislación en principio
  autonómica (FJ 6 c y 7 b). Es paráfrasis: no citar literal sin releer el BOE.
- El contenido obligatorio de la declaración no depende de la DT única: la
  Decisión (UE) 2018/1523 obliga a los Estados miembros (arts. 3.1 y 4.1, §8).
- `[VERIFICAR]` Qué plazo y qué órgano de reclamación rigen en una entidad
  local cuya comunidad autónoma no ha regulado nada. La sentencia no lo
  resuelve de forma expresa: remitir a asesoramiento jurídico.

`[Fuente: notas del texto consolidado BOE-A-2018-12699 (cacheado) y fallo y
FJ 5 a 7 de la STC 100/2019, BOE-A-2019-11912, leída en boe.es · VERIFICADO
2026-12-22. La sentencia no está cacheada en .claude/sources/]`

### 3.2 Criterio oficial sobre las revisiones (PAe, Observatorio de Accesibilidad Web)

No es texto legal: es la página «Revisiones de accesibilidad» del Portal de
Administración Electrónica, que desarrolla el art. 17. Dice:

- Revisiones periódicas exhaustivas **cada 3 años** una vez la web está en
  funcionamiento.
- Deben respetar los condicionantes de las revisiones en profundidad de la
  Decisión de Ejecución (UE) 2018/1524: periodicidad, selección de la muestra
  de páginas y revisión de los procesos.
- Primera revisión: sitios web, «antes del 21 de septiembre de 2020»; apps,
  «antes del 20 de septiembre de 2021».
- Vía: autoevaluación o auditoría externa.
- El resultado se recoge en el **Informe de Revisión de la Accesibilidad
  (IRA)**, con plantilla oficial en ODS y XLSX; hay además una Guía de
  Validación de accesibilidad web.
- El Servicio de diagnóstico en línea del Observatorio genera un borrador del
  IRA con las verificaciones automáticas; después hay que completar la revisión
  comprobando a mano todos los criterios de conformidad.

`[Fuente: https://administracionelectronica.gob.es/estrategias/accesibilidad/implantacion-rd-1112-2018/revisiones-accesibilidad,
leída el 2026-12-22. No cacheada. La Decisión (UE) 2018/1524 no está cacheada
ni verificada: citarla solo a través de la PAe]`

### 3.3 Contratar la revisión: contrato menor (Ley 9/2017, LCSP)

- **Art. 118.1**: son contratos menores los de valor estimado inferior a 40.000
  euros (obras) o a 15.000 euros (suministro o servicios).
- **Art. 118.2**: el expediente exige un informe del órgano de contratación que
  justifique la necesidad del contrato y que no se altera su objeto para evitar
  los umbrales. **118.3**: aprobación del gasto e incorporación de la factura.
  **118.5**: el 118.2 no se aplica a los pagos por anticipo de caja fija o
  similar si el valor estimado no excede de 5.000 euros. **118.6**: publicación
  según el art. 63.4.
- **Art. 131.3**: pueden adjudicarse directamente a cualquier empresario con
  capacidad de obrar y la habilitación profesional necesaria.
- **Art. 29.8**: duración máxima de un año, sin prórroga.
- Uso: informar de que encargar una revisión cabe en un contrato menor de
  servicios. No afirmar cómo lo tramita un ayuntamiento concreto: eso lo decide
  su secretaría o su intervención.

`[Fuente: texto consolidado BOE-A-2017-12902, última actualización publicada
el 21/11/2026, leído en boe.es el 2026-12-22. No cacheado. Art. 118 en la
redacción del Real Decreto-ley 3/2020]`

## 4. Ley 11/2023 — sector privado (European Accessibility Act)

- Ley 11/2023, de 8 de mayo (BOE-A-2023-11022); su **título I** transpone la
  Directiva (UE) 2019/882.
- **Vigencia**: el título I entra en vigor el **28 de junio de 2025** (DF 18ª.2).
- **Ámbito**: productos (art. 2.1) y servicios a consumidores (art. 2.2), ver
  §2. Exclusiones de contenido: art. 2.4.
- **Requisitos, art. 3**: Anexo I (secciones I-II productos; III-IV servicios).
  **Microempresas de servicios exentas, art. 3.3.**
- **Obligaciones de los prestadores de servicios, art. 13**: diseñar y prestar
  conforme a los requisitos (13.1); **incluir en las condiciones generales o
  documento equivalente la información que evalúe de qué manera el servicio
  cumple los requisitos del art. 3**, describiendo requisitos aplicables,
  diseño y funcionamiento (13.2), con al menos: descripción general del
  servicio en formatos accesibles, explicaciones de funcionamiento, y
  descripción de cómo el proceso de prestación garantiza la conformidad
  (13.2.a-c). Pueden usar normas armonizadas para cumplirlo (13.3). Deben
  mantener la conformidad en el tiempo y tener procedimientos para ello (13.5).
- **Modificación sustancial y carga desproporcionada, art. 16**: excepción
  documentada según criterios del Anexo V; lo no exceptuado se cumple «en la
  medida en que no suponga carga desproporcionada» (16.1); evaluación
  documentada (16.2-16.3).
- **Presunción de conformidad, art. 17**: normas armonizadas del DOUE.
- **Conformidad de los servicios, art. 24**: las autoridades de vigilancia
  comprueban la conformidad, siguen quejas y verifican medidas correctoras.
  **Autoridades de vigilancia, art. 27**: las designan las CCAA (27.3).
- **Régimen sancionador, art. 30**: **no fija cuantías propias**. Remite a la
  legislación sectorial y, supletoriamente, al **título III del RDL 1/2013**
  (Ley General de derechos de las personas con discapacidad). Cuantías del RDL
  1/2013: leves hasta 30.000 €, graves hasta 90.000 €, muy graves hasta
  1.000.000 € (art. 83); el incumplimiento de exigencias de accesibilidad es
  infracción grave (art. 81.3.b). Detalle de tramos, graduación, accesorias y
  prescripción en `.claude/stats.md` (verificado contra el BOE el 15-05-2026).
- **Disposición transitoria única** (§6).

`[Fuente: texto consolidado BOE-A-2023-11022 · VERIFICADO 2026-09-02]`

## 5. RD 193/2023 — condiciones básicas de bienes y servicios a disposición del público

RD 193/2023, de 21 de marzo (BOE-A-2023-7417). Desarrolla el RDL 1/2013. **Aplica
a cualquier persona física o jurídica, pública o privada, que provea bienes o
preste servicios disponibles para el público** (art. 3), sin umbral de tamaño.

Lo que dice de las webs, **art. 14 «Información y comunicación»**:

- **14.2** — «Las personas titulares de sitios web o aplicaciones móviles **no
  financiadas con fondos públicos** cuyo contenido se refiera a bienes y
  servicios a disposición del público incorporarán los criterios de
  accesibilidad establecidos en el RD 1112/2018 [...]. En particular, deberán
  cumplir los requisitos de prioridad A y AA de la norma UNE 139803 en la fecha
  en que las condiciones básicas [...] sean exigibles a los bienes y servicios
  que se ofrezcan en sus sitios web o aplicaciones.» Nota técnica: la UNE
  139803 citada es la norma española anterior (equivalente a WCAG 2.0); hoy la
  referencia vigente por remisión al RD 1112/2018 y a su art. 6 es UNE-EN 301
  549 (WCAG 2.1 AA). En el informe se dice así, sin dramatizar la referencia.
- **14.3** — Las Administraciones públicas y las **empresas que presten
  servicios al público en general de especial trascendencia económica** que
  dispongan de sitios de Internet abiertos al público «deberán garantizar su
  accesibilidad universal y **consignar en ellos el grado de accesibilidad** de
  sus bienes y servicios», e indicar si tienen líneas de atención a personas
  con discapacidad.
- **14.4** — «Especial trascendencia económica» = las del **art. 2.2 de la Ley
  56/2007**: más de 100 trabajadores **o** volumen anual de operaciones superior
  a 6.010.121,04 €, **y** que operen en: comunicaciones electrónicas a
  consumidores; servicios financieros a consumidores (banca, crédito, pago,
  inversión, seguros, pensiones, mediación de seguros); suministro de agua;
  gas al por menor; electricidad a consumidores finales; agencias de viajes;
  transporte de viajeros; y actividades de comercio al por menor (art. 1.2 de la
  Ley 7/1996; a estas solo les aplican las letras c) y d) del art. 2.1 de la Ley
  56/2007, pero el umbral de tamaño y sector es el que importa aquí).
- **Art. 15** — régimen sancionador: remite al título III del RDL 1/2013 (las
  mismas cuantías de §4).

**Calendario de exigibilidad (DF 6ª):**

| Bienes y servicios | Nuevos | Ya existentes (ajustes razonables antes de) |
|---|---|---|
| Titularidad pública, o privada concertada/suministrada a AAPP | 01-01-2025 | 01-01-2026 |
| Resto de titularidad privada | **01-01-2029** | **01-01-2030** |

**Cómo se usa en un dictamen G** (web privada fuera de la Ley 11/2023): el
cliente **sí** tiene una obligación de accesibilidad web por el RD 193/2023,
art. 14.2, exigible el 01-01-2029 para webs nuevas y con ajustes antes del
01-01-2030 para las existentes; si además supera el umbral de la Ley 56/2007
en uno de sus sectores, art. 14.3 le obliga a consignar el grado de
accesibilidad en su web. Se dice con esas fechas, no como «pronto será
obligatorio». Relación con la Ley 11/2023: son normas concurrentes; para los
servicios cubiertos por la Ley 11/2023 manda esta (desde 28-06-2025); el RD
193/2023 cubre el resto de bienes y servicios al público con su propio
calendario. La microexención del art. 3.3 de la Ley 11/2023 **no** se traslada
al RD 193/2023.

**Precisión 2029 vs 2030 (para defenderlo):** no son una fecha y su prórroga,
son dos regímenes. **2029** = condiciones básicas completas, «obligatorias y
exigibles», para el servicio privado **nuevo** (DF 6ª b). **2030** = fecha
límite para hacer **ajustes razonables** en el servicio privado **existente**
(DF 6ª c); «ajuste razonable» según RDL 1/2013 art. 2.m) (sin carga
desproporcionada) y con el test de proporcionalidad del RD 193/2023 art. 2.e)
(coste, efecto discriminatorio, características y carga de la entidad, ayudas),
cuya última frase obliga a **documentar y argumentar fehacientemente** la no
proporcionalidad si la autoridad lo requiere. «Nuevo» y «existente» no están
definidos en la norma: lectura defendible, existente = ofrecido al público
antes de la entrada en vigor (23-03-2023) y en todo caso antes del 01-01-2029;
zona gris entre ambas fechas. Es el **servicio** el que es nuevo o existente,
no la web (art. 14.2 ata la fecha de la web «a los bienes y servicios que se
ofrezcan en sus sitios web»); rehacer la web no convierte al servicio en nuevo.
Escribir «webs nuevas / existentes» es un atajo aceptable en divulgación,
pero en un dictamen se dice «servicio». Detalle ampliado con réplicas típicas
en `_linkedin/post-tenemos-hasta-2030.md` («Defensa»).

`[Fuente: texto consolidado BOE-A-2023-7417 arts. 2, 3, 4, 5, 14, 15 y DF 6ª; RDL 1/2013 art. 2.m; Ley 56/2007 art. 2.2 · VERIFICADO 2026-09-02, ampliado 2026-09-05]`

## 5 bis. RD 707/2026 — condiciones básicas de accesibilidad cognitiva

Real Decreto 707/2026, de 2 de septiembre (BOE-A-2026-18509, BOE núm. 218 de
03-09-2026). Aprueba el Reglamento de las condiciones básicas de accesibilidad
cognitiva, por mandato de la Ley 6/2022. **En vigor el 2 de enero de 2027**
(DF 8ª). No tiene disposiciones transitorias.

- **Objeto y ámbito, arts. 1 y 2**: condiciones básicas de accesibilidad
  cognitiva, «su exigencia y aplicación», en todo el territorio español y en
  los ámbitos del art. 5 del RDL 1/2013; sin perjuicio del resto del
  ordenamiento. Título competencial: art. 149.1.1ª, 5ª y 6ª CE (DF 6ª).
- **Definiciones, art. 3**: dificultades cognitivas (3.e: derivadas de
  discapacidad, salud, edad, factores socioeconómicos como la pobreza o el
  analfabetismo, o contextuales como el desconocimiento del idioma); lectura
  fácil (3.i: método con pautas de redacción, diseño y validación de la
  comprensibilidad; recomienda UNE 153101); lenguaje claro (3.j: recomienda
  UNE-ISO 24495-1); lenguaje sencillo (3.k: frases cortas, palabras de uso
  común, sustitución de acrónimos, apoyo en imágenes).
- **Principios, art. 4**: los del art. 3 del RDL 1/2013 y, además, los de uso
  derivados del diseño universal (uso equitativo, flexible, intuitivo y
  sencillo, información perceptible, tolerancia al error, reducción del
  esfuerzo, control de estímulos, tamaño y espacio), orientación, seguridad,
  diversidad de necesidades, autonomía, adaptación y validación.
- **Requisitos de la información, art. 5**: contenido de fácil comprensión, en
  formato escrito, pictográfico, sonoro, con apoyos o mediante TIC (5.1.a); sin
  coste adicional y sin dilación indebida (5.1.b); donde la lectura fácil o el
  lenguaje claro no sean obligatorios, **al menos lenguaje sencillo** (5.2).
- **Telecomunicaciones y sociedad de la información, art. 6**: las
  Administraciones Públicas, los proveedores privados de telecomunicaciones y
  los **prestadores de servicios de la sociedad de la información establecidos
  en España (Ley 34/2002), incluidas las actividades publicitarias**, «deberán
  implementar medidas suficientes» (6.1). Las medidas consisten en aplicar los
  arts. 4 y 5 a: contenidos textuales y no textuales; documentos y formularios;
  contenidos multimedia; y sistemas de interacción, «especialmente» el
  consentimiento, la identificación, la autentificación, la firma y el pago, y
  los formularios o herramientas digitales de contratación y aceptación de
  condiciones (6.2). Si el servicio se presta por sitio web o app, debe cumplir
  los requisitos y estándares técnicos de la normativa sectorial (6.3). Canales
  de atención con diversidad de formatos y comunicación aumentativa y
  alternativa (6.4). El 6.5 solo dice «se promoverá» (perfil, ayuda, facturas,
  pasarela de pagos, contacto, reclamaciones): no es obligación.
- **Bienes y servicios a disposición del público, art. 9**: sin perjuicio del
  RD 193/2023 y de la Ley 11/2023. Los proveedores del capítulo III del RD
  193/2023 (consumo, comercio minorista, financieros, sanitarios, sociales,
  educativos, culturales, deportivos y de ocio, turísticos y de hostelería,
  entre otros, arts. 16-28) aplican los arts. 4 y 5 y deben difundir la
  información de sus servicios en formatos cognitivamente accesibles, habilitar
  comunicación aumentativa y alternativa y disponer de medios o personal de
  apoyo (9.1). Información comercial básica en lenguaje sencillo y, cuando sea
  posible, con apoyos visuales (9.2.a); **hoja de reclamaciones en lectura
  fácil** (9.2.b); contratación, consentimiento e instrucciones de uso en
  lenguaje sencillo (9.3).
- **Relaciones con las Administraciones Públicas, art. 10**: formularios,
  solicitudes y guías de cumplimentación **en lectura fácil** (10.2.a); apoyos
  auditivos o visuales en las guías de uso de webs y apps del sector público,
  en las instrucciones de los procedimientos y en la cumplimentación de
  formularios (10.2.b); opciones de comunicación cognitivamente accesibles, que
  en el entorno digital «se podrá» implementar con chat en directo o IA
  (10.2.c); formación del personal para la atención presencial (10.2.d);
  **diseño cognitivamente accesible de los trámites electrónicos**, respetando
  el RD 1112/2018 (10.2.e). El 10.3 solo dice «promoverán» (unificar la
  interfaz de las sedes electrónicas, guías de procedimientos con buscador
  accesible, traducción de documentos a formatos accesibles): no es
  obligación. A petición de una persona con discapacidad intelectual
  acreditada (33 % o más), o de quien la represente, el procedimiento sigue
  con medidas de accesibilidad cognitiva: como mínimo, comunicaciones en
  lenguaje sencillo, «pudiendo hacer uso de medios como la lectura fácil o el
  lenguaje claro» (10.4.a), y acompañamiento por una persona de su elección
  (10.4.b). Convocatorias de empleo público en lectura fácil (10.5).
- **Empleo, art. 14**: se aplica cuando la persona trabajadora acredita un 33 %
  o más de discapacidad y una discapacidad intelectual (14.1). La documentación
  de la formación en prevención de riesgos y sobre protocolos de emergencia «se
  elaborará en lenguaje claro y deberá tener una versión en lectura fácil»
  (14.2). Es el único punto del reglamento en que el lenguaje claro es
  obligatorio (búsqueda en el texto completo).
- **Entidades locales**: el art. 10 habla de «las Administraciones Públicas»
  sin distinguir nivel. El preámbulo dice que las condiciones son mínimos que
  comunidades autónomas y corporaciones locales pueden ampliar. La DA 5ª
  (financiación): el real decreto «no implica incremento de dotaciones» y sus
  obligaciones se atienden «mediante la reasignación de los créditos
  disponibles»; comunidades autónomas y entidades locales tendrán en cuenta la
  estabilidad presupuestaria.
- **Régimen sancionador, art. 21**: lo tipificado en el título III del RDL
  1/2013 o en la legislación autonómica se sanciona conforme a esas normas
  (cuantías de §4). No crea sanciones propias.
- **Qué NO hace**: no fija criterios técnicos nuevos para webs (remite a la
  normativa sectorial, 6.3) ni calendario escalonado para los arts. 6, 9 y 10.
  El único plazo largo es el del art. 8.1 (transportes): en señales y avisos,
  aplicación progresiva y «en cualquier caso, en un plazo máximo de quince
  años». El art. 7 (espacios públicos y edificación) no fija plazos. La DA 2ª
  (catálogo de pictogramas, tres años) y la DA 3ª (infraestructuras y medios
  de transporte, dos años) tienen plazos propios, leídas solo en parte.
- **Quién es «prestador de servicios de la sociedad de la información»** (Ley
  34/2002, BOE-A-2002-13758, texto consolidado, última actualización
  23-01-2025): servicio de la sociedad de la información es «todo servicio
  prestado normalmente a título oneroso, a distancia, por vía electrónica y a
  petición individual del destinatario»; comprende también los no remunerados
  por sus destinatarios «en la medida en que constituyan una actividad
  económica para el prestador» (anexo, a). Ejemplos del anexo: contratación de
  bienes o servicios por vía electrónica, envío de comunicaciones comerciales,
  suministro de información por vía telemática. Prestador: persona física o
  jurídica que proporciona uno de esos servicios (anexo, c). Establecido en
  España: residencia o domicilio social en territorio español, si coincide con
  el lugar donde se centraliza la gestión (art. 2.1). El art. 10 es el de la
  información general que el prestador debe tener accesible (base del aviso
  legal). `[Fuente: boe.es, anexo a) y c), arts. 2.1 y 10.1, leídos el
  2026-12-24. No cacheado]`
- `[VERIFICAR]` Cómo convive el calendario 2029/2030 del RD 193/2023 (§5) con
  la entrada en vigor del 02-01-2027. No afirmarlo: dar cada norma con su
  fecha.

- **Relectura del 2026-12-29** (texto literal en boe.es; única redacción:
  «Texto inicial publicado el 03/09/2026»):
  - El art. 3 **no define «accesibilidad cognitiva»**. La definición está en
    el art. 2.k del RDL 1/2013 (fuente cacheada `rdl1-2013.html`): la
    accesibilidad universal incluye la cognitiva «para permitir la fácil
    comprensión, la comunicación e interacción a todas las personas», y se
    hace efectiva con lectura fácil, sistemas alternativos y aumentativos de
    comunicación, pictogramas y otros medios humanos y tecnológicos.
  - Origen: Ley 6/2022, de 31 de marzo, de modificación del RDL 1/2013 «para
    establecer y regular la accesibilidad cognitiva y sus condiciones de
    exigencia y aplicación»; su DA 2ª manda al Gobierno aprobar el reglamento
    (artículo único y preámbulo del RD 707/2026). Su referencia BOE no está
    verificada: no enlazarla.
  - Art. 6.1 literal: «deberán implementar medidas suficientes para la
    garantía y disfrute plenos de la accesibilidad cognitiva». La televisión
    se rige por la Ley 13/2022 y la Ley 11/2023.
  - Art. 6.2.d literal: «las formas de prestación del consentimiento, procesos
    de identificación, autentificación, firma y pago y todo tipo de
    formularios o herramientas digitales vinculadas a la contratación, a la
    aceptación de condiciones o a la asimilación de condiciones».
  - Art. 9: además de 9.1 a-c, 9.2 y 9.3, el 9.4 fija obligaciones para
    centros sanitarios y veterinarios, y el 9.5 pide a las asociaciones de
    consumidores valorar el cumplimiento en sus informes anuales.
  - Art. 10.2: las obligaciones rigen «con independencia del canal». La letra
    c) obliga al «uso de opciones de comunicación cognitivamente accesibles»;
    el chat en directo o la IA son solo una forma posible («se podrá
    implementar»).
  - Art. 10.5 literal: la información de las convocatorias de empleo público
    «se comunicará a través de una versión en lectura fácil».
  - Art. 21, segundo párrafo: las infracciones del orden social siguen
    rigiéndose por el RDL 5/2000.
  - «Administraciones Públicas»: el reglamento no las define. Definición
    general: Ley 40/2015, art. 2.3 (BOE-A-2015-10566, última actualización
    02-08-2024, leído en boe.es), que incluye «las Entidades que integran la
    Administración Local».
  - Cuantías: «de 30.001 a 90.000 €» es el tramo de las graves en el ámbito
    AGE (art. 96 RDL 1/2013). El tope general de las graves es 90.000 €
    (art. 83.3). Citar cada cifra con su artículo.
  - WCAG 2.1 (fuente cacheada `wcag21.html`): 3.1.1, 3.3.1 y 3.3.2 son nivel
    A; 3.1.3, 3.1.4 y 3.1.5 son nivel AAA.

`[Fuente: texto consolidado BOE-A-2026-18509 (sin modificaciones), arts. 1 a 6,
8.1, 9, 10, 14.1, 14.2 y 21, DA 5ª, DF 6ª y DF 8ª, y el párrafo del preámbulo
sobre corporaciones locales, leídos literalmente en boe.es el 2026-12-24 y
releídos artículo por artículo el 2026-12-29. No cacheado]`

## 6. Disposición transitoria única de la Ley 11/2023 — el «mito de 2030»

REGLA OPERATIVA: una web de un servicio cubierto **no tiene prórroga hasta
2030**. Si el sujeto está obligado por la Ley 11/2023, su web debe cumplir
desde el 28-06-2025.

Lo que cubre la transitoria, literal:

1. Hasta el 28-06-2030, los prestadores pueden seguir prestando servicios
   **mediante los productos** que usaban legalmente antes; los **contratos de
   servicios** celebrados antes del 28-06-2025 continúan hasta expirar, máximo
   cinco años desde esa fecha.
2. **Terminales de autoservicio** en uso antes del 28-06-2025: hasta el fin de
   su vida útil económica, máximo diez años desde su puesta en funcionamiento.
3. Contratación pública: art. 25.1 aplica a licitaciones publicadas tras la
   entrada en vigor.

Una web no es un producto ni un contrato: es el servicio. No encaja en ningún
supuesto. Las únicas «fechas» que protegen contenido web son las exclusiones
del art. 2.4 (multimedia y ofimática anteriores al 28-06-2025, archivos).

Distinto es el **RD 193/2023** (§5), cuyo calendario sí llega a 2029/2030,
pero para bienes y servicios **no** cubiertos por la Ley 11/2023. Mezclar los
dos calendarios es el origen del mito.

`[Fuente: Ley 11/2023 DT única y art. 2.4; RD 193/2023 DF 6ª · VERIFICADO 2026-09-02]`

## 7. Transición WCAG 2.1 → 2.2

- **Listón legal hoy:** WCAG 2.1 AA vía EN 301 549 V3.2.1 (referencia DOUE 2021).
- **EN 301 549 V4.1.1 (2026-09)**, ya publicada por ETSI (mandato M/587;
  copia en `.claude/sources/en_301549v040101p.pdf` y texto en `.txt`):
  - adopta WCAG 2.2 AA en el capítulo 9: 6 criterios A/AA nuevos (9.2.4.11,
    9.2.5.7, 9.2.5.8, 9.3.2.6, 9.3.3.7, 9.3.3.8);
  - deja **9.4.1.1 vacía («Void»)**: 4.1.1 Procesamiento desaparece;
  - añade **9.7 Preferencias del usuario para páginas web**, que no es un
    criterio WCAG (la web no bloquea ni sobrescribe las preferencias de
    accesibilidad de la plataforma salvo que sea esencial; anexo C.9.7);
  - mantiene 9.6 (requisitos de conformidad de WCAG).
- **Publicarse ≠ obligar:** la presunción de conformidad llega cuando la
  referencia se cite en el DOUE. **A 2026-10-08 no está citada.** Comprobar
  antes de cada auditoría (buscar «EN 301 549 V4.1.1 Official Journal») y
  anotar la fecha de la comprobación en el informe.
  Recomprobado el 2026-12-24 con búsqueda web y un seguimiento de terceros
  fechado el 23-12-2026 (fuentes no primarias): sigue sin citarse. El
  calendario de ETSI apunta ahora al 22-01-2027; la Comisión no ha dado fecha.
- **Qué se hace (desde el 8-10-2026):** una sola pasada y dos veredictos
  (`SKILL.md`, «Doble veredicto»): 2.1 AA, el legal, que va a la declaración y
  al documento de cumplimiento; y 2.2 AA + 9.7, lo que pedirá la norma.
- **Caducidad:** el día que se cite V4.1.1 en el DOUE, el veredicto 2.2 pasa a
  ser el legal y esta sección se reescribe.

`[Fuente: EN 301 549 V4.1.1 (2026-09) cl. 9.4.1.1, 9.6, 9.7 y anexo C.9.7; AccessibleEU 2026-09-07 · VERIFICADO 2026-10-08]`

## 8. Decisión de Ejecución (UE) 2018/1523 — modelo de declaración (sector público)

Texto oficial en `.claude/sources/decision-2018-1523-eurlex.pdf` (DOUE L 256 de
12.10.2018, p. 103) y su extracción en `decision-2018-1523.txt`. Lo relevante:

- **Art. 3.1**: las afirmaciones de la declaración deben basarse en una
  evaluación efectiva: autoevaluación del organismo **o evaluación por un
  tercero** (la auditoría). **Art. 3.2**: la declaración indica el método.
- **Art. 4.1**: contenido obligatorio = sección 1 del anexo; **4.2**: opcional =
  sección 2.
- **Anexo, sección 1** (literal): compromiso y alcance; **situación de
  cumplimiento** con tres opciones excluyentes: a) «plenamente conforme» (solo
  si se cumplen **todos** los requisitos sin excepción, nota iii); b)
  «parcialmente conforme [...] debido a las excepciones y/o a la falta de
  conformidad de los aspectos que se indican a continuación» (si se cumple la
  **mayoría**, nota v); c) «aún no es conforme» (si **no** se cumple la
  mayoría, nota viii). **Contenido no accesible** en tres categorías: a) falta
  de conformidad con la legislación nacional; b) carga desproporcionada; c)
  contenido fuera del ámbito; más alternativas accesibles si las hay. La nota
  xi pide describir sin tecnicismos y **citar la referencia del requisito
  incumplido** (ejemplo del propio modelo: «El formulario de inicio de sesión
  [...] no está totalmente adaptado para su uso con teclado [requisito número
  XXX]»). **Preparación**: fecha y método (art. 3.1); última revisión (al
  menos anual, nota xiii). **Observaciones y datos de contacto**: mecanismo de
  comunicación con enlace. **Procedimiento de aplicación**: con enlace y datos
  del organismo de ejecución.
- **Sección 2, opcional**: compromiso más allá de la ley, medidas correctoras
  con calendario, respaldo oficial, fecha de publicación y de última
  actualización sustancial, enlace al informe de evaluación, asistencia
  telefónica, otra información.
- Adaptación española: el RD 1112/2018 sustituye a «la legislación nacional»
  en las fórmulas (la skill `declaracion-accesibilidad` tiene la literalidad
  adaptada y la aplica).

Consecuencia para el veredicto de la auditoría: los tres estados de la
declaración se derivan **mecánicamente** de la tabla (veredicto 2.1, las 50 filas de la norma vigente)
(regla en `protocolo-auditoria.md` §7). El auditor no «elige» el estado.

`[Fuente: DOUE L 256/103-107 · VERIFICADO 2026-09-02 sobre el PDF oficial]`

## 9. Cómo citar en el informe

- Cada hallazgo cita **criterio WCAG + cláusula EN 301 549**. Nunca un artículo
  de ley por criterio: la obligación opera a nivel de norma.
- El **apartado de marco legal** del informe indica: dictamen (A-G), norma que
  obliga con sus artículos (§2-§5), desde cuándo (§3-§5), qué documento de
  cumplimiento le corresponde, y la coletilla de no asesoramiento jurídico.
- Si el dictamen tiene incertidumbre (por ejemplo, umbral de microempresa al
  límite, o sector dudoso), el informe lo declara como **supuesto** y dice qué
  cambiaría si el supuesto fuera otro.
- Cuantías sancionadoras: solo con la cadena completa («art. 30 de la Ley
  11/2023 remite al título III del RDL 1/2013; art. 83: graves hasta 90.000 €»).
  Nunca «multas de hasta un millón» a secas.

## 10. Fuentes cacheadas (`.claude/sources/`)

| Archivo | Qué es | Descargado |
|---|---|---|
| `ley11-2023.html` | Ley 11/2023, texto consolidado BOE | 2026-05-15 |
| `rd-1112-2018.html` | RD 1112/2018, texto consolidado BOE | 2026-05-15 |
| `rd-193-2023.html` | RD 193/2023, texto consolidado BOE | 2026-09-02 |
| `rdl1-2013.html` | RDL 1/2013, texto consolidado BOE | 2026-05-15 |
| `ley-56-2007.html` | Ley 56/2007 (umbral «especial trascendencia económica») | 2026-09-02 |
| `decision-2018-1523-eurlex.pdf` + `.txt` | Decisión (UE) 2018/1523, DOUE oficial | 2026-09-02 |
| `decision-2018-1523.html` | Nota interna con la adaptación española verificada (AEAT 2025) | 2026-06-25 |
| `en_301549v030201p.pdf` | EN 301 549 V3.2.1 | 2026-06-25 |
| `en_301549v040101p.pdf` + `.txt` | EN 301 549 V4.1.1 (2026-09), ETSI; el `.txt` sale de `pdftotext -layout` | 2026-10-08 |
| `wcag21.html` | WCAG 2.1 Recommendation (W3C) | 2026-09-02 |
| `wcag-em.html` | WCAG-EM 2.0, metodología de evaluación (W3C Group Note, 23-07-2026; sustituye a la 1.0 de 2014) | 2026-09-02 |
| `wcag21-understanding-4.1.1-parsing.html` | Understanding 4.1.1 con la nota «always satisfied» | 2026-09-02 |
| `Metodologia_OAW_*.pdf`, `Guia_Validacion_*.pdf` | Metodologías del Observatorio (skill `revision-oaw`) | 2026-05-16 |

Regla: las leyes se modifican. Antes de un entregable de pago, comprobar en el
BOE la fecha de la última actualización del texto consolidado y, si es
posterior a la de descarga, volver a descargar y re-verificar la sección
afectada. Los textos se consultan extrayendo el HTML con Python (los ficheros
del BOE están en ISO-8859-1; abrir con `errors='ignore'` o `latin-1`).

## 11. Pendiente de verificar

- [ ] Fecha exacta de publicación en el DOUE de la referencia de EN 301 549
      V3.2.1 (2021), por si un cliente la pide.
- [ ] Cachear la STC 100/2019 (BOE-A-2019-11912) en `.claude/sources/`. El
      §3.1 se verificó leyéndola en boe.es el 2026-12-22.
- [ ] Plazo y órgano de reclamación en entidades locales cuando la comunidad
      autónoma no ha regulado el procedimiento (§3.1).
- [ ] Cachear la página de la PAe sobre revisiones (§3.2) y el art. 118 de la
      Ley 9/2017 (§3.3); se leyeron en línea el 2026-12-22.
- [ ] Cachear el RD 707/2026 (BOE-A-2026-18509) y la Ley 34/2002
      (BOE-A-2002-13758) en `.claude/sources/`; el §5 bis se verificó
      leyéndolos en boe.es el 2026-12-24.
