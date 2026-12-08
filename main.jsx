import { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './styles.css';
import Header from './components/Header';
import Card from './components/Card';
import ButtonMsg from './components/ButtonMsg';

const hasla = [
  ['Solaire z Astory', 'Rycerz-wojownik słońca. Znany z okrzyku "Praise the Sun!".'],
  ['Artorias', 'Jeden z czterech rycerzy Gwyna. Walczył z Otchłanią.'],
  ['Ornstein i Smough', 'Dwaj strażnicy Anor Londo. Pierwszy poważny test umiejętności.'],
  ['Gwyn', 'Pan Popiołu, który poświęcił się, żeby podtrzymać Pierwszy Płomień.'],
  ['Firelink Shrine', 'Główne miejsce odpoczynku w Lordran. Stąd idziesz w każdą stronę.'],
  ['Ognisko', 'Miejsce zapisu gry i odpoczynku. Po odpoczynku wrogowie wracają.'],
  ['Flaszka Estusa', 'Podstawowy sposób leczenia. Ma ograniczoną liczbę użyć.'],
  ['Seath Bezłuski', 'Smok bez łusek, który chciał być nieśmiertelny.'],
  ['Siegmeyer z Catarina', 'Rycerz w cebulowej zbroi. Jeden z ulubionych NPC-ów graczy.'],
  ['Sif', 'Wielki Szary Wilk, który pilnuje grobu Artoriasa.'],
  ['Anor Londo', 'Złote miasto bogów, znane z pięknej architektury i łuczników.'],
  ["Demon's Souls", 'Gra z 2009 roku, duchowy poprzednik Dark Souls.']
];

const ciekawostki = [
  'Praise the Sun!',
  'Dark Souls wyreżyserował Hidetaka Miyazaki.',
  'Dusze w grze są jednocześnie walutą i punktami doświadczenia.',
  'Fabułę poznajesz głównie z opisów przedmiotów.',
  'Każda śmierć uczy czegoś nowego o bossie.',
  'Nie poddawaj się, nawet jak umrzesz dziesiąty raz.'
];

const losCiekawostka = ciekawostki[Math.floor(Math.random() * ciekawostki.length)];

function losujKolor() {
  const h = Math.floor(Math.random() * 360);
  return `hsl(${h}, 25%, 12%)`;
}

function App() {
  const [tlo, setTlo] = useState(() => losujKolor());
  const [szukane, setSzukane] = useState('');

  const wyniki = hasla.filter((item) =>
    item[0].toLowerCase().includes(szukane.toLowerCase())
  );

  return (
    <div className="strona" style={{ backgroundColor: tlo }}>
      <div className="lewy">
        <Header tytul="Wiki Dark Souls" podtytul="Postacie, miejsca i ciekawostki z Lordran" />
        <button className="przycisk" onClick={() => setTlo(losujKolor())}>
          Zmień kolor tła
        </button>
        <ButtonMsg />
        <p className="ciekawostka">Ciekawostka dnia: {losCiekawostka}</p>
      </div>

      <div className="prawy">
        <input
          type="text"
          className="szukaj"
          placeholder="Szukaj hasła..."
          value={szukane}
          onChange={(e) => setSzukane(e.target.value)}
        />

        <div className="lista">
          {wyniki.map((el) => (
            <Card key={el[0]} tytul={el[0]} opis={el[1]} />
          ))}
        </div>

        {wyniki.length === 0 && <p>Nic nie znaleziono.</p>}
      </div>
    </div>
  )
};

ReactDOM.createRoot(document.getElementById('root')).render(<App />);