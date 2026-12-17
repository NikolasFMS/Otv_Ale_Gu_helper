export interface LocalizedCardEn {
  category: string;
  questions: { text: string; comment: string }[];
}

export const CARDS_EN_PART_1: Record<number, LocalizedCardEn> = {
  1: {
    category: 'Heart',
    questions: [
      {
        text: 'How fast does a hummingbird’s heart beat? (bpm)',
        comment: 'Some animals have an even faster pulse: the Etruscan shrew’s heart can beat up to 1,511 times per minute.',
      },
      {
        text: 'Maximum weight of an African elephant’s heart. (kg)',
        comment: 'Its blood vessels can reach up to 3 meters in length.',
      },
      {
        text: 'Record survival time after a heart transplant. (years)',
        comment: 'In 2021, Dutchman Albert Swietser held the record, living with a transplanted heart since 1984.',
      },
      {
        text: 'Minimum weight of an adult human heart. (g)',
        comment: 'A woman’s heart weighs 250 to 320 g, while a man’s weighs 300 to 360 g.',
      },
      {
        text: 'How long was the longest cardiac arrest with a successful recovery? (min)',
        comment: 'It happened to Jacqueline Thomas and is recorded in Guinness World Records simply as the "Christmas Miracle".',
      },
      {
        text: 'How many hearts did a Barosaurus have according to the most popular theory?',
        comment: 'They were among the largest animals ever to walk the Earth.',
      },
    ],
  },
  2: {
    category: 'Olympic Games',
    questions: [
      {
        text: 'How many countries have competed in every Summer Olympics since 1896?',
        comment: 'Greece, Australia, France, Great Britain, and Switzerland.',
      },
      {
        text: 'World / Olympic high jump record. (cm)',
        comment: 'Set by Cuban athlete Javier Sotomayor in 1993.',
      },
      {
        text: 'How many Olympic medals does swimmer Michael Phelps have?',
        comment: '23 gold, 3 silver, and 2 bronze.',
      },
      {
        text: 'How old was the oldest Olympic competitor in history?',
        comment: 'Oscar Swahn competed in shooting at the 1920 Games.',
      },
      {
        text: 'How many sports were featured at the 1896 Summer Olympics?',
        comment: 'Winners received silver medals, and runners-up received bronze.',
      },
      {
        text: 'Record speed a swimmer can reach in the 50m freestyle. (km/h)',
        comment: 'As of 2024, the record holder is Brazilian swimmer César Cielo.',
      },
    ],
  },
  3: {
    category: 'Hollywood',
    questions: [
      {
        text: 'Quentin Tarantino’s IQ.',
        comment: 'Higher than 98% of the population.',
      },
      {
        text: 'How many on-screen kills did John Curtis / action hero accumulate across 40 films?',
        comment: 'He took down 87 of them at age 72 in The Expendables 2.',
      },
      {
        text: 'How long is the movie "Gone with the Wind"? (min)',
        comment: 'It ranks among the ten longest Hollywood films ever made.',
      },
      {
        text: 'How many Oscar nominations did "Titanic" receive?',
        comment: 'It won in 11 categories.',
      },
      {
        text: 'How tall is the letter "H" in the Hollywood Sign? (m)',
        comment: 'All the letters share the same height and width.',
      },
      {
        text: 'How many seats are in the Dolby Theatre (home of the Oscars)?',
        comment: 'It opened on Hollywood Boulevard in 2001.',
      },
    ],
  },
  4: {
    category: 'Board Games',
    questions: [
      {
        text: 'How often does the player with the white pieces win in chess? (%)',
        comment: 'Between beginners, however, White’s opening advantage largely disappears.',
      },
      {
        text: 'How many stones are in a traditional game of Go?',
        comment: 'A full set has 181 black and 180 white go-ishi stones.',
      },
      {
        text: 'How many wooden blocks are in a standard Jenga set?',
        comment: 'The record tower height achieved in Jenga is 32 stories.',
      },
      {
        text: 'Maximum number of terrain tiles used in a single Carcassonne game? (thousands)',
        comment: 'It required combining 139 copies of the base game.',
      },
      {
        text: 'How many train cars does each player receive in "Ticket to Ride"?',
        comment: 'City editions swap trains for buses (New York) or taxis (London).',
      },
      {
        text: 'How many board games were in the largest known collection? (thousands)',
        comment: 'It belonged to Ken Fondarow, an American board game designer.',
      },
    ],
  },
  5: {
    category: 'Love',
    questions: [
      {
        text: 'How many women did Don Juan famously seduce?',
        comment: 'Far more than Casanova’s 122.',
      },
      {
        text: 'What percentage of single men believe in love at first sight? (%)',
        comment: 'Compared to only 61% of women.',
      },
      {
        text: 'Maximum weight of love locks on the Pont des Arts in Paris. (tons)',
        comment: 'City officials removed them in 2014 after a section of the bridge railing collapsed under their weight.',
      },
      {
        text: 'How many times does the word "love" appear in Beatles songs?',
        comment: '113 of them are in "All You Need Is Love" alone.',
      },
      {
        text: 'How many characters die in Shakespeare’s "Romeo and Juliet"?',
        comment: 'Including Romeo and Juliet themselves.',
      },
      {
        text: 'Percentage of people in the US who expect to split the bill on a first date. (%)',
        comment: '68% expect the other person to at least offer to pay the check.',
      },
    ],
  },
  6: {
    category: 'Manga & Anime',
    questions: [
      {
        text: 'How many total episodes are in the "Naruto" anime?',
        comment: '220 of them are filler episodes that expand characters without advancing the main plot.',
      },
      {
        text: 'How many years (as of 2024) has the world’s longest-running anime been airing?',
        comment: 'It’s called "Sazae-san" and now has over 7,000 episodes.',
      },
      {
        text: 'How long does it take an average Japanese reader to finish a 300-page manga volume? (min)',
        comment: 'The average reader in Japan buys around 10–12 manga volumes per year.',
      },
      {
        text: 'How much did the highest-grossing anime film earn at the box office? ($M)',
        comment: '"Demon Slayer: Mugen Train" (2020) took the crown, surpassing "Spirited Away".',
      },
      {
        text: 'How old is Guts in the first volume of the "Berserk" manga?',
        comment: 'He first appeared as a character in 1988.',
      },
      {
        text: 'How many Angels appear in the iconic anime "Neon Genesis Evangelion"?',
        comment: 'Including Adam and Lilith. Originally, 28 were planned.',
      },
    ],
  },
  7: {
    category: 'Football',
    questions: [
      {
        text: 'Record number of goals scored in a single professional match.',
        comment: 'One team scored 149 own goals in protest against refereeing decisions.',
      },
      {
        text: 'How many panels make up a classic football (soccer ball)?',
        comment: '12 pentagons and 20 hexagons.',
      },
      {
        text: 'Record number of red cards shown in a single match (Claypole vs. Victoriano Arenas)?',
        comment: 'All 22 players on the pitch plus substitutes and coaches were sent off.',
      },
      {
        text: 'Record number of kicks in a penalty shootout as of 2024.',
        comment: 'In Tel Aviv, Dimona and Shimshon set a world record stretching 50 minutes.',
      },
      {
        text: 'Record attendance at a single football match. (thousands)',
        comment: 'Brazil vs. Uruguay at Maracanã Stadium in 1950.',
      },
      {
        text: 'How tall is the shortest professional footballer in history? (cm)',
        comment: 'Shared by two midfielders of the same height: Marcin Garuch (Poland) and Élton Gomes (Brazil).',
      },
    ],
  },
  8: {
    category: 'Japan',
    questions: [
      {
        text: 'What percentage of Japan’s land area is covered by forests? (%)',
        comment: 'By comparison, inland surface water covers only 0.8% of the country.',
      },
      {
        text: 'How many children were hospitalized after watching Episode 38 of Pokémon?',
        comment: 'Nintendo’s stock dropped 5% immediately following the incident.',
      },
      {
        text: 'How many underground tunnels connect JR East stations in Tokyo?',
        comment: 'They allow commuters to transfer between stations and lines without stepping outside.',
      },
      {
        text: 'How much did the heaviest sumo wrestler weigh? (kg)',
        comment: 'Orora Satoshi was originally born in Russia.',
      },
      {
        text: 'How many magnitude-5 earthquakes hit Japan each year?',
        comment: 'Around 3 earthquakes exceeding magnitude 7 also occur annually.',
      },
      {
        text: 'Height of Mount Fuji. (m)',
        comment: 'It is a dormant volcano whose last eruption took place in 1708.',
      },
    ],
  },
  9: {
    category: 'Plants',
    questions: [
      {
        text: 'Height of the tallest tree in the world. (m)',
        comment: 'It is a coast redwood in California whose exact location is kept secret to protect it from tourists.',
      },
      {
        text: 'Diameter of General Sherman, the world’s largest tree, at its widest point. (m)',
        comment: 'It isn’t the tallest, though — General Sherman stands 83 meters tall.',
      },
      {
        text: 'How many months can a desert cactus survive without water?',
        comment: 'Houseplant cacti still need watering every 3–4 weeks — they are different species!',
      },
      {
        text: 'How many aspen stems make up the single Pando organism? (thousands)',
        comment: 'Every tree in the grove is a genetically identical stem of one root system.',
      },
      {
        text: 'Diameter of the largest Rafflesia arnoldii flower. (cm)',
        comment: 'This giant blossom can weigh up to 11 kg.',
      },
      {
        text: 'How many sheets of paper can be made from an average pine tree? (thousands)',
        comment: 'Worldwide, 400 million tons of paper are produced every year.',
      },
    ],
  },
  10: {
    category: 'Superheroes',
    questions: [
      {
        text: 'How many superheroes were in the original Teen Titans lineup?',
        comment: 'Their leader is Robin, Batman’s first sidekick.',
      },
      {
        text: 'How much does Professor Hulk weigh? (kg)',
        comment: 'Meanwhile, Bruce Banner weighs only 58 kg.',
      },
      {
        text: 'How long are Wolverine’s claws? (cm)',
        comment: 'He has 3 claws in each hand.',
      },
      {
        text: 'How old is Captain America at the end of "Avengers: Endgame"?',
        comment: 'He was frozen in ice for 66 years and also traveled through time.',
      },
      {
        text: 'In how many films did Robert Downey Jr. play Iron Man?',
        comment: 'Including an uncredited cameo in "The Incredible Hulk".',
      },
      {
        text: 'After how many minutes does Spider-Man’s webbing dissolve?',
        comment: 'Peter Parker formulated his web fluid using ingredients found in a high school chemistry lab.',
      },
    ],
  },
  11: {
    category: 'Children',
    questions: [
      {
        text: 'How fast did young record-breaking drummer A. Y. Pritishi strike his drumsticks? (bpm)',
        comment: 'He set this world record at age 12.',
      },
      {
        text: 'How much does a newborn European foal weigh? (kg)',
        comment: 'Just two hours after birth, it can already walk beside its mother.',
      },
      {
        text: 'How many video games were in the world’s largest child-owned collection as of 2024?',
        comment: 'Every game is carefully stored in a catalogued registry.',
      },
      {
        text: 'Youngest age at which a child published their first book.',
        comment: 'Bella Dark wrote a story about a cat named Snowy that sold over 1,000 copies.',
      },
      {
        text: 'How many questions per day does an average five-year-old boy ask?',
        comment: 'Four-year-olds of both genders ask around 300 a day.',
      },
      {
        text: 'According to statistics, how many words does a two-year-old know?',
        comment: 'By age three, a child’s vocabulary can reach 1,000 words.',
      },
    ],
  },
  12: {
    category: 'Eyes',
    questions: [
      {
        text: 'What percentage of the world’s population has brown eyes? (%)',
        comment: 'Blue eyes occur in about 10% of people.',
      },
      {
        text: 'What is the highest recorded degree of nearsightedness? (diopters)',
        comment: 'The record belongs to Jan Miskovic from Slovakia.',
      },
      {
        text: 'Record eye diameter among deep-sea creatures. (cm)',
        comment: 'Belonging to an Antarctic colossal squid caught off the coast of New Zealand.',
      },
      {
        text: 'What percentage of men worldwide have color blindness? (%)',
        comment: 'Compared to only 0.5% of women.',
      },
      {
        text: 'How many eyelashes are on one upper eyelid?',
        comment: 'The lower eyelid only has around 80.',
      },
      {
        text: 'Maximum number of eyes a scorpion can have.',
        comment: 'Most species have 8 eyes.',
      },
    ],
  },
  13: {
    category: 'Insects',
    questions: [
      {
        text: 'Length of the longest insect in the world. (cm)',
        comment: 'This title is held by a giant stick insect.',
      },
      {
        text: 'How many legs does a giant centipede have?',
        comment: 'Not quite as many as you might expect, right?',
      },
      {
        text: 'Maximum estimated number of individuals of the rarest insect left in the wild.',
        comment: 'The Lord Howe Island stick insect.',
      },
      {
        text: 'How much DNA do humans share with fruit flies? (%)',
        comment: 'With chimpanzees, our DNA overlaps by 99%.',
      },
      {
        text: 'How many ant species exist on Earth? (thousands)',
        comment: 'And many species remain undiscovered.',
      },
      {
        text: 'How fast can a cockroach run? (km/h)',
        comment: 'It is the second-fastest running insect after the tiger beetle.',
      },
    ],
  },
  14: {
    category: 'World Records',
    questions: [
      {
        text: 'What is the heaviest weight ever lifted with a human tongue? (kg)',
        comment: 'Thomas Blackthorne’s world-famous feat involved holding a hook loaded with weights.',
      },
      {
        text: 'Record number of eggs balanced on the back of one hand.',
        comment: 'Set by Ibrahim Sadeq from Iraq.',
      },
      {
        text: 'How long did the longest recorded flatulence last? (sec)',
        comment: 'The first record holder was Bernard Clemmens from London.',
      },
      {
        text: 'Record number of people riding on a single motorcycle.',
        comment: 'Set in India — the team rode 1.2 km together.',
      },
      {
        text: 'Record number of lightning strikes survived by one person in a lifetime.',
        comment: 'American park ranger Roy Sullivan survived all of them.',
      },
      {
        text: 'Record number of one-finger push-ups.',
        comment: 'On the 125th repetition, Japanese athlete Lili Tanka broke his finger.',
      },
    ],
  },
  15: {
    category: 'Literature',
    questions: [
      {
        text: 'First hardcover print run of "Harry Potter and the Philosopher’s Stone". (copies)',
        comment: '200 went to bookstores and 300 were distributed to libraries.',
      },
      {
        text: 'Height of the Wall in "A Song of Ice and Fire". (m)',
        comment: 'Its length stretches 482 km.',
      },
      {
        text: 'How many years did it take Odysseus to return home?',
        comment: 'Only his dog recognized him at first.',
      },
      {
        text: 'Into how many languages has "The Little Prince" been translated?',
        comment: 'It is the most translated book after the Bible.',
      },
      {
        text: 'How old is Edward Cullen actually at the start of "Twilight"?',
        comment: 'When Bella meets him, she is only 17.',
      },
      {
        text: 'How many chapters did the Master write in "The Master and Margarita"?',
        comment: 'That was Bulgakov’s exact age in 1929 when he began writing the masterpiece.',
      },
    ],
  },
  16: {
    category: 'TV Series',
    questions: [
      {
        text: 'How many times did Ross say "We were on a break!" in "Friends"?',
        comment: 'Still not as frequent as Joey’s catchphrase "How you doin’?".',
      },
      {
        text: 'How many people did Walter White kill directly in "Breaking Bad"?',
        comment: 'Jesse killed five.',
      },
      {
        text: 'Average cost of one episode in the final season of "Game of Thrones". ($M)',
        comment: 'Each episode in Season 1 of "House of the Dragon" cost $20M.',
      },
      {
        text: 'How many passengers survived the plane crash in "Lost"?',
        comment: 'Plus one dog named Vincent.',
      },
      {
        text: 'How many employees worked at Dunder Mifflin in the finale of "The Office"?',
        comment: 'Including warehouse staff. Nine people were fired over the course of the show.',
      },
      {
        text: 'How many props for the series "O Clone" were purchased in Morocco?',
        comment: 'Latifa’s lavish wedding dress, for instance, was bought in Fez.',
      },
    ],
  },
  17: {
    category: 'Pasta & Noodles',
    questions: [
      {
        text: 'How many distinct shapes of pasta exist?',
        comment: 'Spaghetti remains the most popular shape worldwide.',
      },
      {
        text: 'What percentage of Italians eat pasta every single day? (%)',
        comment: 'Meanwhile, 37% eat pasta once a week or less.',
      },
      {
        text: 'When spaghetti is cooked al dente, what percentage of it is water? (%)',
        comment: 'Fully soft-cooked pasta absorbs up to 64% water.',
      },
      {
        text: 'Length of the world’s longest pasta strand in Guinness World Records. (m)',
        comment: 'The record was set in Japan in 2010.',
      },
      {
        text: 'Maximum load ever held by a bridge built from 1 kg of dry pasta. (kg)',
        comment: 'Engineering student teams worldwide compete in pasta-bridge contests.',
      },
      {
        text: 'How many meatballs were on the famous spaghetti plate in "Lady and the Tramp"?',
        comment: 'Tramp romantically lets Lady eat the last one.',
      },
    ],
  },
  18: {
    category: 'Video Games',
    questions: [
      {
        text: 'In what year was the classic mobile game "Snake" released?',
        comment: 'The original Snake launched on Nokia phones.',
      },
      {
        text: 'Record length of a continuous gaming marathon. (hours)',
        comment: '28-year-old Australian Okan Kaya played Call of Duty for over five straight days.',
      },
      {
        text: 'How many buttons and interactive inputs are on a PlayStation 5 controller?',
        comment: 'Including the touchpad, analog sticks, mute button, and PS button.',
      },
      {
        text: 'How many coins are in World 1-1 of the original "Super Mario Bros."?',
        comment: 'World 1-2 has 92 coins.',
      },
      {
        text: 'How many factions are in "Heroes of Might and Magic III: Armageddon’s Blade"?',
        comment: 'Each offers 7 recruitable creatures, totaling 144 heroes across the game.',
      },
      {
        text: 'How many songs were on the original "Guitar Hero" soundtrack?',
        comment: 'It went on to sell 1.5 million copies.',
      },
    ],
  },
  19: {
    category: 'Men',
    questions: [
      {
        text: 'How many times a day does the average man look in the mirror?',
        comment: 'Women, surprisingly, average only 16 times.',
      },
      {
        text: 'Length of the longest beard in history. (cm)',
        comment: 'It belonged to Norwegian-American Hans Langseth.',
      },
      {
        text: 'Average height of men in the Netherlands. (cm)',
        comment: 'The Dutch are considered the tallest nation in the world.',
      },
      {
        text: 'How many minutes per day does a man statistically spend admiring women?',
        comment: 'Statistically, about 10 different women per day.',
      },
      {
        text: 'Average weight of a male brain. (g)',
        comment: 'Starting at age 40, men lose about 2.85 g of brain mass per year.',
      },
      {
        text: 'At what age were Spartan men allowed to live in their own private home?',
        comment: 'Before that, they lived in communal barracks and needed military permission to leave.',
      },
    ],
  },
  20: {
    category: 'Architecture',
    questions: [
      {
        text: 'How many floors are in the Burj Khalifa, the tallest building in the world?',
        comment: 'The 148th floor houses one of the highest observation decks on Earth.',
      },
      {
        text: 'How many hundreds of rooms are in the Palace of Versailles?',
        comment: 'The kitchen was so far from the dining hall that the king often ate cold food.',
      },
      {
        text: 'Height of the world’s tallest floral structure. (m)',
        comment: 'Built in Dubai Miracle Garden, taking 70 days to construct.',
      },
      {
        text: 'How tall was the tallest house of playing cards ever built? (cm)',
        comment: 'Built by American Bryan Berg in 2007.',
      },
      {
        text: 'How many steps led to the top of Notre-Dame de Paris before the fire?',
        comment: 'Its largest tower bell, Emmanuel, weighs 13 tons.',
      },
      {
        text: 'How many columns did the Parthenon have?',
        comment: '46 outer columns and 23 inner columns.',
      },
    ],
  },
  21: {
    category: 'Words',
    questions: [
      {
        text: 'How many letters are in the longest German dictionary word?',
        comment: 'It is Kraftfahrzeug-Haftpflichtversicherung (motor vehicle liability insurance).',
      },
      {
        text: 'How many letters are in the longest British town name featured in a crossword?',
        comment: 'Llanfairpwllgwyngyllgogerychwyrndrobwllllantysiliogogogoch in Wales.',
      },
      {
        text: 'Average keyboard typing speed. (words per minute)',
        comment: 'Average silent reading speed is 238 words per minute.',
      },
      {
        text: 'How many words in Russian start with the letter "Й"?',
        comment: 'In daily speech, people rarely use more than five (iodine, yogurt, yoga, iota, Yoshkar-Ola).',
      },
      {
        text: 'How many letters are in the Rotokas alphabet spoken on Bougainville Island?',
        comment: 'Rotokas also has one of the smallest consonant inventories on Earth: only six or seven.',
      },
      {
        text: 'In what year was the Russian letter "Ё" first printed in a book?',
        comment: 'In Ivan Dmitriev’s collection "My Trifles".',
      },
    ],
  },
  22: {
    category: 'Government',
    questions: [
      {
        text: 'How old was the oldest president in history? (years)',
        comment: 'Hastings Banda led Malawi from 1966 to 1994.',
      },
      {
        text: 'Longest verifiable reign of a monarch in history. (years)',
        comment: 'Sobhuza II, Paramount Chief and later King of Swaziland.',
      },
      {
        text: 'How many independent realms does the British monarch head as of 2024?',
        comment: 'Including the Bahamas, Saint Lucia, and Jamaica.',
      },
      {
        text: 'How many years was Muammar Gaddafi in power in Libya?',
        comment: 'From 1969 to 2011.',
      },
      {
        text: 'Maximum estimated number of impostors who claimed to be Tsar Peter III.',
        comment: 'Yemelyan Pugachev became the most famous of them in Russian history.',
      },
      {
        text: 'At what age did Cleopatra die? (years)',
        comment: 'She ruled Egypt for 21 of those years.',
      },
    ],
  },
  23: {
    category: 'Fruits & Vegetables',
    questions: [
      {
        text: 'What percentage of a melon is water? (%)',
        comment: 'Another 8% is natural sugar.',
      },
      {
        text: 'How many seeds are in a medium-sized pumpkin?',
        comment: 'They are also packed with dietary fiber.',
      },
      {
        text: 'How many grapes are needed to make one 0.75L bottle of Riesling wine?',
        comment: 'Ice wine takes about 15 kg of grapes for just 350 ml.',
      },
      {
        text: 'What percentage of daily Vitamin C is in one medium orange? (%)',
        comment: 'Papaya, kiwi, and Brussels sprouts actually contain much more Vitamin C.',
      },
      {
        text: 'Weight of a typical large jackfruit / world record category fruit. (kg)',
        comment: 'Jackfruit is the largest tree-borne fruit and can grow dramatically larger than ordinary fruit.',
      },
      {
        text: 'How many weeks does an apple stay fresh in a refrigerator?',
        comment: 'With cold-storage treatment, apples can sit in warehouses for up to a year.',
      },
    ],
  },
  24: {
    category: 'Fantasy & Sci-Fi',
    questions: [
      {
        text: 'How many wizarding schools exist in the "Harry Potter" universe?',
        comment: 'Only 3 appear in the books; J. K. Rowling revealed the rest in interviews.',
      },
      {
        text: 'How many Jedi in the first 6 "Star Wars" episodes wield a purple lightsaber?',
        comment: 'Only Mace Windu.',
      },
      {
        text: 'Average height of a Hobbit in Middle-earth. (cm)',
        comment: 'Tolkien described hobbits as short, stout, and sturdy folk.',
      },
      {
        text: 'How many Godzilla movies have been made?',
        comment: '33 of them were produced in Japan.',
      },
      {
        text: 'How many unique named Spider-People appear in "Spider-Man: Across the Spider-Verse"?',
        comment: 'Counting background variants, there are around 630.',
      },
      {
        text: 'Maximum length of a sandworm in "Dune". (m)',
        comment: 'Roughly 14 times the length of a blue whale.',
      },
    ],
  },
  25: {
    category: 'Women',
    questions: [
      {
        text: 'Average height of women in Nepal. (cm)',
        comment: 'By comparison, the average in Germany is 166 cm.',
      },
      {
        text: 'How many women had been to space as of 2024?',
        comment: 'Studies project women will make up to 33% of astronauts in the near future.',
      },
      {
        text: 'Record number of female heads of state/government serving simultaneously worldwide.',
        comment: 'In 1960, officially no woman held such an office.',
      },
      {
        text: 'IQ of Marilyn vos Savant, former Guinness record holder for highest IQ.',
        comment: 'The American author and columnist held the record for years.',
      },
      {
        text: 'How many women have received a Nobel Prize?',
        comment: 'Over half of those awards were in Peace and Literature.',
      },
      {
        text: 'How many women appeared on the 2024 Forbes Billionaires list?',
        comment: 'The highest-ranked woman was Françoise Bettencourt Meyers and family at #15.',
      },
    ],
  },
  26: {
    category: 'Sahara Desert',
    questions: [
      {
        text: 'Highest air temperature ever recorded in the Sahara. (°C)',
        comment: 'Measured in Libya in 1922.',
      },
      {
        text: 'What percentage of Earth’s total land area does the Sahara cover? (%)',
        comment: 'Nearly 2 million nomadic people live across the Sahara.',
      },
      {
        text: 'Across how many countries does the Sahara Desert stretch?',
        comment: 'The desert also expands southward by 5–10 km every year.',
      },
      {
        text: 'How many times could Germany fit inside the Sahara Desert?',
        comment: 'The Sahara is almost as large as the entire country of China.',
      },
      {
        text: 'Height from base to peak of the tallest sand dune in the Sahara. (m)',
        comment: 'It is located in Algeria.',
      },
      {
        text: 'How many hours long is the shortest daylight day in Cairo?',
        comment: 'It falls on the winter solstice, December 21.',
      },
    ],
  },
  27: {
    category: 'Chocolate',
    questions: [
      {
        text: 'How many calories are in a 100g Toblerone chocolate bar?',
        comment: 'Most adults consume around 2,000 calories per day.',
      },
      {
        text: 'How much chocolate does the average Swiss person eat per year? (kg)',
        comment: 'More than a Milky Way bar every single day.',
      },
      {
        text: 'How many candy colors come in a standard pack of M&M’s?',
        comment: 'Blue is the most common color, followed by orange.',
      },
      {
        text: 'Melting point of chocolate. (°C)',
        comment: 'Researchers found hot chocolate tastes richest when drunk from an orange cup.',
      },
      {
        text: 'Lethal dose of dark chocolate for a Yorkshire Terrier. (g)',
        comment: 'Even a single square can cause severe poisoning.',
      },
      {
        text: 'How many different toys were released when Kinder Surprise first debuted?',
        comment: 'Originally, every single toy was painted by hand.',
      },
    ],
  },
  28: {
    category: 'Cartoons',
    questions: [
      {
        text: 'How many animated feature films are in "The Three Bogatyrs" series?',
        comment: 'One of them is dedicated entirely to Julius the talking horse.',
      },
      {
        text: 'How old is Mr. Burns in "The Simpsons"?',
        comment: 'Though he insists to everyone that he is 81.',
      },
      {
        text: 'How many characters were originally planned for "Kikoriki" (Smeshariki)?',
        comment: 'Early concepts like a bulldog nanny and a green bear never made the final cast.',
      },
      {
        text: 'How many drops of valerian were served in Gromozeka’s coffee in "The Mystery of the Third Planet"?',
        comment: 'He had specifically asked for 400!',
      },
      {
        text: 'In how many shorts did Chip ’n’ Dale appear before getting their own TV series?',
        comment: 'They spent most of those cartoons playing pranks on Donald Duck.',
      },
      {
        text: 'How many puppets were used in Tim Burton’s "Corpse Bride"?',
        comment: 'Only 30 of them were main character models.',
      },
    ],
  },
  29: {
    category: 'Africa',
    questions: [
      {
        text: 'How many countries and territories are in Africa?',
        comment: 'More than on any other continent.',
      },
      {
        text: 'Average height of an adult Pygmy man. (cm)',
        comment: 'Pygmy communities live in regions of Uganda, Rwanda, and Congo.',
      },
      {
        text: 'Top running speed of an ostrich. (km/h)',
        comment: 'They are among the fastest land creatures and the fastest running birds.',
      },
      {
        text: 'How many wild cat species live in Africa?',
        comment: 'Neither tigers nor jaguars are native to Africa.',
      },
      {
        text: 'How many years did Nelson Mandela spend in prison?',
        comment: 'He received the Nobel Peace Prize in 1993.',
      },
      {
        text: 'How many independent countries existed in Africa in 1950?',
        comment: 'Egypt, Ethiopia, Liberia, the Union of South Africa, and the Emirate of Cyrenaica.',
      },
    ],
  },
  30: {
    category: 'History',
    questions: [
      {
        text: 'Height of the Colossus of Rhodes. (m)',
        comment: 'It collapsed during an earthquake in 226 BC.',
      },
      {
        text: 'How many Crusades to the East occurred (including Children’s and Shepherds’ Crusades)?',
        comment: 'The Shepherds’ Crusade happened twice.',
      },
      {
        text: 'Tallest statue on Easter Island. (m)',
        comment: '"El Gigante" still lies unfinished in the Rano Raraku quarry.',
      },
      {
        text: 'How many times was Julius Caesar stabbed?',
        comment: 'Around 60 conspirators took part in the assassination plot.',
      },
      {
        text: 'Length of the Great Wall of China as a percentage of Earth’s equator. (%)',
        comment: 'The wall consists of many distinct sections built across different dynasties.',
      },
      {
        text: 'How many crew members set sail on Magellan’s circumnavigation expedition?',
        comment: 'Only 18 made it back to Spain.',
      },
    ],
  },
};
