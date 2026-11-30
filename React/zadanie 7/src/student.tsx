import { useState } from 'react';
import './App.css';
import { student_klasa } from './student_klasa';
import { DodajFormularzStudenta } from './dodaj_studenta';

function Student() {
  const tytulListy = 'Lista wszystkich studentów';

  const [studenci, setStudenci] = useState<student_klasa[]>([
    new student_klasa('Jan', 'Kowalski', 21, [5.0, 4.0, 2.0]),
    new student_klasa('Anna', 'Nowak', 20, [4.5, 5.0, 3.0]),
    new student_klasa('Piotr', 'Wiśniewski', 23, [2.0, 3.5, 4.0]),
    new student_klasa('Maria', 'Wójcik', 19, [5.0, 4.5]),
    new student_klasa('Tomasz', 'Kamiński', 22, [3.0, 2.0, 4.5]),
  ]);
  const [czyPokazacDodawanie, setCzyPokazacDodawanie] = useState<boolean>(false);
  //const [rozwinietyStudent, setRozwinietyStudent] = useState<student_klasa | null>(null);
  //const [edytowanyStudent, setEdytowanyStudent] = useState<student_klasa | null>(null);

  /* MOŻNA BYŁO UŻYĆ student_klasa ale wtedy musimy, importować klasę do formularza, zakłądam że kod ma być czysty jeżeli bym to robił,
 na serwerze to walidacja była by po stronie serwera, więc frontend nie powinnien wogóle wiedzieć co się dzieje w tle.*/
  type DaneStudenta = {
    imie: string;
    nazwisko: string;
    wiek: number;
    oceny?: number[];
  };

  function DodajStudenta(dane: DaneStudenta) {
    const nowyStudent = new student_klasa(
      dane.imie,
      dane.nazwisko,
      dane.wiek,
      dane.oceny ?? []
    );

    setStudenci((poprzedni) => [...poprzedni, nowyStudent]);
    setCzyPokazacDodawanie(false);
  }

  return (
    <div>
      <h1>{tytulListy}</h1>
      <ul>
        {studenci.map((student, index) => (
          <li key={index}>
            {student.imie} {student.nazwisko} (wiek: {student.wiek}) – 
            Oceny: {student.oceny.join(', ')}
          </li>
        ))}
      </ul>
      <button onClick={() => setCzyPokazacDodawanie(true)}>
      + Dodaj studenta
      </button>
      {czyPokazacDodawanie && (
        <DodajFormularzStudenta
          onDodaj={DodajStudenta} 
          onAnuluj={() => setCzyPokazacDodawanie(false)} 
        />
      )}
    </div>
  );
}

export default Student;
