#!/bin/bash
DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$DIR"

# Verificar si el puerto 3030 ya esta activo
if ! lsof -iTCP:3030 -sTCP:LISTEN -n -P > /dev/null 2>&1; then
    echo "Iniciando servidor local en el puerto 3030..."
    nohup python3 -m http.server 3030 > /dev/null 2>&1 &
    sleep 1
fi

echo "Abriendo la aplicacion en el navegador..."
open "http://localhost:3030/"
