const CURRENT_YEAR = new Date().getFullYear();

const wiki = (slug) => `https://en.wikipedia.org/wiki/${slug}`;

const playwrights = [
  {
    id: "aeschylus",
    name: "Aeschylus",
    wikiSlug: "Aeschylus",
    born: -525,
    died: -456,
    city: "Eleusis / Athens",
    color: "#efd0aa",
    plays: [
      { title: "The Persians", year: -472, url: wiki("The_Persians") },
      { title: "Seven Against Thebes", year: -467, url: wiki("Seven_against_Thebes") },
      { title: "Oresteia", year: -458, url: wiki("Oresteia") },
    ],
    lifeEvents: [
      { year: -490, label: "Fights at Marathon", url: wiki("Battle_of_Marathon") },
      { year: -480, label: "Fights at Salamis", url: wiki("Battle_of_Salamis") },
    ],
  },
  {
    id: "sophocles",
    name: "Sophocles",
    wikiSlug: "Sophocles",
    born: -496,
    died: -406,
    city: "Athens",
    color: "#f2c185",
    plays: [
      { title: "Ajax", year: -445, url: wiki("Ajax_(play)") },
      { title: "Antigone", year: -441, url: wiki("Antigone_(Sophocles_play)") },
      { title: "Oedipus Rex", year: -429, url: wiki("Oedipus_Rex") },
      { title: "Philoctetes", year: -409, url: wiki("Philoctetes_(Sophocles)") },
    ],
    lifeEvents: [
      { year: -468, label: "Wins first dramatic competition", url: wiki("City_Dionysia") },
      { year: -441, label: "Chosen as military general", url: wiki("Strategos") },
    ],
  },
  {
    id: "euripides",
    name: "Euripides",
    wikiSlug: "Euripides",
    born: -480,
    died: -406,
    city: "Salamis / Athens / Macedon",
    color: "#ebcf9d",
    plays: [
      { title: "Medea", year: -431, url: wiki("Medea_(play)") },
      { title: "Hippolytus", year: -428, url: wiki("Hippolytus_(play)") },
      { title: "The Bacchae", year: -405, url: wiki("The_Bacchae") },
    ],
    lifeEvents: [{ year: -408, label: "Leaves Athens for Macedon", url: wiki("Archelaus_I_of_Macedon") }],
  },
  {
    id: "aristophanes",
    name: "Aristophanes",
    wikiSlug: "Aristophanes",
    born: -446,
    died: -386,
    city: "Athens",
    color: "#e8d4b2",
    plays: [
      { title: "The Clouds", year: -423, url: wiki("The_Clouds") },
      { title: "Lysistrata", year: -411, url: wiki("Lysistrata") },
      { title: "The Frogs", year: -405, url: wiki("The_Frogs") },
    ],
    lifeEvents: [{ year: -427, label: "Debuts at City Dionysia", url: wiki("City_Dionysia") }],
  },
  {
    id: "kalidasa",
    name: "Kalidasa",
    wikiSlug: "Kalidasa",
    born: 375,
    died: 450,
    city: "Ujjain (traditionally)",
    color: "#f0d9ae",
    plays: [
      { title: "Shakuntala", year: 400, url: wiki("Abhijnanasakuntalam") },
      { title: "Malavikagnimitra", year: 410, url: wiki("Malavikagnimitra") },
      { title: "Vikramorvashiyam", year: 420, url: wiki("Vikram%C5%8Drvash%C4%AByam") },
    ],
    lifeEvents: [{ year: 400, label: "Associated with Gupta court tradition", url: wiki("Gupta_Empire") }],
  },
  {
    id: "shakespeare",
    name: "William Shakespeare",
    wikiSlug: "William_Shakespeare",
    born: 1564,
    died: 1616,
    city: "Stratford-upon-Avon / London",
    color: "#f4d9c2",
    plays: [
      { title: "Hamlet", year: 1601, url: wiki("Hamlet") },
      { title: "Othello", year: 1603, url: wiki("Othello") },
      { title: "King Lear", year: 1606, url: wiki("King_Lear") },
      { title: "Macbeth", year: 1606, url: wiki("Macbeth") },
      { title: "The Tempest", year: 1611, url: wiki("The_Tempest") },
    ],
    lifeEvents: [
      { year: 1582, label: "Marries Anne Hathaway", url: wiki("Anne_Hathaway_(wife_of_Shakespeare)") },
      { year: 1599, label: "Globe Theatre opens", url: wiki("Globe_Theatre") },
    ],
  },
  {
    id: "moliere",
    name: "Moliere",
    wikiSlug: "Moli%C3%A8re",
    born: 1622,
    died: 1673,
    city: "Paris",
    color: "#eecda8",
    plays: [
      { title: "Tartuffe", year: 1664, url: wiki("Tartuffe") },
      { title: "The Misanthrope", year: 1666, url: wiki("The_Misanthrope") },
      { title: "The Imaginary Invalid", year: 1673, url: wiki("The_Imaginary_Invalid") },
    ],
    lifeEvents: [
      { year: 1643, label: "Co-founds Illustre Theatre", url: wiki("Illustre_Th%C3%A9%C3%A2tre") },
      { year: 1662, label: "Marries Armande Bejart", url: wiki("Armande_B%C3%A9jart") },
    ],
  },
  {
    id: "racine",
    name: "Jean Racine",
    wikiSlug: "Jean_Racine",
    born: 1639,
    died: 1699,
    city: "Paris",
    color: "#e8d2bf",
    plays: [
      { title: "Andromaque", year: 1667, url: wiki("Andromaque") },
      { title: "Berenice", year: 1670, url: wiki("B%C3%A9r%C3%A9nice_(Racine)") },
      { title: "Phedre", year: 1677, url: wiki("Ph%C3%A8dre") },
    ],
    lifeEvents: [{ year: 1677, label: "Becomes royal historiographer", url: wiki("Historiographer_Royal_(France)") }],
  },
  {
    id: "goethe",
    name: "Johann Wolfgang von Goethe",
    wikiSlug: "Johann_Wolfgang_von_Goethe",
    born: 1749,
    died: 1832,
    city: "Frankfurt / Weimar",
    color: "#f0d8ac",
    plays: [
      { title: "Gotz von Berlichingen", year: 1773, url: wiki("G%C3%B6tz_von_Berlichingen_(Goethe)") },
      { title: "Iphigenia in Tauris", year: 1779, url: wiki("Iphigenia_in_Tauris_(Goethe)") },
      { title: "Faust, Part One", year: 1808, url: wiki("Faust,_Part_One") },
    ],
    lifeEvents: [
      { year: 1775, label: "Moves to Weimar", url: wiki("Weimar_Classicism") },
      { year: 1806, label: "Marries Christiane Vulpius", url: wiki("Christiane_Vulpius") },
    ],
  },
  {
    id: "ibsen",
    name: "Henrik Ibsen",
    wikiSlug: "Henrik_Ibsen",
    born: 1828,
    died: 1906,
    city: "Skien / Italy / Germany / Oslo",
    color: "#efd3a0",
    plays: [
      { title: "Peer Gynt", year: 1867, url: wiki("Peer_Gynt") },
      { title: "A Doll's House", year: 1879, url: wiki("A_Doll%27s_House") },
      { title: "Ghosts", year: 1881, url: wiki("Ghosts_(play)") },
      { title: "Hedda Gabler", year: 1890, url: wiki("Hedda_Gabler") },
    ],
    lifeEvents: [
      { year: 1858, label: "Marries Suzannah Thoresen", url: wiki("Suzannah_Ibsen") },
      { year: 1864, label: "Leaves Norway for Italy", url: wiki("Henrik_Ibsen") },
    ],
  },
  {
    id: "strindberg",
    name: "August Strindberg",
    wikiSlug: "August_Strindberg",
    born: 1849,
    died: 1912,
    city: "Stockholm / Paris / Berlin",
    color: "#e7d4bb",
    plays: [
      { title: "Miss Julie", year: 1888, url: wiki("Miss_Julie") },
      { title: "The Father", year: 1887, url: wiki("The_Father_(Strindberg_play)") },
      { title: "A Dream Play", year: 1901, url: wiki("A_Dream_Play") },
    ],
    lifeEvents: [
      { year: 1877, label: "Marries Siri von Essen", url: wiki("Siri_von_Essen") },
      { year: 1891, label: "Divorces Siri von Essen", url: wiki("Siri_von_Essen") },
    ],
  },
  {
    id: "wilde",
    name: "Oscar Wilde",
    wikiSlug: "Oscar_Wilde",
    born: 1854,
    died: 1900,
    city: "Dublin / London / Paris",
    color: "#f2d8b4",
    plays: [
      { title: "Lady Windermere's Fan", year: 1892, url: wiki("Lady_Windermere%27s_Fan") },
      { title: "An Ideal Husband", year: 1895, url: wiki("An_Ideal_Husband") },
      { title: "The Importance of Being Earnest", year: 1895, url: wiki("The_Importance_of_Being_Earnest") },
    ],
    lifeEvents: [
      { year: 1884, label: "Marries Constance Lloyd", url: wiki("Constance_Lloyd") },
      { year: 1895, label: "Imprisoned after trials", url: wiki("Trials_of_Oscar_Wilde") },
    ],
  },
  {
    id: "shaw",
    name: "George Bernard Shaw",
    wikiSlug: "George_Bernard_Shaw",
    born: 1856,
    died: 1950,
    city: "Dublin / London",
    color: "#ecd2a2",
    plays: [
      { title: "Mrs Warren's Profession", year: 1893, url: wiki("Mrs._Warren%27s_Profession") },
      { title: "Man and Superman", year: 1902, url: wiki("Man_and_Superman") },
      { title: "Pygmalion", year: 1913, url: wiki("Pygmalion_(play)") },
      { title: "Saint Joan", year: 1923, url: wiki("Saint_Joan_(play)") },
    ],
    lifeEvents: [
      { year: 1898, label: "Marries Charlotte Payne-Townshend", url: wiki("Charlotte_Payne-Townshend") },
      { year: 1925, label: "Wins Nobel Prize in Literature", url: wiki("George_Bernard_Shaw") },
    ],
  },
  {
    id: "chekhov",
    name: "Anton Chekhov",
    wikiSlug: "Anton_Chekhov",
    born: 1860,
    died: 1904,
    city: "Taganrog / Moscow / Yalta",
    color: "#edd8c0",
    plays: [
      { title: "Ivanov", year: 1887, url: wiki("Ivanov_(play)") },
      { title: "The Seagull", year: 1896, url: wiki("The_Seagull") },
      { title: "Uncle Vanya", year: 1899, url: wiki("Uncle_Vanya") },
      { title: "Three Sisters", year: 1901, url: wiki("Three_Sisters_(play)") },
      { title: "The Cherry Orchard", year: 1904, url: wiki("The_Cherry_Orchard") },
    ],
    lifeEvents: [
      { year: 1879, label: "Moves to Moscow", url: wiki("Moscow") },
      { year: 1901, label: "Marries Olga Knipper", url: wiki("Olga_Knipper") },
    ],
  },
  {
    id: "oneill",
    name: "Eugene O'Neill",
    wikiSlug: "Eugene_O%27Neill",
    born: 1888,
    died: 1953,
    city: "New York / New England",
    color: "#ebcf99",
    plays: [
      { title: "The Emperor Jones", year: 1920, url: wiki("The_Emperor_Jones") },
      { title: "Strange Interlude", year: 1928, url: wiki("Strange_Interlude") },
      { title: "Long Day's Journey into Night", year: 1956, url: wiki("Long_Day%27s_Journey_into_Night") },
    ],
    lifeEvents: [
      { year: 1909, label: "Marries Kathleen Jenkins", url: wiki("Eugene_O%27Neill") },
      { year: 1936, label: "Wins Nobel Prize in Literature", url: wiki("Eugene_O%27Neill") },
    ],
  },
  {
    id: "brecht",
    name: "Bertolt Brecht",
    wikiSlug: "Bertolt_Brecht",
    born: 1898,
    died: 1956,
    city: "Augsburg / Berlin / exile",
    color: "#f0d2b4",
    plays: [
      { title: "The Threepenny Opera", year: 1928, url: wiki("The_Threepenny_Opera") },
      { title: "Mother Courage and Her Children", year: 1939, url: wiki("Mother_Courage_and_Her_Children") },
      { title: "The Caucasian Chalk Circle", year: 1944, url: wiki("The_Caucasian_Chalk_Circle") },
    ],
    lifeEvents: [
      { year: 1933, label: "Flees Nazi Germany", url: wiki("Nazi_Germany") },
      { year: 1949, label: "Co-founds Berliner Ensemble", url: wiki("Berliner_Ensemble") },
    ],
  },
  {
    id: "beckett",
    name: "Samuel Beckett",
    wikiSlug: "Samuel_Beckett",
    born: 1906,
    died: 1989,
    city: "Dublin / Paris",
    color: "#eed8ba",
    plays: [
      { title: "Waiting for Godot", year: 1953, url: wiki("Waiting_for_Godot") },
      { title: "Endgame", year: 1957, url: wiki("Endgame_(play)") },
      { title: "Krapp's Last Tape", year: 1958, url: wiki("Krapp%27s_Last_Tape") },
    ],
    lifeEvents: [
      { year: 1937, label: "Moves permanently to Paris", url: wiki("Paris") },
      { year: 1969, label: "Wins Nobel Prize in Literature", url: wiki("Samuel_Beckett") },
    ],
  },
  {
    id: "williams",
    name: "Tennessee Williams",
    wikiSlug: "Tennessee_Williams",
    born: 1911,
    died: 1983,
    city: "Mississippi / New Orleans / New York",
    color: "#f2d4a8",
    plays: [
      { title: "The Glass Menagerie", year: 1944, url: wiki("The_Glass_Menagerie") },
      { title: "A Streetcar Named Desire", year: 1947, url: wiki("A_Streetcar_Named_Desire") },
      { title: "Cat on a Hot Tin Roof", year: 1955, url: wiki("Cat_on_a_Hot_Tin_Roof") },
    ],
    lifeEvents: [{ year: 1939, label: "Adopts pen name Tennessee Williams", url: wiki("Tennessee_Williams") }],
  },
  {
    id: "miller",
    name: "Arthur Miller",
    wikiSlug: "Arthur_Miller",
    born: 1915,
    died: 2005,
    city: "New York / Connecticut",
    color: "#f0d79f",
    plays: [
      { title: "All My Sons", year: 1947, url: wiki("All_My_Sons") },
      { title: "Death of a Salesman", year: 1949, url: wiki("Death_of_a_Salesman") },
      { title: "The Crucible", year: 1953, url: wiki("The_Crucible") },
      { title: "A View from the Bridge", year: 1955, url: wiki("A_View_from_the_Bridge") },
    ],
    lifeEvents: [
      { year: 1956, label: "Marries Marilyn Monroe", url: wiki("Marilyn_Monroe") },
      { year: 1961, label: "Divorces Monroe", url: wiki("Marilyn_Monroe") },
    ],
  },
  {
    id: "hansberry",
    name: "Lorraine Hansberry",
    wikiSlug: "Lorraine_Hansberry",
    born: 1930,
    died: 1965,
    city: "Chicago / New York",
    color: "#f3d8c0",
    plays: [
      { title: "A Raisin in the Sun", year: 1959, url: wiki("A_Raisin_in_the_Sun") },
      { title: "The Sign in Sidney Brustein's Window", year: 1964, url: wiki("The_Sign_in_Sidney_Brustein%27s_Window") },
    ],
    lifeEvents: [
      { year: 1953, label: "Marries Robert Nemiroff", url: wiki("Robert_Nemiroff") },
      { year: 1964, label: "Separates from Nemiroff", url: wiki("Lorraine_Hansberry") },
    ],
  },
  {
    id: "pinter",
    name: "Harold Pinter",
    wikiSlug: "Harold_Pinter",
    born: 1930,
    died: 2008,
    city: "London",
    color: "#ebd1a9",
    plays: [
      { title: "The Birthday Party", year: 1957, url: wiki("The_Birthday_Party") },
      { title: "The Homecoming", year: 1964, url: wiki("The_Homecoming") },
      { title: "Betrayal", year: 1978, url: wiki("Betrayal_(play)") },
    ],
    lifeEvents: [
      { year: 1956, label: "Marries Vivien Merchant", url: wiki("Vivien_Merchant") },
      { year: 1980, label: "Marries Antonia Fraser", url: wiki("Antonia_Fraser") },
      { year: 2005, label: "Wins Nobel Prize in Literature", url: wiki("Harold_Pinter") },
    ],
  },
  {
    id: "churchill",
    name: "Caryl Churchill",
    wikiSlug: "Caryl_Churchill",
    born: 1938,
    died: CURRENT_YEAR,
    living: true,
    city: "London / Montreal",
    color: "#f3dac7",
    plays: [
      { title: "Cloud Nine", year: 1979, url: wiki("Cloud_Nine_(play)") },
      { title: "Top Girls", year: 1982, url: wiki("Top_Girls") },
      { title: "Far Away", year: 2000, url: wiki("Far_Away_(play)") },
    ],
    lifeEvents: [{ year: 1970, label: "Writes for Joint Stock Theatre", url: wiki("Joint_Stock_Theatre_Company") }],
  },
  {
    id: "stoppard",
    name: "Tom Stoppard",
    wikiSlug: "Tom_Stoppard",
    born: 1937,
    died: CURRENT_YEAR,
    living: true,
    city: "Zlin / London",
    color: "#eed4b6",
    plays: [
      { title: "Rosencrantz and Guildenstern Are Dead", year: 1966, url: wiki("Rosencrantz_and_Guildenstern_Are_Dead") },
      { title: "Travesties", year: 1974, url: wiki("Travesties") },
      { title: "Arcadia", year: 1993, url: wiki("Arcadia_(play)") },
      { title: "Leopoldstadt", year: 2020, url: wiki("Leopoldstadt_(play)") },
    ],
    lifeEvents: [{ year: 1946, label: "Family settles in England", url: wiki("Tom_Stoppard") }],
  },
  {
    id: "augustwilson",
    name: "August Wilson",
    wikiSlug: "August_Wilson",
    born: 1945,
    died: 2005,
    city: "Pittsburgh / St. Paul / Seattle",
    color: "#f1cf9b",
    plays: [
      { title: "Ma Rainey's Black Bottom", year: 1984, url: wiki("Ma_Rainey%27s_Black_Bottom") },
      { title: "Fences", year: 1985, url: wiki("Fences_(play)") },
      { title: "The Piano Lesson", year: 1987, url: wiki("The_Piano_Lesson") },
    ],
    lifeEvents: [{ year: 1978, label: "Moves to St. Paul", url: wiki("Saint_Paul,_Minnesota") }],
  },
  {
    id: "kushner",
    name: "Tony Kushner",
    wikiSlug: "Tony_Kushner",
    born: 1956,
    died: CURRENT_YEAR,
    living: true,
    city: "New York",
    color: "#efd6a7",
    plays: [
      { title: "Angels in America", year: 1991, url: wiki("Angels_in_America") },
      { title: "Homebody/Kabul", year: 2001, url: wiki("Homebody/Kabul") },
      {
        title: "The Intelligent Homosexual's Guide",
        year: 2009,
        url: wiki("The_Intelligent_Homosexual%27s_Guide_to_Capitalism_and_Socialism_with_a_Key_to_the_Scriptures"),
      },
    ],
    lifeEvents: [{ year: 2003, label: "Marries Mark Harris", url: wiki("Mark_Harris_(journalist)") }],
  },
  {
    id: "parks",
    name: "Suzan-Lori Parks",
    wikiSlug: "Suzan-Lori_Parks",
    born: 1963,
    died: CURRENT_YEAR,
    living: true,
    city: "Fort Knox / New York",
    color: "#f0d7bd",
    plays: [
      { title: "The America Play", year: 1994, url: wiki("The_America_Play") },
      { title: "Topdog/Underdog", year: 2001, url: wiki("Topdog/Underdog") },
      { title: "Father Comes Home from the Wars", year: 2014, url: wiki("Father_Comes_Home_from_the_Wars") },
    ],
    lifeEvents: [{ year: 2002, label: "Wins Pulitzer Prize for Drama", url: wiki("Pulitzer_Prize_for_Drama") }],
  },
  {
    id: "sarahkane",
    name: "Sarah Kane",
    wikiSlug: "Sarah_Kane",
    born: 1971,
    died: 1999,
    city: "Essex / London",
    color: "#f5ddca",
    plays: [
      { title: "Blasted", year: 1995, url: wiki("Blasted") },
      { title: "Phaedra's Love", year: 1996, url: wiki("Phaedra%27s_Love") },
      { title: "4.48 Psychosis", year: 2000, url: wiki("4.48_Psychosis") },
    ],
    lifeEvents: [{ year: 1998, label: "Directs Phaedra's Love", url: wiki("Phaedra%27s_Love") }],
  },
  {
    id: "mcdonagh",
    name: "Martin McDonagh",
    wikiSlug: "Martin_McDonagh",
    born: 1970,
    died: CURRENT_YEAR,
    living: true,
    city: "London / Galway",
    color: "#edbfa7",
    plays: [
      { title: "The Beauty Queen of Leenane", year: 1996, url: wiki("The_Beauty_Queen_of_Leenane") },
      { title: "The Lieutenant of Inishmore", year: 2001, url: wiki("The_Lieutenant_of_Inishmore") },
      { title: "The Pillowman", year: 2003, url: wiki("The_Pillowman") },
      { title: "Hangmen", year: 2015, url: wiki("Hangmen_(play)") },
    ],
    lifeEvents: [{ year: 1997, label: "Breakthrough at Royal Court", url: wiki("Royal_Court_Theatre") }],
  },
  {
    id: "wallerbridge",
    name: "Phoebe Waller-Bridge",
    wikiSlug: "Phoebe_Waller-Bridge",
    born: 1985,
    died: CURRENT_YEAR,
    living: true,
    city: "London",
    color: "#f4d8b4",
    plays: [{ title: "Fleabag (stage)", year: 2013, url: wiki("Fleabag") }],
    lifeEvents: [
      { year: 2009, label: "Co-founds DryWrite", url: wiki("Phoebe_Waller-Bridge") },
      { year: 2018, label: "Co-creates Killing Eve", url: wiki("Killing_Eve") },
    ],
  },
];

