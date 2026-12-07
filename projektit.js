/*
 * Näyttöprojektien koonti. Yksi olio per projekti.
 *
 * Lisääminen: python3 scripts/lisaa_koontiin.py projekti.json --koonti .
 * (näyttöprojekti-skilli ajaa tämän automaattisesti). Käsin lisättäessä pidä
 * muoto samana — tiedosto on window.PROJEKTIT = <JSON>; eikä siinä saa olla
 * kommentteja JSON-lohkon sisällä.
 *
 * Kentät:
 *   slug           yksilöivä tunnus, sama kuin projektin repositoryssa
 *   nimi           näkyvä nimi
 *   tyyppi         peli | web | ohjelmointi | kyber | ittuki | muu
 *   tila           kaynnissa | vapaa | paattynyt
 *   kieli          sivuston kieli, jos EI suomi: "en" | "sv" (näkyy kortissa lippumerkkinä)
 *   kuvaus         1–2 virkettä opiskelijalle: mitä tässä tehdään
 *   lukuvuosi      "2026–27"
 *   viikot         "vko 34–49"
 *   kesto          projektin pituus, esim. "14 viikkoa", tyhjä jos ei haluta näyttää
 *   ryhma          opiskelijaryhmän tunnus, tyhjä jos ei haluta näyttää
 *   tekniikat      lista
 *   sivusto        julkaistu GitHub Pages -osoite
 *   repo           repositoryn osoite
 *   kuva           kuvat/<slug>.jpg tai tyhjä
 *   kuvaAlt        kuvan alt-teksti, jos kuva ei ole kuvakaappaus sivustosta (esim. tavoitekuva)
 *   tutkinto       tutkinnon nimi
 *   diaarinumero   ePerusteiden diaarinumero
 *   vaatimuksia    osaamisvaatimusten kokonaismäärä
 *   luovutus       "pe 4.12.2026"
 *   tutkinnonOsat  [{ nimi, vaatimuksia }]
 */
