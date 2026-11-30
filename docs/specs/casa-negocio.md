# Casa y Negocio

```
ESTADO: aprobado para implementar (diseño ratificado en el lienzo el 25-nov-2026)
CORTE: módulo nuevo; arranque de uso real el 01-dic-2026
EVIDENCIA: lienzo en docs/design-system/lienzo-casa-negocio/ (copia de los artboards .dc.html)
```

Módulo familiar que junta el dinero del negocio de préstamos y el de la casa. Nace del Excel
«Cuentas Casa y Negocio», del que se toma la **lógica de negocio**, no la forma: todo lo que Lopest
ya sabe (desembolsos, cuotas cobradas con capital e interés, cartera, mora) entra solo y no se digita.

## 1. Alcance de esta unidad

- Solo los módulos Negocio y Casa y sus pestañas. **No se tocan visualmente** las vistas de Créditos, Clientes,
  Simulador ni Transferencias: su rediseño se planea vista por vista después. Reportes se eliminó de la app el
  30-nov-2026 (Negocio → Resumen lo reemplaza; `/reportes` redirige allí). El **backend** de esos módulos sí
  se ajusta donde la lógica lo pida (p. ej. `cuentaId` opcional en pagos y desembolsos, castigo de préstamos).
- Desde el 30-nov-2026 el riel lateral oscuro (`Sidebar.dc.html`) y la ausencia de topbar son el marco de **toda
  la app** (`components/app-shell/`): logo de Lopest y botón «+» (Crear) arriba, los destinos como única parte que
  se desplaza, sin títulos de sección, y la cuenta al pie. Regla única: un ícono lleva a una página; lo que tiene
  varias opciones («+», «Casa y Negocio», la foto) abre un menú al costado del riel. «Casa y Negocio» toma el
  nombre e ícono del módulo en el que estás. Fuera del módulo, el título de cada página va dentro del contenido.
- Lo que en el lienzo toca Créditos (`CreditosDueno`, `PrestamoPerdido`, `RegistrarPago`) queda
  como referencia futura, fuera de alcance.

## 2. Usuarios y permisos

Permisos **por capacidad**, asignables por persona, sin código:

| Capacidad | Qué permite |
|---|---|
| `casa_negocio.ver` | Ver el módulo |
| `casa_negocio.anotar` | Registrar movimientos de casa y negocio, asignar cuenta a cobros, pasar al ahorro |
| `casa_negocio.contar` | Guardar arqueos |
| `casa_negocio.configurar` | Cuentas, gastos, topes, metas, avisos y permisos del módulo |

Inicial: padre y Daniel con las cuatro; madre solo `ver`. Toda autorización se valida en servidor.

## 3. Conceptos y reglas

- **Cuentas**: dónde vive la plata. Pertenecen a `NEGOCIO` o `CASA`; tipo efectivo, banco,
  billetera o ahorro. Con movimientos no se borran: se archivan. Saldo inicial con fecha (el 1-dic).
- **Movimientos manuales del negocio**: gasto del negocio, aporte de capital, retiro a la casa
  (traslado de una cuenta del negocio a una de la casa), traslado entre cuentas.
- **Movimientos automáticos del negocio**: cuotas pagadas y abonos (de `EventoFinanciero`) y desembolsos
  (de `Credito`). Se leen de las tablas existentes; no se duplican.
  Cada uno necesita una cuenta para el arqueo por cuenta: como Créditos no se toca en esta unidad,
  los que llegan **sin cuenta** aparecen en Negocio con un selector «¿Dónde entró?» / «¿De dónde salió?»
  para asignarla ahí. La asignación se guarda aparte (tabla de asignación), sin modificar el evento financiero.
  Lo anterior al 1-dic queda «sin cuenta» y fuera del arqueo por cuenta.
- **Casa**: gastos fijos (monto, periodicidad mensual o anual con mes, día de pago) y variables (tope mensual,
  «sobres»). La clase fijo/variable se cambia desde Configuración sin perder movimientos. Ingresos extra de la casa.
  El ingreso principal de la casa es el retiro real; la asignación mensual es solo una **meta**.
- **Ahorro**: cuenta de tipo ahorro de la casa (Nu). Meta opcional. El cierre propone pasar lo sobrante.
- **Arqueo**: por cuenta, «Lopest dice» contra «contaste»; queda registrado con fecha y diferencia.
- **Préstamo perdido**: fuera de alcance de UI de Créditos; el modelo debe admitirlo (estado y monto castigado
  con fecha, motivo, actor, reversible) para que el Tablero reste pérdidas cuando exista.
- **Cálculos del mes** (siempre recalculados, nunca congelados):
  - Negocio: intereses cobrados − gastos del negocio − perdidos = ganancia; ganancia − retiros a la casa = reinvertido.
  - Casa: entró − fijos − variables = hoy; hoy − fijos sin pagar = al cierre.
  - Ganancia = intereses **cobrados** en el mes (caja), no causados.
  - Dinero de la familia = suma de cuentas; «En la calle» (cartera) se muestra aparte, no se suma.

## 4. Dos módulos, Negocio y Casa (pestañas y agrupación)

