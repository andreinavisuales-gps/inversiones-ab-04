# Guía Paso a Paso: Cómo Conectar Inversiones A&B 04 en Internet (Gratis)

Actualmente tu página funciona al instante en tu computadora, pero para que **cualquier cliente en Guarenas y Guatire pueda entrar desde su teléfono** y ver los productos, precios e inventarios que tú publiques como Administrador, sigue estos **2 pasos gratuitos**:

---

## Paso 1: Crear la Base de Datos en la Nube (Supabase - Gratis)

1. Entra a [https://supabase.com](https://supabase.com) y crea una cuenta gratuita.
2. Haz clic en **"New Project"**, ponle nombre `inversiones-ab04` y crea una contraseña.
3. En el menú izquierdo ve a **SQL Editor** → **New Query**, pega el siguiente código y presiona **Run**:

```sql
create table if not exists ab04_store (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz default now()
);
alter table ab04_store enable row level security;
create policy "Public read write ab04" on ab04_store
  for all using (true) with check (true);
```

4. Ve a **Project Settings** (ícono de engranaje abajo a la izquierda) → **API**.
5. Copia tu **Project URL** y tu **anon public key**.
6. Abre el archivo `config.js` en tu carpeta `inversiones-ab-04` y pégalos así:

```js
window.AB04_CLOUD_CONFIG = {
  supabaseUrl: "https://TU-PROYECTO.supabase.co",
  supabaseAnonKey: "TU-CLAVE-ANON-PUBLICA"
};
```

*(También puedes pegarlos directamente dentro de la web en **Admin → ☁️ Conectar Online** para hacer la primera carga de tus productos).*

---

## Paso 2: Publicar la Página Web en Internet (Netlify Drop - 30 segundos)

1. Entra a [https://app.netlify.com/drop](https://app.netlify.com/drop) (o usa [Vercel](https://vercel.com) / GitHub Pages).
2. Arrastra toda la carpeta `inversiones-ab-04` (que contiene `index.html`, `styles.css`, `app.js`, `config.js`) dentro de la página de Netlify.
3. En segundos Netlify te dará un enlace público (por ejemplo `https://inversiones-ab04.netlify.app`).
4. ¡Comparte ese enlace por tu estado de WhatsApp, Instagram o código QR en tu negocio!

---

## Acceso al Panel de Administrador

- Haz clic en el botón **Admin** (candado) arriba a la derecha e ingresa tu contraseña de administrador (puedes actualizarla cuando quieras en la pestaña **Tasa BCV y Tienda**).
- Configura allí tu **número de WhatsApp**, tus **datos de Pago Móvil**, el **costo de Delivery** y actualiza la **Tasa BCV** con un clic.
