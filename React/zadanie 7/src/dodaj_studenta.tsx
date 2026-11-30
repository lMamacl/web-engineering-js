import { useState, FormEvent } from 'react';

type DaneStudenta = {
    imie: string;
    nazwisko: string;
    wiek: number;
    oceny?: number[];
    };

type Props = {
    onDodaj: (dane: DaneStudenta) => void;
    onAnuluj: () => void;
    };   

function DodajFormularzStudenta() {

    const [imie, setImie] = useState('');
    const [nazwisko, setNazwisko]=useState('');
    const [wiek, setWiek]=useState('')
    const [oceny, setOceny]=useState('')

    function zarządzajDodawaniem(e: FormEvent) {
    e.preventDefault();
    }
  return(
  <div>

  </div>
  )
}

export default DodajFormularzStudenta;
