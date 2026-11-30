1. Należy wygenerować początkową strukturę projektu i uruchomić kod w przeglądarce.
2. W wygenerowanym komponencie zmień jego selektor na `<students>`.
3. Dodaj zmienną `tytul_listy` i umieść ją jako pole w klasie komponentu. Przypisz jej wartość `"Lista wszystkich studentów"` i wyświetl w szablonie komponentu.
4. Dodaj klasę `Student` i umieść w niej następujące pola: `imię`, `nazwisko`, `wiek`, `oceny`. Przypisz im odpowiednie typy pól i dodaj niezbędne metody, w tym konstruktor, oraz właściwości (metody dostępowe).
5. W wygenerowanym wcześniej komponencie stwórz pole w klasie odpowiadające kolekcji obiektów klasy `Student` i zainicjalizuj ją 5 wartościami.
6. Wyświetl listę w szablonie komponentu. Oceny negatywne (`2.0`) wyróżnić na czerwono. Wiek oraz oceny powinny być wyświetlone po kliknięciu w dany element.
7. Wygeneruj komponent `AddStudent`, umieść w nim pola powiązane z dodawaniem danych nowego studenta. Zakładamy, że przy dodawaniu nowego studenta nie podajemy ocen. Wyrenderuj komponent w istniejącym komponencie po wciśnięciu przycisku `'Dodaj studenta'`.
8. Wygeneruj komponent `EditStudent`. Zadbaj o to, aby pola w szablonie były wypełnione aktualnymi wartościami obiektu. Podepnij go do istniejącego komponentu.
9. W szablonie komponentu `EditStudent` dodaj przycisk `'Dodaj ocenę'` i pole wejściowe do dodawania nowej oceny dla studenta.