const authorMeta = {
  aeschylus: { region: "Ancient Greece", country: "Greece", style: "Tragedy" },
  sophocles: { region: "Ancient Greece", country: "Greece", style: "Tragedy" },
  euripides: { region: "Ancient Greece", country: "Greece", style: "Tragedy" },
  aristophanes: { region: "Ancient Greece", country: "Greece", style: "Comedy" },
  kalidasa: { region: "South Asia", country: "India", style: "Classical Sanskrit drama" },
  shakespeare: { region: "Britain", country: "England", style: "Tragedy and comedy" },
  moliere: { region: "France", country: "France", style: "Satirical comedy" },
  racine: { region: "France", country: "France", style: "Neoclassical tragedy" },
  goethe: { region: "German-speaking Europe", country: "Germany", style: "Romantic / classical" },
  ibsen: { region: "Nordic Europe", country: "Norway", style: "Realism" },
  strindberg: { region: "Nordic Europe", country: "Sweden", style: "Naturalism / expressionism" },
  wilde: { region: "Ireland and Britain", country: "Ireland", style: "Comedy of manners" },
  shaw: { region: "Ireland and Britain", country: "Ireland", style: "Social satire" },
  chekhov: { region: "Russia", country: "Russia", style: "Psychological realism" },
  oneill: { region: "United States", country: "United States", style: "Modern tragedy" },
  brecht: { region: "German-speaking Europe", country: "Germany", style: "Epic theatre" },
  beckett: { region: "Ireland and France", country: "Ireland", style: "Absurdism" },
  williams: { region: "United States", country: "United States", style: "Poetic realism" },
  miller: { region: "United States", country: "United States", style: "Social realism" },
  hansberry: { region: "United States", country: "United States", style: "Social realism" },
  pinter: { region: "Britain", country: "England", style: "Comedy of menace" },
  churchill: { region: "Britain", country: "England", style: "Feminist experimental" },
  stoppard: { region: "Britain", country: "England", style: "Intellectual comedy" },
  augustwilson: { region: "United States", country: "United States", style: "Historical cycle drama" },
  kushner: { region: "United States", country: "United States", style: "Political drama" },
  parks: { region: "United States", country: "United States", style: "Experimental drama" },
  sarahkane: { region: "Britain", country: "England", style: "In-yer-face theatre" },
  mcdonagh: { region: "Ireland and Britain", country: "Ireland", style: "Dark comedy" },
  wallerbridge: { region: "Britain", country: "England", style: "Monologue / dark comedy" },
};

