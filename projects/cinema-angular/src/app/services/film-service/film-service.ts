import { Injectable } from '@angular/core';
export interface Film {
  id: number;
  titolo: string;
  descrizione: string;
  rating: number;
  lingua: string;
  genere: string;
  img: string;
  minuti: number;
}
@Injectable({
  providedIn: 'root',
})
export class FilmService {
  films = [
    {
      id: 1,
      titolo: 'The Super Mario Galaxy Movie',
      descrizione:
        'Mario e Luigi, i gemelli idraulici, applicano il loro motto "Let\'s-a-go" per risolvere i problemi di ogni giorno nella loro nuova casa del Regno dei Funghi. Mentre sono impegnati ad aiutare la Principessa Peach e a riportare sulla retta via Bowser, rimpicciolito e imprigionato, incontrano un nuovo compagno: Yoshi. La festa di compleanno della Principessa Peach dà luogo a un\'avventura galattica, che vede i due fratelli lanciarsi nello spazio per fermare i loschi piani di Bowser Jr. e salvare la principessa Rosalinda.',
      rating: 7,
      lingua: 'en',
      img: 'https://pad.mymovies.it/filmclub/2025/11/106/locandina.jpg',
      genere: 'fantasy',
      minuti: 112,
    },
    {
      id: 2,
      titolo: 'Il diavolo veste Prada 2',
      descrizione:
        "Sono passati vent'anni da quando Miranda Priestley faceva il bello e il cattivo tempo come direttrice della rivista di moda Runway, e il mondo dell'editoria cartacea è completamente cambiato: la concorrenza Internet è spietata, i budget sono risicati e Miranda è costretta a chinare la testa di fronte agli investitori e agli stilisti dalle cui pubblicità dipende il destino del magazine, soprattutto dopo che Miranda ha lodato pubblicamente una casa di fast fashion che sfrutta il lavoro minorile. Per riparare al danno di immagine il proprietario di Runway, Irv, convoca Andy Sachs, l'ex stagista di Miranda che è diventata un'ottima giornalista, ma ha anche appena perso il lavoro per i tagli all'editoria.",
      rating: 6,
      lingua: 'en',
      genere: 'drammatico',
      minuti: 124,
      img: 'https://pad.mymovies.it/filmclub/2025/05/154/locandinapg2.jpg',
    },
    {
      id: 3,
      titolo: 'Avatar: Fuoco e Cenere',
      descrizione:
        "In seguito alla devastante guerra contro la RDA e alla perdita del loro figlio maggiore, Jake Sully e Neytiri affrontano una nuova minaccia su Pandora: il Popolo della Cenere, una tribù Na'vi violenta e assetata di potere guidata dagli spietati Varang. La famiglia di Jake deve lottare per la propria sopravvivenza e per il futuro di Pandora in un conflitto che li spinge ai loro limiti emotivi e fisici.",
      rating: 7.5,
      lingua: 'en',
      genere: 'fantascienza',
      minuti: 192,
      img: 'https://pad.mymovies.it/filmclub/2010/10/204/locandinapg1.jpg',
    },
    {
      id: 4,
      titolo: 'Finché morte non ci separi 2',
      descrizione:
        'Poco dopo essere sopravvissuta ad un attacco senza esclusione di colpi da parte della famiglia Le Domas, Grace (Samara Weaving) scopre di aver raggiunto il livello successivo di questo gioco da incubo, questa volta con al suo fianco la sorella Faith (Kathryn Newton) con cui non aveva più rapporti. Grace ha una sola possibilità per sopravvivere, per salvare la vita della sorella e rivendicare il Posto D’Onore del Consiglio che controlla il mondo. Quattro famiglie rivali le stanno dando la caccia per il trono, e chi vincerà governerà su tutto.',
      rating: 7,
      lingua: 'en',
      genere: 'horror',
      minuti: 108,
      img: 'https://pad.mymovies.it/filmclub/2025/12/003/locandina.jpg',
    },
    {
      id: 5,
      titolo: "L'ultima missione: Project Hail Mary",
      descrizione:
        "L’insegnante di scienze Ryland Grace (Ryan Gosling) si sveglia su un’astronave lontano da casa anni luce e senza alcun ricordo di chi sia o di come sia arrivato lì. Con il riaffiorare della sua memoria, torna alla luce lo scopo della sua missione: risolvere l’enigma della misteriosa sostanza che sta causando il collasso del Sole. Dovrà fare affidamento sia sulle sue conoscenze scientifiche che sulle sue capacità di pensare fuori dagli schemi per salvare dall’estinzione la vita sulla Terra… ma un'inaspettata amicizia gli farà capire che non è solo in questa impresa.",
      rating: 8.2,
      lingua: 'en',
      genere: 'fantascienza',
      minuti: 145,
      img: 'https://pad.mymovies.it/filmclub/2025/06/158/locandinapg1.jpg',
    },
    {
      id: 6,
      titolo: "C'è ancora domani",
      descrizione:
        "È primavera e tutta la famiglia è in fermento per l'imminente fidanzamento dell'amata primogenita Marcella (Romana Maggiora Vergano), che, dal canto suo, spera solo di sposarsi in fretta con un bravo ragazzo di ceto borghese, Giulio (Francesco Centorame), e liberarsi finalmente di quella famiglia imbarazzante.",
      rating: 8,
      lingua: 'it',
      genere: 'drammatico',
      minuti: 118,
      img: 'https://pad.mymovies.it/filmclub/2022/10/097/locandina.jpg',
    },
    {
      id: 7,
      titolo: 'Io capitano',
      descrizione:
        'Una fiaba omerica che racconta il viaggio avventuroso di due giovani, Seydou e Moussa, che lasciano Dakar per raggiungere l’Europa. Un’Odissea contemporanea attraverso le insidie del deserto, i pericoli del mare e le ambiguità dell’essere umano.',
      rating: 7,
      lingua: 'it',
      genere: 'drammatico',
      minuti: 121,
      img: 'https://m.media-amazon.com/images/M/MV5BZGI1OTg3MGMtZTFhMy00ZjFkLTk5YmEtY2MzMDIzNTA3MzdiXkEyXkFqcGc@._V1_.jpg',
    },
    {
      id: 8,
      titolo: 'Le città di pianura',
      descrizione:
        "La storia di Carlobianchi (Sergio Romano) e Doriano (Pierpaolo Capovilla), due cinquantenni al verde con una filosofia di vita che ruota attorno all'ultimo bicchiere, e del loro incontro con Giulio (Filippo Scotti), un giovane e timido studente di architettura in crisi. Quello che sembra un incontro casuale si trasforma in un road movie disordinato attraverso le pianure del Veneto: tra sbronze, cattivi consigli e una sorprendente amicizia che rimescola le carte del destino di Giulio.  Il film ha conquistato i David di Donatello 2026 nelle categorie più prestigiose, tra cui Miglior Film, Migliore Regia e Migliore Attore Protagonista per Sergio Romano.",
      rating: 6,
      lingua: 'it',
      genere: 'commedia',
      minuti: 110,
      img: 'https://pad.mymovies.it/filmclub/2025/04/095/locandinapg1.jpg',
    },
    {
      id: 9,
      titolo: 'Dracula - L’amore perduto',
      descrizione:
        'Transilvania, XV secolo. Il principe Vladimir, dopo la perdita improvvisa della sua amata, rinnega Dio, ereditando così una maledizione eterna: diventare un vampiro. Condannato a vagare nei secoli, sfida il destino e la morte stessa, guidato da un’unica speranza: ritrovare l’amore perduto.',
      rating: 7,
      lingua: 'fr',
      genere: 'fantasy',
      minuti: 130,
      img: 'https://pad.mymovies.it/filmclub/2024/04/080/locandina.jpg',
    },
    {
      id: 10,
      titolo: 'JUJUTSU KAISEN: Esecuzione',
      descrizione:
        'Un velo cala improvvisamente su Shibuya, nel bel mezzo dei festeggiamenti di Halloween, intrappolando all’interno numerosi civili. Satoru Gojo, il più forte degli stregoni, si getta nella mischia, ignaro che stregoni neri e spiriti maledetti tramano per imprigionarlo. Accompagnato dai compagni di classe e da altri stregoni di prima classe, Yuji Itadori si tuffa in uno scontro tra maledizioni senza precedenti: l’incidente di Shibuya.',
      rating: 8.3,
      lingua: 'ja',
      genere: 'anime',
      minuti: 115,
      img: 'https://pad.mymovies.it/filmclub/2025/10/032/locandina.jpg',
    },
    {
      id: 11,
      titolo: 'Demon Slayer: Kimetsu no Yaiba - Il Castello dell’Infinito',
      descrizione: 'Lo scontro sta per raggiungere il suo apice! Chi ne uscirà vincitore?',
      rating: 7.7,
      lingua: 'ja',
      genere: 'anime',
      minuti: 126,
      img: 'https://pad.mymovies.it/filmclub/2024/07/004/locandinapg1.jpg',
    },
    {
      id: 12,
      titolo: 'Michael',
      descrizione:
        "Il film racconta la vita di Michael Jackson oltre la musica, tracciando il suo viaggio dalla scoperta del suo straordinario talento come protagonista dei Jackson Five, all'artista visionario la cui ambizione creativa ha alimentato un'incessante ricerca per diventare il più grande intrattenitore del mondo. Evidenziando sia la sua vita fuori dal palco che alcune delle performance più iconiche degli inizi della sua carriera da solista, il film offre al pubblico un posto in prima fila a Michael Jackson come mai prima d'ora. È qui che inizia la sua storia.",
      rating: 8,
      lingua: 'en',
      genere: 'biografico',
      minuti: 140,
      img: 'https://pad.mymovies.it/filmclub/2022/02/184/locandinapg1.jpg',
    },
  ];

  getFilms() {
    return this.films;
  }

  getFilmById(id: number): Film | undefined {
    return this.films.find((film) => film.id === id);
  }
}
