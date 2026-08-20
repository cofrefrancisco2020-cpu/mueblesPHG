# Muebles PHG — sitio web

Sitio comercial en español para Muebles PHG, mueblería de Puerto Montt especializada en muebles de madera sólida, cocinas, clósets, comedores, vanitorios y tapicería.

## Ejecutar en el computador

Requiere Node.js 22 o superior y pnpm.

```bash
pnpm install
pnpm dev
```

Luego abre `http://localhost:3000`.

Para comprobar la versión de producción:

```bash
pnpm build
pnpm start
```

## Subir a GitHub

1. Crea un repositorio vacío en GitHub.
2. Sube todos los archivos de esta carpeta, incluida la carpeta `public`.
3. No subas `node_modules`, `.next` ni `dist`; ya están excluidos por `.gitignore`.

## Publicar en Vercel

1. En Vercel, elige **Add New → Project**.
2. Importa el repositorio de GitHub.
3. Vercel detectará automáticamente **Next.js**. No hace falta cambiar los comandos.
4. Presiona **Deploy**.

Opcionalmente, cuando tengas un dominio propio, agrega la variable de entorno:

```text
NEXT_PUBLIC_SITE_URL=https://tudominio.cl
```

Esto permite que el enlace canónico, `robots.txt` y `sitemap.xml` usen el dominio definitivo. Sin esa variable, Vercel toma automáticamente la URL del despliegue.

## Contenido y contacto

- WhatsApp: `+56 9 9338 0592`
- Correo: `mueblesphg@gmail.com`
- Dirección: Chorrillos 1143, Puerto Montt, Chile
- Facebook: `https://web.facebook.com/MueblesPGH`

Todos los llamados comerciales conducen a WhatsApp con un mensaje preparado. El formulario no guarda datos ni necesita una base de datos: crea el mensaje y abre WhatsApp.

No se inventaron precios, horarios, plazos, reseñas ni materiales específicos que no estuvieran confirmados. El mapa se carga desde Google Maps y requiere conexión a internet.

## Imágenes

Las fotografías provienen del material real suministrado por el cliente. Las 16 imágenes utilizadas en la galería fueron restauradas con la herramienta integrada de IA para mejorar resolución, iluminación, balance de blancos, texturas y presentación comercial. Cada edición se ancló al producto original mediante restricciones sobre cantidad de puertas, cajones, cojines, sillas, quemadores y otros rasgos visibles. Las variantes que incumplieron esas restricciones fueron descartadas. Para la web se sirven copias WebP de alta calidad y bajo peso; la imagen social `public/og.png` fue creada para compartir el sitio.

La trazabilidad de datos, imágenes y prompts está documentada en `brief-marca.md`.