function eraBucket(year) {
  if (year < 0) return "Classical";
  if (year < 1500) return "Pre-modern";
  if (year < 1750) return "Early modern";
  if (year < 1850) return "Enlightenment and Romantic";
  if (year < 1915) return "Late 19th century";
  if (year < 1960) return "Early 20th century";
  return "Contemporary";
}

playwrights.forEach((author) => {
  author.region = authorMeta[author.id]?.region || "Other";
  author.country = authorMeta[author.id]?.country || "Unknown";
  author.style = authorMeta[author.id]?.style || "Other";
  author.era = eraBucket(author.born);
});

const globalEvents = [
  { year: -431, label: "Peloponnesian War begins", url: wiki("Peloponnesian_War") },
  { year: -404, label: "Peloponnesian War ends", url: wiki("Peloponnesian_War") },
  { year: 1347, label: "Black Death in Europe", url: wiki("Black_Death") },
  { year: 1642, label: "English Civil War begins", url: wiki("English_Civil_War") },
  { year: 1776, label: "American Revolution declaration", url: wiki("United_States_Declaration_of_Independence") },
  { year: 1789, label: "French Revolution begins", url: wiki("French_Revolution") },
  { year: 1807, label: "UK abolishes slave trade", url: wiki("Slave_Trade_Act_1807") },
  { year: 1833, label: "British Slavery Abolition Act", url: wiki("Slavery_Abolition_Act_1833") },
  { year: 1845, label: "Great Irish Famine begins", url: wiki("Great_Famine_(Ireland)") },
  { year: 1861, label: "Russian serfdom abolished", url: wiki("Emancipation_reform_of_1861") },
  { year: 1914, label: "World War I begins", url: wiki("World_War_I") },
  { year: 1918, label: "Influenza pandemic peak", url: wiki("Spanish_flu") },
  { year: 1939, label: "World War II begins", url: wiki("World_War_II") },
  { year: 1945, label: "World War II ends", url: wiki("World_War_II") },
  { year: 1947, label: "Partition of India", url: wiki("Partition_of_India") },
  { year: 1948, label: "South Africa formalizes apartheid", url: wiki("Apartheid") },
  { year: 1989, label: "Fall of Berlin Wall", url: wiki("Fall_of_the_Berlin_Wall") },
  { year: 1991, label: "Soviet Union dissolved", url: wiki("Dissolution_of_the_Soviet_Union") },
  { year: 2001, label: "9/11 attacks", url: wiki("September_11_attacks") },
  { year: 2020, label: "COVID-19 pandemic", url: wiki("COVID-19_pandemic") },
];

