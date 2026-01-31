export const kraje = [
  {
    id: "pl",
    nazwa: "Polska",
    flaga: "🇵🇱",
    miasta: [
      {
        id: 101,
        nazwa: "Warszawa",
        aktualne: {
          tempC: 12,
          ikona: "☀️",
          warunek: "słonecznie",
          prawdopodobienstwoOpadow: 10,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 12, kierunek: "NW" },
          zachmurzenie: 20
        },
        prognoza: [
          { dzien: "Pon", tempC: 13, ikona: "☀️" },
          { dzien: "Wt", tempC: 14, ikona: "⛅" },
          { dzien: "Śr", tempC: 11, ikona: "🌧️" },
          { dzien: "Czw", tempC: 10, ikona: "🌧️" },
          { dzien: "Pt", tempC: 9, ikona: "⛅" }
        ]
      },
      {
        id: 102,
        nazwa: "Kraków",
        aktualne: {
          tempC: 8,
          ikona: "🌧️",
          warunek: "deszcz",
          prawdopodobienstwoOpadow: 80,
          rodzajOpadow: "deszcz",
          iloscMm: 5,
          wiatr: { predkosc: 8, kierunek: "S" },
          zachmurzenie: 90
        },
        prognoza: [
          { dzien: "Pon", tempC: 9, ikona: "🌧️" },
          { dzien: "Wt", tempC: 7, ikona: "🌧️" },
          { dzien: "Śr", tempC: 6, ikona: "⛅" },
          { dzien: "Czw", tempC: 5, ikona: "☁️" },
          { dzien: "Pt", tempC: 4, ikona: "☀️" }
        ]
      },
      {
        id: 103,
        nazwa: "Gdańsk",
        aktualne: {
          tempC: 5,
          ikona: "🌫️",
          warunek: "mgła",
          prawdopodobienstwoOpadow: 20,
          rodzajOpadow: "mżawka",
          iloscMm: 1,
          wiatr: { predkosc: 20, kierunek: "W" },
          zachmurzenie: 60
        },
        prognoza: [
          { dzien: "Pon", tempC: 6, ikona: "🌫️" },
          { dzien: "Wt", tempC: 7, ikona: "☁️" },
          { dzien: "Śr", tempC: 8, ikona: "☀️" },
          { dzien: "Czw", tempC: 7, ikona: "⛅" },
          { dzien: "Pt", tempC: 6, ikona: "🌧️" }
        ]
      },
      {
        id: 104,
        nazwa: "Wrocław",
        aktualne: {
          tempC: 15,
          ikona: "⛅",
          warunek: "pochmurno",
          prawdopodobienstwoOpadow: 30,
          rodzajOpadow: "przelotne",
          iloscMm: 2,
          wiatr: { predkosc: 10, kierunek: "NE" },
          zachmurzenie: 40
        },
        prognoza: [
          { dzien: "Pon", tempC: 16, ikona: "☀️" },
          { dzien: "Wt", tempC: 15, ikona: "⛅" },
          { dzien: "Śr", tempC: 14, ikona: "🌧️" },
          { dzien: "Czw", tempC: 13, ikona: "🌧️" },
          { dzien: "Pt", tempC: 12, ikona: "☁️" }
        ]
      },
      {
        id: 105,
        nazwa: "Poznań",
        aktualne: {
          tempC: 3,
          ikona: "❄️",
          warunek: "śnieg",
          prawdopodobienstwoOpadow: 60,
          rodzajOpadow: "śnieg",
          iloscMm: 3,
          wiatr: { predkosc: 15, kierunek: "E" },
          zachmurzenie: 100
        },
        prognoza: [
          { dzien: "Pon", tempC: 2, ikona: "❄️" },
          { dzien: "Wt", tempC: 1, ikona: "❄️" },
          { dzien: "Śr", tempC: 0, ikona: "☁️" },
          { dzien: "Czw", tempC: 1, ikona: "☀️" },
          { dzien: "Pt", tempC: 2, ikona: "☀️" }
        ]
      }
    ]
  },
  {
    id: "de",
    nazwa: "Niemcy",
    flaga: "🇩🇪",
    miasta: [
      {
        id: 201,
        nazwa: "Berlin",
        aktualne: {
          tempC: 7,
          ikona: "⛅",
          warunek: "pochmurno",
          prawdopodobienstwoOpadow: 20,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 10, kierunek: "N" },
          zachmurzenie: 40
        },
        prognoza: [
          { dzien: "Pon", tempC: 8, ikona: "⛅" },
          { dzien: "Wt", tempC: 9, ikona: "☀️" },
          { dzien: "Śr", tempC: 7, ikona: "🌧️" },
          { dzien: "Czw", tempC: 6, ikona: "🌧️" },
          { dzien: "Pt", tempC: 5, ikona: "☁️" }
        ]
      },
      {
        id: 202,
        nazwa: "Monachium",
        aktualne: {
          tempC: 6,
          ikona: "🌧️",
          warunek: "deszcz",
          prawdopodobienstwoOpadow: 60,
          rodzajOpadow: "deszcz",
          iloscMm: 4,
          wiatr: { predkosc: 12, kierunek: "SW" },
          zachmurzenie: 80
        },
        prognoza: [
          { dzien: "Pon", tempC: 7, ikona: "🌧️" },
          { dzien: "Wt", tempC: 6, ikona: "🌧️" },
          { dzien: "Śr", tempC: 5, ikona: "⛅" },
          { dzien: "Czw", tempC: 4, ikona: "☁️" },
          { dzien: "Pt", tempC: 3, ikona: "☀️" }
        ]
      },
      {
        id: 203,
        nazwa: "Hamburg",
        aktualne: {
          tempC: 9,
          ikona: "☀️",
          warunek: "słonecznie",
          prawdopodobienstwoOpadow: 5,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 14, kierunek: "W" },
          zachmurzenie: 10
        },
        prognoza: [
          { dzien: "Pon", tempC: 10, ikona: "☀️" },
          { dzien: "Wt", tempC: 11, ikona: "☀️" },
          { dzien: "Śr", tempC: 9, ikona: "⛅" },
          { dzien: "Czw", tempC: 8, ikona: "🌧️" },
          { dzien: "Pt", tempC: 7, ikona: "☁️" }
        ]
      },
      {
        id: 204,
        nazwa: "Kolonia",
        aktualne: {
          tempC: 8,
          ikona: "⛅",
          warunek: "przelotne chmury",
          prawdopodobienstwoOpadow: 15,
          rodzajOpadow: "przelotne",
          iloscMm: 1,
          wiatr: { predkosc: 9, kierunek: "E" },
          zachmurzenie: 30
        },
        prognoza: [
          { dzien: "Pon", tempC: 9, ikona: "⛅" },
          { dzien: "Wt", tempC: 8, ikona: "⛅" },
          { dzien: "Śr", tempC: 7, ikona: "🌧️" },
          { dzien: "Czw", tempC: 6, ikona: "🌧️" },
          { dzien: "Pt", tempC: 5, ikona: "☁️" }
        ]
      },
      {
        id: 205,
        nazwa: "Frankfurt",
        aktualne: {
          tempC: 10,
          ikona: "☀️",
          warunek: "słonecznie",
          prawdopodobienstwoOpadow: 5,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 11, kierunek: "SE" },
          zachmurzenie: 10
        },
        prognoza: [
          { dzien: "Pon", tempC: 11, ikona: "☀️" },
          { dzien: "Wt", tempC: 12, ikona: "☀️" },
          { dzien: "Śr", tempC: 10, ikona: "⛅" },
          { dzien: "Czw", tempC: 9, ikona: "🌧️" },
          { dzien: "Pt", tempC: 8, ikona: "☁️" }
        ]
      }
    ]
  },
  {
    id: "fr",
    nazwa: "Francja",
    flaga: "🇫🇷",
    miasta: [
      {
        id: 301,
        nazwa: "Paryż",
        aktualne: {
          tempC: 11,
          ikona: "☀️",
          warunek: "słonecznie",
          prawdopodobienstwoOpadow: 5,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 8, kierunek: "N" },
          zachmurzenie: 10
        },
        prognoza: [
          { dzien: "Pon", tempC: 12, ikona: "☀️" },
          { dzien: "Wt", tempC: 13, ikona: "☀️" },
          { dzien: "Śr", tempC: 11, ikona: "⛅" },
          { dzien: "Czw", tempC: 10, ikona: "🌧️" },
          { dzien: "Pt", tempC: 9, ikona: "☁️" }
        ]
      },
      {
        id: 302,
        nazwa: "Lyon",
        aktualne: {
          tempC: 9,
          ikona: "⛅",
          warunek: "pochmurno",
          prawdopodobienstwoOpadow: 20,
          rodzajOpadow: "przelotne",
          iloscMm: 2,
          wiatr: { predkosc: 7, kierunek: "W" },
          zachmurzenie: 40
        },
        prognoza: [
          { dzien: "Pon", tempC: 10, ikona: "⛅" },
          { dzien: "Wt", tempC: 9, ikona: "⛅" },
          { dzien: "Śr", tempC: 8, ikona: "🌧️" },
          { dzien: "Czw", tempC: 7, ikona: "🌧️" },
          { dzien: "Pt", tempC: 6, ikona: "☁️" }
        ]
      },
      {
        id: 303,
        nazwa: "Marsylia",
        aktualne: {
          tempC: 14,
          ikona: "☀️",
          warunek: "słonecznie",
          prawdopodobienstwoOpadow: 0,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 10, kierunek: "SE" },
          zachmurzenie: 5
        },
        prognoza: [
          { dzien: "Pon", tempC: 15, ikona: "☀️" },
          { dzien: "Wt", tempC: 16, ikona: "☀️" },
          { dzien: "Śr", tempC: 14, ikona: "⛅" },
          { dzien: "Czw", tempC: 13, ikona: "🌧️" },
          { dzien: "Pt", tempC: 12, ikona: "☁️" }
        ]
      },
      {
        id: 304,
        nazwa: "Nicea",
        aktualne: {
          tempC: 13,
          ikona: "☀️",
          warunek: "słonecznie",
          prawdopodobienstwoOpadow: 0,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 9, kierunek: "S" },
          zachmurzenie: 5
        },
        prognoza: [
          { dzien: "Pon", tempC: 14, ikona: "☀️" },
          { dzien: "Wt", tempC: 15, ikona: "☀️" },
          { dzien: "Śr", tempC: 13, ikona: "⛅" },
          { dzien: "Czw", tempC: 12, ikona: "🌧️" },
          { dzien: "Pt", tempC: 11, ikona: "☁️" }
        ]
      },
      {
        id: 305,
        nazwa: "Tuluza",
        aktualne: {
          tempC: 10,
          ikona: "⛅",
          warunek: "lekko pochmurno",
          prawdopodobienstwoOpadow: 10,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 6, kierunek: "NE" },
          zachmurzenie: 25
        },
        prognoza: [
          { dzien: "Pon", tempC: 11, ikona: "⛅" },
          { dzien: "Wt", tempC: 10, ikona: "⛅" },
          { dzien: "Śr", tempC: 9, ikona: "🌧️" },
          { dzien: "Czw", tempC: 8, ikona: "🌧️" },
          { dzien: "Pt", tempC: 7, ikona: "☁️" }
        ]
      }
    ]
  },
  {
    id: "es",
    nazwa: "Hiszpania",
    flaga: "🇪🇸",
    miasta: [
      {
        id: 401,
        nazwa: "Madryt",
        aktualne: {
          tempC: 16,
          ikona: "☀️",
          warunek: "słonecznie",
          prawdopodobienstwoOpadow: 0,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 6, kierunek: "S" },
          zachmurzenie: 5
        },
        prognoza: [
          { dzien: "Pon", tempC: 17, ikona: "☀️" },
          { dzien: "Wt", tempC: 18, ikona: "☀️" },
          { dzien: "Śr", tempC: 16, ikona: "⛅" },
          { dzien: "Czw", tempC: 15, ikona: "🌧️" },
          { dzien: "Pt", tempC: 14, ikona: "☁️" }
        ]
      },
      {
        id: 402,
        nazwa: "Barcelona",
        aktualne: {
          tempC: 15,
          ikona: "☀️",
          warunek: "słonecznie",
          prawdopodobienstwoOpadow: 5,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 8, kierunek: "E" },
          zachmurzenie: 10
        },
        prognoza: [
          { dzien: "Pon", tempC: 16, ikona: "☀️" },
          { dzien: "Wt", tempC: 17, ikona: "☀️" },
          { dzien: "Śr", tempC: 15, ikona: "⛅" },
          { dzien: "Czw", tempC: 14, ikona: "🌧️" },
          { dzien: "Pt", tempC: 13, ikona: "☁️" }
        ]
      },
      {
        id: 403,
        nazwa: "Walencja",
        aktualne: {
          tempC: 14,
          ikona: "☀️",
          warunek: "słonecznie",
          prawdopodobienstwoOpadow: 0,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 7, kierunek: "SE" },
          zachmurzenie: 5
        },
        prognoza: [
          { dzien: "Pon", tempC: 15, ikona: "☀️" },
          { dzien: "Wt", tempC: 16, ikona: "☀️" },
          { dzien: "Śr", tempC: 14, ikona: "⛅" },
          { dzien: "Czw", tempC: 13, ikona: "🌧️" },
          { dzien: "Pt", tempC: 12, ikona: "☁️" }
        ]
      },
      {
        id: 404,
        nazwa: "Sewilla",
        aktualne: {
          tempC: 18,
          ikona: "☀️",
          warunek: "gorąco",
          prawdopodobienstwoOpadow: 0,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 5, kierunek: "S" },
          zachmurzenie: 2
        },
        prognoza: [
          { dzien: "Pon", tempC: 19, ikona: "☀️" },
          { dzien: "Wt", tempC: 20, ikona: "☀️" },
          { dzien: "Śr", tempC: 18, ikona: "☀️" },
          { dzien: "Czw", tempC: 17, ikona: "☀️" },
          { dzien: "Pt", tempC: 16, ikona: "☀️" }
        ]
      },
      {
        id: 405,
        nazwa: "Malaga",
        aktualne: {
          tempC: 17,
          ikona: "☀️",
          warunek: "słonecznie",
          prawdopodobienstwoOpadow: 0,
          rodzajOpadow: "brak",
          iloscMm: 0,
          wiatr: { predkosc: 6, kierunek: "SW" },
          zachmurzenie: 5
        },
        prognoza: [
          { dzien: "Pon", tempC: 18, ikona: "☀️" },
          { dzien: "Wt", tempC: 19, ikona: "☀️" },
          { dzien: "Śr", tempC: 17, ikona: "☀️" },
          { dzien: "Czw", tempC: 16, ikona: "☀️" },
          { dzien: "Pt", tempC: 15, ikona: "☀️" }
        ]
      }
    ]
  }
];

export const miasta = kraje.flatMap(k => k.miasta);
