# PWA – Programa Provincial de Salud Integral para Adultos Mayores (Chubut)

## Publicar en GitHub Pages
1. Creá un repositorio en GitHub y subí **todo el contenido de esta carpeta a la raíz** (index.html, styles.css, app.js, sw.js, manifest.json, icons/ y media/).
2. En el repositorio: Settings > Pages > Source: "Deploy from a branch" > rama `main` y carpeta `/ (root)`.
3. Abrí la URL que indica GitHub (https://usuario.github.io/repositorio/). Las rutas son relativas (./), así que funciona en subdirectorios.
4. Para el modo offline, entrá una vez con internet y dejá que cargue el video; después podés abrirla sin conexión.

## Dónde va el video
`media/chubut-meseta-y-distancias.mp4`. Para cambiarlo, reemplazá ese archivo conservando el nombre (o cambiá la ruta en index.html y en la constante VIDEO de sw.js). Si modificás cualquier archivo, subí también el número de versión de `CACHE` en sw.js.

## Imágenes del PowerPoint
Copiá las imágenes en `media/` e incluilas en index.html con rutas relativas (`./media/archivo.jpg`); agregalas a la lista CORE de sw.js para que funcionen offline.
