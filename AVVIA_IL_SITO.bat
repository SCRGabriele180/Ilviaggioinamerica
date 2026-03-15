@echo off
title Avvio Sito Viaggio USA
echo ============================================
echo   🌍 AVVIO DEL TUO VIAGGIO INTERATTIVO 🌍
echo ============================================
echo.
echo Sto avviando un server locale...
echo Una volta avviato, potrai vedere il sito qui: http://localhost:8000
echo.
echo [INFO] Per chiudere il server, chiudi questa finestra.
echo.
start http://localhost:8000
python -m http.server 8000
pause
