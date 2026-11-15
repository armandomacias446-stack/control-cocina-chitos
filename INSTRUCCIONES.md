# Control de Cocina · Los Chitos
### Guía de montaje — todo desde el navegador, sin instalar nada

Al terminar vas a tener dos enlaces:

| Enlace | Para quién | Contraseña |
|---|---|---|
| `tuusuario.github.io/control-cocina-chitos/` | La cocina. Captura producción y mermas. | No |
| `…/control-cocina-chitos/panel.html` | Solo tú. Indicadores, costos, respaldo. | Sí |

Calcula de 40 a 60 minutos la primera vez. Hazlo de corrido, sin prisa.

---

## Paso 1 · Crear la base de datos (Supabase)

1. Entra a **supabase.com** y crea una cuenta gratuita.
2. **New project**. Ponle de nombre `los-chitos`.
3. Te va a pedir una **contraseña de base de datos**. Genérala y **guárdala en tu gestor de contraseñas ahora mismo** — no la vas a volver a ver y la necesitarías para recuperar el proyecto.
4. En **Region**, elige la más cercana a México (normalmente `East US` o `West US`).
5. Dale **Create new project** y espera unos 2 minutos a que termine.

### 1.1 · Cargar las tablas y tu historial

1. En el menú de la izquierda entra a **SQL Editor** → **New query**.
2. Abre el archivo `base-de-datos.sql`, **copia todo su contenido** y pégalo ahí.
3. Dale **Run**.

Debe decir *Success*. Con eso quedaron creadas las tablas, las reglas de seguridad, tus **28 productos** y tus **175 registros** de octubre y noviembre.

### 1.2 · Crear tu usuario del panel

1. Menú izquierdo → **Authentication** → **Users** → **Add user** → *Create new user*.
2. Pon tu correo y una contraseña.
3. **Activa la casilla "Auto Confirm User"**. Si no la activas, no vas a poder entrar.

Este correo y contraseña son los que usarás en el panel. No los compartas con la cocina.

### 1.3 · Copiar tus dos llaves

1. Menú izquierdo → **Project Settings** (el engrane) → **API**.
2. Copia **Project URL** — se ve así: `https://abcdefghijkl.supabase.co`
3. Copia la llave **anon public** — es larga y empieza con `eyJ...`

> ⚠️ En esa misma pantalla hay otra llave llamada **service_role**. **Nunca** la copies a estos archivos ni se la mandes a nadie: esa sí da control total de tu base de datos.

---

## Paso 2 · Poner tus llaves en el proyecto

Abre el archivo **`config.js`** con el Bloc de notas (o cualquier editor de texto) y sustituye los dos textos:

```js
SUPABASE_URL: "https://abcdefghijkl.supabase.co",
SUPABASE_ANON_KEY: "eyJhbGciOi...",
```

Respeta las comillas. Guarda el archivo.

Aprovecha y revisa, en ese mismo archivo, los **turnos** y los **motivos de merma**. Déjalos como de verdad funciona tu cocina.

---

## Paso 3 · Subir los archivos (GitHub)

1. Entra a **github.com** y crea una cuenta gratuita.
2. Arriba a la derecha, **+** → **New repository**.
3. Nombre: `control-cocina-chitos`.
4. Marca **Public**. (En el plan gratuito, publicar un sitio requiere que el repositorio sea público. Más abajo te explico por qué esto no compromete tu información.)
5. Dale **Create repository**.
6. En la pantalla que sigue, busca el enlace **"uploading an existing file"**.
7. Arrastra ahí **los 7 archivos** de la carpeta:

```
index.html      ← la captura
panel.html      ← tu panel
estilos.css
comun.js
config.js       ← ya con tus llaves
manifest.json
icono.svg
```

8. Abajo, dale **Commit changes**.

> **No subas `base-de-datos.sql`.** Ya cumplió su función en el Paso 1 y no tiene por qué quedar público. Guárdalo tú en tus respaldos.

---