window.PROJEKTIT = [
  {
    "slug": "kahvilakoodi",
    "nimi": "KahvilaKoodi",
    "tyyppi": "peli",
    "tila": "kaynnissa",
    "kuvaus": "Koulun kahvilapeli Unitylla: asiakkaat tilaavat, pelaaja toimittaa, vaikeus kasvaa ja tulokset tallentuvat. Peli julkaistaan selaimessa pelattavana WebGL-versiona, jota kuka tahansa voi kokeilla.",
    "lukuvuosi": "2026–27",
    "viikot": "vko 48–4",
    "kesto": "10 työviikkoa",
    "ryhma": "",
    "tekniikat": [
      "Unity",
      "C#",
      "JSON",
      "PlayerPrefs",
      "Git",
      "WebGL"
    ],
    "sivusto": "https://mattiseise.github.io/pelinayttoprojektit/",
    "repo": "https://github.com/mattiseise/pelinayttoprojektit",
    "kuva": "kuvat/kahvilakoodi.jpg",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "OPH-4948-2021",
    "vaatimuksia": 32,
    "luovutus": "pe 29.1.2027",
    "tutkinnonOsat": [
      {
        "nimi": "Ohjelmointi",
        "vaatimuksia": 11
      },
      {
        "nimi": "Ohjelmistokehittäjänä toimiminen",
        "vaatimuksia": 14
      },
      {
        "nimi": "Ohjelmiston toteuttaminen ohjelmistokomponenttikirjastolla",
        "vaatimuksia": 7
      }
    ]
  },
  {
    "slug": "bittibiomi",
    "nimi": "BittiBiomi",
    "tyyppi": "peli",
    "tila": "kaynnissa",
    "kuvaus": "Oma teemapaketti Minecraft Java Editioniin: itse piirretyt tekstuurit, Blockbench-mallit, äänet ja datapaketin skriptit. Valmis paketti julkaistaan avoimella lisenssillä, ja kuka tahansa voi ladata ja asentaa sen.",
    "lukuvuosi": "2026–27",
    "viikot": "vko 34–49",
    "kesto": "14 viikkoa",
    "ryhma": "",
    "tekniikat": [
      "Minecraft Java",
      "Blockbench",
      "Piskel",
      "JSON",
      "mcfunction",
      "Git"
    ],
    "sivusto": "https://mattiseise.github.io/bittibiomi/",
    "repo": "https://github.com/mattiseise/bittibiomi",
    "kuva": "kuvat/bittibiomi.jpg",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "OPH-4948-2021",
    "vaatimuksia": 32,
    "luovutus": "pe 4.12.2026",
    "tutkinnonOsat": [
      {
        "nimi": "Ohjelmointi",
        "vaatimuksia": 11
      },
      {
        "nimi": "Ohjelmistokehittäjänä toimiminen",
        "vaatimuksia": 14
      },
      {
        "nimi": "Ohjelmiston toteuttaminen ohjelmistokomponenttikirjastolla",
        "vaatimuksia": 7
      }
    ]
  },
  {
    "slug": "pingpongtanks",
    "nimi": "Ping Pong Tanks",
    "tyyppi": "peli",
    "tila": "kaynnissa",
    "kieli": "en",
    "kuvaus": "Kahden pelaajan tankkiareena samalla näppäimistöllä: kimpoavat ammukset, joka kierroksella uusi satunnaisesti luotu sokkelo ja power-upit. Opiskelija toteuttaa oman pelisuunnitteludokumenttinsa Unitylla pelattavaksi perusversioksi asti ja julkaisee sen. Sivusto ja projektidokumentaatio ovat englanniksi.",
    "lukuvuosi": "2026–27",
    "viikot": "vko 36–49",
    "kesto": "13 työviikkoa",
    "ryhma": "",
    "tekniikat": [
      "Unity",
      "C#",
      "Git",
      "GitHub"
    ],
    "sivusto": "https://mattiseise.github.io/projekti_pingpongtanks/",
    "repo": "https://github.com/mattiseise/projekti_pingpongtanks",
    "kuva": "kuvat/pingpongtanks.jpg",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "",
    "vaatimuksia": 0,
    "luovutus": "pe 4.12.2026",
    "tutkinnonOsat": []
  },
  {
    "slug": "parlar-ioniano",
    "nimi": "Parlar Ioniano",
    "tyyppi": "web",
    "tila": "kaynnissa",
    "kieli": "en",
    "kuvaus": "Opiskelija esittelee itse luomansa kielen: käsin kirjoitettu HTML/CSS/JS-sivusto, jossa Bootstrap on komponenttikirjastona, kielioppitaulukot ladataan JSON-datatiedostoista ja numeromuunnin rakennetaan itse ilman kirjastoa. Tuotos julkaistaan GitHub Pagesiin ilman erillisiä käännös- tai paketointityökaluja. Koko projekti englanniksi.",
    "lukuvuosi": "2026–27",
    "viikot": "vko 36–49",
    "kesto": "11 työviikkoa",
    "ryhma": "Joustava",
    "tekniikat": [
      "HTML",
      "CSS",
      "JavaScript",
      "JSON",
      "Bootstrap",
      "Git",
      "GitHub Pages"
    ],
    "sivusto": "https://mattiseise.github.io/projektikoontisivu/parlar-ioniano/",
    "repo": "https://github.com/mattiseise/projektikoontisivu",
    "kuva": "kuvat/parlar-ioniano.jpg",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "OPH-6216-2025",
    "vaatimuksia": 44,
    "luovutus": "pe 4.12.2026",
    "tutkinnonOsat": [
      {
        "nimi": "Tieto- ja viestintätekniikan perustehtävät",
        "vaatimuksia": 12
      },
      {
        "nimi": "Ohjelmointi",
        "vaatimuksia": 11
      },
      {
        "nimi": "Ohjelmistokehittäjänä toimiminen",
        "vaatimuksia": 14
      },
      {
        "nimi": "Ohjelmiston toteuttaminen ohjelmistokomponenttikirjastolla",
        "vaatimuksia": 7
      }
    ]
  },
  {
    "slug": "pelihylly",
    "nimi": "PeliHylly",
    "tyyppi": "web",
    "tila": "vapaa",
    "kieli": "",
    "kuvaus": "Oma pelikirjastopalvelu Reactilla ja Expressillä: jäsen lisää pelinsä, vaihtaa tilan yhdellä napilla ja profiilisivu kokoaa tilastot ja tilahistorian. Palvelu julkaistaan tuotantoon julkiseen osoitteeseen, jossa kuvitteellisen Pelikellari ry:n jäsenet kokeilevat sitä.",
    "lukuvuosi": "",
    "viikot": "oma aikataulu",
    "kesto": "18 työviikkoa",
    "ryhma": "",
    "tekniikat": [
      "React",
      "Vite",
      "react-router",
      "Node.js",
      "Express",
      "SQLite",
      "Git"
    ],
    "sivusto": "https://mattiseise.github.io/projektikoontisivu/pelihylly/",
    "repo": "https://github.com/mattiseise/projektikoontisivu",
    "kuva": "kuvat/pelihylly.jpg",
    "kuvaAlt": "Luonnos valmiista PeliHyllystä: jäsenen profiilisivu pelilistoineen selaimessa ja pelin tilan vaihto puhelimessa.",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "OPH-6216-2025",
    "vaatimuksia": 32,
    "luovutus": "18. työviikon perjantai",
    "tutkinnonOsat": [
      {
        "nimi": "Ohjelmointi",
        "vaatimuksia": 11
      },
      {
        "nimi": "Ohjelmistokehittäjänä toimiminen",
        "vaatimuksia": 14
      },
      {
        "nimi": "Ohjelmiston toteuttaminen ohjelmistokomponenttikirjastolla",
        "vaatimuksia": 7
      }
    ]
  },
  {
    "slug": "noppakauppa",
    "nimi": "NoppaKauppa",
    "tyyppi": "web",
    "tila": "vapaa",
    "kieli": "",
    "kuvaus": "Lautapeliliikkeen ensimmäinen verkkokauppa: tuotteet kategorioittain, sanahaku, Pinia-ostoskori, tunnukset ja tilaukset ilman maksunvälitystä — sekä henkilökunnan tuotehallinta roolisuojauksella. Vue 3 -frontti ja FastAPI+SQLite-backend julkaistaan tuotantoon, ja tietoturva-arvio tehdään omin hyökkäystestein.",
    "lukuvuosi": "",
    "viikot": "oma aikataulu",
    "kesto": "18 työviikkoa",
    "ryhma": "",
    "tekniikat": [
      "Vue 3",
      "Vite",
      "Pinia",
      "vue-router",
      "Python",
      "FastAPI",
      "SQLite",
      "Git"
    ],
    "sivusto": "https://mattiseise.github.io/projektikoontisivu/noppakauppa/",
    "repo": "https://github.com/mattiseise/projektikoontisivu",
    "kuva": "kuvat/noppakauppa.jpg",
    "kuvaAlt": "Luonnos valmiista Nopan Nurkka -verkkokaupasta: pelit ja ostoskori selaimessa, henkilökunnan tilausnäkymä puhelimessa.",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "OPH-6216-2025",
    "vaatimuksia": 32,
    "luovutus": "18. työviikon perjantai",
    "tutkinnonOsat": [
      {
        "nimi": "Ohjelmointi",
        "vaatimuksia": 11
      },
      {
        "nimi": "Ohjelmistokehittäjänä toimiminen",
        "vaatimuksia": 14
      },
      {
        "nimi": "Ohjelmiston toteuttaminen ohjelmistokomponenttikirjastolla",
        "vaatimuksia": 7
      }
    ]
  },
  {
    "slug": "tuntitutka",
    "nimi": "TuntiTutka",
    "tyyppi": "web",
    "tila": "vapaa",
    "kieli": "",
    "kuvaus": "Rakennat mainostoimistolle työaikaseurannan: työntekijät kirjaavat tunnit tehtävälajeittain ja projektipäällikkö saa aina ajantasaiset yhteenvedot kaavioina. Svelte + Express + SQLite, kaksi käyttäjäroolia ja julkaisu tuotantoon.",
    "lukuvuosi": "",
    "viikot": "oma aikataulu",
    "kesto": "18 työviikkoa",
    "ryhma": "",
    "tekniikat": [
      "Svelte",
      "Vite",
      "Node.js",
      "Express",
      "SQLite",
      "kaaviokirjasto (oma valinta)",
      "Git"
    ],
    "sivusto": "https://mattiseise.github.io/projektikoontisivu/tuntitutka/",
    "repo": "https://github.com/mattiseise/projektikoontisivu",
    "kuva": "kuvat/tuntitutka.jpg",
    "kuvaAlt": "Luonnos valmiista TuntiTutkasta: projektipäällikön viikkoyhteenvedot kaavioina selaimessa ja työntekijän tuntikirjaus puhelimessa.",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "OPH-6216-2025",
    "vaatimuksia": 32,
    "luovutus": "18. työviikon perjantai",
    "tutkinnonOsat": [
      {
        "nimi": "Ohjelmointi",
        "vaatimuksia": 11
      },
      {
        "nimi": "Ohjelmistokehittäjänä toimiminen",
        "vaatimuksia": 14
      },
      {
        "nimi": "Ohjelmiston toteuttaminen ohjelmistokomponenttikirjastolla",
        "vaatimuksia": 7
      }
    ]
  },
  {
    "slug": "valokaari",
    "nimi": "Valokaari",
    "tyyppi": "web",
    "tila": "vapaa",
    "kieli": "",
    "kuvaus": "Rakennat Lapin matkailuyritykselle sovelluksen, joka piirtää kaavioon päivän pituuden Suomen paikkakunnille vuoden jokaisena päivänä: kaamos, yötön yö ja paikkojen väliset leikkauspisteet näkyvät samassa kuvassa. PHP-rajapinta laskee datan, React-käyttöliittymä piirtää sen, ja sovellus julkaistaan julkiseen osoitteeseen.",
    "lukuvuosi": "",
    "viikot": "oma aikataulu",
    "kesto": "18 työviikkoa",
    "ryhma": "",
    "tekniikat": [
      "PHP",
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Git"
    ],
    "sivusto": "https://mattiseise.github.io/projektikoontisivu/valokaari/",
    "repo": "https://github.com/mattiseise/projektikoontisivu",
    "kuva": "kuvat/valokaari.jpg",
    "kuvaAlt": "Luonnos valmiista Valokaaresta: päivän pituus vuoden jokaisena päivänä Helsingissä, Rovaniemellä ja Utsjoella, kaamos ja yötön yö korostettuina.",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "OPH-6216-2025",
    "vaatimuksia": 32,
    "luovutus": "18. työviikon perjantai",
    "tutkinnonOsat": [
      {
        "nimi": "Ohjelmointi",
        "vaatimuksia": 11
      },
      {
        "nimi": "Ohjelmistokehittäjänä toimiminen",
        "vaatimuksia": 14
      },
      {
        "nimi": "Ohjelmiston toteuttaminen ohjelmistokomponenttikirjastolla",
        "vaatimuksia": 7
      }
    ]
  },
  {
    "slug": "vektoripaja",
    "nimi": "Vektoripaja",
    "tyyppi": "ohjelmointi",
    "tila": "kaynnissa",
    "kieli": "",
    "kuvaus": "Windowsilla toimiva työpöytäsovellus, joka tekee Inkscapella piirretystä kuvasta low-poly-mallin eli yksinkertaisen, kulmikkaan 3D-mallin: pyörähdyskappaleita, putkia ja osia, jotka liikkuvat yhdessä. Malli viedään .obj-tiedostoksi. Tekoäly kirjoittaa suuren osan koodista, mutta suunnittelu, testit ja päätökset ovat omia.",
    "lukuvuosi": "2026–27",
    "viikot": "vko 40–12",
    "kesto": "21 työviikkoa",
    "ryhma": "Joustava",
    "tekniikat": [
      "Python",
      "PySide6 (Qt)",
      "PyVista",
      "trimesh",
      "pytest",
      "PyInstaller",
      "GitHub Actions",
      "GitHub Copilot",
      "Microsoft 365 Copilot"
    ],
    "sivusto": "https://mattiseise.github.io/projektikoontisivu/vektoripaja/",
    "repo": "https://github.com/mattiseise/projektikoontisivu",
    "kuva": "kuvat/vektoripaja.jpg",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "OPH-6216-2025",
    "vaatimuksia": 31,
    "luovutus": "pe 5.3.2027",
    "tutkinnonOsat": [
      {
        "nimi": "Ohjelmointi",
        "vaatimuksia": 10
      },
      {
        "nimi": "Ohjelmistokehittäjänä toimiminen",
        "vaatimuksia": 14
      },
      {
        "nimi": "Ohjelmiston toteuttaminen ohjelmistokomponenttikirjastolla",
        "vaatimuksia": 7
      }
    ]
  },
  {
    "slug": "protopaja",
    "nimi": "ProtoPaja",
    "tyyppi": "peli",
    "tila": "vapaa",
    "kieli": "",
    "kuvaus": "Kolme pientä Unity-peliä pelimusiikin kurssille: tasohyppely, pulmapeli ja toimintapeli, joissa on alkuvalikko, selkeä kierroksen loppu ja uudelleenaloitus. Teet pelit yksin ja luovutat ne kurssille jatkotyöstöohjeen kanssa. Kurssin opiskelijat lisäävät niihin itse musiikit ja äänet.",
    "lukuvuosi": "",
    "viikot": "oma aikataulu",
    "kesto": "18 työviikkoa",
    "ryhma": "",
    "tekniikat": [
      "Unity",
      "C#",
      "Git",
      "GitHub Desktop"
    ],
    "sivusto": "https://mattiseise.github.io/projektikoontisivu/protopaja/",
    "repo": "https://github.com/mattiseise/projektikoontisivu",
    "kuva": "kuvat/protopaja.jpg",
    "kuvaAlt": "Luonnos valmiista kokonaisuudesta: tasohyppely, pulmapeli ja toimintapeli rinnakkain, niiden alla Uudelleen- ja Alkuvalikkoon-painikkeet sekä ote jatkotyöstöohjeesta, josta näkee, miten projekti avataan ja mistä scenet, skriptit ja asetukset löytyvät.",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "OPH-6216-2025",
    "vaatimuksia": 32,
    "luovutus": "18. työviikon perjantai",
    "tutkinnonOsat": [
      {
        "nimi": "Ohjelmointi",
        "vaatimuksia": 11
      },
      {
        "nimi": "Ohjelmistokehittäjänä toimiminen",
        "vaatimuksia": 14
      },
      {
        "nimi": "Ohjelmiston toteuttaminen ohjelmistokomponenttikirjastolla",
        "vaatimuksia": 7
      }
    ]
  },
  {
    "slug": "pientoimiston-it-tuki",
    "nimi": "Pientoimiston IT-tuki",
    "tyyppi": "ittuki",
    "tila": "vapaa",
    "kuvaus": "Olet viikon ajan pienen toimiston IT-tuki. Teet uudelle työntekijälle aloitusohjeen ja selvität, mille laitteille pitää tehdä jotakin. Testaat myös varayhteyden ja kokoussovelluksen ja käyt läpi, miten toimiston verkko on suojattu. Teet näytön kotona omalla tietokoneellasi ja puhelimellasi.",
    "lukuvuosi": "",
    "viikot": "",
    "kesto": "5 työpäivää",
    "ryhma": "",
    "tekniikat": [
      "Tietokone",
      "Puhelimen yhteyden jakaminen",
      "Taulukkolaskenta",
      "Kokoussovellus",
      "PDF"
    ],
    "sivusto": "https://mattiseise.github.io/projektikoontisivu/pientoimiston-it-tuki/",
    "repo": "https://github.com/mattiseise/projektikoontisivu",
    "kuva": "kuvat/pientoimiston-it-tuki.jpg",
    "kuvaAlt": "Luonnos viikon tuotoksista: aloitusohje uudelle työntekijälle, laitetaulukko, jossa laitteet on merkitty varmistetuiksi, ristiriitaisiksi tai avoimiksi, puhelimen jaettu yhteys tietokoneelle ja käsin piirretty verkon kuva. Alla viisi työpäivää, joista kolmantena tulee uusi tukipyyntö.",
    "tutkinto": "Tieto- ja viestintätekniikan perustutkinto",
    "diaarinumero": "OPH-6216-2025",
    "vaatimuksia": 12,
    "luovutus": "",
    "tutkinnonOsat": [
      {
        "nimi": "Tieto- ja viestintätekniikan perustehtävät",
        "vaatimuksia": 12
      }
    ]
  }
];