Desde el 30-nov-2026, a pedido del padre, el módulo se separa en **dos**: **Negocio** (`/negocio`) y **Casa**
(`/casa`). Siguen conectados: leen el mismo mes (`cargarVistaMes`), el «retiro a la casa» que se anota en Negocio
es el ingreso de la Casa, y toda escritura revalida los dos. En la barra lateral de la app, «Casa y Negocio» no
lleva a una página: despliega Negocio y Casa. Las direcciones viejas `/casa-negocio/...` redirigen a su lugar.

| Módulo | Pestañas |
|---|---|
| Negocio | **Tablero · Resumen** │ **Movimientos · Arqueo** │ **Configuración** |
| Casa | **Tablero** │ **Movimientos · Ahorro · Arqueo** │ **Configuración** |

Encabezado común (`ModuloTabs.dc.html`), con el nombre del módulo: título del mes con navegación, botón **Anotar**
con los tipos del módulo (Negocio: gasto del negocio, aporte, a la casa, traslado; Casa: gasto, ingreso, a la casa,
traslado) y la **línea del mes** con los eventos del módulo (Negocio: cobros; Casa: fijos y cierre; el retiro, en
ambos). Nada se presenta como contrarreloj.

| Pestaña | Artboard | Contenido |
|---|---|---|
| Negocio · Tablero | `Main.dc.html` | Por dónde pasó la plata (en los dos tableros: es lo que los conecta); calendario con cobros; ecuación del negocio con su aviso; cuentas del negocio; en la calle |
| Casa · Tablero | `Main.dc.html` | Por dónde pasó la plata; calendario con fijos y cierre; ecuación de la casa con sus avisos; cuentas de la casa; sobres |
| Negocio · Resumen | `Resumen.dc.html` | Ganancia y retiros; cobros: lo que entró y lo que viene; tramos de la cartera; mes a mes |
| Casa · Movimientos | `Casa.dc.html` | Franja y ecuación de casa; anotar; libro por día; fijos y sobres del mes |
| Negocio · Movimientos | `Negocio.dc.html` | Franja y ecuación del negocio; cuentas como filtros; anotar; libro con saldo corrido; «L» automático / lápiz manual |
| Casa · Ahorro | `Ahorro.dc.html` | Anillo de meta; cierre del mes con «Pasar al ahorro»; depósitos por mes |
| Arqueo (en cada módulo) | `Arqueo.dc.html` | Tarjetas de las cuentas del módulo; resultado en vivo; historial de esas cuentas |
| Negocio · Configuración | `Configuracion.dc.html` | Cuentas del negocio; avisos del negocio y de cuentas; quién puede qué (los permisos valen para los dos) |
| Casa · Configuración | `Configuracion.dc.html` | Cuentas de la casa con la meta de ahorro; gastos fijos y variables con la meta mensual; avisos de la casa y de cuentas |

**Gastos fijos y variables** (Casa · Configuración): cada uno muestra su valor y un lápiz para editarlo (monto,
día, periodicidad, clase); «+ Gasto fijo» / «+ Sobre» los agregan. Uno **con movimientos nunca se borra: se
desactiva** (sale del mes y de Anotar; sus movimientos pasados se conservan) y queda plegado en «Desactivados»,
de donde se reactiva. Uno **nunca usado** se puede borrar.

Celular: `TableroMovil.dc.html`; la barra inferior muestra Créditos, Negocio, Casa y Clientes; «Más» tiene Crear, el resto y «Cerrar sesión».

## 5. Avisos

Junto a lo que afectan, solo cuando aplican. Dos niveles: atención (ámbar) y problema (rojo). Cada regla se activa
y su umbral se ajusta en Configuración:

1. Un gasto fijo pasa su fecha sin pagar. (problema)
2. Un sobre llega al N % de su tope (90). (atención)
3. Si se gasta lo que queda en los sobres, el mes cerraría en negativo. (atención)
4. Una cuenta lleva más de N días sin contar (7). (atención)
5. Un arqueo no cuadra. (problema)
6. En un mes se lleva a la casa más de lo que ganó el negocio. (problema)
7. Un movimiento dejaría una cuenta sin saldo. (problema)
8. Un crédito lleva más de N días sin pagos (90). (atención)
9. Un gasto anual vence en menos de N días (30). (atención)
10. Pasó el cierre y lo sobrante no está en el ahorro. (atención)

## 6. Lenguaje visual

Tinta ciruela `#24123f` para estructura y lo hecho; violeta `#7c3aed` solo para la acción de ahora;
papel cálido `#fbf8f4` bajo pestañas de carpeta; lienzo `#f4f2f7`; Geist 300 para títulos y cifras grandes.
Identidad: Negocio ciruela, Casa verde azulado `#0f766e`, Ahorro oro `#b8860b`. Estados: verde, ámbar, rojo
solo con condición real. Sin textos explicativos: lo explican la forma y la posición. Gráficas con el componente
`Chart` (ECharts) del design-system.

## Verificación contra código

| Punto | Estado |
|---|---|
| Todo lo anterior | Sin implementar al 25-nov-2026 |
