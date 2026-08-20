Plan implementacije — Aplikacija za organizaciju ideja
Stack: Next.js (React + TypeScript) · Supabase (PostgreSQL + Auth + Storage) · Tailwind CSS · shadcn/ui · Recharts · Vercel

Faza 0 — Postavka (temelj)
0.1 Kreiranje Next.js projekta
Opis — Postavljamo prazan, ali ispravno konfigurisan projekat sa kog krećemo dalje. Ovo je "prazna kuća" u koju kasnije unosimo nameštaj.

Zadaci

Instalirati Node.js (LTS verzija)
Pokrenuti npx create-next-app@latest sa opcijama: TypeScript = da, Tailwind CSS = da, App Router = da
Postaviti Git repozitorijum (lokalno + GitHub, privatan repo)
Osnovna struktura foldera: app/, components/, lib/
Rezultat — Projekat se pokreće lokalno (npm run dev), otvara se prazna Next.js početna stranica na localhost:3000, kod je na GitHub-u.

Napomena — Uvek biraj App Router, ne stari "Pages Router" — sva savremena dokumentacija i primeri (uključujući ovaj plan) prate App Router.

0.2 Podešavanje Supabase projekta
Opis — Pravimo hostovanu bazu podataka koja će čuvati sve tvoje ideje, bez potrebe da bilo šta instaliraš lokalno.

Zadaci

Napraviti nalog na supabase.com i novi projekat
Sačuvati Project URL i anon public key
Dodati ih u .env.local fajl (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY)
Instalirati @supabase/supabase-js i @supabase/ssr
Napraviti lib/supabase/client.ts i lib/supabase/server.ts (klijenti za browser i server)
Rezultat — Next.js aplikacija se uspešno povezuje na Supabase (test-konekcija radi bez greške).

Napomena — Fajl .env.local NIKAD ne sme da ide na GitHub (mora biti u .gitignore, Next.js ga po difoltu izuzima) — tu su tvoji ključevi za bazu.

0.3 Dizajn baze podataka
Opis — Definišemo tačno koje kolone/podatke čuvamo za svaku ideju, pre nego što počnemo da pravimo ekrane. Ovo je "nacrt" na koji se sve dalje oslanja.

Zadaci

Napraviti tabelu ideas u Supabase SQL editoru sa kolonama:
id (uuid, primarni ključ)
user_id (uuid, referenca na korisnika)
title (tekst)
description (tekst — kratak opis ideje)
status (tekst: nova, u_razradi, u_radu, odustao, gotovo)
pros (tekst — prednosti)
cons (tekst — mane)
feasibility_notes (tekst — da li može da se implementira u stvarnost)
steps_taken (tekst — koji su koraci preduzeti)
created_at, updated_at (datum)
Uključiti Row Level Security (RLS) i napisati pravilo: korisnik vidi/menja samo svoje redove (user_id = auth.uid())
Rezultat — Tabela postoji u Supabase-u, RLS je uključen i testiran (ručno dodat red se vidi samo ulogovanom vlasniku).

Napomena — Najčešća početnička greška: napraviti tabelu i zaboraviti RLS. Bez njega, teoretski svako sa tvojim anon ključem može da čita/menja sve podatke svih korisnika. Uvek uključi RLS odmah po kreiranju tabele.

0.4 Autentifikacija (login/registracija)
Opis — Dodajemo sistem prijave da bi samo ti mogao da pristupiš svojim idejama, čak i kad je aplikacija na internetu.

Zadaci

Uključiti Email+Password auth u Supabase podešavanjima
Napraviti stranice: app/login/page.tsx, app/register/page.tsx
Napraviti middleware.ts koji preusmerava neulogovane korisnike sa zaštićenih stranica na /login
Dugme za odjavu (logout)
Rezultat — Možeš da se registruješ, uloguješ, odjaviš, i da nepoznata osoba bez naloga ne može da vidi tvoje stranice sa idejama.

Napomena — Supabase po difoltu traži potvrdu email adrese pre prvog logina — za ličnu app to možeš isključiti u podešavanjima (Auth → Providers → Email → "Confirm email" isključi) da ne moraš da proveravaš mejl svaki put u razvoju.

0.5 Osnovni izgled i navigacija
Opis — Pravimo zajednički okvir (header/sidebar) koji se ponavlja na svakoj stranici, i uvodimo gotove UI komponente.

Zadaci

