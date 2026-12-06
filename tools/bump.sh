#!/bin/sh
# Обновить метку версии у CSS/JS, чтобы браузеры не брали старые файлы из кэша. Запускать перед git push.
cd "$(dirname "$0")/.." || exit 1
V=$(date +%Y%m%d%H%M)
for f in index.html set.html dish.html; do
  sed -i '' -E "s#(href=\"css/styles\.css)(\?v=[0-9]+)?\"#\1?v=$V\"#; s#(src=\"js/[a-z-]+\.js)(\?v=[0-9]+)?\"#\1?v=$V\"#g" "$f"
done
echo "version $V"