## Paso 4 · Publicarlo (GitHub Pages)

1. Dentro del repositorio, entra a **Settings** (arriba).
2. En el menú de la izquierda, **Pages**.
3. En **Source**, elige **Deploy from a branch**.
4. En **Branch**, elige **main** y la carpeta **/ (root)**. Dale **Save**.
5. Espera de 1 a 3 minutos y recarga esa misma página. Arriba va a aparecer tu dirección.

Queda así:

```
Cocina:  https://TUUSUARIO.github.io/control-cocina-chitos/
Panel:   https://TUUSUARIO.github.io/control-cocina-chitos/panel.html
```

### Para cambiar algo después

Entra al archivo en GitHub, dale al **lápiz**, edita y **Commit changes**. El sitio se republica solo en un par de minutos. Así es como vas a corregir `config.js` o agregar motivos de merma.

### Si quieres una dirección más corta

Crea el repositorio con el nombre `TUUSUARIO.github.io` en lugar de `control-cocina-chitos`. Entonces la cocina queda en `https://TUUSUARIO.github.io/` directo, sin la carpeta.

---

## Paso 5 · Dejarlo listo en la tablet

1. Abre la dirección de la cocina en el navegador de la tablet.
2. Menú del navegador → **Agregar a pantalla de inicio**.
3. Abre el ícono. Debe verse como una app, sin barra de navegador.
4. Toca el botón de arriba a la derecha y elige el nombre y el turno.

Ya no hay cuentas, ni sesiones que caduquen, ni acceso a nada tuyo. Es una página y ya.

---

## Paso 6 · Lo primero que debes hacer en el panel

1. Entra a tu panel y da **Ajustes**.
2. Captura el **costo por kilo o litro** de cada producto. Aproximado sirve.
3. Dale **Guardar costos**.

Hasta que hagas esto, el panel te dice cuánto se mermó pero no cuánto dinero. El dinero es lo que te hace actuar.

4. Da de alta a tu **personal** para que salgan como botón en la captura.

---

## Cómo queda protegida tu información

| Quién | Qué puede hacer |
|---|---|
| Cualquiera con el enlace de la cocina | Ver el catálogo y capturar registros. Borrar un registro suyo dentro de las 2 horas siguientes. |
| Cualquiera con el enlace de la cocina | **No puede** ver tus costos, ni borrar historial viejo, ni modificar el catálogo. |
| Tú, con tu contraseña | Todo. |

La llave que va en `config.js` es pública a propósito y no da más permisos que esos. Están definidos en la base de datos, no en la página, así que nadie los puede saltar abriendo el código.

### ¿Y que el repositorio sea público?

No cambia nada en términos de seguridad. Esa llave viaja al navegador de todos modos: cualquiera que abra la página puede verla con dos clics, esté el código público o privado. Lo que protege tu información son las reglas de la base de datos, no que el código esté escondido.

Lo único que sí cambia es que el enlace de tu cocina es **encontrable** por alguien que ande buscando en GitHub. El riesgo real es bajo —lo peor que vería son tus volúmenes de producción, nunca tus costos— pero por eso vale la pena:

- **No subas `base-de-datos.sql`** (trae tu historial completo).
- **Nunca subas la llave `service_role`.**
- Si algún día te incomoda, puedes pasar el sitio a Vercel, que sí publica desde repositorios privados en su plan gratuito. Los archivos son los mismos, no hay que rehacer nada.

**Trata el enlace de la cocina como información del negocio.** Compártelo con tu equipo, no lo publiques en redes.

---

## Solución de problemas

**"Falta conectar la base de datos"**
Las llaves de `config.js` están mal pegadas. Revisa que no falten comillas y que la URL termine en `.supabase.co`. Corrígelo con el lápiz en GitHub y dale Commit: el sitio se republica solo en un par de minutos.

**No puedo entrar al panel**
Vuelve a Supabase → Authentication → Users. Si tu usuario no dice confirmado, bórralo y créalo de nuevo con **Auto Confirm User** activado.