Instalirati i podesiti shadcn/ui (npx shadcn@latest init)
Napraviti app/layout.tsx sa osnovnim headerom (naziv app, dugme za odjavu)
Definisati boje i fontove (videti sekciju "Dizajn sistem" niže) u tailwind.config.ts
Rezultat — Svaka stranica ima isti header, konzistentan izgled, dugmad i forme izgledaju kao gotov proizvod, ne kao "goli HTML".

0.6 Deploy skeleta na Vercel
Opis — Postavljamo praznu aplikaciju na internet što ranije moguće, da bismo bili sigurni da ceo lanac (kod → build → hosting) radi pre nego što dodamo prave funkcije.

Zadaci

Povezati GitHub repo sa Vercel nalogom
Dodati environment varijable (iz .env.local) u Vercel podešavanja
Pokrenuti prvi deploy
Rezultat — Aplikacija je dostupna na javnom *.vercel.app linku i login stranica radi identično kao lokalno.

Napomena — Ako zaboraviš da dodaš environment varijable na Vercelu (ne samo lokalno), deploy će izgledati da radi ali baza neće raditi — proveri to odmah nakon prvog deploya.

Faza 1 — MVP (srž aplikacije)
1.1 Kreiranje nove ideje
Opis — Prva prava funkcija: mogućnost da zapišeš novu ideju u bazu.

Zadaci

Stranica app/ideas/new/page.tsx sa formom (naslov, kratak opis)
Server Action createIdea u lib/actions/ideas.ts koji upisuje red u tabelu ideas
Nakon uspešnog snimanja — preusmeravanje na listu ideja
Rezultat — Popuniš formu, klikneš "Sačuvaj", nova ideja se pojavljuje u bazi.

1.2 Prikaz liste svih ideja
Opis — Centralna stranica ("kontrolna tabla") gde vidiš sve svoje ideje/projekte odjednom, jasno razdvojene jedne od drugih.

Zadaci

Stranica app/dashboard/page.tsx — učitava sve ideje ulogovanog korisnika
Prikaz u vidu kartica (shadcn Card), svaka kartica = jedna ideja, sa naslovom, kratkim opisom i statusom
Vizuelna razdvojenost kartica (razmak, senka, granica) da se jasno vidi gde jedna ideja prestaje a druga počinje
Rezultat — Sve ideje su vidljive na jednom mestu, svaka je vizuelno jasno odvojena, klik na karticu vodi na detalje.

1.3 Detaljna stranica ideje
Opis — Ovde se dešava "totalna analiza" — kompletan prikaz svih informacija o jednoj ideji.

Zadaci

Stranica app/ideas/[id]/page.tsx
Prikaz svih polja: opis, status, prednosti, mane, beleške o izvodljivosti, preduzeti koraci
Jasno vizuelno razdvojene sekcije (npr. odvojene kartice: "Prednosti", "Mane", "Izvodljivost", "Koraci")
Rezultat — Otvaraš jednu ideju i vidiš kompletnu sliku o njoj na jednom mestu, organizovano po sekcijama.

1.4 Izmena i brisanje ideje
Opis — Ideje se razvijaju — moraš moći da dopunjavaš analizu i da obrišeš ideje koje više nisu relevantne.

Zadaci

Stranica app/ideas/[id]/edit/page.tsx — ista forma kao za kreiranje, ali predpopunjena
Server Action updateIdea
Server Action deleteIdea + modal za potvrdu brisanja ("Da li si siguran?")
Rezultat — Možeš da izmeniš bilo koje polje postojeće ideje i da je trajno obrišeš uz potvrdu.

Napomena — Uvek traži potvrdu pre brisanja (Dialog komponenta iz shadcn/ui) — slučajan klik na "Obriši" ne sme da izbriše mesece rada bez upozorenja.

1.5 Sistem statusa
Opis — Statusi ti daju brz uvid na čemu trenutno radiš, bez čitanja celog teksta.

Zadaci

Dropdown/select za status na formi (izmena i kreiranje): Nova, U razradi, U radu, Odustao, Gotovo
Vizuelna oznaka statusa (bedž u boji) na kartici u listi i na detaljnoj stranici
Mogućnost brze promene statusa direktno sa liste (bez ulaska u izmenu)
Rezultat — Svaka ideja ima boju/status koji se odmah vidi na listi, i menja se u dva klika.

1.6 Strukturirana analiza ideje
Opis — Ovo je srž tvog zahteva: da svaka ideja ima jasno definisana pitanja na koja odgovaraš (da li je izvodljiva, koje su prednosti/mane), umesto slobodnog teksta u svesci.

