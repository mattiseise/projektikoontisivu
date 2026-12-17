/* Pientoimiston IT-tuki: näytön aikataulu ja ajastettu uusi tukipyyntö.

   Opettaja antaa opiskelijalle aloituslinkin, jossa on näytön ensimmäinen päivä ja tarkiste:
       .../pientoimiston-it-tuki/?alku=2027-01-11&k=...
   Sivu laskee aloituspäivästä viisi työpäivää (lauantai ja sunnuntai jäävät väliin) ja
   näyttää Masan vastauksen ensimmäisenä työpäivänä klo 14.00 ja
   uuden tukipyynnön kolmantena työpäivänä klo 10.00. Linkissä voi olla myös
   poikkeava päivä uudelle tukipyynnölle (&lisa=2027-01-14): näytön päivä 3 tai 4.
   Linkki tehdään opettajan työkalulla. Jos päivämäärää muuttaa käsin, tarkiste ei enää täsmää.
   Selain muistaa aloituslinkin tiedot, joten sivun voi myöhemmin avata ilman linkkiä. */
(function () {
  "use strict";

  var TALLENNUS = "pientoimiston-it-tuki.aloitus";
  var PAIVIA = 5;
  var LISAPYYNNON_PAIVA = 3;
  var LISAPYYNNON_KELLO = 10;
  var VASTAUKSEN_KELLO = 14;
  /* Tämän toteutuksen aikataulu. Sivu käyttää sitä, kun aloituslinkkiä ei ole annettu.
     Näyttö alkoi ti 8.12.2026 ja uusi tukipyyntö aukesi to 10.12. klo 10.00. Palautus oli ensin ma 14.12.,
     ja aikaa on jatkettu ma 11.1.2027 asti ("palautus", voi jättää tyhjäksi).
     Päivän "voimassa" jälkeen sivu ei enää käytä tätä aikataulua. */
  var OLETUS = { alku: "2026-12-08", lisa: "", palautus: "2027-01-11", voimassa: "2027-01-17" };
  var AVAIN = "pientoimisto-it-tuki";
  var VIIKONPAIVAT = ["su", "ma", "ti", "ke", "to", "pe", "la"];
  var VIIKONPAIVANA = ["sunnuntaina", "maanantaina", "tiistaina", "keskiviikkona", "torstaina", "perjantaina", "lauantaina"];

  function parametri(nimi) {
    try { return new URLSearchParams(window.location.search).get(nimi); } catch (e) { return null; }
  }
  function lueTallennettu() {
    try { return JSON.parse(window.localStorage.getItem(TALLENNUS)) || null; } catch (e) { return null; }
  }
  function tallenna(tiedot) {
    try { window.localStorage.setItem(TALLENNUS, JSON.stringify(tiedot)); } catch (e) { /* sivu toimii myös ilman tallennusta */ }
  }

  function luePaiva(teksti) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(teksti || "");
    if (!m) return null;
    var d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    var sama = d.getFullYear() === Number(m[1]) && d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[3]);
    return sama ? d : null;
  }
  function onViikonloppu(d) { return d.getDay() === 0 || d.getDay() === 6; }

  /* Tarkiste sitoo linkin päivämäärät toisiinsa. Se estää päivän muuttamisen käsin, ei muuta. */
  function tarkiste(alku, lisa) {
    var teksti = alku + "|" + (lisa || "") + "|" + AVAIN;
    var h = 0x811c9dc5;
    for (var i = 0; i < teksti.length; i++) {
      h ^= teksti.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(36);
  }

  /* Näytön n:s työpäivä (1 = ensimmäinen). Viikonloput jäävät väliin. */
  function tyopaiva(alku, n) {
    var d = new Date(alku.getFullYear(), alku.getMonth(), alku.getDate());
    while (onViikonloppu(d)) d.setDate(d.getDate() + 1);
    for (var k = 1; k < n; ) {
      d.setDate(d.getDate() + 1);
      if (!onViikonloppu(d)) k++;
    }
    return d;
  }
  function pvm(d) { return d.getDate() + "." + (d.getMonth() + 1) + "."; }
  function lyhyesti(d) { return VIIKONPAIVAT[d.getDay()] + " " + pvm(d); }
  function paivana(d) { return VIIKONPAIVANA[d.getDay()] + " " + pvm(d); }
  function samaPaiva(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }
  function vastauksenHetki(alku) {
    var paiva = tyopaiva(alku, 1);
    return new Date(paiva.getFullYear(), paiva.getMonth(), paiva.getDate(), VASTAUKSEN_KELLO, 0, 0);
  }
  function lisapyynnonHetki(alku, lisa) {
    var paiva = lisa || tyopaiva(alku, LISAPYYNNON_PAIVA);
    return new Date(paiva.getFullYear(), paiva.getMonth(), paiva.getDate(), LISAPYYNNON_KELLO, 0, 0);
  }

  /* Palauttaa {alku, lisa} tai {virhe: true} tai null, jos aloitustietoja ei ole. */
  function tulkitse(alkuTeksti, lisaTeksti, k) {
    var alku = luePaiva(alkuTeksti);
    var lisa = lisaTeksti ? luePaiva(lisaTeksti) : null;
    if (!alku || (lisaTeksti && !lisa) || k !== tarkiste(alkuTeksti, lisaTeksti)) return { virhe: true };
    if (lisa && !samaPaiva(lisa, tyopaiva(alku, 3)) && !samaPaiva(lisa, tyopaiva(alku, 4))) return { virhe: true };
    return { alku: alku, lisa: lisa };
  }

  function elementti(nimi, teksti, luokka) {
    var e = document.createElement(nimi);
    if (teksti) e.textContent = teksti;
    if (luokka) e.className = luokka;
    return e;
  }
  function tyhjenna(e) { while (e.firstChild) e.removeChild(e.firstChild); }
  function otsikoitu(luokka, otsikko, teksti) {
    var p = elementti("p", null, luokka);
    p.appendChild(elementti("strong", otsikko + " "));
    p.appendChild(document.createTextNode(teksti));
    return p;
  }

  function pura(sekoitettu) {
    var raaka = window.atob(sekoitettu);
    var tavut = new Uint8Array(raaka.length);
    for (var i = 0; i < raaka.length; i++) {
      tavut[i] = raaka.charCodeAt(i) ^ AVAIN.charCodeAt(i % AVAIN.length);
    }
    return JSON.parse(new TextDecoder("utf-8").decode(tavut));
  }

  function naytaAikataulu(kohde, tila, hetki, nyt) {
    tyhjenna(kohde);
    if (!tila) {
      kohde.appendChild(elementti("p",
        "Päivämäärät tulevat tähän näkyviin, kun avaat sivun opettajan antamasta aloituslinkistä. " +
        "Jos sinulla ei ole linkkiä, pyydä se opettajalta."));
      return;
    }
    if (tila.virhe) {
      kohde.appendChild(elementti("p", "Aloituslinkki ei kelpaa. Pyydä opettajalta uusi linkki. Jos aloituslinkissä on uudelle tukipyynnölle oma päivä, sen pitää olla näytön kolmas tai neljäs työpäivä.", "aikataulu-tila"));
      return;
    }
    var alku = tila.alku;
    var kello = " klo " + LISAPYYNNON_KELLO + ".00.";
    var lista = elementti("ul", null, "aikataulu-lista");
    var tanaan = 0;
    var listassa = false;
    for (var n = 1; n <= PAIVIA; n++) {
      var d = tyopaiva(alku, n);
      var rivi = elementti("li");
      rivi.appendChild(elementti("strong", "Päivä " + n + " · " + lyhyesti(d)));
      if (n === 1) {
        rivi.appendChild(document.createTextNode(
          (nyt >= vastauksenHetki(alku) ? " Masan vastaus aukesi" : " Masan vastaus kysymyksiisi aukeaa") + " klo " + VASTAUKSEN_KELLO + ".00."));
      }
      if (samaPaiva(d, hetki)) {
        listassa = true;
        rivi.appendChild(document.createTextNode(
          (nyt >= hetki ? " Masalta tuli uusi tukipyyntö" : " Masalta tulee uusi tukipyyntö") + kello));
      }
      if (n === PAIVIA) {
        rivi.appendChild(document.createTextNode(tila.palautus
          ? " Alkuperäinen palautuspäivä. Aikaa on jatkettu."
          : " Viimeinen työpäivä. Palauta työ ja pidä näyttöpuhelu opettajan kanssa sovittuna aikana."));
      }
      if (samaPaiva(d, nyt)) {
        tanaan = n;
        rivi.className = "tanaan";
        rivi.appendChild(elementti("span", " (tänään)"));
      }
      lista.appendChild(rivi);
    }
    if (tila.palautus) {
      var jatko = elementti("li");
      jatko.appendChild(elementti("strong", "Palautus · " + lyhyesti(tila.palautus)));
      jatko.appendChild(document.createTextNode(" Palauta työ viimeistään tänä päivänä ja pidä näyttöpuhelu opettajan kanssa sovittuna aikana."));
      if (samaPaiva(tila.palautus, nyt)) {
        jatko.className = "tanaan";
        jatko.appendChild(elementti("span", " (tänään)"));
      }
      lista.appendChild(jatko);
    }
    kohde.appendChild(lista);
    var eka = tyopaiva(alku, 1);
    var vika = tyopaiva(alku, PAIVIA);
    if (tila.palautus) vika = tila.palautus;
    var loppu = new Date(vika.getFullYear(), vika.getMonth(), vika.getDate() + 1);
    var teksti = "";
    if (nyt < eka) teksti = "Näyttösi alkaa " + paivana(eka);
    else if (tanaan) teksti = "Tänään on näyttösi päivä " + tanaan + ".";
    else if (tila.palautus && nyt < loppu) teksti = "Aikaa on jatkettu. Palauta työ viimeistään " + paivana(tila.palautus);
    else if (nyt >= loppu && tila.palautus) teksti = "Palautuspäivä on mennyt. Jos työ on kesken, sovi jatkosta opettajan kanssa.";
    else if (nyt >= loppu) teksti = "Näytön viisi työpäivää ovat päättyneet. Jos työ on kesken, sovi jatkosta opettajan kanssa.";
    if (teksti) kohde.appendChild(elementti("p", teksti, "aikataulu-tila"));
    if (!samaPaiva(alku, eka)) {
      kohde.appendChild(elementti("p", "Aloituslinkin päivä " + lyhyesti(alku) + " on viikonloppuna, joten näyttösi alkaa " + paivana(eka)));
    }
    if (!listassa) {
      kohde.appendChild(elementti("p",
        (nyt >= hetki ? "Uusi tukipyyntö tuli " : "Uusi tukipyyntö tulee ") + paivana(hetki) + kello));
    }
  }

  function naytaOdotus(kohde, tila, hetki) {
    tyhjenna(kohde);
    var teksti = tila && !tila.virhe
      ? "Tämä kohta aukeaa " + paivana(hetki) + " klo " + LISAPYYNNON_KELLO + ".00. Silloin näet tässä Masan viestin ja työvaiheen ohjeet."
      : "Tämä kohta aukeaa aikataulussa mainittuna päivänä klo " + LISAPYYNNON_KELLO + ".00. Silloin näet tässä Masan viestin ja työvaiheen ohjeet.";
    kohde.appendChild(elementti("p", teksti, "odottaa"));
  }

  /* Masan vastaus vaiheen 1 kysymyksiin. Aukeaa painikkeesta, kun aika on tullut. */
  function naytaVastaus(kohde, tila, nyt) {
    if (kohde.getAttribute("data-auki") === "1") return;
    tyhjenna(kohde);
    var kello = " klo " + VASTAUKSEN_KELLO + ".00.";
    if (!tila || tila.virhe) {
      kohde.appendChild(elementti("p", "Masan vastaus aukeaa tähän näyttösi ensimmäisenä päivänä" + kello, "odottaa"));
      return;
    }
    var hetki = vastauksenHetki(tila.alku);
    if (nyt < hetki) {
      kohde.appendChild(elementti("p", "Masan vastaus aukeaa tähän " + paivana(hetki) + kello, "odottaa"));
      return;
    }
    kohde.appendChild(elementti("p", "Masa on vastannut. Kirjaa kysymyksesi työkirjaukseen ennen kuin avaat vastauksen. Jos viestikanava on jo sovittu, lähetä kysymykset ensin Masalle."));
    var nappi = elementti("button", "Näytä Masan vastaus", "latausnappi");
    nappi.type = "button";
    nappi.addEventListener("click", function () {
      var v;
      try { v = pura(window.PIT_VASTAUS); } catch (e) { v = null; }
      tyhjenna(kohde);
      kohde.setAttribute("data-auki", "1");
      if (!v) {
        kohde.appendChild(elementti("p", "Masan vastauksen lataaminen ei onnistunut. Lataa sivu uudelleen. Jos se ei auta, kerro opettajalle."));
        return;
      }
      var viesti = elementti("div", null, "viesti");
      viesti.appendChild(elementti("p", "Lähettäjä: " + v.lahettaja, "viesti-lahettaja"));
      v.viesti.forEach(function (kappale) { viesti.appendChild(elementti("p", kappale)); });
      kohde.appendChild(viesti);
    });
    var rivi = elementti("p");
    rivi.appendChild(nappi);
    kohde.appendChild(rivi);
  }

  function naytaLisapyynto(kohde) {
    var p;
    try { p = pura(window.PIT_LISAPYYNTO); } catch (e) { p = null; }
    tyhjenna(kohde);
    if (!p) {
      kohde.appendChild(elementti("p", "Uuden tukipyynnön lataaminen ei onnistunut. Lataa sivu uudelleen. Jos se ei auta, kerro opettajalle."));
      return;
    }
    var viesti = elementti("div", null, "viesti");
    viesti.appendChild(elementti("p", "Lähettäjä: " + p.lahettaja, "viesti-lahettaja"));
    p.viesti.forEach(function (kappale) { viesti.appendChild(elementti("p", kappale)); });
    kohde.appendChild(viesti);

    var lataus = elementti("p");
    var linkki = elementti("a", p.csvTeksti, "latausnappi");
    linkki.href = URL.createObjectURL(new Blob(["﻿" + p.csv], { type: "text/csv;charset=utf-8" }));
    linkki.download = p.csvNimi;
    lataus.appendChild(linkki);
    kohde.appendChild(lataus);

    // Perusohje ensin: mitä tehdään, mitä tallennetaan ja milloin työ on valmis.
    var lyhyesti = elementti("div", null, "lyhyesti");
    if (p.lyhyesti) lyhyesti.appendChild(otsikoitu(null, "Lyhyesti:", p.lyhyesti));
    lyhyesti.appendChild(otsikoitu("tallenna", "Tallenna:", p.tallenna));
    lyhyesti.appendChild(otsikoitu("valmis", "Valmis, kun:", p.valmis));
    kohde.appendChild(lyhyesti);

    kohde.appendChild(otsikoitu("miksi", "Miksi:", p.miksi));
    kohde.appendChild(elementti("p", "Tee näin:", "tee-nain"));
    var osat = elementti("ol");
    p.osat.forEach(function (osa) { osat.appendChild(elementti("li", osa)); });
    kohde.appendChild(osat);
    kohde.appendChild(elementti("p", "Lopuksi tarkista vaiheen alun laatikosta, että olet tehnyt kaiken, mitä kohdassa ”Valmis, kun” lukee.", "lopuksi"));
    if (p.vihje) {
      var vihje = elementti("details");
      vihje.appendChild(elementti("summary", p.vihje.otsikko));
      p.vihje.kappaleet.forEach(function (kappale) { vihje.appendChild(elementti("p", kappale)); });
      kohde.appendChild(vihje);
    }
  }

  function kaynnista() {
    var aikataulu = document.getElementById("aikataulu");
    var lisapyynto = document.getElementById("lisapyynto-sisalto");
    var vastaus = document.getElementById("masan-vastaus");
    if (!aikataulu || !lisapyynto) return;

    var tila = null;
    var alkuTeksti = parametri("alku");
    if (alkuTeksti !== null) {
      var lisaTeksti = parametri("lisa") || "";
      var k = parametri("k") || "";
      tila = tulkitse(alkuTeksti, lisaTeksti, k);
      if (!tila.virhe) tallenna({ alku: alkuTeksti, lisa: lisaTeksti, k: k });
    } else {
      var t = lueTallennettu();
      if (t) tila = tulkitse(t.alku, t.lisa || "", t.k || "");
      var voimassa = luePaiva(OLETUS.voimassa);
      if ((!tila || tila.virhe) && voimassa && new Date() < new Date(voimassa.getFullYear(), voimassa.getMonth(), voimassa.getDate() + 1)) {
        tila = { alku: luePaiva(OLETUS.alku), lisa: OLETUS.lisa ? luePaiva(OLETUS.lisa) : null,
          palautus: OLETUS.palautus ? luePaiva(OLETUS.palautus) : null };
      }
    }
    var kelpaa = tila && !tila.virhe;
    var nakyvissa = false;
    var ajastin = null;

    function paivita() {
      var nyt = new Date();
      var hetki = kelpaa ? lisapyynnonHetki(tila.alku, tila.lisa) : null;
      naytaAikataulu(aikataulu, tila, hetki, nyt);
      if (vastaus) naytaVastaus(vastaus, tila, nyt);
      if (!nakyvissa) {
        if (hetki && nyt >= hetki) {
          nakyvissa = true;
          naytaLisapyynto(lisapyynto);
        } else {
          naytaOdotus(lisapyynto, tila, hetki);
        }
      }
      /* Päivitä näkymä uudelleen, kun seuraava ajastettu hetki tulee. */
      var seuraavat = kelpaa ? [vastauksenHetki(tila.alku), hetki].filter(function (h) { return h > nyt; }) : [];
      window.clearTimeout(ajastin);
      if (seuraavat.length) {
        var lahin = Math.min.apply(null, seuraavat.map(function (h) { return h - nyt; }));
        ajastin = window.setTimeout(paivita, Math.min(lahin + 1000, 6 * 60 * 60 * 1000));
      }
    }
    paivita();
    document.addEventListener("visibilitychange", function () { if (!document.hidden) paivita(); });
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { luePaiva: luePaiva, tyopaiva: tyopaiva, lisapyynnonHetki: lisapyynnonHetki, pura: pura,
      paivana: paivana, lyhyesti: lyhyesti, tarkiste: tarkiste, tulkitse: tulkitse, vastauksenHetki: vastauksenHetki };
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", kaynnista);
  } else {
    kaynnista();
  }
})();
