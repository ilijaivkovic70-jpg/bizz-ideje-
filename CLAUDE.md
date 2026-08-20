CLAUDE.md
Ovaj fajl daje instrukcije Claude Code-u za rad na ovom projektu.

Šta je ovaj projekat
Lična aplikacija za organizaciju ideja. Svaka ideja je ujedno i "projekat" (1:1 odnos — nema podprojekata unutar ideje). Za svaku ideju čuva se strukturirana analiza: opis, status, prednosti, mane, izvodljivost, preduzeti koraci. Aplikacija je za jednog korisnika (vlasnika), radi isključivo u browseru (desktop, nije potrebna mobilna app).

Pun plan implementacije, po fazama i koracima (0.x → 1.x → 2.x), nalazi se u docs/plan-implementacije.md. Taj fajl je izvor istine za redosled rada — prati ga korak po korak, ne preskači i ne radi korake van reda (zavisnosti su eksplicitno navedene na kraju tog dokumenta).

Stack
Next.js (App Router, TypeScript) — frontend + backend u jednom projektu
Supabase — PostgreSQL baza, Auth (email/password), Storage (za priloge u Fazi 2)
Tailwind CSS — stilizovanje
shadcn/ui — gotove UI komponente
Recharts — grafikoni (tek Faza 2)
Vercel — hosting/deploy
Ne uvoditi drugu biblioteku za nešto što ove već pokrivaju (npr. ne dodavati Redux, drugi CSS framework, drugi ORM) bez izričitog dogovora — ovo je namerno minimalan stack za početnika.

Kako raditi na ovom projektu
Radi jedan korak iz plana po sesiji (npr. samo 1.3), ne više odjednom — koraci su namerno mali da stanu u jednu lekciju/sesiju.
Pre nego što počneš korak, pročitaj njegov opis u docs/plan-implementacije.md — "Zadaci" su konkretna lista, "Rezultat" je definicija gotovog, "Napomena" (ako postoji) su poznate zamke za taj korak.
Kad završiš korak, ukratko potvrdi da "Rezultat" iz plana zaista radi (npr. ručno isprobaj formu/stranicu) pre nego što pređeš na sledeći.
Ne preskači Fazu 0 ni njene podkorake — sve u Fazi 1 i 2 zavisi od nje.
Korisnik je početnik — objašnjavaj odluke jednostavno kad menjaš pristup, ne pretpostavljaj da zna žargon.
Konvencije koda
Server Actions, ne posebne REST API rute — sve mutacije (createIdea, updateIdea, deleteIdea, updateIdeaStatus) idu u lib/actions/ideas.ts.
Posle svake mutacije pozvati revalidatePath() da se lista/detalji odmah osveže.
Supabase klijenti: lib/supabase/client.ts (browser), lib/supabase/server.ts (server) — ne praviti nove instance klijenta po fajlu.
Status vrednosti su fiksni skup: nova, u_razradi, u_radu, odustao, gotovo. Mapiranje status → boja/naziv drži se na jednom mestu, lib/constants.ts, i uvozi svuda — ne hardkodovati boje po komponentama.
Svaka nova tabela u Supabase-u mora odmah dobiti RLS pravilo (user_id = auth.uid()) pre nego što se počne koristiti iz aplikacije — ovo je najveći bezbednosni rizik u ovom stacku, ne preskakati.
Brisanje (ideje, priloga) uvek ide kroz potvrdu (shadcn Dialog/AlertDialog), nikad direktno na klik.
Dizajn sistem
Detaljne vrednosti (boje, tipografija, senke) su u sekciji "Dizajn sistem" u docs/plan-implementacije.md. Ukratko:

Primarna boja: indigo (#4F46E5), pozadina slate-50, tekst slate-900/slate-600
Font: Inter (podrazumevani u projektu, ne dodavati drugi)
Kartice: rounded-xl border border-slate-200 shadow-sm
Animacije samo suptilne (transition-colors, transition-shadow) — bez efektnih animacija, ovo je alat za razmišljanje, ne marketinška stranica.
Jezik
Sav tekst koji vidi korisnik (naslovi, dugmad, poruke o greškama, labele na formama) piši na srpskom (latinica). Kod, imena promenljivih/funkcija i komentari u kodu su na engleskom, po standardnoj konvenciji.

Šta ne raditi bez pitanja
Ne menjati stack (biblioteke iz sekcije "Stack" iznad) bez potvrde korisnika.
Ne raditi git push, deploy na Vercel, niti menjati Supabase produkcione podatke bez potvrde.
Ne raditi korake iz Faze 2 pre nego što je cela Faza 1 gotova i potvrđena kao funkcionalna.