Zadaci

Proširiti formu za kreiranje/izmenu na odvojena polja sa jasnim labelama:
"Zašto je ova ideja dobra?"
"Koje su prednosti?"
"Koje su mane/rizici?"
"Da li ova ideja realno može da se implementira? Zašto/zašto ne?"
"Koje si korake do sad preduzeo?"
Textarea komponente sa dovoljno prostora za svako polje
Rezultat — Forma te vodi kroz konkretna pitanja umesto praznog papira — ista struktura za svaku ideju, lako se porede.

1.7 Pretraga i filtriranje ideja
Opis — Kad imaš desetine ideja, moraš brzo da nađeš onu koja ti treba.

Zadaci

Polje za pretragu po naslovu na app/dashboard/page.tsx
Filter dugmad po statusu (Sve / Nova / U radu / Gotovo...)
Rezultat — Ukucaš deo naziva ili klikneš status i lista se odmah suzi na relevantne ideje.

Faza 2 — Proširenja i poliranje
2.1 Statistika i grafikoni
Opis — Brz vizuelni pregled: koliko ideja imaš, u kom su statusu, koliko si ih realizovao.

Zadaci

Instalirati Recharts
Stranica app/stats/page.tsx sa grafikonom (pie/bar chart) — broj ideja po statusu
Rezultat — Jedan pogled ti pokazuje raspodelu svih ideja po statusu.

2.2 Tagovi/kategorije
Opis — Grupisanje ideja po temama (npr. "biznis", "aplikacija", "lično") radi lakšeg snalaženja kad ih bude puno.

Zadaci

Nova tabela tags + vezna tabela idea_tags u Supabase
Dodavanje tagova na formi ideje
Filter po tagu na dashboard-u
Rezultat — Svaka ideja može imati jedan ili više tagova, i možeš filtrirati po njima.

2.3 Prilaganje fajlova/slika
Opis — Mogućnost da uz ideju okačiš skicu, screenshot ili referentni fajl.

Zadaci

Podesiti Supabase Storage bucket (idea-attachments)
Dugme za upload fajla na detaljnoj stranici ideje
Prikaz priloženih fajlova sa linkom za preuzimanje
Rezultat — Uz svaku ideju možeš da priložiš i vidiš fajlove.

Napomena — Storage bucket takođe mora imati pravilo pristupa (policy) da samo vlasnik fajla može da ga vidi/briše — isti princip kao RLS iz koraka 0.3.

2.4 Sortiranje i napredni filteri
Opis — Sitna, ali korisna poboljšanja za brže snalaženje kroz veći broj ideja.

Zadaci

Sortiranje liste po datumu kreiranja / poslednje izmene / nazivu
Kombinovanje filtera (status + tag + pretraga istovremeno)
Rezultat — Lista se sortira i filtrira po više kriterijuma odjednom.

2.5 Responsive doterivanje
Opis — Iako je app samo za browser, dobro je da lepo izgleda i na užem prozoru/tabletu.

Zadaci

Provera i doterivanje izgleda na širinama 768px i 1024px
Prilagođavanje kartica u grid koji se lomi u jednu kolonu na uskom ekranu
Rezultat — Aplikacija se ne "razbija" kad se prozor suzi.

2.6 Export ideje
Opis — Mogućnost da izvezeš jednu ideju (celu analizu) kao tekst/PDF, npr. da je pošalješ nekome ili sačuvaš van app-a.

Zadaci

Dugme "Izvezi" na detaljnoj stranici
Generisanje jednostavnog PDF-a ili .txt fajla sa svim poljima ideje
Rezultat — Klik na dugme skida fajl sa kompletnim sadržajem ideje.

2.7 Sitnice za produkciju
Opis — Poslednji sloj poliranja koji čini aplikaciju prijatnom za svakodnevno korišćenje.

Zadaci

Loading indikatori dok se podaci učitavaju
Prazna stanja ("Još nemaš nijednu ideju — dodaj prvu!")
Jasne poruke o grešci ako nešto ne uspe (npr. gubitak konekcije)
Rezultat — Aplikacija se ne "zaledi" niti izgleda prazno/pokvareno u ivičnim situacijama.

