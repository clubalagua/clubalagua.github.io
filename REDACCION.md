# Publicar una noticia

En GitHub abre la carpeta `_posts`, elige **Add file → Create new file** y escribe un nombre como `2026-11-27-salida-en-gamela.md`. Usa la fecha de publicación y un nombre corto con guiones. Copia este ejemplo y sustituye el título y el texto.

```markdown
---
title: "Una mañana en la gamela del club"
---

Primer párrafo de la noticia.

## La salida

Aquí puedes contar la jornada y añadir [un enlace](https://example.org).
```

Para incluir fotos, súbelas a `img/noticias/` y escribe en el artículo, por ejemplo, `![La gamela junto al embarcadero](/img/noticias/gamela.jpg)`.

Puedes redactar y revisar el texto en una rama. Cuando el archivo llegue a la rama que publica GitHub Pages, Jekyll generará el artículo, el archivo por años y las tres noticias más recientes de la portada. Las noticias con fecha futura se incorporan a partir de esa fecha en la siguiente compilación.

La configuración prevista en **Settings → Pages** es publicación desde la rama del sitio, carpeta raíz, con Jekyll habilitado.

Para consultar la copia estática incluida, abre `index.html` en un navegador. La publicación con Jekyll utiliza las plantillas de `paginas/` y los archivos de `_posts/`. Para previsualizar nuevas entradas antes de publicarlas, ejecuta `jekyll serve` con Jekyll instalado y abre la dirección que indique la terminal.

Para elegir la miniatura de portada y archivo, añade `image: /img/noticias/gamela.jpg` debajo de `title` en la cabecera. Si omites ese campo, se mostrará la foto general del club.