**La cocina captura y no aparece nada**
Revisa que corriste el `base-de-datos.sql` completo, de principio a fin. Si lo cortaste a la mitad, faltan las reglas de seguridad.

**Sale "Sin conexión" en la tablet**
Es el wifi del local. La app sigue funcionando: guarda los registros en la tablet y los manda solos cuando vuelve la señal. Vas a ver un aviso de cuántos quedan por enviar.

**Supabase me avisó que el proyecto se va a pausar**
Los proyectos gratuitos se pausan tras una semana sin actividad. Si la cocina registra a diario, nunca pasa. Si se pausa, se reactiva con un clic desde el panel de Supabase.

---

## Cuando abras la segunda sucursal

No hay que rehacer nada:

1. Duplica el repositorio en GitHub y en `config.js` cambia `SUCURSAL: "matriz"` por el nombre de la nueva.
2. Cada sucursal captura en su propio enlace y los datos quedan separados en la misma base.
3. El panel te deja ver una u otra cambiando ese mismo valor.

Para comparar sucursales lado a lado hay que agregar un selector en el panel. Cuando llegues a eso, pídemelo.

---

## Límites del plan gratuito

Para un restaurante con un registro cada pocos minutos, ninguno te va a estorbar:

- **Supabase:** 500 MB de base de datos. Tu historial de un año pesa menos de 5 MB.
- **GitHub Pages:** 100 GB de tráfico al mes y 10 publicaciones por hora. Una tablet y tu celular no se acercan.

Si algún día te acercas a un límite, es porque creciste lo suficiente para pagarlo.

---

# Módulo de caja · Registro de clientes

Agrega un tercer enlace a tu app:

| Enlace | Para quién | Acceso |
|---|---|---|
| `…/control-cocina-chitos/clientes.html` | La caja. Registra cada visita: ¿primera vez?, cómo nos conoció y WhatsApp opcional. | Usuario = teléfono de la empleada · Contraseña = su nombre |

Y en tu panel aparece una pestaña nueva: **Clientes**, y en **Ajustes** la tarjeta **Empleadas de caja**.

## Montaje

1. **Base de datos:** ya está creada en tu proyecto `los-chitos` de Supabase (tablas `empleados_caja`, `visitas_clientes`, `clientes_contacto`). `clientes.sql` queda como respaldo; si algún día recreas el proyecto, córrelo en SQL Editor. **No lo subas a GitHub.**
2. **GitHub → tu repositorio → Add file → Upload files.** Sube: `clientes.html` · `manifest-caja.json` · `panel.html` · `config.js`
3. Entra a tu **panel → Ajustes → Empleadas de caja** y da de alta a cada empleada con su teléfono y su nombre.
4. En el aparato de caja abre `https://armandomacias446-stack.github.io/control-cocina-chitos/clientes.html` → menú del navegador → **Agregar a pantalla de inicio**. La empleada entra con su teléfono y su nombre.

## Cómo queda protegida la información

| Quién | Qué puede hacer |
|---|---|
| Empleada con su usuario | Registrar visitas a su nombre. Ver las visitas de hoy (sin teléfonos de clientes). Borrar **sus** registros dentro de 2 horas. |
| Cualquiera sin usuario válido | Nada: la base de datos rechaza el registro. |
| Nadie desde la caja | Puede leer los WhatsApp de clientes ni la lista de empleadas. |
| Tú, con tu contraseña del panel | Todo. |

**Ojo:** el nombre como contraseña sirve para saber *quién* registró, no para proteger algo valioso, porque cualquiera que conozca a la empleada sabe su nombre. Por eso la caja no puede ver datos sensibles. Cuando alguien deje de trabajar, **desactívala** en Ajustes ese mismo día.

## Para cambiar opciones

En `config.js`, la lista `CANALES` (cómo nos conoció). Si empiezas a anunciarte en un canal nuevo, agrégalo ahí para que la caja tenga botón para registrarlo.