const allLifeEvents = playwrights.flatMap((author) =>
  author.lifeEvents.map((event) => ({ ...event, author: author.name, authorId: author.id }))
);
const allPlayEvents = playwrights.flatMap((author) =>
  author.plays.map((play) => ({ ...play, author: author.name, authorId: author.id }))
);

const curatedTopPlaySeeds = [
  ["The Oresteia", -458, "Oresteia", "Aeschylus"],
  ["Oedipus Rex", -429, "Oedipus_Rex", "Sophocles"],
  ["Antigone", -441, "Antigone_(Sophocles_play)", "Sophocles"],
  ["Medea", -431, "Medea_(play)", "Euripides"],
  ["Lysistrata", -411, "Lysistrata", "Aristophanes"],
  ["Shakuntala", 400, "Abhijnanasakuntalam", "Kalidasa"],
  ["The Spanish Tragedy", 1587, "The_Spanish_Tragedy", "Thomas Kyd"],
  ["Doctor Faustus", 1592, "Doctor_Faustus_(play)", "Christopher Marlowe"],
  ["Hamlet", 1601, "Hamlet", "William Shakespeare"],
  ["Macbeth", 1606, "Macbeth", "William Shakespeare"],
  ["King Lear", 1606, "King_Lear", "William Shakespeare"],
  ["Othello", 1603, "Othello", "William Shakespeare"],
  ["The Tempest", 1611, "The_Tempest", "William Shakespeare"],
  ["Life Is a Dream", 1635, "Life_Is_a_Dream", "Pedro Calderon de la Barca"],
  ["Tartuffe", 1664, "Tartuffe", "Moliere"],
  ["The Misanthrope", 1666, "The_Misanthrope", "Moliere"],
  ["Phedre", 1677, "Ph%C3%A8dre", "Jean Racine"],
  ["The Country Wife", 1675, "The_Country_Wife", "William Wycherley"],
  ["The Beggar's Opera", 1728, "The_Beggar%27s_Opera", "John Gay"],
  ["The Robbers", 1781, "The_Robbers", "Friedrich Schiller"],
  ["Faust, Part One", 1808, "Faust,_Part_One", "Johann Wolfgang von Goethe"],
  ["Woyzeck", 1836, "Woyzeck", "Georg Buchner"],
  ["A Doll's House", 1879, "A_Doll%27s_House", "Henrik Ibsen"],
  ["Ghosts", 1881, "Ghosts_(play)", "Henrik Ibsen"],
  ["Miss Julie", 1888, "Miss_Julie", "August Strindberg"],
  ["The Importance of Being Earnest", 1895, "The_Importance_of_Being_Earnest", "Oscar Wilde"],
  ["The Seagull", 1896, "The_Seagull", "Anton Chekhov"],
  ["Uncle Vanya", 1899, "Uncle_Vanya", "Anton Chekhov"],
  ["Three Sisters", 1901, "Three_Sisters_(play)", "Anton Chekhov"],
  ["The Cherry Orchard", 1904, "The_Cherry_Orchard", "Anton Chekhov"],
  ["Pygmalion", 1913, "Pygmalion_(play)", "George Bernard Shaw"],
  ["Six Characters in Search of an Author", 1921, "Six_Characters_in_Search_of_an_Author", "Luigi Pirandello"],
  ["The Hairy Ape", 1922, "The_Hairy_Ape", "Eugene O'Neill"],
  ["The Threepenny Opera", 1928, "The_Threepenny_Opera", "Bertolt Brecht"],
  ["Mourning Becomes Electra", 1931, "Mourning_Becomes_Electra", "Eugene O'Neill"],
  ["Murder in the Cathedral", 1935, "Murder_in_the_Cathedral", "T. S. Eliot"],
  ["Our Town", 1938, "Our_Town", "Thornton Wilder"],
  ["Mother Courage and Her Children", 1939, "Mother_Courage_and_Her_Children", "Bertolt Brecht"],
  ["No Exit", 1944, "No_Exit", "Jean-Paul Sartre"],
  ["The Glass Menagerie", 1944, "The_Glass_Menagerie", "Tennessee Williams"],
  ["A Streetcar Named Desire", 1947, "A_Streetcar_Named_Desire", "Tennessee Williams"],
  ["All My Sons", 1947, "All_My_Sons", "Arthur Miller"],
  ["Death of a Salesman", 1949, "Death_of_a_Salesman", "Arthur Miller"],
  ["The Bald Soprano", 1950, "The_Bald_Soprano", "Eugene Ionesco"],
  ["The Crucible", 1953, "The_Crucible", "Arthur Miller"],
  ["Waiting for Godot", 1953, "Waiting_for_Godot", "Samuel Beckett"],
  ["Cat on a Hot Tin Roof", 1955, "Cat_on_a_Hot_Tin_Roof", "Tennessee Williams"],
  ["Look Back in Anger", 1956, "Look_Back_in_Anger", "John Osborne"],
  ["The Visit", 1956, "The_Visit", "Friedrich Durrenmatt"],
  ["Endgame", 1957, "Endgame_(play)", "Samuel Beckett"],
  ["The Birthday Party", 1957, "The_Birthday_Party", "Harold Pinter"],
  ["A Raisin in the Sun", 1959, "A_Raisin_in_the_Sun", "Lorraine Hansberry"],
  ["The Homecoming", 1964, "The_Homecoming", "Harold Pinter"],
  ["Marat/Sade", 1964, "Marat/Sade", "Peter Weiss"],
  ["Rosencrantz and Guildenstern Are Dead", 1966, "Rosencrantz_and_Guildenstern_Are_Dead", "Tom Stoppard"],
  ["The Balcony", 1957, "The_Balcony", "Jean Genet"],
  ["The Lesson", 1951, "The_Lesson", "Eugene Ionesco"],
  ["Arcadia", 1993, "Arcadia_(play)", "Tom Stoppard"],
  ["Angels in America", 1991, "Angels_in_America", "Tony Kushner"],
  ["The America Play", 1994, "The_America_Play", "Suzan-Lori Parks"],
  ["Topdog/Underdog", 2001, "Topdog/Underdog", "Suzan-Lori Parks"],
  ["Blasted", 1995, "Blasted", "Sarah Kane"],
  ["Shopping and Fucking", 1996, "Shopping_and_Fucking", "Mark Ravenhill"],
  ["The Beauty Queen of Leenane", 1996, "The_Beauty_Queen_of_Leenane", "Martin McDonagh"],
  ["The Pillowman", 2003, "The_Pillowman", "Martin McDonagh"],
  ["Fleabag", 2013, "Fleabag", "Phoebe Waller-Bridge"],
  ["Leopoldstadt", 2020, "Leopoldstadt_(play)", "Tom Stoppard"],
  ["Top Girls", 1982, "Top_Girls", "Caryl Churchill"],
  ["Cloud Nine", 1979, "Cloud_Nine_(play)", "Caryl Churchill"],
  ["Fences", 1985, "Fences_(play)", "August Wilson"],
  ["The Piano Lesson", 1987, "The_Piano_Lesson", "August Wilson"],
  ["Ma Rainey's Black Bottom", 1984, "Ma_Rainey%27s_Black_Bottom", "August Wilson"],
  ["Homebody/Kabul", 2001, "Homebody/Kabul", "Tony Kushner"],
  ["Far Away", 2000, "Far_Away_(play)", "Caryl Churchill"],
  ["Hangmen", 2015, "Hangmen_(play)", "Martin McDonagh"],
  ["The Lieutenant of Inishmore", 2001, "The_Lieutenant_of_Inishmore", "Martin McDonagh"],
  ["Betrayal", 1978, "Betrayal_(play)", "Harold Pinter"],
];

