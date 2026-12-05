# Portafolio · Ariel Arteaga

Sitio estático (HTML + CSS + JavaScript vanilla, sin build ni dependencias) pensado para GitHub Pages.

## Estructura

```
index.html               estructura y secciones
assets/css/site.css      sistema de diseño (tokens, bento grid, responsive)
assets/js/i18n.js        textos de interfaz en inglés y español
assets/js/data.js        TODO el contenido: perfil, experiencia, proyectos, nodos, ADRs, stack y CV
assets/js/app.js         Ctrl+K, filtro cruzado, inspector, consola, CV e idioma
cv/                      (pendiente) aquí irá el PDF del CV
```

Para editar contenido sólo hace falta tocar `assets/js/data.js`. La paleta de comandos, el filtro, el inspector y la sección CV se generan a partir de ese archivo.

## Idiomas

El sitio abre en inglés y tiene un selector EN / ES en la barra superior (también `lang es` en la consola o "Switch to Spanish" en Ctrl+K). La elección se guarda en el navegador. Para compartir un enlace en español usa `?lang=es`.

En `data.js`, los textos traducibles se escriben como `t("inglés", "español")`. El CV tiene una versión completa por idioma en `cv.en` y `cv.es`.

## Pendiente

- Descarga del CV en PDF: cuando exista, súbelo a `cv/` y cambia `links.cv` en `data.js`.
- `repo` de los proyectos que no tienen repositorio público (opcional).

## Ver en local

```powershell
python -m http.server 5173
```

Luego abre http://127.0.0.1:5173

## Publicar en GitHub Pages

1. Crea un repositorio llamado `stragari02.github.io`.
2. Sube el contenido de esta carpeta a la rama `main`.
3. En **Settings → Pages**, elige *Deploy from a branch* → `main` / `/ (root)`.
4. El sitio queda en `https://stragari02.github.io`.

Cada vez que publiques cambios en CSS o JS, sube el número `?v=` de los cuatro recursos (CSS y los tres JS) en `index.html` (por ejemplo `?v=6` → `?v=7`). Así los visitantes no se quedan con la versión anterior en caché.

## Atajos

| Acción | Atajo |
|---|---|
| Paleta de comandos | `Ctrl+K` / `⌘K` / `/` (botón ⌘K en móvil) |
| Cerrar / limpiar filtro | `Esc` |
| Enlace directo al inspector | `#inspect/<id-del-proyecto>` |
| Consola | `help`, `filter <tag>`, `inspect <id>`, `lang <en\|es>`, `cv`, ↑↓ historial, Tab autocompleta |