Definicija gotovog po fazama
Faza	Definicija gotovog
Faza 0	Prazna aplikacija je na internetu, možeš da se registruješ i uloguješ, baza je spremna i bezbedna (RLS).
Faza 1	Možeš da dodaš, vidiš, izmeniš, obrišeš i pretražiš ideje sa punom strukturiranom analizom i statusom — svakodnevno upotrebljivo.
Faza 2	Aplikacija ima statistiku, tagove, priloge, i doteran je za dugoročno, udobno korišćenje.
Mapa stranica i ruta
Ruta	Opis	Zaštićena?
/login	Prijava	Ne
/register	Registracija	Ne
/dashboard	Lista svih ideja, pretraga, filteri	Da
/ideas/new	Forma za novu ideju	Da
/ideas/[id]	Detaljna analiza jedne ideje	Da
/ideas/[id]/edit	Izmena ideje	Da
/stats	Grafikoni i statistika (Faza 2)	Da
Server Actions (zamenjuju klasične API rute):

Akcija	Fajl	Šta radi
createIdea	lib/actions/ideas.ts	Upisuje novu ideju u bazu
updateIdea	lib/actions/ideas.ts	Ažurira postojeću ideju
deleteIdea	lib/actions/ideas.ts	Briše ideju
updateIdeaStatus	lib/actions/ideas.ts	Brza promena statusa sa liste
Dizajn sistem
Boje

Primarna: #4F46E5 (indigo-600) — dugmad, linkovi, akcenti
Pozadina: #F8FAFC (slate-50) svetla tema
Tekst: #0F172A (slate-900) glavni, #64748B (slate-500) sekundarni
Statusi:
Nova — sivo #94A3B8
U razradi — žuto #EAB308
U radu — plavo #3B82F6
Gotovo — zeleno #22C55E
Odustao — crveno #EF4444
Tipografija

Font: Inter (podrazumevani u Next.js/Tailwind, ne treba dodatno podešavanje)
Naslovi: font-semibold, veličine text-2xl (stranica) / text-lg (kartica)
Telo teksta: text-sm / text-base, text-slate-600 za sekundarni tekst
Senke i granice

Kartice: rounded-xl border border-slate-200 shadow-sm
Hover na kartici: blago podizanje hover:shadow-md transition-shadow
Animacije

Samo suptilne tranzicije (transition-colors, transition-shadow) na hover/klik — bez agresivnih animacija, app je alat za razmišljanje, ne za zabavu.
Česte greške i rešenja
Problem	Rešenje
Zaboravljen RLS na tabeli — svako vidi svačije podatke	Uvek uključi RLS odmah nakon kreiranja tabele (korak 0.3) i testiraj sa dva različita naloga
.env.local slučajno commit-ovan na GitHub	Proveri da je u .gitignore; ako je već push-ovan, promeni ključeve u Supabase-u odmah
Radi lokalno, ne radi na Vercelu	Environment varijable nisu dodate na Vercel — dodaj ih ručno u Project Settings
Server Action ne vraća sveže podatke posle izmene	Pozovi revalidatePath() posle svake izmene/kreiranja/brisanja
Forma se "resetuje" i gubi uneti tekst pri grešci	Koristi kontrolisane inpute i prikaži grešku bez brisanja forme
Stranica pod /dashboard dostupna i bez logina	Proveri da middleware.ts pokriva sve zaštićene rute, ne samo pojedinačne stranice
Status boje nekonzistentne kroz app	Definiši status→boja mapiranje na jednom mestu (lib/constants.ts) i uvezi svuda
Napomene o zavisnostima
Faza 0 mora biti u potpunosti završena pre Faze 1 — bez baze, auth-a i layout-a nema gde da se prikažu ideje.
Koraci 0.1 → 0.2 → 0.3 → 0.4 → 0.5 → 0.6 idu strogo tim redom (svaki sledeći koristi prethodni).
Korak 1.1 (kreiranje) mora postojati pre 1.2 (lista) — inače nema šta da se prikaže.
Korak 1.3 (detaljna stranica) zavisi od 1.1 i 1.2.
Korak 1.4 (izmena/brisanje) zavisi od 1.3 (koristi istu formu/strukturu).
Korak 1.5 (statusi) i 1.6 (strukturirana analiza) najbolje se rade zajedno sa 1.1, ali su ovde odvojeni radi preglednosti — možeš ih spojiti u jednu sesiju rada ako želiš.
Korak 1.7 (pretraga/filteri) zavisi od 1.2 (mora postojati lista da bi se filtrirala).
Cela Faza 2 zavisi od kompletne Faze 1 — nema smisla dodavati statistiku ili tagove pre nego što osnovni CRUD radi.
Korak 2.3 (fajlovi) zavisi od 0.4 (auth) jer koristi isti princip zaštite pristupa.