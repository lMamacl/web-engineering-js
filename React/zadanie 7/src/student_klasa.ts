export const DOZWOLONE_OCENY = [2, 2.5, 3, 3.5, 4, 4.5, 5] as const;
export type Ocena = (typeof DOZWOLONE_OCENY)[number];

export function czyPoprawnaOcena(wartosc: number): wartosc is Ocena {
  return DOZWOLONE_OCENY.includes(wartosc as Ocena);
}

export function parsujOcene(tekst: string): Ocena {
  const wyczyszczony = tekst.trim().replace(',', '.');
  const wartosc = Number(wyczyszczony);
  if (!wyczyszczony || !czyPoprawnaOcena(wartosc)) {
    throw new Error(`Ocena musi wynosić: ${DOZWOLONE_OCENY.join(', ')}.`);
  }
  return wartosc;
}

export function parsujWiek(tekst: string): number {
  const wyczyszczony = tekst.trim();
  if (!wyczyszczony) {
    throw new Error('Wiek nie może być pusty.');
  }
  return Number(wyczyszczony);
}

export class StudentKlasa {
  private static _licznikId = 1;
  private readonly _id: number;
  private readonly _imie: string;
  private readonly _nazwisko: string;
  private readonly _wiek: number;
   private readonly _oceny: readonly Ocena[];

  protected constructor(
    id: number,
    imie: string,
    nazwisko: string,
    wiek: number,
    oceny: Ocena[] = []
  ) {
    const wyczyszczoneImie = imie.trim();
    const wyczyszczoneNazwisko = nazwisko.trim();

    if (!wyczyszczoneImie) {
      throw new Error('Imię nie może być puste.');
    }
    if (!wyczyszczoneNazwisko) {
      throw new Error('Nazwisko nie może być puste.');
    }
    if (!Number.isInteger(wiek) || wiek <= 0) {
      throw new Error('Wiek musi być liczbą większą od 0.');
    }
    if (oceny.some((o) => !DOZWOLONE_OCENY.includes(o))) {
      throw new Error('Oceny muszą wynosić: 2, 2.5, 3, 3.5, 4, 4.5 lub 5.');
    }
    this._id = id;
    this._imie = wyczyszczoneImie;
    this._nazwisko = wyczyszczoneNazwisko;
    this._wiek = wiek;
    this._oceny = Object.freeze([...oceny]);
      
    }


  get id(): number { return this._id; }
  get imie(): string { return this._imie; }
  get nazwisko(): string { return this._nazwisko; }
  get wiek(): number { return this._wiek; }
  get oceny(): Ocena[] { return [...this._oceny]; } 

  public static odtworz(
    id: number,
    imie: string,
    nazwisko: string,
    wiek: number,
    oceny: Ocena[] = []
  ): StudentKlasa {
    const student = new StudentKlasa(id, imie, nazwisko, wiek, oceny);
    if (id >= StudentKlasa._licznikId) {
      StudentKlasa._licznikId = id + 1;
    }
    return student;
  }

  public static stworzNowegoStudenta(
    imie: string,
    nazwisko: string,
    wiek: number,
    oceny: Ocena[] = []
  ): StudentKlasa {
    const student = new StudentKlasa(
      StudentKlasa._licznikId,
      imie,
      nazwisko,
      wiek,
      oceny
    );
    StudentKlasa._licznikId += 1;
    return student;
  }

  zaktualizuj(zmiany: Partial<{ imie: string; nazwisko: string; wiek: number; oceny: Ocena[] }>): StudentKlasa {
    return new StudentKlasa(
      this._id,
      zmiany.imie ?? this._imie,
      zmiany.nazwisko ?? this._nazwisko,
      zmiany.wiek ?? this._wiek,
      zmiany.oceny ?? [...this._oceny]
    );
  }
}