const top100Plays = (() => {
  const byTitle = new Map();

  function add(play) {
    const key = play.title.toLowerCase();
    if (!byTitle.has(key)) {
      byTitle.set(key, play);
    }
  }

  curatedTopPlaySeeds.forEach(([title, year, slug, author]) => {
    add({ title, year, author, url: wiki(slug) });
  });

  allPlayEvents.forEach((play) => {
    add({ title: play.title, year: play.year, author: play.author, url: play.url, authorId: play.authorId });
  });

  return Array.from(byTitle.values()).slice(0, 100);
})();

const minYear = Math.min(
  ...playwrights.map((p) => p.born),
  ...globalEvents.map((event) => event.year),
  ...allPlayEvents.map((event) => event.year)
);
const maxYear = Math.max(
  ...playwrights.map((p) => p.died),
  ...globalEvents.map((event) => event.year),
  ...allPlayEvents.map((event) => event.year)
);

const axis = document.getElementById("axis");
const authorsContent = document.getElementById("authorsContent");
const eventsContent = document.getElementById("eventsContent");
const scaleRange = document.getElementById("scaleRange");
const timelineScroll = document.getElementById("timelineScroll");

const top100Toggle = document.getElementById("top100Toggle");
const showPlaysToggle = document.getElementById("showPlaysToggle");
const showGlobalToggle = document.getElementById("showGlobalToggle");
const showLifeToggle = document.getElementById("showLifeToggle");
const eraFilter = document.getElementById("eraFilter");
const regionFilter = document.getElementById("regionFilter");
const styleFilter = document.getElementById("styleFilter");
const authorList = document.getElementById("authorList");
const selectAllAuthors = document.getElementById("selectAllAuthors");
const clearAuthors = document.getElementById("clearAuthors");

