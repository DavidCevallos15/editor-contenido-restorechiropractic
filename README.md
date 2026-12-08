# Editor de contenido · Restore Chiropractic

Editor web para preparar la campaña de diciembre de 2026. Incluye **82 piezas editables**, con 41 en español y 41 en inglés, y plantillas reutilizables en la pestaña **Sistema**.

![Vista del editor de Restore Chiropractic con el calendario, las piezas de la campaña y el panel de captions](docs/editor-restore.jpg)

## Cómo usarlo

1. Elige **ES · Diciembre** o **EN · December** y abre una pieza.
2. Ajusta el texto, el fondo o la decoración. Las piezas compatibles también permiten cambiar la foto.
3. Revisa la vista previa y selecciona **Descargar PNG**. Puedes copiar el caption desde el panel de la publicación.
4. Usa **Guardar cambios** para descargar un respaldo en JSON. Para continuar en otro navegador, abre **Importar cambios** y selecciona ese archivo.

El editor guarda una copia en el navegador. Las ediciones quedan en ese dispositivo hasta que compartas el archivo JSON.

## Desarrollo local

Requiere Node.js 20 o superior.

```bash
npm run build
npm start
```

Abre [http://127.0.0.1:4173](http://127.0.0.1:4173). El código del editor, el contenido de la campaña y los recursos están en `src/`. La compilación genera un sitio estático en `dist/`, preparado para Vercel.

Las fotos de esta versión corresponden al material público de Restore. Puedes sustituirlas desde el editor.

- [Sala de la clínica](https://restorechiropracticcare.com/images/social/oficina.jpeg)
- [Retrato del Dr. Hector Mera](https://restorechiropracticcare.com/images/people/dr-hector-profile-1120.webp)
- [Imagen de atención quiropráctica](https://restorechiropracticcare.com/images/services/chiropractic-care-hero-all.jpg)
- [Imagen de la página de accidentes](https://restorechiropracticcare.com/images/services/auto-accident-care-hero-update.jpeg)

Desarrollado por [David Cevallos](https://davidcevallos.me).
