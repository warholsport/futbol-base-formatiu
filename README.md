# Futbol base, formatiu?
**Orientacions per a la reflexió i la millora** · Versió pilot 1.0

Recurs complementari al llibre de David Paredes Calabuig. Web estàtica, autocontinguda, sense dependències externes.

## Com obrir-la
Obre `index.html` amb un navegador. Si el teu dispositiu restringeix els fitxers HTML locals, publica'l a GitHub Pages o utilitza un servidor local. Per generar un PDF, acaba l'itinerari, prem **Imprimeix / Desa en PDF** i selecciona la destinació PDF del navegador (si el dispositiu ho permet).

## Publicació a GitHub Pages
1. Crea un repositori independent, per exemple `futbol-base-formatiu`.
2. Puja `index.html`, `README.md` i `.nojekyll` a l'arrel de la branca `main`.
3. A Settings → Pages → Build and deployment, tria Deploy from a branch, `main`, `/(root)` i desa.
4. Confirma la URL publicada, prova els tres itineraris i només llavors crea el QR definitiu per al capítol 12. Si utilitzes una URL amb `?origen=qr`, podràs distingir l'origen quan configuris analítica (ara no es registra).

## Contingut
- Club/escola: 15 àmbits basats en la rúbrica del capítol 12.
- Entrenador/a i coordinador/a: 12 àmbits específics cadascun, elaborats a partir dels continguts del llibre.
- Quatre descriptors, PO (pendent d'observar), informes amb perfil gràfic, prioritats, evidències i capítols, pla de millora editable.
- Català i castellà; canviar d'idioma no esborra les respostes.
- No hi ha nota global ni certificació. Els instruments són orientatius, no validats científicament.

## Privacitat
No hi ha compte, formularis remots, analítica, cookies de seguiment ni biblioteques externes. El desament al navegador és voluntari (`localStorage`, clau `futbol-formatiu-v1`). Sense desament, les respostes són a la memòria de la pàgina. Es poden eliminar totes des de Privacitat. L'allotjament web pot tenir registres tècnics d'accés propis. Els PDFs que es guardin són fitxers locals independents.

## Comptador futur (desactivat)
El codi inclou la funció buida `usageEvent(name,profile)`, cridada en accedir, començar un itinerari i generar un informe. No envia res. Quan es configuri el servei extern, limitar els esdeveniments a comptatges d'ús (`page_view`, `start`, `report_generated` i, si escau, perfil i origen del QR). Mai transmetre respostes, nivells, plans ni textos lliures. Revisar la configuració de consentiment i la informació de privacitat abans d'activar el servei. No posar credencials privades al repositori públic. Per a GA4 s'utilitza l'identificador de mesurament `G-...`, no el correu de Gmail. Firebase Analytics es pot vincular a GA4; per a un comptador públic, valorar un servei de comptatge o una implementació de base de dades amb controls d'abús i permisos segurs.

## Validació de la versió pilot
S'ha verificat la sintaxi JavaScript i la lògica dels tres itineraris amb DOM simulat, les 39 respostes, la conservació en canviar d'idioma, els informes, la crida d'impressió, el desament i l'esborrament local. Cal validar visualment la web i la impressió en navegadors reals i fer una prova pilot amb els tres perfils abans de l'edició impresa. El codi és al repositori; cal activar i verificar GitHub Pages. No s'ha activat cap comptador.