const modal = document.getElementById("detailsModal");
const closeModal = document.getElementById("closeModal");
const modalBody = document.getElementById("modalBody");
const eventModal = document.getElementById("eventModal");
const closeEventModal = document.getElementById("closeEventModal");
const eventModalBody = document.getElementById("eventModalBody");
const hoverCard = document.getElementById("hoverCard");

const state = {
  selectedAuthors: new Set(playwrights.map((author) => author.id)),
  top100: false,
  showPlays: true,
  showGlobal: true,
  showLife: true,
  era: "all",
  region: "all",
  style: "all",
  pxPerYear: Number(scaleRange.value),
};

const portraitCache = new Map();
const summaryCache = new Map();

function yearToX(year, pxPerYear) {
  return (year - minYear) * pxPerYear;
}

function fmtYear(year) {
  return year < 0 ? `${Math.abs(year)} BCE` : `${year}`;
}

function fmtSpan(author) {
  const end = author.living ? "present" : fmtYear(author.died);
  return `${fmtYear(author.born)} - ${end}`;
}

function nameAbbr(name) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function placeholderPortrait(name) {
  const label = nameAbbr(name);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><rect width="160" height="160" fill="#d9c4aa"/><circle cx="80" cy="80" r="72" fill="#ccb292"/><text x="80" y="92" text-anchor="middle" font-size="46" fill="#3f2f22" font-family="Arial, sans-serif">${label}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function placeholderEventImage(eventType) {
  const label = eventType === "play" ? "PLAY" : eventType === "life" ? "LIFE" : "EVENT";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#d7c1a5"/><rect x="8" y="8" width="304" height="164" rx="12" fill="#e8d6bf"/><text x="160" y="102" text-anchor="middle" font-size="40" fill="#4b392b" font-family="Arial, sans-serif">${label}</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function portraitApiUrl(slug) {
  return `https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`;
}

async function resolvePortrait(author) {
  if (portraitCache.has(author.wikiSlug)) {
    return portraitCache.get(author.wikiSlug);
  }

  const promise = fetch(portraitApiUrl(author.wikiSlug))
    .then((response) => (response.ok ? response.json() : null))
    .then((data) => data?.thumbnail?.source || placeholderPortrait(author.name))
    .catch(() => placeholderPortrait(author.name));

  portraitCache.set(author.wikiSlug, promise);
  return promise;
}

async function applyPortrait(imgEl, author) {
  imgEl.src = placeholderPortrait(author.name);
  imgEl.alt = `Portrait of ${author.name}`;
  const resolved = await resolvePortrait(author);
  if (imgEl.isConnected) {
    imgEl.src = resolved;
  }
}

function slugFromWikiUrl(url) {
  if (!url) return "";
  try {
    const parsed = new URL(url);
    const prefix = "/wiki/";
    const index = parsed.pathname.indexOf(prefix);
    return index >= 0 ? parsed.pathname.slice(index + prefix.length) : "";
  } catch {
    return "";
  }
}

async function fetchSummary(url) {
  const slug = slugFromWikiUrl(url);
  if (!slug) return null;
  if (summaryCache.has(slug)) return summaryCache.get(slug);

  const promise = fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${slug}`)
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null);
  summaryCache.set(slug, promise);
  return promise;
}

function playReadLinks(event) {
  const query = encodeURIComponent(`${event.title} play`);
  const links = [
    { label: "Read/Borrow (Internet Archive)", url: `https://archive.org/search?query=${query}` },
    { label: "Text Search (Project Gutenberg)", url: `https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(event.title)}` },
  ];
  if (event.year <= 1927) {
    links.unshift({
      label: "Public-Domain Texts (Google Books)",
      url: `https://books.google.com/books?q=${query}`,
    });
  }
  return links;
}

function hoverText(eventType, event) {
  if (eventType === "play") return `${event.title} (${event.author}, ${fmtYear(event.year)})`;
  if (eventType === "life") return `${event.author}: ${event.label} (${fmtYear(event.year)})`;
  return `${event.label} (${fmtYear(event.year)})`;
}

function truncateLabel(text, max = 32) {
  if (text.length <= max) return text;
  return `${text.slice(0, max - 1)}…`;
}

function compactLabel(eventType, event) {
  if (eventType === "play") return truncateLabel(event.title, 34);
  if (eventType === "life") {
    const last = event.author.split(" ").slice(-1)[0];
    return truncateLabel(`${last}: ${event.label}`, 36);
  }
  return truncateLabel(event.label, 36);
}

function hoverThumbFallback(eventType) {
  return placeholderEventImage(eventType);
}

function hoverMarkup(text, imageUrl) {
  const imageBlock = imageUrl ? `<img class="hover-photo" src="${imageUrl}" alt="" />` : "";
  return `${imageBlock}<div class="hover-copy">${text}</div>`;
}

