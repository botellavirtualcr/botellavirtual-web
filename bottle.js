/* Bottle, agente IA de Botellavirtual.
   Si bottle-config.js define BOTTLE_API (URL del servicio con la clave de la API), las consultas
   se responden con IA. Sin esa URL, responde en modo básico con la base de conocimiento. */
(function () {
  'use strict';
  var KB = [
 [
  "¿Quién o qué es Bottle?",
  "Soy Bottle, el asistente IA de Botellavirtual. Respondo con la información oficial y puedo equivocarme; si algo no está confirmado te lo digo y te paso el contacto del equipo.",
  "quien bottle asistente ia agente eres sos robot bot inteligente que haces nombre hola"
 ],
 [
  "¿Qué es Botellavirtual?",
  "Botellavirtual es una tecnología propia de Retornabilidad Digital que permite gestionar Envases Retornables mediante una cuenta digital. Conecta la recepción física en comercios con la administración de Envases Virtuales desde el celular.",
  "que es botellavirtual plataforma explicame cuenta digital"
 ],
 [
  "¿Quién inventó Botellavirtual?",
  "Paulo Ortiz Mora es el inventor, creador y propietario de la tecnología Botellavirtual.",
  "quien invento creador inventor dueno propietario fundador paulo ortiz mora creo patente titular"
 ],
 [
  "¿Cuándo nació Botellavirtual? ¿Desde cuándo están?",
  "La trayectoria empezó en 2012 con el desarrollo e implementación de sistemas automatizados de recepción de envases. Esa experiencia permitió desarrollar y lanzar Botellavirtual en 2019. Hoy son 14 años de trayectoria y más de 53 implementaciones históricas (no son necesariamente establecimientos activos hoy).",
  "cuando nacio desde cuando años trayectoria 2012 2019 historia implementaciones experiencia lanzo ustedes nosotros quienes son"
 ],
 [
  "¿Botellavirtual es costarricense?",
  "Sí. Es tecnología desarrollada en Costa Rica y con oferta de implementación internacional.",
  "costarricense costa rica pais origen hecho"
 ],
 [
  "¿Qué es la Retornabilidad Digital?",
  "Es la gestión digital de envases retornables: se mantiene el proceso físico de devolución y reutilización, y desde una cuenta se administran los derechos de depósito asociados a los envases.",
  "retornabilidad digital que es significa concepto deposito derechos"
 ],
 [
  "¿Qué es un Envase Retornable?",
  "Es un recipiente pensado para volver al circuito de reutilización del productor. No es lo mismo que cualquier residuo reciclable.",
  "envase retornable que es significa reutilizacion reciclable diferencia"
 ],
 [
  "¿Qué es un Envase Virtual?",
  "Es la representación digital de un envase retornable en tu cuenta, que podés usar como depósito de envases dentro de la red participante. No es una moneda, un punto de fidelidad ni dinero retirable.",
  "envase virtual que es significa representacion digital moneda puntos dinero fidelidad recompensa"
 ],
 [
  "¿Botellavirtual es una máquina?",
  "No. La tecnología admite recepción manual y automatizada. Las máquinas receptoras son una modalidad de recepción, no un requisito universal.",
  "botellavirtual maquina es una maquina necesito maquina requisito modalidad"
 ],
 [
  "¿Qué aporta al ambiente?",
  "Facilita la participación en sistemas de reutilización de envases. Por ahora no se afirman ahorros de carbono, agua o residuos mientras no existan mediciones verificadas.",
  "ambiente ambiental planeta impacto ahorro carbono agua residuos ecologico sostenible beneficio medio impacto"
 ],
 [
  "¿Dónde funciona hoy?",
  "El establecimiento informado como activo es el Centro Internacional de Comercio, en Alajuela. No hay una lista adicional confirmada. La aplicación todavía no está disponible públicamente hasta su liberación oficial; para conocer las condiciones de acceso actuales, consultá a soporte. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "donde funciona hoy activo establecimiento supermercado comercios adheridos lista alajuela centro internacional comercio ubicacion zona cobertura sucursal"
 ],
 [
  "¿Cuánto cuesta registrarse y usar el servicio?",
  "Es completamente gratuito para el consumidor, incluido el envío de Envases Virtuales. Eso no significa que las bebidas sean gratis.",
  "cuanto cuesta registrarse costo precio gratis gratuito pagar tarifa comision cobran envio"
 ],
 [
  "¿Qué edad debo tener?",
  "Para envases de bebidas alcohólicas, 18 años o más. Para refrescos gaseosos, cualquier persona. Las condiciones de registro de menores y el tratamiento de sus datos están pendientes de confirmación.",
  "edad años menor menores mayor 18 adulto cerveza alcohol nino joven"
 ],
 [
  "¿Pueden usarlo extranjeros?",
  "Sí. Pueden usar pasaporte, DIMEX o número de teléfono celular. Todavía no está confirmado el procedimiento exacto de verificación para cada documento.",
  "extranjero extranjeros turista pasaporte dimex cedula documento telefono residente"
 ],
 [
  "¿Dónde descargo la aplicación?",
  "Por ahora la aplicación no está disponible públicamente para Android ni iOS, y no hay fecha de lanzamiento confirmada. Para saber cómo acceder hoy, consultá a soporte. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "donde descargo aplicacion app descargar android ios play store apple disponible lanzamiento instalar"
 ],
 [
  "¿Qué envases acepta una máquina receptora?",
  "Botellas retornables de cerveza de vidrio de 1 litro y 350 ml, y envases plásticos retornables de refrescos gaseosos de las marcas y formatos de productores participantes, según la configuración habilitada.",
  "que envases acepta maquina receptora rvm botella vidrio cerveza 1 litro 350 355 ml plastico refresco gaseoso tipos formatos aceptan cuales"
 ],
 [
  "¿Qué envases puedo entregar directamente en tienda?",
  "Los mismos de la máquina, y además bidones o garrafones retornables de agua de 18,9 litros, cuando el comercio y el productor estén habilitados para recibirlos.",
  "entregar directamente tienda establecimiento personal bidon garrafon agua 18.9 18,9 litros envases acepta tipos garrafon"
 ],
 [
  "¿Puedo meter un garrafón o bidón de agua en la máquina?",
  "No. No está entre los formatos confirmados para recepción automatizada. Entregalo directamente al personal del comercio habilitado.",
  "garrafon bidon agua maquina introducir meter 18.9 litros"
 ],
 [
  "¿Aceptan todas las marcas?",
  "Solo envases retornables de productores participantes. Que una botella tenga el mismo tamaño no garantiza que se acepte.",
  "todas las marcas marca productores participantes aceptan mismo tamano cualquier botella"
 ],
 [
  "¿Aceptan latas, vidrio desechable o plástico de un solo uso?",
  "No. No están incluidos en el catálogo confirmado de Botellavirtual. La retornabilidad no es lo mismo que un programa de reciclaje.",
  "latas lata acepta aceptan vidrio desechable plastico un solo uso reciclaje reciclar pet aluminio"
 ],
 [
  "¿Tengo que quitar la tapa o la etiqueta?",
  "No. Podés entregar los envases con o sin tapa y con o sin etiqueta. Eso sí, tienen que estar limpios.",
  "quitar tapa etiqueta sucia limpia limpio lavar entregar"
 ],
 [
  "¿Puedo entregar una botella sucia, rota o con líquido?",
  "Los envases deben estar limpios; entregarlos vacíos es una recomendación práctica. Si hay daños, residuos o condiciones especiales, consultá al personal: no se garantiza la aceptación y nunca se debe meter vidrio roto en una máquina.",
  "botella sucia rota quebrada liquido dano danada vacia vacio residuos"
 ],
 [
  "¿Cuánto vale cada envase?",
  "El valor depende del formato y de las condiciones del productor y del comercio participante, así que hay que consultarlo en el punto o con soporte. Por ahora no hay un valor general confirmado. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "cuanto vale cada envase valor precio deposito pagan monto colones cuanto dan recibo"
 ],
 [
  "¿Puedo devolver una botella comprada en otro lugar?",
  "Depende de que sea un formato retornable de un productor participante y de que el punto receptor lo tenga habilitado. Que sea retornable no garantiza por sí solo que se acepte.",
  "botella comprada otro lugar otro supermercado donde compre devolver aceptan cualquiera"
 ],
 [
  "¿Cómo devuelvo envases directamente en tienda?",
  "Andá a un comercio habilitado, entregá los envases físicos al personal y seguí sus indicaciones para registrar la devolución en tu cuenta. Verificá que los tipos y cantidades acreditados sean correctos. El procedimiento exacto de identificación se confirma en el punto.",
  "como devuelvo envases tienda comercio personal entrego entregar devolver manual donde"
 ],
 [
  "¿Tengo que usar una máquina?",
  "No. Botellavirtual también funciona entregando los envases al personal del comercio. La modalidad disponible depende del establecimiento.",
  "tengo que usar maquina necesito maquina obligatorio manual personal modalidad"
 ],
 [
  "¿Cómo uso una máquina receptora?",
  "Buscá una máquina habilitada, introducí los envases aceptados siguiendo las indicaciones del equipo, finalizá la recepción y retirá el tiquete físico impreso. Escaneá ese tiquete con la aplicación para incorporar los envases a tu cuenta y verificá tu inventario antes de irte.",
  "como uso maquina receptora funciona pasos introducir tiquete imprime escanear procedimiento rvm"
 ],
 [
  "¿La máquina acredita mi cuenta automáticamente?",
  "No. Las máquinas siempre imprimen un tiquete físico que tenés que escanear con la aplicación para digitalizar los envases.",
  "maquina acredita automaticamente cuenta tiquete escanear acreditacion automatico"
 ],
 [
  "¿Qué hago si la máquina rechaza una botella?",
  "Sacá el envase de la cámara de luz, dale vuelta y volvé a introducirlo. Si sigue rechazándolo, consultá al personal del comercio. No fuerces el mecanismo ni abras el equipo.",
  "maquina rechaza botella rechazo no acepta atascada error rechazada vuelta"
 ],
 [
  "¿Qué hago si la máquina recibe la botella pero no imprime el tiquete?",
  "Avisá de inmediato a los dependientes del supermercado e indicá que la máquina aceptó el envase sin entregar el tiquete. No se puede prometer acreditación automática ni compensación sin una revisión.",
  "maquina recibio botella no imprime imprimio imprimir tiquete no salio ticket papel sin tiquete problema"
 ],
 [
  "¿Puedo meter varios envases a la vez en la máquina?",
  "Seguí las indicaciones del equipo. No está confirmado que admita recepción simultánea, así que no fuerces la entrada.",
  "varios envases a la vez simultaneo muchos botellas juntas maquina"
 ],
 [
  "¿Qué pasa si la máquina está fuera de servicio?",
  "Consultá al personal si hay recepción manual habilitada. No dejes envases abandonados junto al equipo.",
  "fuera de servicio danada descompuesta no funciona apagada maquina"
 ],
 [
  "¿Puedo dejar mis botellas en un buzón?",
  "La recepción manual consiste en entregar los envases a una persona del comercio. No hay un sistema de buzones confirmado.",
  "buzon dejar botellas sin atender deposito caja"
 ],
 [
  "¿Qué pasa con los envases físicos después?",
  "Se incorporan al circuito de retornabilidad que corresponde al comercio y al productor. Los detalles logísticos dependen de cada implementación y no hay procesos específicos de lavado, transporte o trazabilidad confirmados.",
  "envases fisicos despues que pasa lavado transporte destino reutilizacion circuito logistica trazabilidad"
 ],
 [
  "¿Cuántos Envases Virtuales puedo tener?",
  "Todos los que quieras. No hay un límite de cantidad confirmado ni restricción de almacenamiento en la cuenta.",
  "cuantos envases virtuales puedo tener limite cantidad maximo almacenar guardar muchos"
 ],
 [
  "¿Vencen los Envases Virtuales?",
  "No. Pueden quedarse en tu cuenta sin fecha de vencimiento.",
  "vencen vencimiento caducan expiran fecha vencimiento envases virtuales cuanto tiempo duran"
 ],
 [
  "¿Dónde consulto mis envases?",
  "En el inventario de la aplicación, cuando tengas acceso habilitado. Ahí se administran los formatos y cantidades que tenés disponibles.",
  "donde consulto mis envases inventario saldo cuantos tengo ver movimientos app historial"
 ],
 [
  "¿Puedo usar mis envases en otro supermercado?",
  "Sí, siempre que pertenezca a la red Botellavirtual y esté habilitado para el formato correspondiente.",
  "otro supermercado usar cualquier comercio red mismo supermercado volver donde puedo usarlos"
 ],
 [
  "¿Puedo retirar dinero?",
  "No. Los Envases Virtuales se usan solo como depósito de envases: no se canjean por efectivo ni son un saldo bancario.",
  "retirar dinero efectivo canjear cobrar plata saldo bancario sacar"
 ],
 [
  "¿Puedo pagar toda mi compra con los envases?",
  "No está confirmado. Su finalidad es cubrir el depósito de envases, no el precio de las bebidas ni de otros productos.",
  "pagar compra toda mi compra pagar productos bebidas con envases cubrir"
 ],
 [
  "¿Cómo uso los envases virtuales en una compra?",
  "Elegí en la aplicación los envases que querés usar y generá el tiquete digital. Presentalo en un comercio participante para aplicar el depósito de envases. La validación específica depende del punto habilitado.",
  "como uso envases virtuales compra usar utilizar tiquete digital depositar aplicar caja"
 ],
 [
  "¿Puedo enviar envases a otra persona?",
  "Sí. Enviar Envases Virtuales a otros usuarios es gratis. Identificá bien a la persona, elegí los envases y confirmá antes de enviar.",
  "enviar envases otra persona compartir transferir regalar mandar mandarle mandarles hermano hermana familiar amigo enviarle regalarle pasar pasarle comparto"
 ],
 [
  "¿La otra persona necesita una cuenta para recibirlos?",
  "Sí, necesita una cuenta Botellavirtual para poder usar los envases que le enviés. No está confirmado si puede recibirlos antes de registrarse.",
  "destinatario necesita cuenta recibir registrarse otra persona sin cuenta"
 ],
 [
  "¿Puedo cancelar un envío?",
  "No. Una vez enviados los envases no se puede cancelar la transferencia. Revisá bien el destinatario y las cantidades antes de confirmar.",
  "cancelar envio anular transferencia deshacer reversar arrepentir"
 ],
 [
  "¿Puedo vender mis Envases Virtuales?",
  "La función confirmada es el envío gratuito entre usuarios. No hay un mercado de compraventa ni un mecanismo para retirar dinero confirmados.",
  "vender venta compraventa mercado intercambiar comerciar monetizar"
 ],
 [
  "¿Qué diferencia hay entre el tiquete físico y el digital?",
  "El físico lo imprime la máquina cuando recibe los envases. El digital se genera en la aplicación para usar tus Envases Virtuales como depósito.",
  "diferencia tiquete fisico digital ticket impreso app generado"
 ],
 [
  "¿Cuándo puedo usar el tiquete físico?",
  "Solo en el momento en que se imprime. Escanealo enseguida con la aplicación si querés conservar los envases en tu cuenta.",
  "cuando puedo usar tiquete fisico escanear inmediatamente validez"
 ],
 [
  "¿Puedo usar solo una parte del tiquete físico?",
  "No. El tiquete físico se usa completo.",
  "usar parte tiquete fisico parcial completo dividir"
 ],
 [
  "¿Vence el tiquete digital?",
  "No tiene una fecha de vencimiento confirmada: se puede usar cuando quieras, sujeto a su validez y a las condiciones de uso de la red.",
  "vence tiquete digital vencimiento caduca validez cuanto dura"
 ],
 [
  "¿Puedo usar un tiquete digital solo en parte?",
  "No está confirmado. No se aplica automáticamente la regla del tiquete físico. Consultá a soporte. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "usar parcialmente tiquete digital parte mitad dividir"
 ],
 [
  "¿Qué pasa si pierdo el tiquete físico?",
  "Si no lo escaneaste y se pierde, también se pierden los envases asociados. Por eso conviene escanearlo inmediatamente.",
  "pierdo tiquete fisico perdi extravio perdido no escaneado envases perdidos"
 ],
 [
  "¿Puedo usar el mismo tiquete dos veces?",
  "No. Si tenés dudas sobre el estado de un tiquete, pedí que lo valide el comercio o soporte.",
  "mismo tiquete dos veces duplicar repetir reutilizar usado"
 ],
 [
  "¿Puedo recuperar o cambiar un tiquete digital?",
  "Las reglas para recuperar, anular o modificar tiquetes digitales no están confirmadas. Consultá a soporte. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "recuperar cambiar modificar anular tiquete digital cancelar recuperacion"
 ],
 [
  "¿A qué comercios se dirige Botellavirtual?",
  "A supermercados y otros establecimientos interesados en gestionar envases retornables de productores participantes. La viabilidad se revisa comercialmente.",
  "a que comercios se dirige supermercados pulperias establecimientos negocio interesado quienes pueden comercio soy un comercio"
 ],
 [
  "¿Qué necesita mi comercio para sumarse?",
  "No hay un requisito especial confirmado, aparte de coordinar con el productor la entrega regular de envases retornables. Con Botellavirtual se coordinan la habilitación, los formatos y la modalidad operativa.",
  "que necesita mi comercio requisitos sumarse como me sumo unirme adherirme empezar negocio comercio"
 ],
 [
  "¿Mi comercio necesita comprar una máquina?",
  "No. Puede operar con recepción manual, con recepción automatizada o con una combinación de ambas.",
  "comercio necesito comprar maquina obligatorio manual automatizada combinacion"
 ],
 [
  "¿Venden o alquilan máquinas?",
  "Sí, las dos opciones están disponibles comercialmente. Pedí una propuesta según las necesidades de tu establecimiento: contacto@botellavirtual.com o WhatsApp +506 8393-7477.",
  "venden alquilan maquinas comprar alquiler renta adquirir equipo precio maquina cuanto cuesta costo valor"
 ],
 [
  "¿Cuánto cuesta implementar Botellavirtual en un comercio?",
  "No se publican tarifas: el departamento comercial prepara una propuesta. Que sea gratis para el consumidor no significa que lo sea para los comercios. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "cuanto cuesta implementar comercio tarifa precio costo inversion cotizacion propuesta cobran"
 ],
 [
  "¿Qué beneficios puede aportar a un comercio?",
  "Facilita la recepción de envases y la interacción con los consumidores, ofrece una alternativa digital al manejo tradicional y apoya la gestión del circuito de retornabilidad. No se garantizan ahorros, ventas ni retornos financieros.",
  "beneficios comercio ventajas aporta ganancia ahorro ventas supermercado negocio"
 ],
 [
  "¿Cómo funciona la recepción manual para el comercio?",
  "El personal recibe los envases habilitados y hace el registro correspondiente según la operación acordada. La capacitación y las instrucciones detalladas se coordinan con el equipo de implementación.",
  "recepcion manual comercio personal registro capacitacion operacion como funciona"
 ],
 [
  "¿Cómo se manejan inventarios y conciliaciones?",
  "La solución está pensada para gestionar envases físicos y virtuales. El alcance de inventarios, reportes, conciliaciones y accesos se define con el equipo comercial y técnico; no se prometen módulos específicos sin validar su disponibilidad.",
  "inventarios conciliaciones reportes comercio inventario conciliacion modulos accesos"
 ],
 [
  "¿Se integra con mi caja o ERP?",
  "La integración se evalúa según el sistema de cada comercio. No hay compatibilidad universal, plazos, APIs públicas ni integraciones existentes confirmadas. Consultá al equipo comercial. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "integra caja erp pos sistema api integracion software facturacion compatible"
 ],
 [
  "¿Puedo operar varias sucursales?",
  "Consultá al departamento comercial para definir el alcance por sucursales, formatos, modalidad de recepción y condiciones de implementación. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "varias sucursales sucursal cadena multiples tiendas operar"
 ],
 [
  "¿Quién instala, capacita y da mantenimiento?",
  "El alcance de instalación, capacitación, mantenimiento, garantías y soporte se establece en la propuesta comercial.",
  "instala capacita mantenimiento garantia soporte instalacion tecnico capacitacion equipo"
 ],
 [
  "¿Cómo solicito una demostración?",
  "Escribí a contacto@botellavirtual.com o al WhatsApp +506 8393-7477 e indicá el nombre del comercio, país, cantidad de sucursales, formatos que manejan y la modalidad de interés. No envíes datos sensibles.",
  "solicito demostracion demo cotizacion contactar comercio reunion presentar probar"
 ],
 [
  "¿Qué productores pueden participar?",
  "Cualquier productor interesado en incorporar sus propios formatos de envases retornables, sujeto a coordinación de implementación.",
  "que productores pueden participar productor marca embotelladora cerveceria incorporar participar fabricante"
 ],
 [
  "¿Solo funciona para cerveza?",
  "No. Incluye formatos de cerveza, refrescos gaseosos y agua retornable. Otros formatos pueden evaluarse para incorporarse, pero no están habilitados por ahora.",
  "solo cerveza otros formatos refresco agua jugo bebidas productos"
 ],
 [
  "¿Puedo incorporar un formato propio como productor?",
  "Sí. Se coordinan con Botellavirtual las características del formato, las condiciones de aceptación, los comercios participantes y la modalidad de recepción.",
  "incorporar formato propio productor botella nueva mi envase marca propia"
 ],
 [
  "¿Cómo se gestiona una red de comercios?",
  "El productor y los comercios coordinan el abastecimiento y la recepción regular de envases, y Botellavirtual aporta la gestión digital dentro del alcance acordado. Liquidación, logística y conciliación se definen en cada proyecto.",
  "gestiona red de comercios productor distribucion liquidacion logistica abastecimiento red"
 ],
 [
  "¿Puedo saber dónde están todos mis envases?",
  "No hay trazabilidad individual en tiempo real confirmada. Consultá el alcance de reportes y visibilidad disponible para cada implementación.",
  "donde estan mis envases trazabilidad tiempo real seguimiento rastrear productor visibilidad"
 ],
 [
  "¿Se integra con distribución y sistemas internos del productor?",
  "Puede evaluarse comercial y técnicamente, pero no se prometen seguimiento por camión, integración con ERP ni automatizaciones específicas sin validar el alcance.",
  "integrar distribucion sistemas internos camion erp productor automatizacion"
 ],
 [
  "¿Cómo se cobra a los productores?",
  "El modelo de contratación se negocia individualmente con cada productor. No se publican porcentajes ni tarifas.",
  "como se cobra productores tarifa porcentaje contrato modelo cobro comision"
 ],
 [
  "¿Ofrecen implementación fuera de Costa Rica?",
  "Sí, se ofrece implementación internacional. La disponibilidad, normativa local, moneda, formatos y operación se evalúan para cada país.",
  "fuera de costa rica internacional otros paises implementacion exterior extranjero mexico panama"
 ],
 [
  "¿Hay exclusividad territorial o por marca?",
  "No hay condiciones de exclusividad confirmadas. Consultá al equipo comercial. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "exclusividad territorial marca exclusiva territorio"
 ],
 [
  "¿Cómo puedo iniciar un proyecto como productor?",
  "Contactá al equipo comercial e indicá país, empresa, tipos de envases retornables, red de distribución, comercios y objetivos. No compartas contratos ni información confidencial por este chat. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "iniciar proyecto productor empezar equipo comercial proyecto"
 ],
 [
  "¿Puedo pedir documentación técnica o un NDA?",
  "Eso lo gestiona el equipo comercial. Yo no puedo entregar documentación propietaria ni prometer la firma de acuerdos. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "documentacion tecnica nda confidencialidad acuerdo contrato documentos firmar"
 ],
 [
  "¿Cómo contacto a Botellavirtual?",
  "Correo: contacto@botellavirtual.com. WhatsApp: +506 8393-7477. Sitio: www.botellavirtual.com. Según el sitio, la ubicación es Escazú, San José, San Rafael, Costa Rica.",
  "contacto contactar contactarlos ubicacion direccion oficina donde estan telefono whatsapp correo email escribir hablar llamar comunicar numero"
 ],
 [
  "¿Cuál es el horario de atención?",
  "Oficina: lunes a viernes, de 8:00 a. m. a 5:00 p. m. Servicio al cliente: de 8:00 a. m. a 8:00 p. m. Los días de servicio al cliente y los feriados no están confirmados.",
  "horario atencion abren cierran hora oficina servicio al cliente dias feriados"
 ],
 [
  "¿Qué hago si mi inventario no coincide?",
  "Revisá el tipo y la cantidad de envases y guardá el tiquete si lo tenés. Contactá al personal o a soporte con la fecha, el comercio y una descripción de lo que pasó. No se promete un ajuste sin revisión.",
  "inventario no coincide faltan envases diferencia error cantidad reclamo ajuste"
 ],
 [
  "¿Qué hago si no puedo escanear el tiquete?",
  "Intentalo siguiendo las indicaciones de la aplicación y pedí ayuda al personal de inmediato, porque el tiquete físico solo se puede usar en el momento en que se imprime.",
  "no puedo escanear tiquete escaner no lee codigo camara error escanear"
 ],
 [
  "¿Qué hago si no puedo iniciar sesión o cambié de teléfono?",
  "Contactá a soporte para conocer el procedimiento de recuperación. No crees cuentas duplicadas como solución ni cuentes con migrar el inventario sin confirmarlo. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "no puedo iniciar sesion cambie telefono celular nuevo recuperar cuenta contrasena acceso login perdi"
 ],
 [
  "¿Qué hago si envié envases a la persona equivocada?",
  "La transferencia no se puede cancelar. Contactá a soporte para que te orienten, sin esperar una reversión. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "envie persona equivocada error envio equivocado destinatario incorrecto"
 ],
 [
  "¿Qué pasa si un comercio no acepta mi tiquete?",
  "Verificá que el comercio sea participante y que el formato esté habilitado, y pedí una revisión al personal o a soporte. No se garantiza la aceptación fuera de la red.",
  "comercio no acepta tiquete rechazan no aceptan problema tiquete supermercado"
 ],
 [
  "¿Puedo compartir mi contraseña o código de verificación?",
  "No. Por seguridad no compartas contraseñas, códigos de acceso ni datos de autenticación con este asistente ni con terceros.",
  "compartir contrasena codigo verificacion clave pin seguridad password datos"
 ],
 [
  "¿Cómo elimino mi cuenta o pido mis datos?",
  "Hay que hacerlo por el canal oficial: los procedimientos, plazos y efectos sobre el inventario no están confirmados. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "eliminar cuenta borrar datos privacidad solicitar mis datos baja cerrar cuenta"
 ],
 [
  "¿Puedo usar el servicio sin internet?",
  "No está confirmado que funcione sin conexión. Consultá al personal o a soporte.",
  "sin internet sin conexion offline sin senal datos wifi"
 ],
 [
  "¿Qué pasa si cierra un comercio o un productor deja la red?",
  "No hay reglas de continuidad, sustitución o compensación confirmadas. Consultá a soporte; no se promete efectivo ni equivalencias automáticas. Podés escribir a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "cierra comercio productor deja la red cierre sale de la red continuidad compensacion"
 ],
 [
  "¿Qué problema resuelve Botellavirtual?",
  "Evita tener que almacenar, transportar y cargar envases retornables: una vez registrados, tus Envases Virtuales quedan en tu cuenta y los usás cuando quieras.",
  "problema resuelve almacenar transportar cargar guardar espacio ventaja beneficio comodidad para que sirve"
 ],
 [
  "¿Cómo funciona Botellavirtual?",
  "1. Comprás productos en envases retornables.\n2. Entregás los envases vacíos a un comercio habilitado (al personal o en una máquina receptora).\n3. Los envases quedan registrados en tu cuenta como Envases Virtuales (si usás máquina, escaneás con la app el tiquete que imprime).\n4. Los usás desde la aplicación cuando quieras, en la red participante.",
  "como funciona pasos proceso usar empezar funcionamiento resumen"
 ],
 [
  "¿Necesito llevar las botellas para usarlas?",
  "No. Una vez que tus envases están registrados como Envases Virtuales en tu cuenta, ya no tenés que volver a transportar las botellas físicas.",
  "llevar botellas usarlas cargar transportar fisicas necesito llevar"
 ],
 [
  "Entrego hoy mis envases y los necesito dentro de un mes, ¿qué pasa?",
  "Tus Envases Virtuales permanecen en tu cuenta, sin fecha de vencimiento, hasta que decidas usarlos.",
  "entrego hoy necesito dentro de un mes despues luego esperar guardados cuenta mas adelante"
 ],
 [
  "¿Puedo ver mi historial de movimientos?",
  "Sí. Según el sitio, la aplicación registra tus devoluciones, usos y envíos en el historial, y podés consultarlo desde el celular. Cuando tengas acceso habilitado a la app podés ver ahí cada movimiento.",
  "historial movimientos consultar registro devoluciones usos envios cuando use un envase transparencia"
 ],
 [
  "¿Cómo se ve mi impacto en la app?",
  "La sección Impacto del sitio muestra, con datos de ejemplo de una cuenta de prueba, indicadores como materia prima, agua, energía y envases retornables utilizados. Por ahora no se afirman ahorros ambientales sin mediciones verificadas.",
  "impacto ambiental calcula agua energia materia prima co2 emisiones ahorro medir indicadores ejemplo cuenta prueba"
 ],
 [
  "¿Por qué es importante reutilizar envases?",
  "Porque Botellavirtual facilita la participación en sistemas de reutilización de envases retornables, en lugar de tratarlos como cualquier residuo. No se afirman cifras de ahorro mientras no existan mediciones verificadas.",
  "importante reutilizar reutilizacion planeta ambiente sostenible economia circular por que"
 ],
 [
  "Voy para la playa, ¿cómo me ayuda?",
  "Antes de salir podés entregar tus envases vacíos en un comercio habilitado y quedan registrados como Envases Virtuales en tu cuenta. Así viajás sin cargar botellas y, al volver, los usás desde la app en la red participante.",
  "playa paseo viaje vacaciones caso ejemplo salir viajar"
 ],
 [
  "Tengo muchas botellas guardadas, ¿qué hago?",
  "Si son envases retornables de un productor participante, llevalos a un comercio habilitado y entregalos al personal o en una máquina receptora. Quedan registrados como Envases Virtuales y ya no tenés que seguir guardándolos. Revisá antes que sean formatos aceptados y estén limpios.",
  "muchas botellas guardadas pila casa espacio acumuladas bodega almacenadas"
 ],
 [
  "¿Qué es y qué ofrece la app?",
  "La app permite ver tus Envases Virtuales, usarlos en la red participante, enviarlos a otras personas, consultar tu historial e impacto. Por ahora no está disponible públicamente para descargar; para saber cómo acceder, consultá a soporte (contacto@botellavirtual.com o WhatsApp +506 8393-7477).",
  "app aplicacion celular movil ofrece funciones que es pantallas inventario tiquete historial"
 ],
 [
  "¿Ofrecen API o integración para la app de mi comercio?",
  "El sitio presenta una integración flexible (API) para sumar la Retornabilidad Digital a la app propia del comercio, además de máquinas receptoras. La compatibilidad, el alcance y los plazos se evalúan según cada caso: escribinos a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "api integracion app propia aplicacion comercio supermercado integrar sumar retornabilidad digital tecnologia desarrolladores"
 ],
 [
  "¿Qué hacen las máquinas receptoras?",
  "Reciben los envases retornables aceptados, identifican y contabilizan cada uno y generan un tiquete con el resultado de la devolución. Ese tiquete físico se escanea con la app para pasar los envases a tu cuenta. Botellavirtual tiene experiencia en recepción automatizada desde 2012.",
  "maquinas receptoras rvm que hacen funcionan tiquete identifican contabilizan automatizar para que sirven"
 ],
 [
  "¿Tienen redes sociales o blog?",
  "El sitio tiene enlaces a sus redes y a su blog en el menú y el pie de página. Para consultas puntuales escribí a contacto@botellavirtual.com o al WhatsApp +506 8393-7477.",
  "redes sociales facebook instagram linkedin tiktok youtube blog siguenos"
 ],
 [
  "¿Desde cuándo existe la empresa y cuándo se creó Botellavirtual? ¿Cuánta experiencia tienen?",
  "La empresa existe desde 2012. Botellavirtual se creó en 2019, después de 7 años de experiencia trabajando con sistemas de retornabilidad y recepción de envases automatizados.",
  "empresa creada fundada 2012 2019 siete años 7 años experiencia trayectoria historia antigüedad cuántos años"
 ]
];
  var API = (window.BOTTLE_CONFIG && window.BOTTLE_CONFIG.apiUrl) || '';
  var ICON = 'assets/c463c7d87ae772631f2966cfd5c6056b.png';
  var QUICK = ["¿Qué es Botellavirtual?", "¿Qué envases acepta una máquina receptora?", "¿Tengo que usar una máquina?", "¿Puedo enviar envases a otra persona?", "Soy un comercio, ¿cómo me sumo?"];
  var WA = "No tengo esa información confirmada. Podés consultar al equipo de Botellavirtual en contacto@botellavirtual.com o WhatsApp +506 8393-7477.";

  var STOP = new Set('quien quienes de la el los las un una unos unas y o en a al del que es son se me mi mis tu tus te lo le les por para con sin como cual cuales hay puedo puede pueden quiero quisiera hacer tengo tenes sobre mas muy ya si no esta este esto eso estan ser'.split(' '));
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function stem(w) { return w.length > 4 ? w.replace(/(es|s)$/, '') : w; }
  function tok(s) { return norm(s).split(/[^a-z0-9.]+/).filter(function (w) { return w && !STOP.has(w); }).map(stem); }
  var INDEX = KB.map(function (e) { return { e: e, kw: new Set(tok(e[2] + ' ' + e[0])) }; });
  function local(q) {
    var n = norm(q).trim();
    if (/^(hola|buenas|buen dia|buenos dias|buenas tardes|buenas noches|hey|saludos)\b/.test(n) && n.split(/\s+/).length < 4) return 'Hola, soy Bottle, tu asistente IA. Contame, ¿qué querés saber sobre Botellavirtual?';
    if (/^(gracias|muchas gracias|mil gracias)/.test(n)) return 'Con gusto. Si te queda otra duda, acá estoy.';
    var t = tok(q), best = null, bs = 0;
    INDEX.forEach(function (x) {
      var s = 0;
      t.forEach(function (w) { if (x.kw.has(w)) s += (w.length > 4 ? 2 : 1); });
      if (s > bs) { bs = s; best = x; }
    });
    return best && bs >= 2 ? best.e[1] : WA;
  }

  var css = '' +
    '@keyframes bvspin{to{transform:rotate(360deg)}}@keyframes bvexpand{0%{transform:scale(1);opacity:.75}100%{transform:scale(1.65);opacity:0}}' +
    '@keyframes bvbreath{0%,100%{opacity:.55}50%{opacity:1}}@keyframes bvdot{0%,80%,100%{opacity:.25;transform:translateY(0)}40%{opacity:1;transform:translateY(-3px)}}' +
    '@keyframes bvin{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}' +
    '#bv-root{position:fixed;right:20px;bottom:20px;z-index:80;display:flex;flex-direction:column;align-items:flex-end;gap:12px;font-family:Inter,system-ui,sans-serif;color:#F4F7F2}' +
    '#bv-root *{box-sizing:border-box}' +
    '.bv-orb{position:relative;display:block;width:78px;height:78px;flex:none;transition:transform .25s ease}' +
    '.bv-launch:hover .bv-orb{transform:scale(1.09)}.bv-launch:hover .bv-glow{opacity:1;filter:blur(12px)}' +
    '.bv-glow,.bv-spin{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,rgba(76,184,12,0) 0deg,#4CB80C 110deg,#C9FF9A 180deg,#4CB80C 250deg,rgba(76,184,12,0) 360deg);animation:bvspin 2.8s linear infinite}' +
    '.bv-glow{inset:-3px;filter:blur(9px);opacity:.9;transition:filter .25s,opacity .25s}' +
    '.bv-spin{-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 3px));mask:radial-gradient(farthest-side,transparent calc(100% - 4px),#000 calc(100% - 3px))}' +
    '.bv-thin .bv-spin{-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2px))}' +
    '.bv-thin .bv-glow{filter:blur(6px);opacity:.7}' +
    '.bv-pulse{position:absolute;inset:0;border-radius:50%;border:2px solid rgba(76,184,12,.7);animation:bvexpand 2.4s ease-out infinite}' +
    '.bv-hint{animation:bvbreath 2.4s ease-in-out infinite}' +
    '.bv-launch{display:flex;align-items:center;padding:0;border:0;background:transparent;cursor:pointer;text-align:left;font-family:inherit;color:inherit}' +
    '.bv-label{display:flex;flex-direction:column;gap:2px;margin-right:-22px;padding:12px 34px 12px 20px;border-radius:999px 0 0 999px;background:rgba(7,12,6,.94);border:1px solid rgba(76,184,12,.45);border-right:0;box-shadow:0 14px 40px rgba(0,0,0,.55)}' +
    '.bv-label b{font:600 16px/1.2 "Space Grotesk",Inter,sans-serif}.bv-label span{font-size:13px;color:#BFCABC;line-height:1.2}' +
    '.bv-panel{display:flex;flex-direction:column;width:min(390px,calc(100vw - 32px));height:min(620px,calc(100vh - 112px));background:#070C06;border:1px solid rgba(76,184,12,.32);border-radius:22px;overflow:hidden;box-shadow:0 24px 70px rgba(0,0,0,.6);animation:bvin .22s ease-out both}' +
    '.bv-head{display:flex;align-items:center;gap:12px;padding:14px 12px 14px 16px;background:linear-gradient(135deg,rgba(76,184,12,.16),rgba(76,184,12,.03));border-bottom:1px solid rgba(76,184,12,.18)}' +
    '.bv-head .bv-orb{width:48px;height:48px}.bv-head .bv-orb img{inset:4px;width:40px;height:40px}' +
    '.bv-orb img{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);border-radius:50%;background:#000}' +
    '.bv-title{flex:1;min-width:0}.bv-title b{display:block;font:600 18px/1.2 "Space Grotesk",Inter,sans-serif}' +
    '.bv-title small{display:flex;align-items:center;gap:6px;font-size:12.5px;color:#A9BCA6;margin-top:2px}.bv-title small i{width:7px;height:7px;border-radius:50%;background:#4CB80C;flex:none}' +
    '.bv-x{flex:none;width:44px;height:44px;border-radius:50%;border:0;background:transparent;color:#D6DED3;cursor:pointer;display:flex;align-items:center;justify-content:center}' +
    '.bv-log{flex:1;min-height:0;overflow-y:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px}' +
    '.bv-row{display:flex}.bv-row.u{justify-content:flex-end}' +
    '.bv-b{max-width:88%;padding:11px 14px;border-radius:16px 16px 16px 4px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09);color:#F4F7F2;font-size:14.5px;line-height:1.5;white-space:pre-wrap;overflow-wrap:anywhere}' +
    '.bv-row.u .bv-b{background:#4CB80C;border-color:#4CB80C;color:#031004;border-radius:16px 16px 4px 16px}' +
    '.bv-d{display:inline-block;width:6px;height:6px;border-radius:50%;background:#4CB80C;margin-right:4px;animation:bvdot 1.1s infinite}.bv-d:nth-child(2){animation-delay:.15s}.bv-d:nth-child(3){animation-delay:.3s}' +
    '.bv-chips{display:flex;flex-wrap:wrap;gap:8px;padding-top:4px}' +
    '.bv-chip{min-height:44px;padding:0 14px;border-radius:999px;border:1px solid rgba(76,184,12,.5);background:rgba(76,184,12,.07);color:#D9F2C7;font:500 13.5px Inter,system-ui,sans-serif;cursor:pointer;text-align:left}.bv-chip:hover{background:rgba(76,184,12,.16)}' +
    '.bv-form{flex:none;display:flex;align-items:center;gap:10px;padding:12px 14px;border-top:1px solid rgba(255,255,255,.08);background:#060A05}' +
    '.bv-input{flex:1;min-width:0;height:48px;padding:0 18px;border-radius:999px;border:1px solid rgba(255,255,255,.14);background:rgba(255,255,255,.06);color:#F4F7F2;font:400 15px Inter,system-ui,sans-serif}.bv-input::placeholder{color:#8FA38C}' +
    '.bv-send{flex:none;width:48px;height:48px;border-radius:50%;border:0;background:#4CB80C;color:#031004;cursor:pointer;display:flex;align-items:center;justify-content:center}.bv-send:disabled{opacity:.5;cursor:default}' +
    '.bv-foot{flex:none;padding:0 16px 12px;background:#060A05;font-size:11.5px;line-height:1.45;color:#9DB09A}.bv-foot a{color:#4CB80C;font-weight:600;text-decoration:none}' +
    '#bv-root button:focus-visible,#bv-root input:focus-visible{outline:2px solid #4CB80C;outline-offset:2px}' +
    '@media (max-width:520px){.bv-chips{display:none}.bv-label{padding:9px 30px 9px 14px;max-width:calc(100vw - 110px)}.bv-label b{font-size:14px}.bv-label span{font-size:12px;line-height:1.25}.bv-orb{width:68px;height:68px}}' +
    '@media (prefers-reduced-motion:reduce){.bv-glow,.bv-spin,.bv-pulse,.bv-hint,.bv-panel,.bv-d{animation:none}}';

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function orb(extra, withPulse) {
    var o = el('span', 'bv-orb' + (extra ? ' ' + extra : ''));
    o.appendChild(el('span', 'bv-glow'));
    if (withPulse) o.appendChild(el('span', 'bv-pulse'));
    o.appendChild(el('span', 'bv-spin'));
    var i = document.createElement('img'); i.src = ICON; i.alt = ''; o.appendChild(i);
    return o;
  }
  var SVG_X = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var SVG_GO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function init() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var root = el('div'); root.id = 'bv-root'; document.body.appendChild(root);
    var hist = [], busy = false, panel = null, log, input, go;

    function launcher() {
      root.textContent = '';
      var b = el('button', 'bv-launch'); b.type = 'button'; b.setAttribute('aria-label', 'Abrir chat con Bottle, tu asistente IA');
      var l = el('span', 'bv-label'); l.appendChild(el('b', '', 'Soy Bottle')); l.appendChild(el('span', '', 'Tu asistente IA. Haceme consultas'));
      b.appendChild(l); b.appendChild(orb('', true));
      b.addEventListener('click', open);
      root.appendChild(b);
    }
    function bubble(role, text) {
      var r = el('div', 'bv-row' + (role === 'u' ? ' u' : '')); var b = el('div', 'bv-b', text || ''); r.appendChild(b); log.appendChild(r); log.scrollTop = log.scrollHeight; return b;
    }
    function typing(b) {
      b.textContent = ''; var w = el('span'); w.setAttribute('role', 'img'); w.setAttribute('aria-label', 'Bottle está escribiendo');
      for (var i = 0; i < 3; i++) w.appendChild(el('span', 'bv-d')); b.appendChild(w);
    }
    function ask(text) {
      var t = String(text || '').trim(); if (!t || busy) return;
      busy = true; go.disabled = true; input.value = '';
      var c = log.querySelector('.bv-chips'); if (c) c.remove();
      bubble('u', t); hist.push({ role: 'user', content: t });
      var b = bubble('b', ''); typing(b);
      function finish(a) { b.textContent = a; hist.push({ role: 'assistant', content: a }); log.scrollTop = log.scrollHeight; busy = false; go.disabled = false; input.focus(); }
      if (!API) { setTimeout(function () { finish(local(t)); }, 350); return; }
      var ctl = new AbortController(); var timer = setTimeout(function () { ctl.abort(); }, 40000);
      fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: hist.slice(-9) }), signal: ctl.signal })
        .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
        .then(function (d) { if (!d || !d.reply) throw new Error('empty'); finish(String(d.reply)); })
        .catch(function () { finish(local(t)); })
        .then(function () { clearTimeout(timer); });
    }
    function open() {
      root.textContent = '';
      panel = el('section', 'bv-panel'); panel.setAttribute('aria-label', 'Chat con Bottle, asistente IA de Botellavirtual');
      var h = el('header', 'bv-head'); h.appendChild(orb('bv-thin', false));
      var t = el('div', 'bv-title'); t.appendChild(el('b', '', 'Bottle')); var sm = el('small'); sm.appendChild(el('i')); sm.appendChild(document.createTextNode('Asistente IA de Botellavirtual')); t.appendChild(sm); h.appendChild(t);
      var x = el('button', 'bv-x'); x.type = 'button'; x.setAttribute('aria-label', 'Cerrar chat'); x.innerHTML = SVG_X; x.addEventListener('click', close); h.appendChild(x);
      panel.appendChild(h);
      log = el('div', 'bv-log'); log.setAttribute('aria-live', 'polite'); panel.appendChild(log);
      bubble('b', 'Soy Bottle, tu asistente IA. Haceme consultas.');
      if (!hist.length) { var ch = el('div', 'bv-chips'); QUICK.forEach(function (q) { var c = el('button', 'bv-chip', q); c.type = 'button'; c.addEventListener('click', function () { ask(q); }); ch.appendChild(c); }); log.appendChild(ch); }
      else hist.forEach(function (m) { bubble(m.role === 'user' ? 'u' : 'b', m.content); });
      var f = el('form', 'bv-form'); input = el('input', 'bv-input'); input.type = 'text'; input.placeholder = 'Escribí tu consulta…'; input.maxLength = 400; input.autocomplete = 'off'; input.setAttribute('aria-label', 'Escribí tu consulta');
      go = el('button', 'bv-send'); go.type = 'submit'; go.setAttribute('aria-label', 'Enviar consulta'); go.innerHTML = SVG_GO;
      f.appendChild(input); f.appendChild(go); f.addEventListener('submit', function (e) { e.preventDefault(); ask(input.value); });
      panel.appendChild(f);
      var ft = el('div', 'bv-foot'); ft.appendChild(document.createTextNode('Bottle es una IA y puede equivocarse. ¿Algo puntual? '));
      var a = el('a', '', 'Escribinos por WhatsApp'); a.href = 'https://wa.me/50683937477'; a.target = '_blank'; a.rel = 'noopener'; ft.appendChild(a); ft.appendChild(document.createTextNode('.'));
      panel.appendChild(ft);
      panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
      root.appendChild(panel); input.focus();
    }
    function close() { launcher(); var b = root.querySelector('.bv-launch'); if (b) b.focus(); }
    launcher();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
