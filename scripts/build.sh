#!/bin/sh
# 크롬 웹 스토어 업로드용 zip 만들기: dist/simpletube-<버전>.zip
set -e
cd "$(dirname "$0")/.."
VER=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' extension/manifest.json)
mkdir -p dist
rm -f "dist/simpletube-$VER.zip"
(cd extension && zip -qr "../dist/simpletube-$VER.zip" . -x '.*')
echo "dist/simpletube-$VER.zip"
