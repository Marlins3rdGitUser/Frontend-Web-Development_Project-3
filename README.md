Project README.md template from: https://github.com/juhkast/laurea-web-development-1/blob/main/Github%20ohjeita/readme-template.md

This is the Project-1 Redone. I ran out of ideas AND time.

# GIB (Game Item Budget) Manager (Päivitetty versio)

**Tekijä: Oskari Elomaa** 

## Projektisuunnitelma

### Projektin idea

Projektin idea on luoda lista tavaroista budjitointia varten ja suositella turhempien tavaroiden poistamista mainitusta listasta jos on yli budjetin.

Tämä on suuniteltu videopeli pelaajille, jotka huluavata helpomman ajan hallita heidän virtuaalista budjettia.

### Suunnitellut toiminnot

- Käyttäjä voi lisätä asioita listaan ja antaa niille kaksi arvoa: Hinta ja tärkeys.
- Käyttäjä voi muokata tavaroita listassa, eli vaihtaa niiden hintaa ja tärkeyttä.
- Käyttäjä voi poistaa asioita listasta.
- Käyttäjä voi kirjoitaa budjetin.
- Nappi, mikä näyttää toisen listan.
- Jos sivusto löyttää ainakin yhden asian listasta ja budjetin, se kirjoittaa:
  - Kaikkien asioiden yhteinen hinta listasta.
  - Jäljellä oleva raha/hinta laskusta.
- Sivusto automaatisesti tallentaa listan ja lataa sen kun sivu aukeaa uudelleen.
- Käyttäjä voi myös tallentaa listan kolmeen eri lista tiedostoon ja ladata ne myöhemmin.

### Rautalankamalli / luonnos

![Vanhentunut Rautalankamalli](Img4README/WireFrameOfProjektIdea.jpg)

Vanha piiretty rautalankamalli

## Verkkolinkit

### Nykyinen versio
- **Julkaistu Sovellus (Päivitetty):** [Github Page linkki](https://marlins3rdgituser.github.io/Frontend-Web-Development_Project-3/)
- **GitHub-repositorio (Päivitetty:)** [Sinä olet jo siinä. (x2)](https://github.com/Marlins3rdGitUser/Frontend-Web-Development_Project-3)
- **Projektin videoesittely (Päivitetty)** [Laurea Media (Unlisted)](https://video.laurea.fi/media/t/0_zipa174t)
  
## Tietoja sovelluksesta

**GIB (Game Item Budget) Manager** on verkkosovellus, minkä tarkoitus on antaa käyttäjän luoda helpo lista videopeli tavaroiden hinnoista ja tärkeydestä, sekä omasta videopeli budjettista.

Sitten verkosovellus käyttää näitä arvoja tulostaakseen jäljellä oleva videopeli budjetti ja toisen listan mitä jättäisi pois listasta käyttäen tavaroiden tärkeyttä ja hintaa muokatavalla rationilla.

## Teknologiat

- HTML – Sivun rakenne
- CSS (Bootstrap) – Ulkoasu ja asettelu
- JavaScript (JSquery) – Toiminnallisuus ja DOM-skriptaus
- LocalStorage - Tallentaakseen & Lataakseen Listoja

## Sovelluksen käyttö

Verkkosovelluksen pääkäyttö:

1. Avaa julkaistu verkosovellus yllä olevasta linkistä.
2. Lisää tavaran nimi, hinta ja tärkeys (paino) annetuille kentille ja paina "Add"
2-1. Tee tämä niin monta kertaa kun haluat, kunnes riittää.
3. Lisää budjetti "Budget" alueelle.
4. Jos teit ylemmät oikein, niin "Total Cost" ja "Remaining" alueilla tulisi olla laskujen tulokset.

Voit myös tallentaa listan kolmeen eri tallennus alueeseen. Sivusto myös automaattisesti tallentaa muutoksia.

Nämä muutokset näkyvät kun lataat sivun uudelleen.

## Sovelluksen käynnistäminen paikallisesti

1. Kloonaa tai lataa tämä repositorio omalle koneellesi.
2. Avaa projektikansio.
3. Avaa `index.html` selaimessa.

## Kuvakaappaukset

![Kuvakaapaus1](Img4README/Image1.png)
![Kuvakaapaus2](Img4README/Image2.png)

## Tunnetut virheet / puutteet

**Ei tunnettuja virheitä.**

Sivustosta puutuu tyylitys.

Sivustosta puuttuu toisen sivun toiminto täysin.

## Oma arvio ja oppimisen reflektointi

- Missä onnistuin?
  - Toimintojen luomisessa. (Osittain.)

- Mikä oli haastavaa?
  - jQuery ymmärtäminen.

- Mitä parantaisin, jos aikaa olisi enemmän?
  - Tehdä toisen sivun ja TEHDÄ TYYLIT TÄYSIN.

- Mitä opin HTML:stä, CSS:stä, JavaScriptistä ja DOM-skriptauksesta?
  - Miten käyttä jQueryä.

- Mikä jäi epäselväksi tai mistä haluaisin oppia lisää?
  - jQueryn käyttöä ja Bootstrapin käyttöä.

- Oma arvio projektista: **06/10 pistettä**
  - Toiminto jäi tekemättä
  - Ei ollut mitään uutta
  - Tyylitys OLI TÄYSIN TEKEMÄTTÄ.

## Lähteet ja kiitokset

- [Bootstrap 5.3 (Documentation Page)](https://getbootstrap.com/docs/5.3/getting-started/introduction/)
- [JSquery (Documentation Page)](https://api.jquery.com/)
- [Kursin workshop materiaali](https://github.com/juhkast/laurea-web-development-1/tree/main)
- [Omat aikasemmat kursi workshop vastaukset](https://github.com/Marlins3rdGitUser/Frontend-Web-Development)
- Visual Studio Code'n auto-complete (En tiedä mikä se on, mutta se autaa nopeuttamaan kirjoittamista.)

## Lisenssi

Ei ole aktiivista lisenssiä.
