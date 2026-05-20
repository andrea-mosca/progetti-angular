Per la seguente attività si chiede di integrare la nacigazione
e realizzare un mini–ecosistema Angular 21 composto da
homepage, pagina elenco studenti, pagina dettaglio
studente (dashboard già realizzata), login protetto da
guardia, caricamento dati tramite service e HttpClient,
mantenendo l’uso di binding, direttive e comunicazione tra
componenti.

La navigazione deve essere gestita tramite file di
configurazione delle rotte, senza moduli e deve prevedere:
Rotta /login pubblica.
Rotta /home protetta da guardia
Rotta /studente/:id protetta da guardia.

L’accesso alle pagine interne deve essere consentito solo se
l’utente ha inserito correttamente il codice ADMIN00.

I dati degli studenti devono essere caricati tramite
StudentiService, che utilizza HttpClient per recuperare dei
dati JSON dalla seguente risorsa :
https://6a017ff436fb6ad04de108d5.mockapi.io/v1/dashboard

HomeComponent deve mostrare l’elenco studenti tramite
direttiva strutturale e, al click su uno studente, deve inviare
l’id al router per raggiungere la dashboard.

StudenteDettaglioComponent deve ricevere i dati tramite:
• parametro di rotta
• chiamata al service

Ricordare l’uso di:
@Input() per passare dati a un componente figlio (es. card
studente).
@Output() per notificare eventi al padre (es. selezione
studente).

Si richiede inoltre l’utilizzo di
• @For per elencare studenti e argomenti
• @If per mostrare messaggi condizionali (es. “Nessuno
studente trovato”)
• Property binding per immagini, classi, stili
• Event binding per click e interazioni
• Two-way binding per il campo di login
