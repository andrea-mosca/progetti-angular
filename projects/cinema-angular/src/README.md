# 🎬 Cinema Angular App

Progetto Angular sviluppato per esercitazione avanzata su componenti standalone, routing, pipe, direttive e gestione stato.

---

## 🚀 Descrizione

Applicazione cinema che permette di:

- Visualizzare film
- Filtrarli per titolo, genere e lingua
- Evidenziare contenuti specifici (lingua originale)
- Selezionare e acquistare film tramite modale
- Navigare verso una pagina dettaglio film

---

## 🧩 Funzionalità principali

- Lista film dinamica con filtri (two-way binding)
- Card film interattive con eventi `@Output`
- Modale di acquisto con validazione email
- Pagina dettaglio film tramite routing
- Badge dinamici per selezione e acquisto
- UI reattiva basata su condizioni (`@if`, `@for`, `@switch`)

---

## 🔧 Pipe custom

- Durata film: minuti → ore/minuti
- Lingua film: codice → label leggibile
- Email masking per privacy
- Calcolo prezzo in base alla durata

---

## 🎯 Direttive

- Effetto hover sui poster (`HostListener`)
- Validazione input con feedback visivo
- Styling dinamico tramite `Renderer2`

---

## 🧠 Tecnologie

- Angular 21+
- TypeScript
- RxJS
- Angular Router
- Standalone Components
- CSS / HTML

---

# ▶️ Avvio del progetto

# 1. Installazione dipendenze

npm install

# 2. Installazione Angular CLI (opzionale)

npm install -g @angular/cli

# 3. Avvio progetto

ng serve cinema-angular

# 4. Avvio senza CLI globale (opzionale)

npx ng serve cinema-angular
