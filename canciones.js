// LISTA DE CANCIONES DE LA GRAMOLA
// Para añadir una, copia una línea y cambia los datos:
//   Título | Artista | Año | idioma (es, it, fr, en)
// La década se calcula sola a partir del año (de 1950 a 1989).
const POP = `
Heartbreak Hotel|Elvis Presley|1956|en
Hound Dog|Elvis Presley|1956|en
Love Me Tender|Elvis Presley|1956|en
Jailhouse Rock|Elvis Presley|1957|en
Johnny B. Goode|Chuck Berry|1958|en
Rock Around the Clock|Bill Haley|1954|en
Tutti Frutti|Little Richard|1955|en
Only You|The Platters|1955|en
The Great Pretender|The Platters|1955|en
Smoke Gets in Your Eyes|The Platters|1958|en
Diana|Paul Anka|1957|en
La Bamba|Ritchie Valens|1958|en
Que Sera, Sera|Doris Day|1956|en
Unforgettable|Nat King Cole|1951|en
I Walk the Line|Johnny Cash|1956|en
All I Have to Do Is Dream|The Everly Brothers|1958|en
Banana Boat (Day-O)|Harry Belafonte|1956|en
That's Amore|Dean Martin|1953|en
Great Balls of Fire|Jerry Lee Lewis|1957|en
Nel blu dipinto di blu (Volare)|Domenico Modugno|1958|it
Piove (Ciao, ciao bambina)|Domenico Modugno|1959|it
Tu vuò fà l'americano|Renato Carosone|1956|it
Tintarella di luna|Mina|1959|it
Hymne à l'amour|Édith Piaf|1950|fr
Padam, padam|Édith Piaf|1951|fr
La foule|Édith Piaf|1957|fr
Milord|Édith Piaf|1959|fr
Ne me quitte pas|Jacques Brel|1959|fr
Bambino|Dalida|1956|fr
Ay pena, penita, pena|Lola Flores|1953|es
Soy minero|Antonio Molina|1956|es
Fumando espero|Sara Montiel|1957|es
La violetera|Sara Montiel|1958|es
Luna de miel|Gloria Lasso|1959|es
Quince años tiene mi amor|Dúo Dinámico|1960|es
Amor de verano|Dúo Dinámico|1963|es
Flamenco|Los Brincos|1964|es
Un sorbito de champagne|Los Brincos|1966|es
Black Is Black|Los Bravos|1966|en
La, la, la|Massiel|1968|es
Yo soy aquel|Raphael|1966|es
Mi gran noche|Raphael|1967|es
Tómbola|Marisol|1962|es
Corazón contento|Marisol|1968|es
Chica ye-yé|Concha Velasco|1965|es
Anduriña|Juan y Junior|1968|es
Himno a la alegría|Miguel Ríos|1969|es
Cantares|Joan Manuel Serrat|1969|es
Penélope|Joan Manuel Serrat|1969|es
Mi carro|Manolo Escobar|1969|es
Vivo cantando|Salomé|1969|es
Cuando salí de Cuba|Luis Aguilé|1967|es
Il cielo in una stanza|Mina|1960|it
24.000 baci|Adriano Celentano|1961|it
Azzurro|Adriano Celentano|1968|it
Cuore|Rita Pavone|1963|it
Datemi un martello|Rita Pavone|1964|it
Non ho l'età|Gigliola Cinquetti|1964|it
Una lacrima sul viso|Bobby Solo|1964|it
In ginocchio da te|Gianni Morandi|1964|it
Il mondo|Jimmy Fontana|1965|it
Nel sole|Al Bano|1967|it
Non, je ne regrette rien|Édith Piaf|1960|fr
Tous les garçons et les filles|Françoise Hardy|1962|fr
Tombe la neige|Adamo|1963|fr
Aline|Christophe|1965|fr
La bohème|Charles Aznavour|1965|fr
Capri, c'est fini|Hervé Vilard|1965|fr
Poupée de cire, poupée de son|France Gall|1965|fr
Comme d'habitude|Claude François|1967|fr
Les Champs-Élysées|Joe Dassin|1969|fr
Le métèque|Georges Moustaki|1969|fr
The Twist|Chubby Checker|1960|en
It's Now or Never|Elvis Presley|1960|en
Can't Help Falling in Love|Elvis Presley|1961|en
Stand by Me|Ben E. King|1961|en
She Loves You|The Beatles|1963|en
Twist and Shout|The Beatles|1963|en
Yesterday|The Beatles|1965|en
Hey Jude|The Beatles|1968|en
Surfin' U.S.A.|The Beach Boys|1963|en
Oh, Pretty Woman|Roy Orbison|1964|en
The House of the Rising Sun|The Animals|1964|en
(I Can't Get No) Satisfaction|The Rolling Stones|1965|en
California Dreamin'|The Mamas & the Papas|1965|en
It's Not Unusual|Tom Jones|1965|en
Delilah|Tom Jones|1968|en
Strangers in the Night|Frank Sinatra|1966|en
My Way|Frank Sinatra|1969|en
These Boots Are Made for Walkin'|Nancy Sinatra|1966|en
I'm a Believer|The Monkees|1966|en
What a Wonderful World|Louis Armstrong|1967|en
A Whiter Shade of Pale|Procol Harum|1967|en
San Francisco|Scott McKenzie|1967|en
Mrs. Robinson|Simon & Garfunkel|1968|en
Te quiero, te quiero|Nino Bravo|1970|es
Un beso y una flor|Nino Bravo|1972|es
Libre|Nino Bravo|1972|es
Noelia|Nino Bravo|1972|es
Algo de mí|Camilo Sesto|1971|es
Melina|Camilo Sesto|1975|es
Vivir así es morir de amor|Camilo Sesto|1978|es
Eres tú|Mocedades|1973|es
Tómame o déjame|Mocedades|1974|es
Mediterráneo|Joan Manuel Serrat|1971|es
Gwendolyne|Julio Iglesias|1970|es
Soy un truhán, soy un señor|Julio Iglesias|1977|es
Me olvidé de vivir|Julio Iglesias|1978|es
Dama, dama|Cecilia|1972|es
Un ramito de violetas|Cecilia|1975|es
Soy rebelde|Jeanette|1971|es
Porque te vas|Jeanette|1974|es
Eva María|Fórmula V|1973|es
Un rayo de sol|Los Diablos|1970|es
Libertad sin ira|Jarcha|1976|es
Un velero llamado Libertad|José Luis Perales|1979|es
Gavilán o paloma|Pablo Abraira|1977|es
Borriquito|Peret|1971|es
Te estoy amando locamente|Las Grecas|1973|es
Y viva España|Manolo Escobar|1973|es
Amores|Mari Trini|1970|es
Para que no me olvides|Lorenzo Santamaría|1975|es
La prima cosa bella|Nicola Di Bari|1970|it
Che sarà|Ricchi e Poveri|1971|it
Il mio canto libero|Lucio Battisti|1972|it
Bella senz'anima|Riccardo Cocciante|1974|it
Rumore|Raffaella Carrà|1974|it
Fiesta|Raffaella Carrà|1977|it
Ti amo|Umberto Tozzi|1977|it
Gloria|Umberto Tozzi|1979|it
Solo tu|Matia Bazar|1977|it
Une belle histoire|Michel Fugain|1972|fr
Paroles, paroles|Dalida|1973|fr
Gigi l'amoroso|Dalida|1974|fr
L'été indien|Joe Dassin|1975|fr
Let It Be|The Beatles|1970|en
Bridge over Troubled Water|Simon & Garfunkel|1970|en
Your Song|Elton John|1970|en
Close to You|Carpenters|1970|en
Imagine|John Lennon|1971|en
Take Me Home, Country Roads|John Denver|1971|en
Goodbye My Love Goodbye|Demis Roussos|1973|en
Waterloo|ABBA|1974|en
Mamma Mia|ABBA|1975|en
Dancing Queen|ABBA|1976|en
Chiquitita|ABBA|1979|en
Bohemian Rhapsody|Queen|1975|en
We Are the Champions|Queen|1977|en
Daddy Cool|Boney M.|1976|en
Rivers of Babylon|Boney M.|1978|en
Hotel California|Eagles|1976|en
Stayin' Alive|Bee Gees|1977|en
How Deep Is Your Love|Bee Gees|1977|en
Yes Sir, I Can Boogie|Baccara|1977|en
I Will Survive|Gloria Gaynor|1978|en
Y.M.C.A.|Village People|1978|en
You're the One That I Want|John Travolta|1978|en
Hot Stuff|Donna Summer|1979|en
Born to Be Alive|Patrick Hernandez|1979|en
Chica de ayer|Nacha Pop|1980|es
Te amaré|Miguel Bosé|1980|es
Amante bandido|Miguel Bosé|1984|es
Hoy no me puedo levantar|Mecano|1981|es
Me colé en una fiesta|Mecano|1982|es
Cruz de navajas|Mecano|1986|es
Hijo de la luna|Mecano|1986|es
Mujer contra mujer|Mecano|1988|es
Como una ola|Rocío Jurado|1981|es
Se nos rompió el amor|Rocío Jurado|1985|es
Juntos|Paloma San Basilio|1981|es
¿Y cómo es él?|José Luis Perales|1982|es
Bienvenidos|Miguel Ríos|1982|es
Bailando|Alaska y los Pegamoides|1982|es
Ni tú ni nadie|Alaska y Dinarama|1984|es
A quién le importa|Alaska y Dinarama|1986|es
Cadillac solitario|Loquillo|1983|es
Embrujada|Tino Casal|1983|es
Escuela de calor|Radio Futura|1984|es
Devuélveme a mi chica|Hombres G|1985|es
Marinero de luces|Isabel Pantoja|1985|es
La puerta de Alcalá|Ana Belén|1986|es
Cien gaviotas|Duncan Dhu|1986|es
En algún lugar|Duncan Dhu|1987|es
Insurrección|El Último de la Fila|1986|es
Camino Soria|Gabinete Caligari|1987|es
Sabor de amor|Danza Invisible|1988|es
Resistiré|Dúo Dinámico|1988|es
Sarà perché ti amo|Ricchi e Poveri|1981|it
Mamma Maria|Ricchi e Poveri|1982|it
Sharazan|Al Bano & Romina Power|1981|it
Felicità|Al Bano & Romina Power|1982|it
Centro di gravità permanente|Franco Battiato|1981|it
L'italiano|Toto Cutugno|1983|it
Una storia importante|Eros Ramazzotti|1985|it
Voyage, voyage|Desireless|1986|fr
Ella, elle l'a|France Gall|1987|fr
Joe le taxi|Vanessa Paradis|1987|fr
The Winner Takes It All|ABBA|1980|en
Words|F.R. David|1982|en
Eye of the Tiger|Survivor|1982|en
Billie Jean|Michael Jackson|1982|en
Thriller|Michael Jackson|1982|en
Every Breath You Take|The Police|1983|en
Flashdance... What a Feeling|Irene Cara|1983|en
Girls Just Want to Have Fun|Cyndi Lauper|1983|en
Total Eclipse of the Heart|Bonnie Tyler|1983|en
All Night Long|Lionel Richie|1983|en
Karma Chameleon|Culture Club|1983|en
I Like Chopin|Gazebo|1983|en
Radio Ga Ga|Queen|1984|en
Careless Whisper|George Michael|1984|en
Wake Me Up Before You Go-Go|Wham!|1984|en
Last Christmas|Wham!|1984|en
I Just Called to Say I Love You|Stevie Wonder|1984|en
Like a Virgin|Madonna|1984|en
La isla bonita|Madonna|1986|en
What's Love Got to Do with It|Tina Turner|1984|en
You're My Heart, You're My Soul|Modern Talking|1984|en
Take On Me|a-ha|1985|en
The Final Countdown|Europe|1986|en
I Wanna Dance with Somebody|Whitney Houston|1987|en
With or Without You|U2|1987|en
Don't Worry Be Happy|Bobby McFerrin|1988|en
`;