function positionHoverCard(clientX, clientY) {
  const padding = 14;
  const x = Math.min(clientX + 16, window.innerWidth - hoverCard.offsetWidth - padding);
  const y = Math.min(clientY + 18, window.innerHeight - hoverCard.offsetHeight - padding);
  hoverCard.style.left = `${Math.max(padding, x)}px`;
  hoverCard.style.top = `${Math.max(padding, y)}px`;
}

function showHoverCard(eventType, event, clientX, clientY) {
  const text = hoverText(eventType, event);
  const key = event.url || `${eventType}:${text}`;
  hoverCard.dataset.key = key;
  hoverCard.innerHTML = hoverMarkup(text, hoverThumbFallback(eventType));
  positionHoverCard(clientX, clientY);
  hoverCard.classList.add("show");

  fetchSummary(event.url).then((summary) => {
    if (!hoverCard.isConnected || hoverCard.dataset.key !== key) return;
    const thumb = summary?.thumbnail?.source || hoverThumbFallback(eventType);
    hoverCard.innerHTML = hoverMarkup(text, thumb);
  });
}

function hideHoverCard() {
  hoverCard.dataset.key = "";
  hoverCard.classList.remove("show");
}

async function showEventModal(eventType, event) {
  const heading =
    eventType === "play" ? event.title : eventType === "life" ? event.label : event.label;
  const sub =
    eventType === "play"
      ? `${event.author} • ${fmtYear(event.year)}`
      : eventType === "life"
        ? `${event.author} • ${fmtYear(event.year)}`
        : fmtYear(event.year);

  eventModalBody.innerHTML = `
    <p class="kicker">${eventType === "play" ? "Play" : eventType === "life" ? "Life Event" : "Global Event"}</p>
    <img class="modal-photo event-photo" id="eventPhoto" alt="${heading}" />
    <h3>${heading}</h3>
    <p>${sub}</p>
    <p id="eventSummary">Loading summary...</p>
    <p><a href="${event.url}" target="_blank" rel="noopener noreferrer">Source</a></p>
    ${
      eventType === "play"
        ? `<h4>Read or download</h4><ul>${playReadLinks(event)
            .map((link) => `<li><a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.label}</a></li>`)
            .join("")}</ul>`
        : ""
    }
  `;

  eventModal.showModal();
  const summaryNode = eventModalBody.querySelector("#eventSummary");
  const eventPhoto = eventModalBody.querySelector("#eventPhoto");
  eventPhoto.src = placeholderEventImage(eventType);
  const summary = await fetchSummary(event.url);
  if (!summaryNode?.isConnected) return;
  summaryNode.textContent =
    summary?.extract ||
    "No summary available from the source page. Use the source link for full context.";
  if (eventPhoto?.isConnected && summary?.thumbnail?.source) {
    eventPhoto.src = summary.thumbnail.source;
  }
}

function renderLinkedEvent(container, event, pxPerYear, className, topValue, labelTop, eventType) {
  const readable = hoverText(eventType, event);
  const short = compactLabel(eventType, event);
  const dot = document.createElement("button");
  dot.type = "button";
  dot.className = `event event-link ${className}`;
  dot.style.left = `${yearToX(event.year, pxPerYear)}px`;
  dot.style.top = `${topValue}px`;
  dot.setAttribute("aria-label", readable);
  dot.title = readable;
  dot.addEventListener("click", () => showEventModal(eventType, event));
  dot.addEventListener("mouseenter", (e) => showHoverCard(eventType, event, e.clientX, e.clientY));
  dot.addEventListener("mousemove", (e) => positionHoverCard(e.clientX, e.clientY));
  dot.addEventListener("mouseleave", hideHoverCard);
  dot.addEventListener("focus", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    showHoverCard(eventType, event, rect.right, rect.bottom);
  });
  dot.addEventListener("blur", hideHoverCard);

  const label = document.createElement("div");
  label.className = "event-label";
  label.style.left = `${yearToX(event.year, pxPerYear)}px`;
  label.style.top = `${labelTop}px`;
  label.textContent = short;

  const stem = document.createElement("div");
  stem.className = "event-stem";
  stem.style.left = `${yearToX(event.year, pxPerYear)}px`;
  stem.style.top = `${topValue + 13}px`;
  stem.style.height = `${Math.max(6, labelTop - topValue - 8)}px`;

  container.appendChild(dot);
  container.appendChild(stem);
  container.appendChild(label);
}

function authorPassesFilters(author) {
  const eraOk = state.era === "all" || author.era === state.era;
  const regionOk = state.region === "all" || author.region === state.region;
  const styleOk = state.style === "all" || author.style === state.style;
  const selectedOk = state.selectedAuthors.has(author.id);
  return eraOk && regionOk && styleOk && selectedOk;
}

function setSelectOptions(selectEl, values, labeler = (value) => value) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = labeler(value);
    selectEl.appendChild(option);
  });
}

function setupFilters() {
  const eras = [...new Set(playwrights.map((author) => author.era))];
  const regions = [...new Set(playwrights.map((author) => author.region))];
  const styles = [...new Set(playwrights.map((author) => author.style))];

  setSelectOptions(eraFilter, eras);
  setSelectOptions(regionFilter, regions);
  setSelectOptions(styleFilter, styles);
}

function renderAuthorPanel() {
  authorList.innerHTML = "";
  playwrights.forEach((author) => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = `author-item ${state.selectedAuthors.has(author.id) ? "selected" : ""}`;
    item.innerHTML = `
      <img loading="lazy" alt="Portrait of ${author.name}" />
      <div>
        <span class="author-item-name">${author.name}</span>
        <span class="author-item-meta">${author.country} · ${fmtSpan(author)}</span>
      </div>
    `;
    applyPortrait(item.querySelector("img"), author);
    item.addEventListener("click", () => {
      if (state.selectedAuthors.has(author.id)) {
        state.selectedAuthors.delete(author.id);
      } else {
        state.selectedAuthors.add(author.id);
      }
      renderAuthorPanel();
      render();
    });
    authorList.appendChild(item);
  });
}

function syncAxisScroll() {
  axis.style.transform = `translateX(${-timelineScroll.scrollLeft}px)`;
}

