import { useState, type FormEvent } from 'react';
import type { Ocena } from './student_klasa';

export type DaneStudenta = {
  imie: string;
  nazwisko: string;
  wiek: number;
  oceny?: Ocena[];
};

type Props = {
  onDodaj: (dane: DaneStudenta) => void;
  onAnuluj: () => void;
};

export function DodajFormularzStudenta({ onDodaj, onAnuluj }: Props) {
  const [imie, setImie] = useState('');
  const [nazwisko, setNazwisko] = useState('');
  const [wiek, setWiek] = useState('');
  const [oceny, setOceny] = useState('');
  const [blad, setBlad] = useState('');

  function zarzadzajDodawaniem(e: FormEvent) {
    e.preventDefault();
    setBlad('');


    try {
      const dozwoloneOceny: number[] = [2, 2.5, 3, 3.5, 4, 4.5, 5];
      const sparsowaneOceny: Ocena[] =
        oceny.trim() === ''
          ? []
          : oceny.split(',').map((element) => {
              const wyczyszczonyElement = element.trim();
              if (wyczyszczonyElement === '') {
                throw new Error('Pomiędzy przecinkami nie może być pustych wartości.');
              }
              const wartosc = Number(wyczyszczonyElement.replace(',', '.'));
              if (Number.isNaN(wartosc)) {
                throw new Error(`Wprowadzona wartość "${wyczyszczonyElement}" nie jest poprawną liczbą.`);
              }
              if (!dozwoloneOceny.includes(wartosc)) {
                throw new Error('Oceny muszą wynosić dokładnie: 2, 2.5, 3, 3.5, 4, 4.5 lub 5.');
              }
              return wartosc as Ocena;
            });
      
      if (!imie.trim()) throw new Error('Imię studenta nie może być puste.');
      if (!nazwisko.trim()) throw new Error('Nazwisko studenta nie może być puste.');
      const sparsowanyWiek = wiek.trim() === '' ? NaN : Number(wiek);
      if (Number.isNaN(sparsowanyWiek) || sparsowanyWiek <= 0) {
        throw new Error('Wiek musi być liczbą większą od 0.');
      }

      onDodaj({
        imie,
        nazwisko,
        wiek: sparsowanyWiek,
        oceny: sparsowaneOceny,
      });

      setImie('');
      setNazwisko('');
      setWiek('');
      setOceny('');
    } catch (err) {
      setBlad(err instanceof Error ? err.message : 'Wystąpił nieoczekiwany błąd.');
    }
  }

  return (
    <form onSubmit={zarzadzajDodawaniem}>
      <h2>Dodaj studenta</h2>

      {blad && <p style={{ color: 'red', fontWeight: 'bold' }}>{blad}</p>}

      <div>
        <label>
          Imię:
          <input value={imie} onChange={(e) => setImie(e.target.value)} />
        </label>
      </div>

      <div>
        <label>
          Nazwisko:
          <input value={nazwisko} onChange={(e) => setNazwisko(e.target.value)} />
        </label>
      </div>

      <div>
        <label>
          Wiek:
          <input type="number" value={wiek} onChange={(e) => setWiek(e.target.value)} />
        </label>
      </div>

      <div>
        <label>
          Oceny (po przecinku):
          <input
            value={oceny}
            onChange={(e) => setOceny(e.target.value)}
            placeholder="np. 5.0, 4.5, 3"
          />
        </label>
      </div>
       <div>
        <button type="submit">Dodaj</button>
        <button type="button" onClick={onAnuluj}>
          Anuluj
        </button>
      </div>
    </form>
  );
}

export default DodajFormularzStudenta;