// MÚSICA CLÁSICA
//   Obra | Compositor | Año | época | lo que se busca | palabras que debe llevar el título encontrado
// Época: barroco, clasicismo, romanticismo, sigloxx. Con "-" no sale en el juego de épocas.
// Un año con "h" delante es aproximado y no sale en el juego de ordenar.
const CLASICA = `
La primavera (Las cuatro estaciones)|Vivaldi|1725|barroco|Vivaldi Four Seasons Spring Allegro|spring,primavera,printemps
El invierno (Las cuatro estaciones)|Vivaldi|1725|barroco|Vivaldi Four Seasons Winter Allegro|winter,invierno,inverno
Canon en re|Pachelbel|h1690|barroco|Pachelbel Canon in D|canon
Tocata y fuga en re menor|Bach|h1705|barroco|Bach Toccata and Fugue in D minor BWV 565|toccata,tocata
Suite para violonchelo n.º 1|Bach|h1720|barroco|Bach Cello Suite No. 1 Prelude|cello,violoncello
Aleluya (El Mesías)|Händel|1741|barroco|Handel Messiah Hallelujah|hallelujah,aleluya
Música acuática|Händel|1717|barroco|Handel Water Music Hornpipe|water,hornpipe
Minueto|Boccherini|1771|clasicismo|Boccherini Minuet String Quintet|minuet,minuetto,menuet
Pequeña serenata nocturna|Mozart|1787|clasicismo|Mozart Eine kleine Nachtmusik Allegro|nachtmusik,525
Marcha turca|Mozart|h1783|clasicismo|Mozart Rondo alla Turca|turca,turkish
Sinfonía n.º 40|Mozart|1788|clasicismo|Mozart Symphony No. 40 Molto allegro|40
Lacrimosa (Réquiem)|Mozart|1791|clasicismo|Mozart Requiem Lacrimosa|lacrimosa
Obertura de Las bodas de Fígaro|Mozart|1786|clasicismo|Mozart Marriage of Figaro Overture|figaro
La Reina de la Noche (La flauta mágica)|Mozart|1791|clasicismo|Mozart Der Hölle Rache Queen of the Night|holle,queen
Claro de luna (sonata)|Beethoven|1801|-|Beethoven Moonlight Sonata Adagio sostenuto|moonlight,mondschein,27
Quinta sinfonía|Beethoven|1808|-|Beethoven Symphony No. 5 Allegro con brio|symphony,sinfonia,symphonie
Para Elisa|Beethoven|1810|-|Beethoven Fur Elise|elise
Himno a la alegría (Novena sinfonía)|Beethoven|1824|-|Beethoven Ode to Joy Symphony No. 9|joy,freude
Obertura de El barbero de Sevilla|Rossini|1816|-|Rossini Barber of Seville Overture|barber,barbiere
Obertura de Guillermo Tell|Rossini|1829|-|Rossini William Tell Overture Finale|tell
Ave María|Schubert|1825|romanticismo|Schubert Ave Maria|ave
Nocturno op. 9 n.º 2|Chopin|1832|romanticismo|Chopin Nocturne Op. 9 No. 2|nocturne,nocturno
Marcha nupcial|Mendelssohn|1842|romanticismo|Mendelssohn Wedding March|wedding,hochzeitsmarsch
Va, pensiero (Nabucco)|Verdi|1842|romanticismo|Verdi Nabucco Va pensiero|pensiero
La donna è mobile (Rigoletto)|Verdi|1851|romanticismo|Verdi Rigoletto La donna e mobile|donna
Brindis (La traviata)|Verdi|1853|romanticismo|Verdi La traviata Libiamo|libiamo,brindisi
Marcha Radetzky|Johann Strauss (padre)|1848|romanticismo|Johann Strauss Radetzky March|radetzky
Sueño de amor n.º 3|Liszt|1850|romanticismo|Liszt Liebestraum No. 3|liebestraum,liebestraume
Can-can (Orfeo en los infiernos)|Offenbach|1858|romanticismo|Offenbach Can Can Orpheus|can,cancan
El Danubio azul|Johann Strauss (hijo)|1867|romanticismo|Johann Strauss The Blue Danube|danube,donau
Danza húngara n.º 5|Brahms|1869|romanticismo|Brahms Hungarian Dance No. 5|hungarian,ungarische
Habanera (Carmen)|Bizet|1875|romanticismo|Bizet Carmen Habanera|habanera
El toreador (Carmen)|Bizet|1875|romanticismo|Bizet Carmen Toreador|toreador,votre
La mañana (Peer Gynt)|Grieg|1875|romanticismo|Grieg Peer Gynt Morning Mood|morning,morgenstimmung
En la gruta del rey de la montaña|Grieg|1875|romanticismo|Grieg In the Hall of the Mountain King|mountain
El lago de los cisnes|Chaikovski|1877|romanticismo|Tchaikovsky Swan Lake Scene|swan,cygnes
El cisne|Saint-Saëns|1886|romanticismo|Saint-Saens The Swan Carnival of the Animals|swan,cygne
Vals de las flores (El cascanueces)|Chaikovski|1892|romanticismo|Tchaikovsky Nutcracker Waltz of the Flowers|flowers
Sinfonía del Nuevo Mundo|Dvořák|1893|romanticismo|Dvorak Symphony No. 9 New World Allegro con fuoco|world,9
La boda de Luis Alonso|Gerónimo Giménez|1897|-|Gimenez La boda de Luis Alonso Intermedio|boda
El vuelo del moscardón|Rimski-Kórsakov|1900|-|Rimsky-Korsakov Flight of the Bumblebee|bumblebee,bumble
Danza ritual del fuego|Falla|1915|sigloxx|Falla El amor brujo Danza ritual del fuego|fuego,fire
O mio babbino caro|Puccini|1918|sigloxx|Puccini O mio babbino caro|babbino
Nessun dorma (Turandot)|Puccini|1926|sigloxx|Puccini Turandot Nessun dorma|nessun
Rhapsody in Blue|Gershwin|1924|sigloxx|Gershwin Rhapsody in Blue|rhapsody
Bolero|Ravel|1928|sigloxx|Ravel Bolero|bolero
Danza de los caballeros (Romeo y Julieta)|Prokófiev|1935|sigloxx|Prokofiev Romeo and Juliet Dance of the Knights|knights,montagues
O Fortuna (Carmina Burana)|Carl Orff|1937|sigloxx|Orff Carmina Burana O Fortuna|fortuna
Concierto de Aranjuez|Joaquín Rodrigo|1939|sigloxx|Rodrigo Concierto de Aranjuez Adagio|aranjuez
Danza del sable|Jachaturián|1942|sigloxx|Khachaturian Sabre Dance|sabre,saber
`;