function render() {
  const pxPerYear = state.pxPerYear;
  const width = (maxYear - minYear) * pxPerYear + 240;
  const visibleAuthors = playwrights.filter(authorPassesFilters);
  const visibleAuthorIds = new Set(visibleAuthors.map((author) => author.id));

  [axis, authorsContent, eventsContent].forEach((el) => {
    el.style.width = `${width}px`;
  });

  axis.innerHTML = "";
  authorsContent.innerHTML = "";
  eventsContent.innerHTML = "";

  const step = state.top100 ? 25 : 50;
  for (let year = Math.floor(minYear / step) * step; year <= maxYear; year += step) {
    const marker = document.createElement("div");
    marker.className = "year-marker";
    marker.style.left = `${yearToX(year, pxPerYear)}px`;
    marker.textContent = fmtYear(year);
    axis.appendChild(marker);
  }

  visibleAuthors.forEach((author, index) => {
    const bar = document.createElement("button");
    bar.type = "button";
    bar.className = "author-bar";
    bar.style.background = `linear-gradient(130deg, ${author.color}, #fff6ec)`;
    bar.style.left = `${yearToX(author.born, pxPerYear)}px`;
    bar.style.top = `${8 + index * 56}px`;
    bar.style.width = `${Math.max((author.died - author.born) * pxPerYear, 64)}px`;

    bar.innerHTML = `
      <img loading="lazy" />
      <div>
        <strong>${author.name}</strong>
        <span>${fmtSpan(author)}</span>
      </div>
    `;

    applyPortrait(bar.querySelector("img"), author);
    bar.addEventListener("click", () => showAuthorModal(author));
    authorsContent.appendChild(bar);
  });

  authorsContent.style.minHeight = `${Math.max(visibleAuthors.length * 58 + 22, 120)}px`;

  const visibleAuthorNames = new Set(visibleAuthors.map((author) => author.name));
  const playEventsBase = state.top100 ? top100Plays : allPlayEvents;
  const playEvents = playEventsBase.filter((event) => visibleAuthorNames.has(event.author));
  const lifeEvents = allLifeEvents.filter((event) => visibleAuthorIds.has(event.authorId));

  const combinedEvents = [
    ...(state.showPlays ? playEvents.map((event) => ({ ...event, eventType: "play", className: "play" })) : []),
    ...(state.showGlobal ? globalEvents.map((event) => ({ ...event, eventType: "global", className: "global" })) : []),
    ...(state.showLife ? lifeEvents.map((event) => ({ ...event, eventType: "life", className: "life" })) : []),
  ].sort((a, b) => a.year - b.year || a.eventType.localeCompare(b.eventType));

  const baseWidth = window.innerWidth < 900 ? 94 : 118;
  const rows = state.top100 ? 34 : 28;
  const rowIntervals = Array.from({ length: rows }, () => []);
  let maxRow = 0;

  combinedEvents.forEach((event) => {
    const x = yearToX(event.year, pxPerYear);
    const text = compactLabel(event.eventType, event);
    const labelWidth = Math.min(baseWidth + 36, Math.max(baseWidth, Math.round(text.length * 5.3)));
    const options = [
      { side: "right", start: x + 8, end: x + 8 + labelWidth },
      { side: "left", start: x - 8 - labelWidth, end: x - 8 },
    ];

    let placement = null;
    for (let row = 0; row < rows && !placement; row += 1) {
      for (const option of options) {
        const hasOverlap = rowIntervals[row].some(
          (interval) => !(option.end + 6 < interval.start || option.start - 6 > interval.end)
        );
        if (!hasOverlap) {
          placement = { row, ...option };
          break;
        }
      }
    }

    if (!placement) {
      let bestRow = 0;
      let bestCount = Number.POSITIVE_INFINITY;
      for (let row = 0; row < rows; row += 1) {
        const count = rowIntervals[row].length;
        if (count < bestCount) {
          bestCount = count;
          bestRow = row;
        }
      }
      placement = { row: bestRow, ...options[0] };
    }

    rowIntervals[placement.row].push({ start: placement.start, end: placement.end });
    maxRow = Math.max(maxRow, placement.row);
    const dotY = 10 + placement.row * 28;
    const labelY = dotY + 14;
    renderLinkedEvent(
      eventsContent,
      event,
      pxPerYear,
      event.className,
      dotY,
      labelY,
      event.eventType
    );

    const labelNode = eventsContent.lastElementChild;
    if (labelNode?.classList?.contains("event-label")) {
      labelNode.style.width = `${labelWidth}px`;
      labelNode.style.left = `${placement.start}px`;
      labelNode.style.marginLeft = "0";
    }
  });

  eventsContent.style.minHeight = `${Math.max(220, (maxRow + 1) * 30 + 48)}px`;

  hideHoverCard();
  syncAxisScroll();
}

async function showAuthorModal(author) {
  modalBody.innerHTML = `
    <div class="modal-head">
      <img class="modal-photo" alt="Portrait of ${author.name}" />
      <div>
        <p class="kicker">${author.city}</p>
        <h3>${author.name}</h3>
        <p>${fmtSpan(author)}</p>
        <p><a href="${wiki(author.wikiSlug)}" target="_blank" rel="noopener noreferrer">Wikipedia profile</a></p>
      </div>
    </div>
    <h4>Selected plays</h4>
    <ul>
      ${[...author.plays]
        .sort((a, b) => a.year - b.year)
        .map(
          (play) =>
            `<li>${fmtYear(play.year)}: <a href="${play.url}" target="_blank" rel="noopener noreferrer">${play.title}</a></li>`
        )
        .join("")}
    </ul>
    <h4>Life events</h4>
    <ul>
      ${[...author.lifeEvents]
        .sort((a, b) => a.year - b.year)
        .map(
          (event) =>
            `<li>${fmtYear(event.year)}: <a href="${event.url}" target="_blank" rel="noopener noreferrer">${event.label}</a></li>`
        )
        .join("")}
    </ul>
  `;

  applyPortrait(modalBody.querySelector(".modal-photo"), author);
  modal.showModal();
}

setupFilters();
renderAuthorPanel();
render();

scaleRange.addEventListener("input", () => {
  state.pxPerYear = Number(scaleRange.value);
  render();
});

top100Toggle.addEventListener("change", () => {
  state.top100 = top100Toggle.checked;
  render();
});

showPlaysToggle.addEventListener("change", () => {
  state.showPlays = showPlaysToggle.checked;
  render();
});

showGlobalToggle.addEventListener("change", () => {
  state.showGlobal = showGlobalToggle.checked;
  render();
});

showLifeToggle.addEventListener("change", () => {
  state.showLife = showLifeToggle.checked;
  render();
});

eraFilter.addEventListener("change", () => {
  state.era = eraFilter.value;
  render();
});

regionFilter.addEventListener("change", () => {
  state.region = regionFilter.value;
  render();
});

styleFilter.addEventListener("change", () => {
  state.style = styleFilter.value;
  render();
});

selectAllAuthors.addEventListener("click", () => {
  state.selectedAuthors = new Set(playwrights.map((author) => author.id));
  renderAuthorPanel();
  render();
});

clearAuthors.addEventListener("click", () => {
  state.selectedAuthors = new Set();
  renderAuthorPanel();
  render();
});

timelineScroll.addEventListener("scroll", syncAxisScroll);

document.getElementById("todayBtn").addEventListener("click", () => {
  const x = yearToX(1900, state.pxPerYear);
  timelineScroll.scrollTo({ left: Math.max(0, x - 100), behavior: "smooth" });
});

closeModal.addEventListener("click", () => {
  modal.close();
});

closeEventModal.addEventListener("click", () => {
  eventModal.close();
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

eventModal.addEventListener("click", (event) => {
  if (event.target === eventModal) {
    eventModal.close();
  }
});
