#!/bin/bash
set -e

# Starting the server
node server.js
PORT=$(cat ../port.txt)
echo "Server is running on "http://127.0.0.1:${PORT}"
