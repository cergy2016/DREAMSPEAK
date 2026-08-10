import { Story } from '../types';

export const storiesData: Story[] = [
  {
    id: 'monkeys-paw',
    title: "The Monkey's Paw",
    author: 'W. W. Jacobs',
    category: 'Horror & Mystery',
    level: 'B2',
    duration: 15,
    accent: 'British English',
    narrator: 'Arthur',
    rating: 5.0,
    premium: false,
    desc: 'A chilling classic supernatural horror story. A cursed talisman grants three wishes to a quiet English family, but interfering with fate brings only sorrow.',
    cover: "url('/src/assets/images/monkeys_paw_cover_1786376076405.jpg') center/cover no-repeat",
    icon: 'M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07',
    isRealAudio: true,
    sections: [
      {
        id: 'intro',
        audioKey: 'intro',
        title: 'Introduction',
        label: 'Intro',
        transcript: [
          'Welcome to this audio presentation of "The Monkey\'s Paw" by W. W. Jacobs.',
          'First published in 1902, "The Monkey\'s Paw" stands as one of the most famous supernatural horror stories in English literature.',
          'Set in a quiet, isolated English home known as Laburnam Villa, the story revolves around the White family—Mr. and Mrs. White and their adult son, Herbert.',
          'When a retired Sergeant-Major returns from India carrying a cursed talisman that grants three wishes to three separate men, he warns the family that interfering with fate brings only sorrow.',
          'Listen closely as a cozy evening by the fire slowly turns into a terrifying descent into grief, temptation, and horror.'
        ],
        vocab: [
          { word: 'Talisman', trans: 'An object held to act as a charm to avert evil and bring good fortune.', ex: 'The sergeant-major brought a strange talisman.' },
          { word: 'Supernatural', trans: 'Attributed to some force beyond scientific understanding or the laws of nature.', ex: 'It is a famous supernatural horror story.' }
        ],
        questions: [
          { q: 'Where is the story set?', a: 'In a quiet, isolated English home called Laburnam Villa.' },
          { q: 'Who brought the talisman to the White family?', a: 'Sergeant-Major Morris.' }
        ]
      },
      {
        id: 'part1',
        audioKey: 'part1',
        title: 'Part 1: The Visitor and the Talisman',
        label: 'Part 1',
        transcript: [
          'Without, the night was cold and wet, but in the small parlour of Laburnam Villa the blinds were drawn and the fire burned brightly. Father and son were at chess, the former putting his king into such sharp and unnecessary perils that it even provoked comment from the white-haired old lady knitting placidly by the fire.',
          '“There he is,” said Herbert White, as the gate banged to loudly and heavy footsteps came toward the door.',
          'The new arrival was a tall, burly man, beady of eye and rubicund of visage—Sergeant-Major Morris. At the third glass of whiskey his eyes got brighter, and he began to speak of wild scenes and doughty deeds, of wars and plagues and strange peoples in India.',
          '“What was that you started telling me the other day about a monkey’s paw or something, Morris?” asked Mr. White.',
          '“To look at,” said the sergeant-major, fumbling in his pocket, “it’s just an ordinary little paw, dried to a mummy. It had a spell put on it by an old fakir—a very holy man. He wanted to show that fate ruled people’s lives, and that those who interfered with it did so to their sorrow. He put a spell on it so that three separate men could each have three wishes from it.”',
          '“And did you really have the three wishes granted?” asked Mrs. White.',
          '“I did,” said the sergeant-major, and his glass tapped against his strong teeth. “The first man had his three wishes. The first two I don’t know, but the third was for death. That’s how I got the paw.”'
        ],
        vocab: [
          { word: 'Rubicund', trans: 'Having a ruddy or reddish complexion.', ex: 'Rubicund of visage.' },
          { word: 'Visage', trans: "A person's face, facial features, or expression.", ex: 'His visage was weathered.' },
          { word: 'Doughty', trans: 'Brave, persistent, and courageous.', ex: 'He spoke of doughty deeds in battle.' },
          { word: 'Fakir', trans: 'A Muslim or Hindu religious ascetic who lives on alms or performs mystical feats.', ex: 'Enchanted by an old fakir.' }
        ],
        questions: [
          { q: 'Who is the visitor at Laburnam Villa?', a: 'Sergeant-Major Morris, a tall, burly man who has recently returned from India.' },
          { q: 'What does Sergeant-Major Morris tell the Whites about the monkey’s paw?', a: 'He says it was enchanted by a fakir to grant three wishes to three separate men, to prove that interfering with fate brings sorrow.' },
          { q: 'How did Morris come to possess the paw?', a: "The previous owner's third wish was for death, which is how Morris obtained it." }
        ]
      },
      {
        id: 'part2',
        audioKey: 'part2',
        title: 'Part 2: The First Wish',
        label: 'Part 2',
        transcript: [
          'The soldier took the paw and, dangling it between his forefinger and thumb, suddenly threw it upon the fire. White, with a slight cry, stooped down and snatched it off.',
          '“Better let it burn,” said the soldier solemnly. “If you keep it, don’t blame me for what happens. Pitch it on the fire again like a sensible man.”',
          'After their guest had departed for his train, Herbert joked, “Why, we’re going to be rich, and famous, and happy! Wish to be an emperor, father, to begin with.”',
          'Mr. White took the paw from his pocket and eyed it dubiously. “I don’t know what to wish for, and that’s a fact. It seems to me I’ve got all I want.”',
          '“If you only cleared the house, you’d be quite happy, wouldn’t you?” said Herbert. “Well, wish for two hundred pounds, then; that’ll just do it.”',
          'His father held up the talisman. “I wish for two hundred pounds,” said the old man distinctly.',
          'A fine crash from the piano greeted the words, interrupted by a shuddering cry from the old man.',
          '“It moved!” he cried, with a glance of disgust at the object as it lay on the floor. “As I wished, it twisted in my hand like a snake.”'
        ],
        vocab: [
          { word: 'Dubiously', trans: 'In a manner expressing hesitation, doubt, or mistrust.', ex: 'He eyed the paw dubiously.' },
          { word: 'Credulity', trans: 'A tendency to be too ready to believe that something is real or true; gullibility.', ex: 'They laughed at their own credulity.' },
          { word: 'Talisman', trans: 'An object held to act as a charm to avert evil and bring good fortune.', ex: 'His father held up the talisman.' }
        ],
        questions: [
          { q: 'What does Sergeant-Major Morris try to do with the paw before leaving?', a: 'He throws it into the fire and tells Mr. White to let it burn.' },
          { q: 'What does Herbert suggest his father wish for?', a: 'Herbert suggests wishing for two hundred pounds to pay off the mortgage on the house.' },
          { q: 'What happens when Mr. White makes the first wish?', a: 'The paw twists in his hand like a snake, accompanied by a crash from the piano, leaving him shaken.' }
        ]
      },
      {
        id: 'part3',
        audioKey: 'part3',
        title: 'Part 3: The Price of the Wish',
        label: 'Part 3',
        transcript: [
          'In the brightness of the wintry sun next morning, they laughed at their fears. Herbert set off for his work at the factory, making light of the previous night’s events.',
          'Later that afternoon, Mrs. White noticed a well-dressed stranger wearing a glossy new silk hat pacing outside their gate in an undecided fashion. At last, he entered and was brought into the parlour.',
          '“I was asked to call,” he said at last, ill at ease. “I come from Maw and Meggins.”',
          'The old lady started. “Is anything the matter? Has anything happened to Herbert?”',
          '“Badly hurt,” the visitor said quietly, “but he is not in any pain.”',
          '“Oh, thank God!” said the old woman. She broke off suddenly as the sinister meaning dawned upon her.',
          '“He was caught in the machinery,” said the visitor at length. “The firm wished me to convey their sincere sympathy with you in your great loss. They disclaim all responsibility, but in consideration of your son’s services, they wish to present you with a certain sum as compensation.”',
          'Mr. White’s dry lips shaped the words: “How much?”',
          '“Two hundred pounds,” was the answer.',
          'Unconscious of his wife’s shriek, the old man put out his hands like a sightless man and dropped, a senseless heap, to the floor.'
        ],
        vocab: [
          { word: 'Avaricious', trans: 'Having or showing an extreme greed for wealth or material gain.', ex: 'They were not an avaricious family.' },
          { word: 'Furtively', trans: 'Done in a quiet, secretive, or surreptitious way to avoid notice.', ex: 'He looked at them furtively.' },
          { word: 'Sinister', trans: 'Giving the impression that something harmful or evil is happening or will happen.', ex: 'The sinister meaning dawned upon her.' }
        ],
        questions: [
          { q: 'Who arrives at the White’s home the afternoon after the wish?', a: 'A well-dressed stranger from Herbert’s employer, Maw and Meggins.' },
          { q: 'What news does the stranger bring about Herbert?', a: 'Herbert was caught in the machinery at the factory and killed.' },
          { q: 'What is the amount of compensation the firm offers the Whites?', a: 'They offer exactly two hundred pounds.' }
        ]
      },
      {
        id: 'part4',
        audioKey: 'part4',
        title: 'Part 4: The Second Wish',
        label: 'Part 4',
        transcript: [
          'Days passed, and the hopeless resignation of the old settled over the house. About a week after the burial, the old man awoke in the night to the sound of his wife weeping at the window. Suddenly, she came stumbling across the room toward him.',
          '“The paw!” she cried wildly. “The monkey’s paw! Why didn’t I think of it before? We’ve only had one wish!”',
          '“Was not that enough?” he demanded fiercely.',
          '“No!” she cried triumphantly. “We’ll have one more. Go down and get it quickly, and wish our boy alive again!”',
          'The man sat up in bed, aghast. “He has been dead ten days, and besides—I could only recognize him by his clothing. If he was too terrible for you to see then, how now?”',
          '“Bring him back!” cried the old woman, dragging him toward the door. “Do you think I fear the child I have nursed?”',
          'Trembling with a horrible fear, the old man went down in the dark and retrieved the talisman from the parlour. He raised his hand.',
          '“I wish my son alive again,” he faltered.',
          'The talisman fell to the floor. They sat in the oppressive darkness, listening to the ticking of the clock, waiting.'
        ],
        vocab: [
          { word: 'Apathy', trans: 'Lack of interest, enthusiasm, or concern; listlessness.', ex: 'A feeling of apathy replaced their grief.' },
          { word: 'Aghast', trans: 'Filled with horror or amazement; shocked.', ex: 'The man sat up in bed, aghast.' },
          { word: 'Mutilated', trans: 'Severely damaged or disfigured.', ex: 'His body had been severely mutilated.' }
        ],
        questions: [
          { q: 'What does Mrs. White realize they can do with the monkey’s paw?', a: 'She realizes they still have two wishes left and wants to wish Herbert back to life.' },
          { q: 'Why is Mr. White afraid to make the second wish?', a: 'He is terrified of what Herbert will look like after being dead and mutilated for ten days.' },
          { q: 'What is Mr. White’s second wish?', a: 'He wishes, "I wish my son alive again."' }
        ]
      },
      {
        id: 'part5',
        audioKey: 'part5',
        title: 'Part 5: The Knocking at the Door',
        label: 'Part 5',
        transcript: [
          'A match went out at the foot of the stairs, and at the same moment, a knock, so quiet and stealthy as to be scarcely audible, sounded on the front door.',
          'The matches fell from his hand. A second knock resounded through the house.',
          '“It’s Herbert!” Mrs. White screamed. “It’s Herbert!” She ran to the door, but her husband caught her by the arm, holding her tightly.',
          '“For God’s sake don’t let it in!” cried the old man, trembling.',
          '“You’re afraid of your own son!” she cried, struggling violently. “Let me go. I’m coming, Herbert; I’m coming!”',
          'A perfect fusillade of knocks reverberated through the house. The old woman dragged a chair against the door to reach the top bolt. He heard the creaking of the bolt as it came slowly back.',
          'In terror, her husband was on his hands and knees, groping wildly on the floor in search of the paw. If he could only find it before the thing outside got in!',
          'He found the monkey’s paw and frantically breathed his third and last wish.',
          'The knocking ceased suddenly. The door flew open. A cold wind rushed up the staircase, and a long, loud wail of disappointment and misery from his wife gave him courage to run down to her side.',
          'The street lamp flickering opposite shone on a quiet and deserted road.'
        ],
        vocab: [
          { word: 'Stealthy', trans: 'Behaving, done, or made in a cautious and surreptitious manner.', ex: 'A knock, so quiet and stealthy.' },
          { word: 'Fusillade', trans: 'A rapid, continuous series of loud noises or strikes.', ex: 'A fusillade of knocks resounded.' },
          { word: 'Reverberated', trans: 'Echoed repeatedly, as a loud sound.', ex: 'The sound reverberated through the hallway.' }
        ],
        questions: [
          { q: 'What sound interrupts the silence in the house?', a: 'A quiet, stealthy knock sounds on the front door, growing into a loud fusillade of knocks.' },
          { q: 'What is Mr. White doing while his wife tries to open the door?', a: 'He is on his hands and knees frantically searching the floor for the monkey’s paw.' },
          { q: 'What happens immediately after Mr. White makes his third wish?', a: 'The knocking suddenly stops, the door opens to a cold wind, and the street outside is completely quiet and deserted.' }
        ]
      }
    ]
  },
  {
    id: 'selfish-giant',
    title: 'The Selfish Giant',
    author: 'Oscar Wilde',
    category: 'Fairy Tales',
    level: 'B1',
    duration: 15,
    accent: 'Irish English',
    narrator: 'Emily',
    rating: 5.0,
    premium: false,
    desc: "A gentle retelling of Oscar Wilde's beloved tale about a giant who learns that sharing brings spring back to his garden.",
    cover: "url('https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2L4 22h16L12 2zM12 8v8',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: "Chapter 1 — The Giant's Garden",
        label: 'Chapter 1',
        transcript: [
          "Every afternoon, as they were coming from school, the children used to go and play in the Giant's garden.",
          'It was a large lovely garden, with soft green grass.',
          'Here and there over the grass stood beautiful flowers like stars, and there were twelve peach-trees that in the spring-time broke out into delicate blossoms of pink and pearl, and in the autumn bore rich fruit.',
          'The birds sat on the trees and sang so sweetly that the children used to stop their games in order to listen to them.',
          '"How happy we are here!" they cried to each other.',
          'One day the Giant came back.',
          'He had been to visit his friend the Cornish ogre, and had stayed with him for seven years.',
          'After the seven years were over he had said all that he had to say, for his conversation was limited, and he determined to return to his own castle.',
          'When he arrived he saw the children playing in the garden.',
          '"What are you doing here?" he cried in a very gruff voice, and the children ran away.',
          '"My own garden is my own garden," said the Giant; "any one can understand that, and I will allow nobody to play in it but myself."',
          'So he built a high wall all round it, and put up a notice-board.',
          'TRESPASSERS WILL BE PROSECUTED',
          'He was a very selfish Giant.',
          'The poor children had now nowhere to play.',
          'They tried to play on the road, but the road was very dusty and full of hard stones, and they did not like it.',
          'They used to wander round the high wall when their lessons were over, and talk about the beautiful garden inside.',
          '"How happy we were there," they said to each other.'
        ],
        vocab: [
          { word: 'peach-tree', trans: 'a tree that grows peaches', ex: 'There were twelve peach-trees that in the spring-time broke out into delicate blossoms.' },
          { word: 'blossom', trans: 'the flower of a tree before the fruit forms', ex: 'The peach-trees broke out into delicate blossoms of pink and pearl.' },
          { word: 'delicate', trans: 'soft, fine, and easily damaged', ex: 'The blossoms were delicate, of pink and pearl.' },
          { word: 'gruff', trans: 'rough and unfriendly in voice', ex: '"What are you doing here?" he cried in a very gruff voice.' },
          { word: 'trespasser', trans: 'a person who enters land without permission', ex: 'The notice-board said: TRESPASSERS WILL BE PROSECUTED.' }
        ],
        questions: [
          { q: 'Where did the children play every afternoon?', a: "The children played in the Giant's garden every afternoon." },
          { q: 'What grew in the garden?', a: 'Soft green grass, beautiful flowers like stars, and twelve peach-trees grew in the garden.' },
          { q: 'How long had the Giant been away visiting his friend?', a: 'The Giant had been away for seven years visiting the Cornish ogre.' },
          { q: 'What did the Giant do when he saw the children?', a: 'He cried in a gruff voice, the children ran away, and he built a high wall with a notice-board.' },
          { q: 'Why did the children not like playing on the road?', a: 'The road was very dusty and full of hard stones, so the children did not like it.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Chapter 2 — Winter in the Garden',
        label: 'Chapter 2',
        transcript: [
          'Then the Spring came, and all over the country there were little blossoms and little birds.',
          'Only in the garden of the Selfish Giant it was still winter.',
          'The birds did not care to sing in it as there were no children, and the trees forgot to blossom.',
          'Once a beautiful flower put its head out from the grass, but when it saw the notice-board it was so sorry for the children that it slipped back into the ground again, and went off to sleep.',
          'The only people who were pleased were the Snow and the Frost.',
          '"Spring has forgotten this garden," they cried, "so we will live here all the year round."',
          'The Snow covered up the grass with her great white cloak, and the Frost painted all the trees silver.',
          'Then they invited the North Wind to stay with them, and he came.',
          'He was wrapped in furs, and he roared all day about the garden, and blew the chimney-pots down.',
          '"This is a delightful spot," he said, "we must ask the Hail on a visit."',
          'So the Hail came.',
          'Every day for three hours he rattled on the roof of the castle till he broke most of the slates, and then he ran round and round the garden as fast as he could go.',
          'He was dressed in grey, and his breath was like ice.',
          '"I cannot understand why the Spring is so late in coming," said the Selfish Giant, as he sat at the window and looked out at his cold white garden; "I hope there will be a change in the weather."',
          'But the Spring never came, nor the Summer.',
          'The Autumn gave golden fruit to every garden, but to the Giant\'s garden she gave none.',
          '"He is too selfish," she said.',
          'So it was always Winter there, and the North Wind, and the Hail, and the Frost, and the Snow danced about through the trees.'
        ],
        vocab: [
          { word: 'cloak', trans: 'a loose outer garment without sleeves', ex: 'The Snow covered up the grass with her great white cloak.' },
          { word: 'frost', trans: 'a thin white layer of ice on surfaces', ex: 'The Frost painted all the trees silver.' },
          { word: 'roar', trans: 'to make a loud, deep sound', ex: 'The North Wind roared all day about the garden.' },
          { word: 'rattle', trans: 'to make a rapid series of short sounds', ex: 'The Hail rattled on the roof of the castle.' },
          { word: 'slates', trans: 'flat pieces of stone used for roofs', ex: 'He broke most of the slates on the roof of the castle.' }
        ],
        questions: [
          { q: 'Why did the birds not sing in the Giant\'s garden?', a: 'The birds did not care to sing because there were no children in the garden.' },
          { q: 'What did the flower do when it saw the notice-board?', a: 'The flower was so sorry for the children that it slipped back into the ground and went to sleep.' },
          { q: 'Who were the only people pleased that it was still winter?', a: 'The Snow and the Frost were the only ones pleased.' },
          { q: 'What did the Hail do every day for three hours?', a: 'The Hail rattled on the roof of the castle till he broke most of the slates, then ran round the garden.' },
          { q: 'What did the Autumn say about the Giant?', a: 'The Autumn said, "He is too selfish," and gave no golden fruit to his garden.' }
        ]
      },
      {
        id: 'chapter3',
        audioKey: 'chapter3',
        title: 'Chapter 3 — The Children Return',
        label: 'Chapter 3',
        transcript: [
          'One morning the Giant was lying awake in bed when he heard some lovely music.',
          'It sounded so sweet to his ears that he thought it must be the King\'s musicians passing by.',
          'It was really only a little linnet singing outside his window, but it was so long since he had heard a bird sing in his garden that it seemed to him to be the most beautiful music in the world.',
          'Then the Hail stopped dancing over his head, and the North Wind ceased roaring, and a delicious perfume came to him through the open casement.',
          '"I believe the Spring has come at last," said the Giant; and he jumped out of bed and looked out.',
          'What did he see?',
          'He saw a most wonderful sight.',
          'Through a little hole in the wall the children had crept in, and they were sitting in the branches of the trees.',
          'In every tree that he could see there was a little child.',
          'And the trees were so glad to have the children back again that they had covered themselves with blossoms, and were waving their arms gently above the children\'s heads.',
          'The birds were flying about and twittering with delight, and the flowers were looking up through the green grass and laughing.',
          'It was a lovely scene, only in one corner it was still winter.',
          'It was the farthest corner of the garden, and in it was standing a little boy.',
          'He was so small that he could not reach up to the branches of the tree, and he was wandering all round it, crying bitterly.',
          'The poor tree was still quite covered with frost and snow, and the North Wind was blowing and roaring above it.',
          '"Climb up! little boy," said the Tree, and it bent its branches down as low as it could; but the boy was too tiny.',
          'And the Giant\'s heart melted as he looked out.',
          '"How selfish I have been!" he said; "now I know why the Spring would not come here.',
          'I will put that poor little boy on the top of the tree, and then I will knock down the wall, and my garden shall be the children\'s playground for ever and ever."',
          'He was really very sorry for what he had done.',
          'So he crept downstairs and opened the front door quite softly, and went out into the garden.',
          'But when the children saw him they were so frightened that they all ran away, and the garden became winter again.',
          'Only the little boy did not run, for his eyes were so full of tears that he did not see the Giant coming.',
          'And the Giant stole up behind him and took him gently in his hand, and put him up into the tree.',
          'And the tree broke at once into blossom, and the birds came and sang on it, and the little boy stretched out his two arms and flung them round the Giant\'s neck, and kissed him.',
          'And the other children, when they saw that the Giant was not wicked any longer, came running back, and with them came the Spring.',
          '"It is your garden now, little children," said the Giant, and he took a great axe and knocked down the wall.'
        ],
        vocab: [
          { word: 'linnet', trans: 'a small brown songbird', ex: 'It was really only a little linnet singing outside his window.' },
          { word: 'perfume', trans: 'a sweet, pleasant smell', ex: 'A delicious perfume came to him through the open casement.' },
          { word: 'casement', trans: 'a window that opens on a hinge at the side', ex: 'A delicious perfume came to him through the open casement.' },
          { word: 'crept', trans: 'past tense of creep — to move slowly and quietly', ex: 'Through a little hole in the wall the children had crept in.' },
          { word: 'bitterly', trans: 'in a way that shows deep sadness or pain', ex: 'He was wandering all round it, crying bitterly.' },
          { word: 'melted', trans: 'became soft with emotion; also, turned from solid to liquid', ex: 'The Giant\'s heart melted as he looked out.' }
        ],
        questions: [
          { q: 'What did the Giant hear that woke him?', a: 'The Giant heard a little linnet singing outside his window, which sounded like the most beautiful music in the world.' },
          { q: 'How did the children get into the walled garden?', a: 'The children crept in through a little hole in the wall.' },
          { q: 'Why was it still winter in one corner of the garden?', a: 'A little boy stood in the farthest corner, too small to reach the branches, so the tree was still covered with frost and snow.' },
          { q: 'What did the Giant decide to do after his heart melted?', a: 'The Giant decided to put the little boy on top of the tree, knock down the wall, and make his garden the children\'s playground for ever and ever.' },
          { q: 'What happened when the Giant put the little boy into the tree?', a: 'The tree broke at once into blossom, the birds came and sang, and the little boy kissed the Giant. The other children came running back, and with them came the Spring.' }
        ]
      },
      {
        id: 'chapter4',
        audioKey: 'chapter4',
        title: 'Chapter 4 — The Most Beautiful Flowers',
        label: 'Chapter 4',
        transcript: [
          'And when the people were going to market at twelve o\'clock they found the Giant playing with the children in the most beautiful garden they had ever seen.',
          'All day long they played, and in the evening they came to the Giant to bid him good-bye.',
          '"But where is your little companion?" he said: "the boy I put into the tree."',
          'The Giant loved him the best because he had kissed him.',
          '"We don\'t know," answered the children; "he has gone away."',
          '"You must tell him to be sure and come here to-morrow," said the Giant.',
          'But the children said that they did not know where he lived, and had never seen him before; and the Giant felt very sad.',
          'Every afternoon, when school was over, the children came and played with the Giant. But the little boy whom the Giant loved was never seen again.',
          'The Giant was very kind to all the children, yet he longed for his first little friend, and often spoke of him.',
          '"How I would like to see him!" he used to say.',
          'Years went over, and the Giant grew very old and feeble.',
          'He could not play about any more, so he sat in a huge armchair, and watched the children at their games, and admired his garden.',
          '"I have many beautiful flowers," he said; "but the children are the most beautiful flowers of all."',
          'One winter morning he looked out of his window as he was dressing.',
          'He did not hate the Winter now, for he knew that it was merely the Spring asleep, and that the flowers were resting.',
          'Suddenly he rubbed his eyes in wonder, and looked and looked.',
          'It certainly was a marvellous sight.',
          'In the farthest corner of the garden was a tree quite covered with lovely white blossoms.',
          'Its branches were all golden, and silver fruit hung down from them, and underneath it stood the little boy he had loved.',
          'Downstairs ran the Giant in great joy, and out into the garden. He hastened across the grass, and came near to the child.',
          'And when he came quite close his face grew red with anger, and he said, "Who hath dared to wound thee?"',
          'For on the palms of the child\'s hands were the prints of two nails, and the prints of two nails were on the little feet.',
          '"Who hath dared to wound thee?" cried the Giant; "tell me, that I may take my big sword and slay him."',
          '"Nay!" answered the child; "but these are the wounds of Love."',
          '"Who art thou?" said the Giant, and a strange awe fell on him, and he knelt before the little child.',
          'And the child smiled on the Giant, and said to him, "You let me play once in your garden, to-day you shall come with me to my garden, which is Paradise."',
          'And when the children ran in that afternoon, they found the Giant lying dead under the tree, all covered with white blossoms.'
        ],
        vocab: [
          { word: 'companion', trans: 'a person who is with you; a friend', ex: '"But where is your little companion?" he said.' },
          { word: 'feeble', trans: 'weak, without strength', ex: 'The Giant grew very old and feeble.' },
          { word: 'marvellous', trans: 'extremely good or surprising; wonderful', ex: 'It certainly was a marvellous sight.' },
          { word: 'wound', trans: 'an injury to the body', ex: '"Who hath dared to wound thee?"' },
          { word: 'awe', trans: 'a feeling of great respect mixed with wonder and fear', ex: 'A strange awe fell on him, and he knelt before the little child.' },
          { word: 'paradise', trans: 'a place of perfect happiness; heaven', ex: '"To-day you shall come with me to my garden, which is Paradise."' }
        ],
        questions: [
          { q: 'Who was the Giant\'s "little companion" and why did he love him best?', a: 'The little boy the Giant had put into the tree was his companion. The Giant loved him best because the boy had kissed him.' },
          { q: 'What did the Giant say about the children as he grew old?', a: 'The Giant said, "I have many beautiful flowers, but the children are the most beautiful flowers of all."' },
          { q: 'What marvellous sight did the Giant see one winter morning?', a: 'In the farthest corner of the garden, a tree was covered with white blossoms, its branches golden, silver fruit hanging down, and underneath stood the little boy he had loved.' },
          { q: 'What were on the child\'s hands and feet, and how did the child explain them?', a: 'The prints of two nails were on the child\'s hands and feet. The child said, "These are the wounds of Love."' },
          { q: 'What did the child invite the Giant to do, and what did the children find that afternoon?', a: 'The child invited the Giant to come to his garden, which is Paradise. The children found the Giant lying dead under the tree, covered with white blossoms.' }
        ]
      },
      {
        id: 'conclusion',
        audioKey: 'conclusion',
        title: 'Conclusion — Reflection and Review',
        label: 'Conclusion',
        transcript: [
          'You have now completed The Selfish Giant.',
          'Think about this question.',
          'What changed the Giant\'s heart?',
          'The Giant changed when he understood that sharing his garden brought happiness to the children and beauty back to the garden.',
          'Thank you for listening to Slow Story English.'
        ],
        vocab: [],
        reviewExpressions: [
          { phrase: 'All the year round', trans: 'during the whole year' },
          { phrase: 'For ever and ever', trans: 'forever' },
          { phrase: 'Come running back', trans: 'return quickly by running' },
          { phrase: 'Long to see someone', trans: 'strongly wish to see someone' },
          { phrase: 'The most beautiful of all', trans: 'more beautiful than everything else' }
        ],
        reviewQuestions: [
          { q: 'Why did the children originally love the Giant\'s garden?', a: 'The children loved the garden because it had soft green grass, beautiful flowers like stars, peach-trees with delicate blossoms, and birds that sang so sweetly that the children stopped their games to listen.' },
          { q: 'How did the Giant\'s selfishness affect the garden?', a: 'When the Giant built a wall and kept the children out, Spring never came. The Snow, Frost, North Wind, and Hail stayed all year round, and the trees forgot to blossom. It was always winter in the garden.' },
          { q: 'What is the main lesson of the story?', a: 'The main lesson is that selfishness brings coldness and emptiness, while sharing and kindness bring happiness, beauty, and the return of spring. The Giant learned this when his heart melted and he opened his garden to the children.' }
        ],
        questions: []
      }
    ]
  },
  {
    id: 'magi',
    title: 'The Gift of the Magi',
    author: 'O. Henry',
    category: 'Classic Fiction',
    level: 'B1',
    duration: 15,
    accent: 'American English',
    narrator: 'Thomas',
    rating: 5.0,
    premium: false,
    desc: 'A beautiful and emotional story about a young married couple who sacrifice their most prized possessions to buy Christmas gifts for each other.',
    cover: "url('https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M20 12v10H4V12M22 7H2v5h20V7M12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: "Chapter 1 — Della's Christmas Problem",
        label: 'Chapter 1',
        transcript: [
          'One dollar and eighty-seven cents. That was all Della had.',
          'Sixty cents of it was in pennies. She had saved the money little by little, bargaining with the grocer, the vegetable man, and the butcher. She had saved every penny she could.',
          'Three times Della counted the money.',
          'One dollar and eighty-seven cents.',
          'And tomorrow was Christmas.',
          'There was clearly nothing to do but fall down on the little couch and cry. So Della did.',
          'Della and her husband Jim lived in a small furnished flat that cost eight dollars a week. Jim earned twenty dollars a week, and their financial situation was difficult.',
          'Della looked out of the window. Tomorrow was Christmas Day, and she had only $1.87 with which to buy Jim a present.',
          'She had been saving every penny for months.',
          'She wanted to buy something special for Jim.',
          'Something fine and rare and valuable.',
          'Something worthy of him.',
          'The couple had two possessions they were especially proud of.',
          'Jim had a gold watch that had belonged to his father and grandfather.',
          'And Della had her beautiful hair.',
          'Her hair was long, brown, shining, and reached below her knees.',
          'Della suddenly looked at herself in the mirror.',
          'Then she had an idea.'
        ],
        vocab: [
          { word: 'pennies', trans: 'one-cent coins', ex: 'Sixty cents of it was in pennies.' },
          { word: 'grocer', trans: 'a person who sells food', ex: 'Bargaining with the grocer.' },
          { word: 'furnished', trans: 'containing furniture', ex: 'A small furnished flat.' },
          { word: 'possession', trans: 'something that belongs to someone', ex: 'The couple had two possessions.' },
          { word: 'worthy', trans: 'deserving something', ex: 'Something worthy of him.' }
        ],
        questions: [
          { q: 'How much money did Della have?', a: 'She had one dollar and eighty-seven cents.' },
          { q: 'What two possessions were especially valuable to the couple?', a: "Jim's gold watch and Della's beautiful hair." }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: "Chapter 2 — Della's Sacrifice",
        label: 'Chapter 2',
        transcript: [
          'Della stood in front of the mirror.',
          'She pulled down her long hair and let it fall to its full length.',
          'She knew exactly what she had to do.',
          'Della put on her old brown jacket and her old brown hat.',
          'Then she went into the street.',
          'She stopped in front of a shop.',
          'The sign said:',
          '"Madame Sofronie. Hair Goods of All Kinds."',
          'Della went upstairs.',
          '"Will you buy my hair?" she asked.',
          '"I buy hair," Madame Sofronie replied.',
          'Della\'s beautiful brown hair fell down like a cascade.',
          'Madame Sofronie examined it carefully.',
          '"Twenty dollars," she said.',
          '"Give it to me quickly," Della answered.',
          'For the next two hours, Della searched the stores for Jim\'s present.',
          'Finally, she found exactly what she wanted.',
          'It was a platinum fob chain for Jim\'s gold watch.',
          'It was simple, elegant, and valuable.',
          'Della immediately knew it was perfect.',
          'It was like Jim: quiet, simple, and valuable.',
          'The chain cost twenty-one dollars.',
          'Della hurried home with the remaining eighty-seven cents.',
          'At home, she began to repair her hair.',
          'She used curling irons and worked carefully.',
          'After forty minutes, her head was covered with tiny curls.',
          'She looked at herself in the mirror.',
          '"Oh, what could I do with a dollar and eighty-seven cents?" she asked herself.',
          'At seven o\'clock, dinner was ready.',
          'Jim would soon arrive.',
          'Della held the watch chain in her hand and waited.',
          'Then she heard Jim\'s footsteps on the stairs.',
          'Della became nervous.',
          'She whispered a little prayer:',
          '"Please God, make him think I am still pretty."'
        ],
        vocab: [
          { word: 'cascade', trans: 'something falling in a flowing mass', ex: 'Her hair fell down like a cascade.' },
          { word: 'fob chain', trans: 'a chain used to attach a watch', ex: 'A platinum fob chain.' },
          { word: 'platinum', trans: 'a valuable precious metal', ex: 'A shiny platinum chain.' },
          { word: 'elegant', trans: 'graceful and stylish', ex: 'It was simple, elegant, and valuable.' }
        ],
        questions: [
          { q: 'What did Della decide to sell?', a: 'She sold her beautiful long hair.' },
          { q: 'What did she buy for Jim?', a: 'A platinum fob chain for his gold watch.' }
        ]
      },
      {
        id: 'chapter3',
        audioKey: 'chapter3',
        title: "Chapter 3 — Jim's Surprise",
        label: 'Chapter 3',
        transcript: [
          'The door opened.',
          'Jim came in.',
          'He looked thin and very serious.',
          'He stopped inside the door.',
          'His eyes were fixed on Della.',
          'Della could not understand the expression on his face.',
          'Was he angry?',
          'Was he surprised?',
          'Was he disappointed?',
          'She became frightened.',
          'Then she went toward him.',
          '"Jim, darling," she said.',
          '"Don\'t look at me that way.',
          'I had my hair cut off and sold it because I couldn\'t have lived through Christmas without giving you a present."',
          '"My hair will grow again.',
          'You won\'t mind, will you?"',
          'Jim looked at her strangely.',
          '"You\'ve cut off your hair?"',
          '"Yes," Della replied.',
          '"I cut it off and sold it."',
          'She explained that she had done it because she loved him.',
          '"Nobody could ever count my love for you."',
          'Jim suddenly woke from his surprise.',
          'He hugged Della.',
          'Then he took a package from his coat pocket.',
          'He put it on the table.',
          '"Open it," he said.',
          'Della quickly tore off the paper.',
          'Then she screamed with happiness.',
          'But a moment later, she began to cry.',
          'Inside the package were beautiful combs.',
          'They were made of tortoise shell and decorated with jewels.',
          'They were the exact combs Della had admired for a long time in a shop window.',
          'She had always dreamed of owning them.',
          'Now they were hers.',
          'But her beautiful hair was gone.',
          'Della hugged the combs.',
          'Then she smiled through her tears.',
          '"My hair grows so fast, Jim!"'
        ],
        vocab: [
          { word: 'frightened', trans: 'afraid or anxious', ex: 'She became frightened.' },
          { word: 'tortoise shell', trans: 'a hard material traditionally used for decorative objects', ex: 'Combs made of tortoise shell.' },
          { word: 'admired', trans: 'looked at with pleasure and approval', ex: 'Combs she had admired for a long time.' }
        ],
        questions: [
          { q: 'What gift did Jim give to Della?', a: 'A set of beautiful tortoise-shell combs decorated with jewels.' },
          { q: 'Why did Della cry when opening her present?', a: 'Because her long hair was cut off, so she could not use the combs right away.' }
        ]
      },
      {
        id: 'chapter4',
        audioKey: 'chapter4',
        title: 'Chapter 4 — The Second Sacrifice',
        label: 'Chapter 4',
        transcript: [
          'Della suddenly remembered that Jim had not yet seen his present.',
          'She held out the platinum chain.',
          '"Isn\'t it beautiful, Jim?',
          'I searched everywhere to find it.',
          'Give me your watch.',
          'I want to see how it looks on it."',
          'Jim did not give her the watch.',
          'Instead, he sat down on the couch and smiled.',
          '"Dell," he said,',
          '"let\'s put our Christmas presents away for a while.',
          'They\'re too nice to use right now."',
          'Della looked at him.',
          'She did not understand.',
          'Then Jim explained.',
          '"I sold the watch to get the money to buy your combs."',
          'Della was silent.',
          'Jim had sold his most valuable possession.',
          'She had sold her most beautiful possession.',
          'They had both sacrificed what they valued most because they wanted to make each other happy.',
          'The watch chain could not be used.',
          'The beautiful combs could not be used either.',
          'And yet their gifts had a deeper value.',
          'They had both shown how much they loved each other.',
          'They were poor.',
          'They did not have much money.',
          'But their love was richer than anything they could buy.'
        ],
        vocab: [
          { word: 'sacrifice', trans: 'give up something valuable for someone else', ex: 'They had both sacrificed what they valued most.' },
          { word: 'valuable', trans: 'worth a lot of money or emotional importance', ex: 'His most valuable possession.' }
        ],
        questions: [
          { q: 'How did Jim pay for Della’s combs?', a: 'He sold his gold pocket watch.' },
          { q: 'What is the moral of their gifts?', a: 'Their love was richer than material possessions because both were willing to sacrifice their greatest treasures.' }
        ]
      }
    ]
  },
  {
    id: 'necklace',
    title: 'The Necklace',
    author: 'Guy de Maupassant',
    category: 'Classic Fiction',
    level: 'B2',
    duration: 20,
    accent: 'French-accented English',
    narrator: 'Claire',
    rating: 5.0,
    premium: false,
    desc: 'A classic French tale about Mathilde Loisel, a woman who dreams of glamour and borrows a diamond necklace, leading to a twist of fate that changes her life forever.',
    cover: "url('https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2L2 12l10 10 10-10L12 2z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Part 1: The Discontented Beauty',
        label: 'Part 1',
        transcript: [
          'The girl was one of those pretty and charming young creatures who sometimes are born, as if by a slip of fate, into a family of clerks.',
          'She had no dowry, no expectations, no way of being known, understood, loved, married by any rich and distinguished man; so she let herself be married to a little clerk of the Ministry of Public Instruction.',
          'She dressed plainly because she could not dress well, but she was unhappy as if she had really fallen from a higher station.',
          'Mathilde suffered ceaselessly, feeling herself born to enjoy all delicacies and all luxuries.',
          'She was distressed at the poverty of her dwelling, at the bareness of the walls, at the shabby chairs, the ugliness of the curtains.'
        ],
        vocab: [
          { word: 'Dowry', trans: 'Property or money brought by a bride to her husband.', ex: 'She had no dowry, no expectations.' },
          { word: 'Delicacies', trans: 'Choice or expensive foods and luxuries.', ex: 'Born to enjoy all delicacies.' }
        ],
        questions: [
          { q: 'Who did Mathilde marry?', a: 'A little clerk of the Ministry of Public Instruction.' },
          { q: 'Why was Mathilde unhappy?', a: 'She felt born for luxury but lived in modest poverty.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Part 2: The Invitation',
        label: 'Part 2',
        transcript: [
          'But one evening her husband reached home with a triumphant air and holding a large envelope in his hand.',
          '"There," said he, "there is something for you."',
          'She tore the paper quickly and drew out a printed card for a grand ball at the Ministry.',
          'Instead of being delighted, she threw the invitation on the table crossly, muttering:',
          '"What do you wish me to do with that?"',
          'She wept because she had no gown to wear.',
          'Her husband sacrificed his savings of four hundred francs to buy her a gown.'
        ],
        vocab: [
          { word: 'Triumphant', trans: 'Having won a victory or achieved success.', ex: 'He arrived with a triumphant air.' },
          { word: 'Francs', trans: 'The former currency of France.', ex: 'Four hundred francs.' }
        ],
        questions: [
          { q: 'What invitation did Monsieur Loisel bring home?', a: 'An invitation to a formal ball at the Ministry of Public Instruction.' },
          { q: 'How much did her dress cost?', a: 'Four hundred francs.' }
        ]
      },
      {
        id: 'chapter3',
        audioKey: 'chapter3',
        title: 'Part 3: Borrowing the Diamond Necklace',
        label: 'Part 3',
        transcript: [
          'The day of the ball drew near and Madame Loisel seemed sad, uneasy, anxious. Her frock was ready, however.',
          '"It annoys me not to have a single piece of jewelry," she said.',
          'Her husband suggested borrowing jewels from her rich friend, Madame Forestier.',
          'Mathilde visited her friend and discovered a superb diamond necklace in a black satin box.',
          'She fastened it around her throat and was lost in ecstasy at her reflection.'
        ],
        vocab: [
          { word: 'Jewelry', trans: 'Personal ornaments such as necklaces, rings, or bracelets.', ex: 'She borrowed a diamond necklace.' },
          { word: 'Ecstasy', trans: 'An overwhelming feeling of great happiness.', ex: 'She was lost in ecstasy.' }
        ],
        questions: [
          { q: 'Who did Mathilde borrow jewelry from?', a: 'Her wealthy friend, Madame Forestier.' },
          { q: 'What item did she choose to borrow?', a: 'A superb diamond necklace.' }
        ]
      },
      {
        id: 'chapter4',
        audioKey: 'chapter4',
        title: 'Part 4: The Ball and The Loss',
        label: 'Part 4',
        transcript: [
          'The night of the ball arrived. Madame Loisel was a great success. She was prettier than any other woman present, elegant, graceful, smiling and wild with joy.',
          'She danced with rapture, forgetting everything in the triumph of her beauty.',
          'They left at four o’clock in the morning in an old night cab.',
          'When she removed her wrap at home to see herself once more in all her glory, she uttered a cry.',
          'The necklace was no longer around her neck!'
        ],
        vocab: [
          { word: 'Rapture', trans: 'A feeling of intense pleasure or joy.', ex: 'She danced with rapture.' },
          { word: 'Wrap', trans: 'A garment wrapped around the upper body for warmth.', ex: 'She removed her wrap.' }
        ],
        questions: [
          { q: 'How was Mathilde received at the ball?', a: 'She was a great success and the prettiest woman present.' },
          { q: 'What shocking discovery did she make at home?', a: 'The diamond necklace was missing from her neck.' }
        ]
      },
      {
        id: 'chapter5',
        audioKey: 'chapter5',
        title: 'Part 5: Ten Years of Hardship & The Twist',
        label: 'Part 5',
        transcript: [
          'They searched everywhere but could not find the necklace.',
          'To replace it, they found a diamond necklace worth thirty-six thousand francs.',
          'Monsieur Loisel borrowed money from usurers and took on ruinous debt.',
          'For ten long years, they lived in extreme hardship, working day and night to pay off the debt.',
          'Mathilde aged dramatically from heavy housework.',
          'One Sunday on the Champs-Élysées, Mathilde met Madame Forestier and confessed the truth.',
          'Madame Forestier, deeply moved, took her hands and cried:',
          '"Oh, my poor Mathilde! Why, my necklace was paste! It was worth at most five hundred francs!"'
        ],
        vocab: [
          { word: 'Usurers', trans: 'Money lenders who charge excessively high interest rates.', ex: 'He borrowed money from usurers.' },
          { word: 'Paste', trans: 'Imitation glass gem material used in cheap jewelry.', ex: 'The original necklace was made of paste.' }
        ],
        questions: [
          { q: 'How long did it take them to pay off the replacement necklace?', a: 'Ten long years of brutal labor.' },
          { q: 'What was the tragic twist ending?', a: 'The original borrowed necklace was fake (paste), worth only 500 francs.' }
        ]
      }
    ]
  },
  {
    id: 'match-girl',
    title: 'The Little Match Girl',
    author: 'Hans Christian Andersen',
    category: 'Fairy Tales',
    level: 'B2',
    duration: 15,
    accent: 'British English',
    narrator: 'Sophia',
    rating: 5.0,
    premium: false,
    desc: 'A poignant fairy tale capturing the harsh contrast between extreme poverty and comforting illusion during a freezing New Year\'s Eve.',
    cover: "url('/src/assets/images/match_girl_cover_1786376706576.jpg') center/cover no-repeat",
    icon: 'M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'The Complete Story',
        label: 'Full Story',
        transcript: [
          'Most terribly cold it was; it snowed, and was nearly quite dark, and evening--the last evening of the year. In this cold and darkness there went along the street a poor little girl, bareheaded, and with naked feet.',
          'When she left home she had slippers on, it is true; but what was the good of that? They were very large slippers, which her mother had hitherto worn; so large were they; and the poor little thing lost them as she scuffled away across the street.',
          'So the little maiden walked on with her tiny naked feet, that were quite red and blue from cold. She carried a quantity of matches in an old apron.',
          'Nobody had bought anything of her the whole livelong day; no one had given her a single farthing.',
          'She drew a match against the wall. How it blazed! In its warm light she saw a cozy iron stove, then a delicious roast goose, and a magnificent Christmas tree.',
          'Finally, she saw her loving grandmother, who took her in her arms and flew with her to heaven, where there was neither cold, nor hunger, nor sorrow.'
        ],
        vocab: [
          { word: 'Hitherto', trans: 'Until now or until the point in time under discussion.', ex: 'Slippers her mother had hitherto worn.' },
          { word: 'Farthing', trans: 'A former British coin of low value.', ex: 'Not a single farthing.' },
          { word: 'Radiant', trans: 'Shining or glowing brightly with love.', ex: 'Her grandmother stood radiant.' }
        ],
        questions: [
          { q: 'On what evening does the story take place?', a: 'New Year’s Eve (the last evening of the year).' },
          { q: 'What visions did the little girl see when she struck her matches?', a: 'A warm iron stove, a feast with roast goose, a glittering Christmas tree, and her loving grandmother.' }
        ]
      }
    ]
  },
  {
    id: 'story-of-an-hour',
    title: 'The Story of an Hour',
    author: 'Kate Chopin',
    category: 'Drama',
    level: 'B2',
    duration: 15,
    accent: 'American English',
    narrator: 'Eleanor',
    rating: 5.0,
    premium: false,
    desc: 'A landmark feminist short story that explores themes of freedom, independence, and the rigid expectations placed upon women in the late 19th century.',
    cover: "url('https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Part 1: The Tragic News',
        label: 'Part 1',
        transcript: [
          'Knowing that Mrs. Mallard was afflicted with a heart trouble, great care was taken to break to her as gently as possible the news of her husband’s death.',
          'It was her sister Josephine who told her, in broken sentences; veiled hints that revealed in half concealing.',
          'She wept at once, with sudden, wild abandonment, in her sister’s arms. When the storm of grief had spent itself she went away to her room alone.'
        ],
        vocab: [
          { word: 'Afflicted', trans: 'Suffering from or affected by an illness or problem.', ex: 'Afflicted with a heart condition.' },
          { word: 'Abandonment', trans: 'Lack of restraint or total surrender to emotion.', ex: 'Wept with wild abandonment.' }
        ],
        questions: [
          { q: 'What medical condition did Mrs. Mallard have?', a: 'Heart trouble.' },
          { q: 'How did she react when told of her husband’s death?', a: 'She wept immediately with wild abandonment before going alone to her room.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Part 2: The Awakening & The Ending',
        label: 'Part 2',
        transcript: [
          'In her room facing the open window, she sat in a comfortable armchair.',
          'She saw the tops of trees aquiver with new spring life and heard birds singing.',
          'A strange feeling came over her, and she whispered over and over under her breath: "Free, free, free!"',
          'She realized that in the years to come she would live for herself with complete self-assertion.',
          'She walked downstairs like a goddess of Victory. Suddenly the front door opened with a latchkey.',
          'It was Brently Mallard, her husband, alive and unaware of any train accident.',
          'When the doctors came they said she had died of heart disease—of joy that kills.'
        ],
        vocab: [
          { word: 'Self-assertion', trans: "The confident expression of one's independence and wishes.", ex: 'Possession of self-assertion.' },
          { word: 'Latchkey', trans: 'A key used to open an outer door from the outside.', ex: 'He unlocked the door with a latchkey.' }
        ],
        questions: [
          { q: 'What realization brought Louise a feeling of freedom?', a: 'That she would now live for herself without her husband’s dominant will.' },
          { q: 'What happened when her husband walked through the front door alive?', a: 'She collapsed and died of a sudden heart attack.' }
        ]
      }
    ]
  },
  {
    id: 'open-window',
    title: 'The Open Window',
    author: 'Saki',
    category: 'Horror & Mystery',
    level: 'B2',
    duration: 15,
    accent: 'British English',
    narrator: 'James',
    rating: 5.0,
    premium: false,
    desc: 'A masterpiece of dark humor and clever deception. A nervous gentleman visits a rural family and meets a young woman whose imaginative storytelling turns a simple call into a nightmare.',
    cover: "url('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07',
    isRealAudio: true,
    sections: [
      {
        id: 'intro',
        audioKey: 'intro',
        title: 'Introduction',
        label: 'Intro',
        transcript: [
          'Welcome to this audio presentation of "The Open Window" by Saki.',
          'First published in 1914, this classic British short story is a masterpiece of dark humor, dramatic irony, and clever deception.',
          'It follows Framton Nuttel, a man seeking a quiet countryside retreat to soothe his shattered nerves.'
        ],
        vocab: [
          { word: 'Deception', trans: 'The action of deceiving someone.', ex: 'A masterpiece of clever deception.' }
        ],
        questions: [
          { q: 'Why was Framton Nuttel visiting the countryside?', a: 'To undergo a nerve cure in a quiet retreat.' }
        ]
      },
      {
        id: 'part1',
        audioKey: 'part1',
        title: 'Part 1: The Tale of the Tragic Window',
        label: 'Part 1',
        transcript: [
          'Framton Nuttel was greeted by fifteen-year-old Vera while waiting for her aunt, Mrs. Sappleton.',
          'Vera pointed to a large French window opening onto the lawn.',
          '"Her great tragedy happened three years ago," Vera whispered falteringly.',
          '"Out through that window, three years ago to a day, her husband and two brothers went off for their day’s shooting and were engulfed in a bog. Their bodies were never recovered."',
          '"Poor aunt always keeps the window open until dusk, believing they will walk back in someday with their brown spaniel."'
        ],
        vocab: [
          { word: 'Engulfed', trans: 'Swallowed up or covered completely.', ex: 'Engulfed in a treacherous bog.' },
          { word: 'Falteringly', trans: 'Spoken unsteadily with emotional hesitation.', ex: 'She spoke falteringly.' }
        ],
        questions: [
          { q: 'What tragic story did Vera tell Framton about the French window?', a: 'That her aunt’s husband and brothers walked out the window to shoot and died in a bog.' }
        ]
      },
      {
        id: 'part2',
        audioKey: 'part2',
        title: 'Part 2: The Apparition & Escape',
        label: 'Part 2',
        transcript: [
          'Mrs. Sappleton arrived briskly and remarked cheerfully that her husband and brothers would soon be home from shooting.',
          'Framton shivered, thinking her insane with grief.',
          'Suddenly, three figures carrying guns and a brown spaniel walked across the twilight lawn toward the open window.',
          'Vera stared with dazed horror.',
          'Framton grabbed his stick and hat in sheer panic and fled headlong down the road.',
          'When the hunters entered alive, Vera calmly explained that Framton had a horror of dogs from being chased by stray dogs in India.',
          'Romance at short notice was her speciality.'
        ],
        vocab: [
          { word: 'Headlong', trans: 'With great speed and reckless haste.', ex: 'He fled headlong into the night.' },
          { word: 'Speciality', trans: 'A subject or skill that someone is expert in.', ex: 'Romance at short notice was her speciality.' }
        ],
        questions: [
          { q: 'Why did Framton flee the house in panic?', a: 'He thought the returning hunters were ghosts walking through the open window.' },
          { q: 'What was Vera’s true skill?', a: 'Inventing imaginative stories on short notice (romance at short notice).' }
        ]
      }
    ]
  },
  {
    id: 'dead',
    title: 'The Dead',
    author: 'James Joyce',
    category: 'Classic Fiction',
    level: 'C1',
    duration: 15,
    accent: 'Irish English',
    narrator: 'Patrick',
    rating: 5.0,
    premium: false,
    desc: 'Widely regarded as one of the greatest short stories in the English language. Set on a snowy Epiphany evening in Dublin, Gabriel Conroy attends a holiday party that leads to a profound epiphany about life, love, and mortality.',
    cover: "url('https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07',
    isRealAudio: true,
    sections: [
      {
        id: 'intro',
        audioKey: 'intro',
        title: 'Introduction',
        label: 'Intro',
        transcript: [
          'Welcome to this audio presentation of "The Dead" by James Joyce.',
          'First published in 1914 as the final story in Dubliners, "The Dead" is a masterpiece of modern literature.',
          'Set on a snowy Epiphany evening in Dublin, the story centers on Gabriel Conroy as he attends his aunts’ annual holiday dance.'
        ],
        vocab: [
          { word: 'Epiphany', trans: 'A moment of sudden revelation or insight.', ex: 'A profound epiphany about mortality.' }
        ],
        questions: [
          { q: 'Who is the main protagonist of "The Dead"?', a: 'Gabriel Conroy.' }
        ]
      },
      {
        id: 'part1',
        audioKey: 'part1',
        title: 'Part 1: The Lass of Aughrim & The Epiphany',
        label: 'Part 1',
        transcript: [
          'At the end of the evening, Gabriel saw his wife Gretta listening spellbound on the staircase to an old Irish song, "The Lass of Aughrim".',
          'In their room at the Gresham Hotel, Gretta wept and confessed that the song reminded her of Michael Furey, a young boy from Galway who had loved her.',
          'Michael had stood in the freezing rain beneath her window while dangerously ill, and had died shortly after.',
          'Gabriel lay awake beside his sleeping wife in the dark hotel room.',
          'His vanity crumbled as he realized his wife held a deep, immortal memory of a long-dead boy.',
          'He watched the snow falling faintly through the universe, falling upon all the living and the dead.'
        ],
        vocab: [
          { word: 'Spellbound', trans: 'Holding complete attention as if by magic.', ex: 'She stood spellbound on the stairs.' },
          { word: 'Mortality', trans: 'The state of being subject to death.', ex: 'Reflecting on love and mortality.' }
        ],
        questions: [
          { q: 'Who was Michael Furey?', a: 'A boy from Galway who died after standing in the freezing rain for Gretta.' },
          { q: 'What is the famous closing imagery of the story?', a: 'Snow falling faintly upon all the living and the dead.' }
        ]
      }
    ]
  },
  {
    id: 'secret-garden',
    title: 'The Secret Garden',
    author: 'Frances Hodgson Burnett',
    category: 'Fairy Tales',
    level: 'B1',
    duration: 18,
    accent: 'British English',
    narrator: 'Charlotte',
    rating: 5.0,
    premium: false,
    desc: 'A heartwarming story about orphaned Mary Lennox who discovers a mysterious locked garden at Misselthwaite Manor and restores it to life.',
    cover: "url('/src/assets/images/secret_garden_cover_1786376062836.jpg') center/cover no-repeat",
    icon: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Locked Door',
        label: 'Chapter 1',
        transcript: [
          'When Mary Lennox was sent to Misselthwaite Manor to live with her uncle, everybody said she was the most disagreeable-looking child ever seen.',
          'It was true, too. She had a little thin face and a little thin body, thin light hair and a sour expression.',
          'Her uncle, Mr. Archibald Craven, lived in a dark, mysterious mansion on the edge of the Yorkshire moors.',
          'The house had a hundred rooms, nearly all of them shut up and locked.',
          'Outside, surrounded by high ivy-covered brick walls, lay the gardens.',
          'Martha, the friendly Yorkshire housemaid, told Mary about one special garden that had been locked ten years ago after Mrs. Craven died.',
          '"Mr. Craven buried the key," Martha whispered, "and said no one was ever to go inside again."'
        ],
        vocab: [
          { word: 'Disagreeable', trans: 'Unpleasant, unfriendly, or bad-tempered.', ex: 'The most disagreeable-looking child ever seen.' },
          { word: 'Mansion', trans: 'A large, impressive, and stately house.', ex: 'A dark, mysterious mansion on the moors.' },
          { word: 'Moors', trans: 'A tract of open, uncultivated upland covered in heather.', ex: 'Located on the edge of the Yorkshire moors.' },
          { word: 'Ivy-covered', trans: 'Covered with green trailing climbing plants.', ex: 'Surrounded by high ivy-covered brick walls.' }
        ],
        questions: [
          { q: 'Where was Mary Lennox sent to live?', a: 'At Misselthwaite Manor in Yorkshire with her uncle, Mr. Archibald Craven.' },
          { q: 'Why was one of the gardens locked?', a: 'Mr. Craven locked it and buried the key after his wife died ten years ago.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Chapter 2 — The Robin and the Key',
        label: 'Chapter 2',
        transcript: [
          'Mary spent her days wandering through the foggy grounds, listening to the lonely wind blowing across the moors.',
          'One morning, she met a cheerful robin with a bright red breast hopping among the berry bushes.',
          'The robin tilted his head, chirped sweetly, and fluttered onto a mound of freshly turned soil.',
          'Mary noticed a glint of rusty iron sticking out of the dirt.',
          'She reached down and pulled up a heavy, old-fashioned brass key buried in the earth.',
          'A sudden gust of wind blew aside a thick curtain of green ivy on the garden wall, revealing a hidden wooden door with a rusty keyhole.',
          'Mary inserted the key. It turned with a heavy click.',
          'She pushed the heavy oak door open and stepped inside a secret, silent world.'
        ],
        vocab: [
          { word: 'Glint', trans: 'A small, brief flash of light reflected off metal.', ex: 'A glint of rusty iron sticking out of dirt.' },
          { word: 'Gust', trans: 'A sudden strong rush of wind.', ex: 'A sudden gust of wind blew aside the ivy.' },
          { word: 'Hidden', trans: 'Kept out of sight or concealed.', ex: 'Revealing a hidden wooden door.' },
          { word: 'Keyhole', trans: 'A hole in a lock for inserting a key.', ex: 'A door with a rusty keyhole.' }
        ],
        questions: [
          { q: 'What helped Mary find the buried key?', a: 'A friendly robin hopped on the mound of soil where the key was buried.' },
          { q: 'How did she discover the hidden door?', a: 'A sudden gust of wind blew aside a thick curtain of ivy revealing the oak door.' }
        ]
      },
      {
        id: 'chapter3',
        audioKey: 'chapter3',
        title: 'Chapter 3 — Awakening the Garden',
        label: 'Chapter 3',
        transcript: [
          'The secret garden looked dormant and gray, but everywhere tiny pale green shoots were pushing up through the damp brown earth.',
          'Mary knelt down and carefully weeded around the delicate green sprouts so they could breathe.',
          'With the help of Dickon, a kind country boy who could talk to wild moorland animals, they planted flower seeds and tended the roses.',
          'As spring arrived, the garden burst into a sea of brilliant purple crocuses, golden daffodils, and sweet-smelling white snowdrops.',
          'Working in the garden transformed Mary. Her cheeks grew rosy, her heart grew warm, and her bitter anger melted into pure joy.'
        ],
        vocab: [
          { word: 'Dormant', trans: 'Temporarily inactive or asleep during winter.', ex: 'The garden looked dormant and gray.' },
          { word: 'Sprouts', trans: 'Young new plant shoots just starting to grow.', ex: 'Carefully weeded around delicate green sprouts.' },
          { word: 'Transformed', trans: 'Changed completely in appearance or character for the better.', ex: 'Working in the garden transformed Mary.' },
          { word: 'Rosy', trans: 'Having a healthy pink color in the cheeks.', ex: 'Her pale cheeks grew healthy and rosy.' }
        ],
        questions: [
          { q: 'Who helped Mary bring the garden back to life?', a: 'Dickon, a kind country boy who loved nature and animals.' },
          { q: 'How did working in the garden change Mary?', a: 'Her cheeks grew rosy and healthy, and her bitter attitude transformed into joy.' }
        ]
      }
    ]
  },
  {
    id: 'red-headed-league',
    title: 'The Red-Headed League',
    author: 'Arthur Conan Doyle',
    category: 'Horror & Mystery',
    level: 'B2',
    duration: 20,
    accent: 'British English',
    narrator: 'Arthur',
    rating: 5.0,
    premium: false,
    desc: 'Sherlock Holmes and Dr. Watson investigate a mysterious society offering lucrative pay to red-haired men, uncovering an ingenious underground bank robbery.',
    cover: "url('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
    isRealAudio: true,
    sections: [
      {
        id: 'part1',
        audioKey: 'part1',
        title: 'Part 1 — The Mysterious Offer',
        label: 'Part 1',
        transcript: [
          'Dr. John Watson visited his friend Sherlock Holmes at 221B Baker Street and found him in conversation with Mr. Jabez Wilson, an elderly pawnbroker with fiery red hair.',
          'Mr. Wilson brought a strange newspaper advertisement seeking a healthy man with bright red hair to join "The Red-Headed League" for four pounds a week.',
          'His young assistant, Vincent Spaulding, had urged him to apply.',
          'Wilson was hired on the spot by a manager named Duncan Ross.',
          'His sole duty was to sit in an empty office for four hours every day and handwrite pages from the Encyclopædia Britannica.',
          'For eight weeks, Mr. Wilson performed this peculiar work until one morning he arrived to find a notice pinned to the locked door: "The Red-Headed League is dissolved."'
        ],
        vocab: [
          { word: 'Pawnbroker', trans: 'A person who lends money at interest on pledged personal goods.', ex: 'An elderly pawnbroker with fiery red hair.' },
          { word: 'Fiery', trans: 'Bright red or flame-colored.', ex: 'A man with fiery red hair.' },
          { word: 'Peculiar', trans: 'Strange, unusual, or curious.', ex: 'Mr. Wilson performed this peculiar work.' },
          { word: 'Dissolved', trans: 'Officially closed or brought to an end.', ex: 'The Red-Headed League is dissolved.' }
        ],
        questions: [
          { q: 'What was Jabez Wilson’s duty at the Red-Headed League?', a: 'To sit in an office for 4 hours daily copying the Encyclopædia Britannica.' },
          { q: 'What surprised Wilson after eight weeks?', a: 'The league was suddenly dissolved with a notice pinned to the locked door.' }
        ]
      },
      {
        id: 'part2',
        audioKey: 'part2',
        title: 'Part 2 — The Tunnels in the Dark',
        label: 'Part 2',
        transcript: [
          'Sherlock Holmes listened with quiet amusement, smoking his pipe and asking sharp questions about Wilson’s assistant, Vincent Spaulding.',
          'Wilson explained that Spaulding was a clever worker who accepted half-wages and loved spending hours alone in the dark cellar developing photographs.',
          'Holmes walked to Wilson’s shop in Saxe-Coburg Square, tapped his walking stick firmly on the pavement outside, and knocked on the door to look at Spaulding’s trousers.',
          'The knees of Spaulding’s trousers were worn, frayed, and covered in dried white clay.',
          'That evening, Holmes summoned Inspector Jones of Scotland Yard and Mr. Merryweather, the director of the City and Suburban Bank.',
          'They hid quietly inside the dark, vaulted cellar of the bank, surrounded by crates of foreign gold coin.',
          'Suddenly, a stone slab in the floor moved, and a notorious criminal emerged from a newly dug tunnel—Vincent Spaulding, whose real name was John Clay!'
        ],
        vocab: [
          { word: 'Vaulted', trans: 'Having an arched roof or ceiling.', ex: 'Inside the dark, vaulted cellar of the bank.' },
          { word: 'Emerged', trans: 'Came out into view from an enclosed space.', ex: 'A notorious criminal emerged from a tunnel.' },
          { word: 'Frayed', trans: 'Unraveled or worn at the edge.', ex: 'The knees of his trousers were worn and frayed.' },
          { word: 'Notorious', trans: 'Famous or well known for a bad quality or criminal act.', ex: 'John Clay was a notorious criminal.' }
        ],
        questions: [
          { q: 'What clue on Spaulding’s trousers helped Holmes solve the mystery?', a: 'His trouser knees were worn and stained with white clay from digging a tunnel.' },
          { q: 'What was John Clay’s true plan?', a: 'To dig an underground tunnel from the pawnbroker’s cellar into the bank vault to steal gold.' }
        ]
      }
    ]
  },
  {
    id: 'pride-prejudice',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Classic Fiction',
    level: 'B2',
    duration: 16,
    accent: 'British English',
    narrator: 'Emily',
    rating: 5.0,
    premium: false,
    desc: "Jane Austen's timeless comedy of manners. Meet the witty Elizabeth Bennet, her eager family, and her tumultuous encounters with the proud Mr. Darcy.",
    cover: "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — Netherfield Park',
        label: 'Chapter 1',
        transcript: [
          'It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.',
          'However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.',
          '"My dear Mr. Bennet," said his lady to him one day, "have you heard that Netherfield Park is let at last?"',
          'Mr. Bennet replied that he had not.',
          '"But it is," returned she; "for Mrs. Long has just been here, and she told me all about it."',
          'Mr. Bennet made no answer.',
          '"Do you not want to know who has taken it?" cried his wife impatiently.',
          '"You want to tell me, and I have no objection to hearing it."',
          'This was invitation enough.',
          '"Why, my dear, you must know, Mrs. Long says that Netherfield is taken by a young man of large fortune from the north of England; that he came down on Monday in a chaise and four to see the place, and was so much delighted with it, that he agreed with Mr. Morris immediately."',
          '"What is his name?"',
          '"Bingley."',
          '"Is he married or single?"',
          '"Oh! Single, my dear, to be sure! A single man of large fortune; four or five thousand a year. What a fine thing for our girls!"'
        ],
        vocab: [
          { word: 'Universally', trans: 'By everyone in every place or situation.', ex: 'It is a truth universally acknowledged.' },
          { word: 'Acknowledged', trans: 'Accepted or recognized as true or valid.', ex: 'Generally accepted and acknowledged.' },
          { word: 'Chaise', trans: 'A horse-drawn carriage for two people.', ex: 'He came down in a chaise and four.' },
          { word: 'Delight', trans: 'Great pleasure or joy.', ex: 'He was so much delighted with the estate.' }
        ],
        questions: [
          { q: 'What is the famous opening line of the story?', a: '"It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife."' },
          { q: 'Why was Mrs. Bennet excited about Mr. Bingley’s arrival?', a: 'Because he was a wealthy single man who might marry one of her five daughters.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Chapter 2 — The Ball at Meryton',
        label: 'Chapter 2',
        transcript: [
          'Mr. Bingley was good-looking and gentlemanlike; he had a pleasant countenance, and easy, unaffected manners.',
          'His friend Mr. Darcy soon drew the attention of the room by his fine, tall person, handsome features, noble mien, and the report of his having ten thousand a year.',
          'The ladies declared he was much handsomer than Mr. Bingley, till his manners gave a disgust which turned the tide of his popularity; for he was discovered to be proud, to be above his company, and above being pleased.',
          'Elizabeth Bennet had been obliged, by the scarcity of gentlemen, to sit down for two dances; and during part of that time, Mr. Darcy had been standing near her.',
          'Mr. Bingley came up to Darcy and urged him to dance: "Come, Darcy, I must have you dance. I hate to see you standing about by yourself in this stupid manner. You had much better dance."',
          '"I certainly shall not," replied Darcy. "There is not another woman in the room whom it would not be a punishment to me to stand up with."',
          'He glanced at Elizabeth, and meeting her eye, withdrew his own and coldly said, "She is tolerable, but not handsome enough to tempt me."',
          'Elizabeth remained with no very cordial feelings towards him, but she told the story with great spirit among her friends, for she had a lively, playful disposition.'
        ],
        vocab: [
          { word: 'Countenance', trans: "A person's face or facial expression.", ex: 'He had a pleasant countenance.' },
          { word: 'Mien', trans: "A person's look or manner, showing character.", ex: 'A noble mien and handsome features.' },
          { word: 'Tolerable', trans: 'Fairly good; acceptable but not exceptional.', ex: '"She is tolerable, but not handsome enough."' },
          { word: 'Cordial', trans: 'Warm, sincere, and friendly.', ex: 'She held no cordial feelings towards him.' }
        ],
        questions: [
          { q: 'Why did the ball guests grow to dislike Mr. Darcy?', a: 'Because he acted proud, arrogant, and refused to socialize with the guests.' },
          { q: 'How did Elizabeth react to Darcy calling her "tolerable"?', a: 'She laughed playfully and shared the story with her friends in good spirits.' }
        ]
      }
    ]
  },
  {
    id: 'dorian-gray',
    title: 'The Picture of Dorian Gray',
    author: 'Oscar Wilde',
    category: 'Horror & Mystery',
    level: 'C1',
    duration: 18,
    accent: 'British English',
    narrator: 'James',
    rating: 5.0,
    premium: false,
    desc: "Oscar Wilde's haunting philosophical tale. Dorian Gray wishes that his portrait age instead of his youthful face, sparking a dark journey into mystery and secrets.",
    cover: "url('https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Artist and the Model',
        label: 'Chapter 1',
        transcript: [
          'The studio was filled with the rich odour of roses, and when the light summer wind stirred amidst the trees of the garden, there came through the open door the heavy scent of the lilac.',
          'In the centre of the room, clamped to an upright easel, stood the full-length portrait of a young man of extraordinary personal beauty, and in front of it sat the artist himself, Basil Hallward.',
          'Lord Henry Wotton, lounging gracefully on a divan of Persian saddle-bags, looked at the masterpiece with admiration.',
          '"It is your best work, Basil, the best thing you have ever done," said Lord Henry languidly. "You must certainly send it next year to the Grosvenor gallery."',
          '"I shall not send it anywhere," Basil answered, shaking his head. "No, I have put too much of myself into it."'
        ],
        vocab: [
          { word: 'Odour', trans: 'A distinctive scent or smell.', ex: 'The studio was filled with the odour of roses.' },
          { word: 'Easel', trans: 'A wooden frame used by artists to support a canvas.', ex: 'Clamped to an upright easel stood the portrait.' },
          { word: 'Languidly', trans: 'Lacking physical energy or exertion; relaxed.', ex: 'Lord Henry spoke languidly on the couch.' },
          { word: 'Masterpiece', trans: 'A work of outstanding artistry or skill.', ex: 'He looked at the masterpiece with admiration.' }
        ],
        questions: [
          { q: 'Why did Basil Hallward refuse to exhibit his portrait of Dorian Gray?', a: 'He felt he had put too much of his own soul and feelings into the painting.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Chapter 2 — The Fatal Wish',
        label: 'Chapter 2',
        transcript: [
          'Dorian Gray entered the studio, fair-haired and radiant, with an unblemished youthfulness that captivated both men.',
          'Lord Henry spoke eloquently to Dorian about the fleeting nature of youth and beauty.',
          '"Youth is the one thing worth having," whispered Lord Henry. "When your youth goes, your beauty will go with it, and then you will suddenly discover that there are no triumphs left for you."',
          'Dorian looked at his finished portrait. A tear of sharp realization welled in his eyes.',
          '"How sad it is!" murmured Dorian Gray, his eyes fixed upon his own image. "I shall grow old, and horrible, and dreadful. But this picture will remain always young. It will never be older than this particular day of June... If it were only the other way! If it were I who was to be always young, and the picture that was to grow old! For that—I would give my soul!"'
        ],
        vocab: [
          { word: 'Unblemished', trans: 'Not damaged or marked; pure and perfect.', ex: 'An unblemished youthfulness.' },
          { word: 'Fleeting', trans: 'Lasting for a very short time.', ex: 'The fleeting nature of youth and beauty.' },
          { word: 'Murmured', trans: 'Spoken in a low, soft, or indistinct voice.', ex: '"How sad it is!" murmured Dorian.' }
        ],
        questions: [
          { q: 'What wish did Dorian Gray make when gazing at his portrait?', a: 'He wished that he would stay young forever while the portrait grew old, offering his soul.' }
        ]
      }
    ]
  },
  {
    id: 'alice-in-wonderland',
    title: "Alice's Adventures in Wonderland",
    author: 'Lewis Carroll',
    category: 'Fairy Tales',
    level: 'B1',
    duration: 15,
    accent: 'British English',
    narrator: 'Charlotte',
    rating: 5.0,
    premium: false,
    desc: 'Follow curious young Alice down the rabbit hole into a fantastical world populated by talking rabbits, Cheshire cats, and whimsical tea parties.',
    cover: "url('/src/assets/images/alice_cover_1786376089752.jpg') center/cover no-repeat",
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — Down the Rabbit-Hole',
        label: 'Chapter 1',
        transcript: [
          'Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do.',
          'Once or twice she had peeped into the book her sister was reading, but it had no pictures or conversations in it, "and what is the use of a book," thought Alice, "without pictures or conversations?"',
          'So she was considering in her own mind whether the pleasure of making a daisy-chain would be worth the trouble of getting up, when suddenly a White Rabbit with pink eyes ran close by her.',
          'There was nothing so VERY remarkable in that, until the Rabbit actually TOOK A WATCH OUT OF ITS WAISTCOAT-POCKET, looked at it, and hurried on.',
          'Burning with curiosity, Alice ran across the field after it and saw it pop down a large rabbit-hole under the hedge.',
          'In another moment down went Alice after it, never once considering how in the world she was to get out again.'
        ],
        vocab: [
          { word: 'Peeped', trans: 'Looked quickly and furtively at something.', ex: 'She peeped into her sister’s book.' },
          { word: 'Waistcoat', trans: 'A sleeveless vest worn over a shirt.', ex: 'Took a watch out of its waistcoat-pocket.' },
          { word: 'Curiosity', trans: 'A strong desire to know or learn something.', ex: 'Burning with curiosity, she ran after it.' },
          { word: 'Hedge', trans: 'A fence formed by closely growing bushes.', ex: 'A rabbit-hole under the hedge.' }
        ],
        questions: [
          { q: 'What unusual action made Alice chase the White Rabbit?', a: 'The White Rabbit pulled a watch from its waistcoat pocket and spoke aloud.' },
          { q: 'Where did Alice follow the Rabbit?', a: 'She jumped down a large rabbit hole beneath the hedge.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Chapter 2 — The Pool of Tears',
        label: 'Chapter 2',
        transcript: [
          'The rabbit-hole went straight on like a tunnel for some way, and then dipped suddenly down, so suddenly that Alice found herself falling down a very deep well.',
          'Either the well was very deep, or she fell very slowly, for she had plenty of time as she went down to look about her and wonder what was going to happen next.',
          'She noticed that the sides of the well were filled with cupboards and book-shelves; here and there she saw maps and pictures hung upon pegs.',
          'Down, down, down. "I wonder how many miles I\'ve fallen?" she said aloud. "I must be getting near the centre of the earth!"',
          'Thump! Thump! Down she came upon a heap of sticks and dry leaves, and the fall was over.',
          'Alice jumped up unhurt, looked ahead down a long passage, and saw the White Rabbit hurrying in the distance.',
          'She was on the verge of Wonderland!'
        ],
        vocab: [
          { word: 'Dipped', trans: 'Sloped downwards suddenly.', ex: 'The rabbit-hole dipped suddenly down.' },
          { word: 'Pegs', trans: 'Pins or hooks fixed in a wall for hanging things.', ex: 'Maps and pictures hung upon pegs.' },
          { word: 'Verge', trans: 'The edge or border of something.', ex: 'She was on the verge of Wonderland.' }
        ],
        questions: [
          { q: 'What did Alice see along the walls of the well while falling?', a: 'Cupboards, bookshelves, maps, and pictures hanging on pegs.' },
          { q: 'Where did Alice land safely at the bottom?', a: 'On a soft heap of sticks and dry leaves.' }
        ]
      }
    ]
  },
  {
    id: 'happy-prince',
    title: 'The Happy Prince',
    author: 'Oscar Wilde',
    category: 'Fairy Tales',
    level: 'B1',
    duration: 16,
    accent: 'British English',
    narrator: 'Charlotte',
    rating: 5.0,
    premium: false,
    desc: 'High above the city, on a tall column, stood the statue of the Happy Prince. Covered in leaf-gold with sapphire eyes, he gives everything to help the poor with a swallow as his faithful friend.',
    cover: "url('https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Golden Statue',
        label: 'Chapter 1',
        transcript: [
          'High above the city, on a tall column, stood the statue of the Happy Prince.',
          'He was gilded all over with thin leaves of fine gold, for eyes he had two bright sapphires, and a large red ruby glowed on his sword-hilt.',
          'He was very much admired indeed.',
          '"He is as beautiful as a weathercock," remarked one of the Town Councillors who wished to gain a reputation for having artistic tastes.',
          'One night there flew over the city a little Swallow. His friends had gone away to Egypt six weeks before, but he had stayed behind.',
          'All day long he flew, and at nighttime he arrived at the city. "Where shall I put up?" he said. "I hope the town has made preparations."',
          'Then he saw the statue on the tall column. "I will put up there," he cried; "it is a fine position, with plenty of fresh air." So he alighted just between the feet of the Happy Prince.'
        ],
        vocab: [
          { word: 'Gilded', trans: 'Covered thinly with gold leaf or gold paint.', ex: 'He was gilded all over with thin leaves of fine gold.' },
          { word: 'Sapphires', trans: 'Precious blue gemstone minerals.', ex: 'For eyes he had two bright sapphires.' },
          { word: 'Ruby', trans: 'A precious deep red gemstone.', ex: 'A large red ruby glowed on his sword-hilt.' },
          { word: 'Alighted', trans: 'Landed or settled gently after flying.', ex: 'He alighted just between the feet of the Prince.' }
        ],
        questions: [
          { q: 'What materials was the Happy Prince made of?', a: 'He was covered in gold leaf, with two sapphire eyes and a ruby on his sword.' },
          { q: 'Where did the little Swallow decide to sleep for the night?', a: 'Between the feet of the golden Happy Prince statue.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Chapter 2 — Tears of Gold',
        label: 'Chapter 2',
        transcript: [
          'Just as the swallow was putting his head under his wing, a large drop of water fell on him.',
          '"What a curious thing!" he cried. "There is not a single cloud in the sky, and yet it is raining!"',
          'Then another drop fell.',
          'He looked up, and saw—the eyes of the Happy Prince were filled with tears, and tears were running down his golden cheeks.',
          'His face was so beautiful in the moonlight that the little Swallow was filled with pity.',
          '"Who are you?" he asked.',
          '"I am the Happy Prince."',
          '"Why are you weeping then?" asked the Swallow.',
          '"When I was alive and had a human heart," answered the statue, "I did not know what tears were, for I lived in the Palace of Sans-Souci, where sorrow is not allowed to enter."',
          '"My courtiers called me the Happy Prince, and happy indeed I was, if pleasure be happiness. So I lived, and so I died. And now that I am dead they have set me up here so high that I can see all the ugliness and all the misery of my city, and though my heart is made of lead, yet I cannot choose but weep."'
        ],
        vocab: [
          { word: 'Curious', trans: 'Strange or unusual.', ex: '"What a curious thing!" he cried.' },
          { word: 'Pity', trans: 'A feeling of sorrow and compassion caused by the suffering of others.', ex: 'Filled with pity at the prince’s tears.' },
          { word: 'Misery', trans: 'A state of great suffering and distress.', ex: 'I can see all the ugliness and misery of my city.' }
        ],
        questions: [
          { q: 'Why was the Happy Prince crying?', a: 'Because from his high column, he could see the poverty and misery of the city inhabitants.' },
          { q: 'How did the Happy Prince live when he was a human?', a: 'He lived in a palace where sorrow was forbidden and knew only pleasure.' }
        ]
      }
    ]
  },
  {
    id: 'velveteen-rabbit',
    title: 'The Velveteen Rabbit',
    author: 'Margery Williams',
    category: 'Fairy Tales',
    level: 'B1',
    duration: 15,
    accent: 'American English',
    narrator: 'Emily',
    rating: 5.0,
    premium: false,
    desc: 'How toys become real. A timeless nursery tale about a soft toy rabbit who longs to become real through the unconditional love of a little boy.',
    cover: "url('https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — What is Real?',
        label: 'Chapter 1',
        transcript: [
          'There was once a velveteen rabbit, and he was really splendid. He was fat and bunchy, as a rabbit should be; his coat was spotted brown and white, and his ears were lined with pink sateen.',
          'For at least two hours the Boy loved him, and then aunts and uncles came to dinner, and there was a great rustling of tissue paper and unwrapping of presents, and the Rabbit was forgotten.',
          'For a long time he lived in the toy cupboard or on the nursery floor, and no one thought much about him.',
          'The Skin Horse had lived longer in the nursery than any of the others.',
          'He was so old that his brown coat was bald in patches, and most of the hairs in his tail had been pulled out.',
          '"What is REAL?" asked the Rabbit one day, when they were lying side by side near the nursery fender.',
          '"Real isn\'t how you are made," said the Skin Horse. "It\'s a thing that happens to you. When a child loves you for a long, long time, not just to play with, but REALLY loves you, then you become Real."'
        ],
        vocab: [
          { word: 'Velveteen', trans: 'A cotton cloth woven in imitation of velvet.', ex: 'A soft velveteen rabbit with pink ears.' },
          { word: 'Splendid', trans: 'Magnificent, beautiful, or impressive.', ex: 'He was really splendid and soft.' },
          { word: 'Fender', trans: 'A low metal guard in front of a fireplace.', ex: 'Lying side by side near the nursery fender.' }
        ],
        questions: [
          { q: 'How did the Skin Horse define what is "Real"?', a: 'He explained that becoming Real happens when a child loves a toy for a very long time.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Chapter 2 — The Magic of Love',
        label: 'Chapter 2',
        transcript: [
          '"Does it hurt?" asked the Rabbit.',
          '"Sometimes," said the Skin Horse, for he was always truthful. "When you are Real you don\'t mind being hurt."',
          '"Does it happen all at once, like being wound up," he asked, "or bit by bit?"',
          '"It doesn\'t happen all at once," said the Skin Horse. "You become. It takes a long time. That\'s why it doesn\'t happen often to people who break easily, or have sharp edges, or who have to be kept carefully."',
          '"Generally, by the time you are Real, most of your hair has been loved off, and your eyes drop out and you get loose in the joints and very shabby. But these things don\'t matter at all, because once you are Real you can\'t be ugly, except to people who don\'t understand."'
        ],
        vocab: [
          { word: 'Truthful', trans: 'Telling or expressing the truth; honest.', ex: 'The old horse was always truthful.' },
          { word: 'Shabby', trans: 'In poor condition through long or hard use.', ex: 'Getting loose in the joints and shabby.' }
        ],
        questions: [
          { q: 'Why does becoming "Real" take a long time according to the Skin Horse?', a: 'Because true love wears toys down gradually until their shabby appearance doesn’t matter.' }
        ]
      }
    ]
  },
  {
    id: 'frankenstein',
    title: 'Frankenstein: The Spark of Life',
    author: 'Mary Shelley',
    category: 'Horror & Mystery',
    level: 'C1',
    duration: 22,
    accent: 'British English',
    narrator: 'Arthur',
    rating: 5.0,
    premium: false,
    desc: 'Mary Shelley’s gothic masterpiece. In a dark laboratory on a stormy November night, Victor Frankenstein infuses life into a creature constructed from secret vaults.',
    cover: "url('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Dreary Night of November',
        label: 'Chapter 1',
        transcript: [
          'It was on a dreary night of November that I beheld the accomplishment of my toils.',
          'With an anxiety that almost amounted to agony, I collected the instruments of life around me, that I might infuse a spark of being into the lifeless thing that lay at my feet.',
          'It was one in the morning; the rain pattered dismally against the panes, and my candle was nearly burnt out, when, by the glimmer of the half-extinguished light, I saw the dull yellow eye of the creature open;',
          'it breathed hard, and a convulsive motion agitated its limbs.',
          'How can I describe my emotions at this catastrophe, or how delineate the wretch whom with such infinite pains and care I had endeavoured to form?',
          'His limbs were in proportion, and I had selected his features as beautiful. Beautiful! Great God!',
          'His yellow skin scarcely covered the work of muscles and arteries beneath; his hair was of a lustrous black, and flowing; his teeth of a pearly whiteness; but these luxuriances only formed a more horrid contrast with his watery eyes, that seemed almost of the same colour as the dun-white sockets in which they were set, his shrivelled complexion and straight black lips.'
        ],
        vocab: [
          { word: 'Dreary', trans: 'Dull, bleak, and lifeless; depressing.', ex: 'It was on a dreary night of November.' },
          { word: 'Infuse', trans: 'To fill or pervade with a quality or life.', ex: 'Infuse a spark of being into the lifeless creature.' },
          { word: 'Delineate', trans: 'To describe or portray something precisely.', ex: 'How delineate the wretch I had formed?' },
          { word: 'Convulsive', trans: 'Producing or marked by involuntary muscle spasms.', ex: 'A convulsive motion agitated its limbs.' }
        ],
        questions: [
          { q: 'What weather setting accompanied Victor Frankenstein’s creation?', a: 'A dreary November night at one in the morning with rain pattering dismally against window panes.' },
          { q: 'What was Victor’s immediate emotional reaction when the creature woke up?', a: 'Horror and catastrophe, realizing the horrifying contrast of its yellow skin and watery eyes.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Chapter 2 — The Nightmare Awakes',
        label: 'Chapter 2',
        transcript: [
          'The different accidents of life are not so changeable as the feelings of human nature.',
          'I had worked hard for nearly two years, for the sole purpose of infusing life into an inanimate body.',
          'For this I had deprived myself of rest and health. I had desired it with an ardour that far exceeded moderation; but now that I had finished, the beauty of the dream vanished, and breathless horror and disgust filled my heart.',
          'Unable to endure the aspect of the being I had created, I rushed out of the room and continued a long time traversing my bed-chamber, unable to compose my mind to sleep.',
          'At length lassitude succeeded to the tumult I had before endured, and I threw myself on the bed in my clothes, endeavouring to seek a few moments of forgetfulness.',
          'But it was in vain; I slept, indeed, but I was disturbed by the wildest dreams.',
          'I started from my sleep with horror; a cold dew covered my forehead, my teeth chattered, and every limb became convulsed; when, by the dim and yellow light of the moon, as the shutter opened, I beheld the wretch—the miserable monster whom I had created.'
        ],
        vocab: [
          { word: 'Inanimate', trans: 'Not alive; lacking physical life.', ex: 'Infusing life into an inanimate body.' },
          { word: 'Ardour', trans: 'Great enthusiasm, passion, or zeal.', ex: 'Desired with an ardour exceeding moderation.' },
          { word: 'Lassitude', trans: 'A state of physical or mental weariness; lack of energy.', ex: 'Lassitude succeeded to the tumult.' },
          { word: 'Tumult', trans: 'A state of noisy confusion or emotional turmoil.', ex: 'The inner tumult I had before endured.' }
        ],
        questions: [
          { q: 'How long had Victor worked to create the living creature?', a: 'Nearly two full years, depriving himself of rest and health.' },
          { q: 'What woke Victor up from his disturbed sleep?', a: 'He awoke to see the creature standing at his bedside gazing at him in the moonlight.' }
        ]
      }
    ]
  },
  {
    id: 'dracula',
    title: 'Dracula: Arrival at Castle Dracula',
    author: 'Bram Stoker',
    category: 'Horror & Mystery',
    level: 'C1',
    duration: 20,
    accent: 'British English',
    narrator: 'James',
    rating: 5.0,
    premium: false,
    desc: 'Jonathan Harker’s eerie journal entries detailing his late-night carriage journey through the misty Carpathian mountains to Count Dracula’s secluded fortress.',
    cover: "url('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Borgo Pass',
        label: 'Chapter 1',
        transcript: [
          '3 May. Bistritz.—Left Munich at 8:35 P. M., on 1st May, arriving at Vienna early next morning.',
          'The country is full of beauty of every kind. Before we had gone far we saw the grand amphitheatre of the Carpathian mountains.',
          'It was on the dark side of midnight when we reached the Borgo Pass.',
          'The driver pulled up his horses in the courtyard of a dark, ruined castle whose tall black shadows stretched across the snow.',
          'A tall man, with a long white beard and clad in black from head to foot, stood holding a antique silver lantern.',
          '"Welcome to my house! Enter freely and of your own free will!" he said in cultivated, formal English.',
          'He stepped forward and held out his hand with a strength that made me wince—a grip of steel.'
        ],
        vocab: [
          { word: 'Amphitheatre', trans: 'A vast open circular or oval landscape area.', ex: 'The grand amphitheatre of the Carpathians.' },
          { word: 'Pass', trans: 'A navigable route through a mountain range.', ex: 'We reached the dark Borgo Pass at midnight.' },
          { word: 'Clad', trans: 'Dressed or clothed in a particular attire.', ex: 'Clad in black from head to foot.' },
          { word: 'Cultivated', trans: 'Refined and well-educated in speech or manner.', ex: 'Spoke in cultivated, formal English.' }
        ],
        questions: [
          { q: 'Who greeted Jonathan Harker at the entrance of the castle?', a: 'Count Dracula, a tall man dressed entirely in black holding a silver lantern.' },
          { q: 'What made Harker wince when shaking hands with the Count?', a: 'Count Dracula held his hand with an astonishing grip of steel.' }
        ]
      }
    ]
  },
  {
    id: 'metamorphosis',
    title: 'The Metamorphosis',
    author: 'Franz Kafka',
    category: 'Classic Fiction',
    level: 'C2',
    duration: 25,
    accent: 'British English',
    narrator: 'Arthur',
    rating: 5.0,
    premium: false,
    desc: 'Franz Kafka’s profound masterpiece. Gregor Samsa wakes up one morning from uneasy dreams to find himself transformed in his bed into a monstrous insect.',
    cover: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2L2 12l10 10 10-10L12 2z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Unsettling Transformation',
        label: 'Chapter 1',
        transcript: [
          'One morning, when Gregor Samsa woke from troubled dreams, he found himself transformed in his bed into a horrible vermin.',
          'He lay on his armour-like back, and if he lifted his head a little he could see his brown belly, slightly domed and divided by arches into stiff sections.',
          'The bedding was hardly able to cover it and seemed ready to slide off any moment.',
          'His many legs, pitifully thin compared with the size of the rest of him, waved helplessly before his eyes.',
          '"What\'s happened to me?" he thought. It wasn\'t a dream.',
          'His room, a proper human room although a little too small, lay peacefully between its four familiar walls.',
          'Above the table on which a collection of textile samples was spread out hung the picture he had recently cut out of an illustrated magazine and housed in a nice, gilded frame.',
          'Gregor then turned to look out the window at the dull weather. Drops of rain could be heard hitting the pane, which made him feel quite melancholy.'
        ],
        vocab: [
          { word: 'Vermin', trans: 'Pests or noxious insects considered repulsive.', ex: 'Transformed in his bed into a horrible vermin.' },
          { word: 'Domed', trans: 'Rounded and elevated in shape like a dome.', ex: 'His brown belly, slightly domed and stiff.' },
          { word: 'Pitifully', trans: 'In a manner evoking pity or sorrow; pathetically.', ex: 'His many legs waved pitifully in the air.' },
          { word: 'Melancholy', trans: 'A feeling of pensive sadness with no obvious cause.', ex: 'The rain made him feel quite melancholy.' }
        ],
        questions: [
          { q: 'What did Gregor Samsa discover upon waking up?', a: 'He had been transformed in his bed into a giant monstrous vermin.' },
          { q: 'Was Gregor’s experience a dream or reality?', a: 'It was reality; his familiar human room and textile samples confirmed he was awake.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Chapter 2 — The Burden of Duty',
        label: 'Chapter 2',
        transcript: [
          '"How about if I sleep a little bit longer and forget all this foolishness?" he thought, but that was completely impracticable because he was used to sleeping on his right side, and in his present state he couldn\'t get into that position.',
          'However hard he threw himself onto his right side, he always rolled back to where he was.',
          'He must have tried it a hundred times, shut his eyes so that he wouldn\'t have to look at the floundering legs, and only stopped when he began to feel a light, dull pain in his side that he had never felt before.',
          '"Oh, God," he thought, "what a strenuous career it is that I\'ve chosen! Travelling day in and day out."',
          'Doing business like this takes much more effort than doing your own business at home, and on top of that there\'s the curse of travelling: the worries about train connections, bad and irregular meals, contacts that are always changing, never lasting, never becoming intimate. To the devil with it all!'
        ],
        vocab: [
          { word: 'Impracticable', trans: 'Impossible to carry out or put into practice.', ex: 'That was completely impracticable in his current state.' },
          { word: 'Floundering', trans: 'Struggling helplessly or clumsily in water or mud.', ex: 'Look at his floundering legs.' },
          { word: 'Strenuous', trans: 'Requiring or using great exertion and energy.', ex: '"What a strenuous career it is!"' }
        ],
        questions: [
          { q: 'Why couldn’t Gregor sleep on his right side as he usually did?', a: 'Because his hard, domed shell kept rolling him back onto his back.' },
          { q: 'What was Gregor’s primary worry despite his physical transformation?', a: 'He worried about missing his morning train and failing his duties as a traveling salesman.' }
        ]
      }
    ]
  },
  {
    id: 'tell-tale-heart',
    title: 'The Tell-Tale Heart',
    author: 'Edgar Allan Poe',
    category: 'Horror & Mystery',
    level: 'C2',
    duration: 18,
    accent: 'American English',
    narrator: 'Arthur',
    rating: 5.0,
    premium: false,
    desc: 'Edgar Allan Poe’s masterpiece of psychological dread. A narrator insists upon his sanity while describing a haunting murder and the unbearable thumping beneath the floorboards.',
    cover: "url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Part 1 — True! Nervous, Very Dreadfully Nervous',
        label: 'Part 1',
        transcript: [
          'True!—nervous—very, very dreadfully nervous I had been and am; but why will you say that I am mad?',
          'The disease had sharpened my senses—not destroyed—not dulled them.',
          'Above all was the sense of hearing acute. I heard all things in the heaven and in the earth. I heard many things in hell. How, then, am I mad? Hearken! and observe how healthily—how calmly I can tell you the whole story.',
          'It is impossible to say how first the idea entered my brain; but once conceived, it haunted me day and night.',
          'Object there was none. Passion there was none. I loved the old man. He had never wronged me. He had never given me insult. For his gold I had no desire.',
          'I think it was his eye! yes, it was this! He had the eye of a vulture—a pale blue eye, with a film over it. Whenever it fell upon me, my blood ran cold; and so by degrees—very gradually—I made up my mind to take the life of the old man, and thus rid myself of the eye forever.'
        ],
        vocab: [
          { word: 'Acute', trans: 'Present or experienced to a intense degree; sharp.', ex: 'Above all was the sense of hearing acute.' },
          { word: 'Hearken', trans: 'Listen attentively.', ex: 'Hearken! observe how calmly I tell the story.' },
          { word: 'Conceived', trans: 'Formed or devised a plan or idea in the mind.', ex: 'Once conceived, the idea haunted me.' },
          { word: 'Vulture', trans: 'A large bird of prey; metaphor for deathly or sinister gaze.', ex: 'He had the eye of a vulture.' }
        ],
        questions: [
          { q: 'What reason did the narrator give for wanting to kill the old man?', a: 'He was haunted by the old man’s pale blue, film-covered "vulture eye".' },
          { q: 'How did the narrator describe his own mental state?', a: 'He claimed he was not mad, but merely possessed super-acute senses.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Part 2 — The Beating of the Hideous Heart',
        label: 'Part 2',
        transcript: [
          'Now this is the point. You fancy me mad. Madmen know nothing. But you should have seen me. You should have seen how wisely I proceeded—with what caution—with what foresight—with what dissimulation I went to work!',
          'I was never kinder to the old man than during the whole week before I killed him.',
          'And every night, about midnight, I turned the latch of his door and opened it—oh so gently!',
          'And then, when I had made an opening sufficient for my head, I put in a dark lantern, all closed, closed, so that no light shone out, and then I thrust in my head.',
          'Oh, you would have laughed to see how cunningly I thrust it in! I moved it slowly—very, very slowly, so that I might not disturb the old man\'s sleep.',
          'It took me an hour to place my whole head within the opening so far that I could see him as he lay upon his bed. Ha!—would a madman have been so wise as this?'
        ],
        vocab: [
          { word: 'Dissimulation', trans: 'Concealment of one\'s thoughts, feelings, or character; pretense.', ex: 'With what dissimulation I went to work!' },
          { word: 'Suffice', trans: 'Be enough or adequate.', ex: 'An opening sufficient for my head.' },
          { word: 'Cunningly', trans: 'In a clever and deceitful manner.', ex: 'You would have laughed to see how cunningly I thrust it in.' }
        ],
        questions: [
          { q: 'How long did it take the narrator to put his head into the room each night?', a: 'It took him an entire hour to move his head through the doorway without making a sound.' }
        ]
      }
    ]
  },
  {
    id: 'ugly-duckling',
    title: 'The Ugly Duckling',
    author: 'Hans Christian Andersen',
    category: 'Fairy Tales',
    level: 'A2',
    duration: 12,
    accent: 'British English',
    narrator: 'Charlotte',
    rating: 5.0,
    premium: false,
    desc: 'A classic story about a little bird born in a barnyard who suffers teasing for his awkward looks, until he grows up into a beautiful white swan.',
    cover: "url('https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Strange Egg',
        label: 'Chapter 1',
        transcript: [
          'It was summer in the countryside. The yellow cornfields and green meadows were beautiful under the warm sun.',
          'A mother duck sat on her nest near a quiet stream, waiting for her eggs to hatch.',
          'One by one, the small eggs cracked open. "Pip, pip!" cried the little yellow ducklings, looking around at the big green leaves.',
          'But the largest egg remained in the nest. Mother duck sat patiently for a few more days until at last the big egg cracked open.',
          'Out tumbled a large, gray, clumsy bird. "He is so big and ugly!" said the other ducks in the farmyard.',
          'The poor little duckling was teased by everyone. Even his brothers and sisters told him to go away.',
          'Feeling sad and lonely, the ugly duckling flew over the farmyard fence into the wild marsh.'
        ],
        vocab: [
          { word: 'Meadow', trans: 'A field of grass and wild flowers.', ex: 'The green meadows were beautiful in summer.' },
          { word: 'Clumsy', trans: 'Moving awkwardly without grace.', ex: 'Out tumbled a large, gray, clumsy bird.' },
          { word: 'Teased', trans: 'Made fun of in an unkind way.', ex: 'The poor duckling was teased by everyone.' }
        ],
        questions: [
          { q: 'Why was the last duckling treated unkindly by the farm animals?', a: 'Because he was larger, gray, and looked different from the yellow ducklings.' },
          { q: 'Where did the ugly duckling go after leaving the farmyard?', a: 'He flew over the fence into the wild marsh.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Chapter 2 — The Graceful Swans',
        label: 'Chapter 2',
        transcript: [
          'Winter came with cold winds and freezing snow. The poor duckling had to swim around and around in the pond to keep the water from freezing solid.',
          'When spring arrived, the sun shone warm again. The duckling spread his wings and found he could fly strongly through the blue sky.',
          'He landed on a clear lake where three magnificent white swans were swimming gracefully.',
          'The duckling bowed his head, expecting them to tease him too.',
          'But when he looked down into the mirror-like water, he saw his own reflection.',
          'He was no longer a gray, ugly bird! He had become a beautiful white swan.',
          'The other swans swam around him and welcomed him warmly into their flock.'
        ],
        vocab: [
          { word: 'Magnificent', trans: 'Extremely beautiful, elaborate, or impressive.', ex: 'Three magnificent white swans were swimming.' },
          { word: 'Reflection', trans: 'An image seen in a mirror or water.', ex: 'He saw his own reflection in the clear lake.' },
          { word: 'Gracefully', trans: 'Moving with elegance and beauty.', ex: 'Swans swimming gracefully on the lake.' }
        ],
        questions: [
          { q: 'What did the duckling see when he looked into the water?', a: 'He saw that he had grown into a graceful white swan.' }
        ]
      }
    ]
  },
  {
    id: 'tortoise-and-hare',
    title: 'The Tortoise and the Hare',
    author: 'Aesop',
    category: 'Fairy Tales',
    level: 'A2',
    duration: 10,
    accent: 'American English',
    narrator: 'Emily',
    rating: 5.0,
    premium: false,
    desc: 'The famous fable of a boastful hare and a slow, steady tortoise who compete in a woodland race.',
    cover: "url('https://images.unsplash.com/photo-1543946207-39bd91e70ca7?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Part 1 — The Challenge',
        label: 'Part 1',
        transcript: [
          'Once upon a time, a fast hare laughed at a slow tortoise in front of all the forest animals.',
          '"You move so slowly! You must take all day to cross the field!" boasted the hare.',
          'The quiet tortoise smiled and replied, "I may be slow, but I can beat you in a race!"',
          'The hare laughed loudly and accepted the challenge. The wise old owl marked the starting line and the finish post by the big oak tree.'
        ],
        vocab: [
          { word: 'Boasted', trans: 'Talked with excessive pride about oneself.', ex: '"I am the fastest!" boasted the hare.' },
          { word: 'Challenge', trans: 'A call to take part in a contest or test.', ex: 'The hare accepted the challenge.' }
        ],
        questions: [
          { q: 'Why did the hare laugh at the tortoise?', a: 'Because the tortoise moved slowly.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Part 2 — Slow and Steady Wins',
        label: 'Part 2',
        transcript: [
          'The race began! The hare darted out of sight in seconds, leaving the tortoise far behind.',
          'Feeling confident, the hare stopped under a shady tree for a comfortable nap.',
          'Meanwhile, the tortoise kept walking step by step without stopping once.',
          'When the hare woke up, he saw the tortoise just inches from the finish line.',
          'The hare ran as fast as his legs could carry him, but it was too late! The tortoise crossed the line first.',
          '"Slow and steady wins the race!" cheered all the forest animals.'
        ],
        vocab: [
          { word: 'Confident', trans: 'Feeling sure about one’s success.', ex: 'Feeling confident, he took a nap.' },
          { word: 'Steady', trans: 'Constant, regular, and unwavering.', ex: 'Slow and steady wins the race.' }
        ],
        questions: [
          { q: 'What moral lesson does this fable teach?', a: 'Slow and steady progress achieves success.' }
        ]
      }
    ]
  },
  {
    id: 'three-pigs',
    title: 'The Three Little Pigs',
    author: 'Traditional Folk Tale',
    category: 'Fairy Tales',
    level: 'A2',
    duration: 11,
    accent: 'British English',
    narrator: 'Charlotte',
    rating: 5.0,
    premium: false,
    desc: 'Three pig brothers leave home to build their own houses of straw, sticks, and bricks, facing a hungry wolf.',
    cover: "url('https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Part 1 — Building the Houses',
        label: 'Part 1',
        transcript: [
          'Once upon a time, three little pigs left their mother to seek their fortunes in the world.',
          'The first pig built his house out of straw because it was quick and easy.',
          'The second pig built his house out of wooden sticks.',
          'The third pig worked hard all day and built a strong house out of red bricks with a chimney.'
        ],
        vocab: [
          { word: 'Fortune', trans: 'Chance, success, or prosperity in life.', ex: 'They left to seek their fortunes.' },
          { word: 'Straw', trans: 'Dried stalks of grain used as building material.', ex: 'Built a house of light straw.' }
        ],
        questions: [
          { q: 'Which pig built the strongest house?', a: 'The third pig who built a house out of red bricks.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Part 2 — The Big Bad Wolf',
        label: 'Part 2',
        transcript: [
          'Soon, a big bad wolf came to the straw house and knocked on the door.',
          '"Little pig, little pig, let me come in!" called the wolf.',
          '"Not by the hair on my chinny chin chin!" replied the little pig.',
          '"Then I\'ll huff, and I\'ll puff, and I\'ll blow your house in!" growled the wolf.',
          'He huffed and he puffed and blew the straw house down! The pig ran to his brother\'s stick house.',
          'The wolf blew down the stick house too, but both pigs escaped safely to the brick house.',
          'The wolf huffed and puffed with all his strength, but he could not move the brick house! The three pigs lived happily ever after.'
        ],
        vocab: [
          { word: 'Growled', trans: 'Made a low guttural sound of anger.', ex: '"I\'ll blow your house in!" growled the wolf.' },
          { word: 'Puffed', trans: 'Breathed out heavily.', ex: 'He huffed and he puffed.' }
        ],
        questions: [
          { q: 'Why could the wolf not blow down the third pig’s house?', a: 'Because it was built strongly out of solid bricks.' }
        ]
      }
    ]
  },
  {
    id: 'cinderella',
    title: 'Cinderella',
    author: 'Brothers Grimm',
    category: 'Fairy Tales',
    level: 'A2',
    duration: 14,
    accent: 'British English',
    narrator: 'Emily',
    rating: 5.0,
    premium: false,
    desc: 'The magical story of a kind young girl, a glass slipper, a fairy godmother, and a royal ball.',
    cover: "url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Part 1 — The Royal Ball',
        label: 'Part 1',
        transcript: [
          'Cinderella lived with her unkind stepmother and two vain stepsisters who made her do all the housework.',
          'One day, an invitation arrived from the King inviting all young ladies to a grand royal ball at the castle.',
          'Cinderella worked hard to help her sisters prepare, but they left her behind weeping by the fireplace.',
          'Suddenly, a gentle Fairy Godmother appeared in a wave of sparkling light.',
          'With a wave of her magic wand, she turned a pumpkin into a golden carriage, mice into white horses, and Cinderella\'s rags into a glowing ballgown with glass slippers.'
        ],
        vocab: [
          { word: 'Step-mother', trans: 'The wife of one’s father by a later marriage.', ex: 'Her stepmother was unkind.' },
          { word: 'Slippers', trans: 'Light footwear worn for dancing or indoors.', ex: 'Delicate glass slippers.' }
        ],
        questions: [
          { q: 'Who helped Cinderella go to the royal ball?', a: 'Her Fairy Godmother created a gown, carriage, and glass slippers using magic.' }
        ]
      }
    ]
  },
  {
    id: 'jack-beanstalk',
    title: 'Jack and the Beanstalk',
    author: 'English Folk Tale',
    category: 'Fairy Tales',
    level: 'A2',
    duration: 13,
    accent: 'British English',
    narrator: 'Charlotte',
    rating: 5.0,
    premium: false,
    desc: 'Jack trades his cow for magic beans that grow into a giant beanstalk reaching a castle in the clouds.',
    cover: "url('/src/assets/images/jack_beanstalk_cover_1786376693574.jpg') center/cover no-repeat",
    icon: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Part 1 — The Magic Beans',
        label: 'Part 1',
        transcript: [
          'Jack lived with his poor mother in a small cottage. When they ran out of money, Jack went to town to sell their cow.',
          'On the way, he met a mysterious old man who offered him five colorful magic beans in exchange for the cow.',
          'When Jack returned home, his mother was furious and threw the beans out the window into the garden.',
          'Next morning, Jack woke up to find a colossal beanstalk growing high into the clouds!',
          'Jack climbed up and up until he reached a giant castle in the sky.'
        ],
        vocab: [
          { word: 'Colossal', trans: 'Extremely large or huge in size.', ex: 'A colossal beanstalk reached the sky.' },
          { word: 'Mysterious', trans: 'Difficult to understand or explain.', ex: 'A mysterious old man offered magic beans.' }
        ],
        questions: [
          { q: 'What did Jack trade his cow for?', a: 'Five magic beans from a stranger.' }
        ]
      }
    ]
  },
  {
    id: 'peter-pan',
    title: 'Peter Pan: Neverland',
    author: 'J. M. Barrie',
    category: 'Fairy Tales',
    level: 'B1',
    duration: 16,
    accent: 'British English',
    narrator: 'Charlotte',
    rating: 5.0,
    premium: false,
    desc: 'Fly away to Neverland with Peter Pan, Tinker Bell, and the Darling children where adventures with pirates never end.',
    cover: "url('https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — Second Star to the Right',
        label: 'Chapter 1',
        transcript: [
          'All children, except one, grow up.',
          'In London, Wendy, John, and Michael Darling slept in their nursery when Peter Pan and the fairy Tinker Bell flew through the window.',
          'Peter had come to search for his lost shadow.',
          'Wendy kindly sewed his shadow back on. Grateful, Peter taught the children how to fly with happy thoughts and a sprinkle of fairy dust.',
          '"Second star to the right, and straight on till morning!" cried Peter as they flew out into the starry night toward Neverland.'
        ],
        vocab: [
          { word: 'Nursery', trans: 'A room in a house set apart for young children.', ex: 'They slept in their cozy nursery.' },
          { word: 'Grateful', trans: 'Feeling or showing appreciation for kindness.', ex: 'Peter was grateful when Wendy sewed his shadow.' }
        ],
        questions: [
          { q: 'How did Peter Pan teach the Darling children to fly?', a: 'Using happy thoughts and a sprinkle of fairy pixie dust.' }
        ]
      }
    ]
  },
  {
    id: 'great-expectations',
    title: 'Great Expectations',
    author: 'Charles Dickens',
    category: 'Classic Fiction',
    level: 'C1',
    duration: 21,
    accent: 'British English',
    narrator: 'Arthur',
    rating: 5.0,
    premium: false,
    desc: 'Charles Dickens’s masterpiece following orphan Pip from his eerie graveyard encounter with a convict to wealthy London society.',
    cover: "url('https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 14l9-5-9-5-9 5 9 5z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Graveyard Convict',
        label: 'Chapter 1',
        transcript: [
          'My father\'s family name being Pirrip, and my christian name Philip, my infant tongue could make of both names nothing longer or more explicit than Pip.',
          'So, I called myself Pip, and came to be called Pip.',
          'Our county was a marsh country, down by the river, within, as the river wound, twenty miles of the sea.',
          'My first most vivid recollection was standing alone in the churchyard on a cold gray afternoon.',
          '"Hold your noise!" cried a terrible voice, as a man started up from among the graves at the side of the church porch.',
          '"Keep still, you little devil, or I\'ll cut your throat!"',
          'A fearful man, all in coarse gray, with a great iron on his leg. A man who had been soaked in water, and smothered in mud, and lamed by stones, and cut by flints, who limped and shivered, and glared and growled.'
        ],
        vocab: [
          { word: 'Recollection', trans: 'A memory or the action of remembering something.', ex: 'My first vivid recollection was the churchyard.' },
          { word: 'Convict', trans: 'A person found guilty of a criminal offense.', ex: 'A convict with an iron shackle on his leg.' }
        ],
        questions: [
          { q: 'Who confronted Pip in the cold graveyard?', a: 'An escaped convict wearing a heavy leg iron.' }
        ]
      }
    ]
  },
  {
    id: 'wuthering-heights',
    title: 'Wuthering Heights',
    author: 'Emily Brontë',
    category: 'Classic Fiction',
    level: 'C1',
    duration: 22,
    accent: 'British English',
    narrator: 'James',
    rating: 5.0,
    premium: false,
    desc: 'A stormy gothic masterpiece of wild passion, revenge, and haunting romance set on the bleak Yorkshire moors.',
    cover: "url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Storm on the Moors',
        label: 'Chapter 1',
        transcript: [
          '1801.—I have just returned from a visit to my landlord—the solitary neighbour that I shall be troubled with.',
          'This is certainly a beautiful country! In all England, I do not believe that I could have fixed missing a spot so completely removed from the stir of society.',
          'A perfect misanthropist\'s heaven: and Mr. Heathcliff and I are such a suitable pair to divide the desolation between us.',
          'Wuthering Heights is the name of Mr. Heathcliff\'s dwelling. "Wuthering" being a significant provincial adjective, descriptive of the atmospheric tumult to which its station is exposed in stormy weather.',
          'Pure, bracing ventilation they must have up there at all times: one may guess the power of the north wind blowing over the edge.'
        ],
        vocab: [
          { word: 'Misanthropist', trans: 'A person who dislikes humankind and avoids society.', ex: 'A misanthropist’s perfect heaven.' },
          { word: 'Desolation', trans: 'A state of complete emptiness or destruction.', ex: 'To divide the desolate moors between us.' }
        ],
        questions: [
          { q: 'What does the word "Wuthering" signify regarding Heathcliff’s house?', a: 'It describes the intense stormy wind blowing across the high moors.' }
        ]
      }
    ]
  },
  {
    id: 'moby-dick',
    title: 'Moby-Dick: The White Whale',
    author: 'Herman Melville',
    category: 'Classic Fiction',
    level: 'C2',
    duration: 26,
    accent: 'American English',
    narrator: 'Arthur',
    rating: 5.0,
    premium: false,
    desc: 'Herman Melville’s epic sea drama. "Call me Ishmael." Join Captain Ahab on the Pequod in his obsessive voyage against the legendary white whale.',
    cover: "url('https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 2L2 12l10 10 10-10L12 2z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — Loomings',
        label: 'Chapter 1',
        transcript: [
          'Call me Ishmael.',
          'Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world.',
          'It is a way I have of driving off the spleen and regulating the circulation.',
          'Whenever I find myself growing grim about the mouth; whenever it is a damp, drizzly November in my soul; whenever I find myself involuntarily pausing before coffin warehouses, and bringing up the rear of every funeral I meet; then, I account it high time to get to sea as soon as I can.',
          'This is my substitute for pistol and ball. With a philosophical flourish Cato throws himself upon his sword; I quietly take to the ship. There is nothing surprising in this.'
        ],
        vocab: [
          { word: 'Spleen', trans: 'Melancholy, ill temper, or depression.', ex: 'A way of driving off the gloomy spleen.' },
          { word: 'Involuntarily', trans: 'Done without conscious control or intention.', ex: 'Involuntarily pausing before coffin shops.' }
        ],
        questions: [
          { q: 'What is the iconic opening line of Moby-Dick?', a: '"Call me Ishmael."' },
          { q: 'Why did Ishmael decide to go to sea?', a: 'To cure his gloomy mood and see the ocean.' }
        ]
      }
    ]
  },
  {
    id: 'heart-of-darkness',
    title: 'Heart of Darkness',
    author: 'Joseph Conrad',
    category: 'Classic Fiction',
    level: 'C2',
    duration: 24,
    accent: 'British English',
    narrator: 'James',
    rating: 5.0,
    premium: false,
    desc: 'Marlow’s dark journey up the Congo River in search of the enigmatic ivory trader Kurtz.',
    cover: "url('/src/assets/images/heart_darkness_cover_1786376718237.jpg') center/cover no-repeat",
    icon: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Thames Estuary',
        label: 'Chapter 1',
        transcript: [
          'The Nellie, a cruising yawl, swung to her anchor without a flutter of the sails, and was at rest.',
          'The tide had turned, the wind was nearly calm, and being bound down the river, the only thing for it was to come to and wait for the tide.',
          'The sea-reach of the Thames stretched before us like the beginning of an interminable waterway.',
          'In the offing the sea and the sky were welded together without a joint, and in the luminous space the tanned sails of the barges drifting up with the tide seemed to stand still in red clusters of canvas framed by glow.',
          'Marlow sat cross-legged right aft, leaning against the mizzen-mast. He had sunken cheeks, a yellow complexion, a straight back, an ascetic aspect, and, with his arms dropped, the palms of hands outwards, resembled an idol.'
        ],
        vocab: [
          { word: 'Interminable', trans: 'Endless or apparently impossible to end.', ex: 'An interminable waterway stretching to the sea.' },
          { word: 'Ascetic', trans: 'Characterized by severe self-discipline and abstention.', ex: 'He had a lean, ascetic appearance.' }
        ],
        questions: [
          { q: 'Where were Marlow and his companions waiting at the beginning of the story?', a: 'Aboard the boat Nellie on the Thames River waiting for the tide.' }
        ]
      }
    ]
  },
  {
    id: 'pit-and-pendulum',
    title: 'The Pit and the Pendulum',
    author: 'Edgar Allan Poe',
    category: 'Horror & Mystery',
    level: 'C2',
    duration: 22,
    accent: 'American English',
    narrator: 'Arthur',
    rating: 5.0,
    premium: false,
    desc: 'A prisoner during the Spanish Inquisition endures psychological torment in a dark chamber containing a pit and a descending razor-sharp pendulum.',
    cover: "url('https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=1200&q=80') center/cover no-repeat",
    icon: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Chapter 1 — The Shadow of Judgment',
        label: 'Chapter 1',
        transcript: [
          'I was sick—sick unto death with that long agony; and when they at length unbound me, and I was permitted to sit, I felt that my senses were leaving me.',
          'The sentence—the dread sentence of death—was the last of distinct accentuation which reached my ears.',
          'After that, the sound of the inquisitorial voices seemed merged in one dreamy indeterminate hum.',
          'I saw the black-robed judges. They appeared to me white—slenderer than white paper; and thin even to grotesqueness.',
          'I saw them fashion a decree... Then total darkness swallowed everything.'
        ],
        vocab: [
          { word: 'Indeterminate', trans: 'Not exactly known, established, or defined.', ex: 'A dreamy indeterminate hum.' },
          { word: 'Grotesqueness', trans: 'Distorted and unnatural in shape or appearance.', ex: 'Thin even to extreme grotesqueness.' }
        ],
        questions: [
          { q: 'What decree was passed upon the narrator by the judges?', a: 'The sentence of death.' }
        ]
      }
    ]
  },
  {
    id: 'romeo-and-juliet',
    title: 'Romeo and Juliet',
    author: 'William Shakespeare',
    category: 'Drama',
    level: 'B1',
    duration: 18,
    accent: 'British English',
    narrator: 'Charlotte',
    rating: 5.0,
    premium: false,
    desc: 'Shakespeare’s tragic romance in fair Verona. Two star-crossed lovers from feuding families fall in love against all odds.',
    cover: "url('/src/assets/images/romeo_juliet_cover_1786376806882.jpg') center/cover no-repeat",
    icon: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Act 1 — Two Households in Fair Verona',
        label: 'Act 1',
        transcript: [
          'Two households, both alike in dignity, in fair Verona where we lay our scene, from ancient grudge break to new mutiny, where civil blood makes civil hands unclean.',
          'In the ancient Italian city of Verona, a long-standing feud between two noble families, the Capulets and the Montagues, constantly fills the streets with strife.',
          'At a masked ball hosted by Lord Capulet, young Romeo Montague glimpses Juliet Capulet across the ballroom and falls instantly in love.',
          'Unaware of each other’s lineage, their eyes meet in shared fascination.',
          '"O, she doth teach the torches to burn bright!" whispers Romeo in awe.'
        ],
        vocab: [
          { word: 'Feud', trans: 'A prolonged and bitter quarrel between families or groups.', ex: 'A bitter ancient feud between noble houses.' },
          { word: 'Lineage', trans: 'Direct descent from an ancestor; family pedigree.', ex: 'Unaware of her Montague lineage.' }
        ],
        questions: [
          { q: 'Where is Shakespeare’s Romeo and Juliet set?', a: 'In the Italian city of Verona.' },
          { q: 'Where do Romeo and Juliet first meet?', a: 'At a masked ball hosted by Lord Capulet.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Act 2 — The Balcony Scene',
        label: 'Act 2',
        transcript: [
          'Later that evening, Romeo leaps over the wall of the Capulet orchard to seek Juliet.',
          'He stands beneath her window as Juliet steps out onto her balcony overlooking the moonlit garden.',
          '"But, soft! what light through yonder window breaks? It is the east, and Juliet is the sun," breathes Romeo.',
          'Believing she is alone, Juliet sighs into the night air: "O Romeo, Romeo! wherefore art thou Romeo? Deny thy father and refuse thy name."',
          'Stepping out into the light, Romeo pledges his unyielding love, and together they resolve to marry in secret.'
        ],
        vocab: [
          { word: 'Balcony', trans: 'An elevated platform enclosed by a wall or railing on a building exterior.', ex: 'Juliet steps out onto her balcony.' },
          { word: 'Wherefore', trans: 'Old English expression meaning "why".', ex: '"Wherefore art thou Romeo?"' }
        ],
        questions: [
          { q: 'What does "Wherefore art thou Romeo?" actually mean in modern English?', a: 'It means "Why are you Romeo?" (referring to his forbidden Montague surname).' }
        ]
      }
    ]
  },
  {
    id: 'hamlet',
    title: 'Hamlet: Prince of Denmark',
    author: 'William Shakespeare',
    category: 'Drama',
    level: 'B2',
    duration: 20,
    accent: 'British English',
    narrator: 'Arthur',
    rating: 5.0,
    premium: false,
    desc: 'The tragic story of Hamlet, Prince of Denmark, who encounters his father’s ghost on the cold ramparts of Elsinore Castle.',
    cover: "url('/src/assets/images/hamlet_cover_1786376823407.jpg') center/cover no-repeat",
    icon: 'M12 14l9-5-9-5-9 5 9 5z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Act 1 — The Ghost of Elsinore',
        label: 'Act 1',
        transcript: [
          'On the freezing midnight ramparts of Elsinore Castle in Denmark, watchmen encounter an apparition resembling the recently deceased King Hamlet.',
          'Prince Hamlet, grief-stricken by his father’s sudden death and angered by his mother Gertrude’s quick marriage to his uncle Claudius, decides to watch for the ghost himself.',
          'As midnight strikes, the ghostly figure appears in the mist and beckons Hamlet into the darkness.',
          '"I am thy father\'s spirit," speaks the spectre solemnly, revealing that he was murdered by Claudius with poison in the orchard.',
          'He commands Prince Hamlet to avenge his foul and unnatural murder.'
        ],
        vocab: [
          { word: 'Ramparts', trans: 'Defensive wall or embankment surrounding a castle.', ex: 'On the cold midnight ramparts.' },
          { word: 'Apparition', trans: 'A ghost or ghostlike image of a person.', ex: 'They saw an apparition of the king.' },
          { word: 'Avenge', trans: 'Inflict harm in return for an injury or wrong.', ex: 'Commanded him to avenge his murder.' }
        ],
        questions: [
          { q: 'What secret does the ghost reveal to Prince Hamlet?', a: 'That King Hamlet was murdered with poison by his brother Claudius.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Act 3 — To Be, or Not to Be',
        label: 'Act 3',
        transcript: [
          'Torn by hesitation and deep philosophical doubt, Hamlet paces the quiet halls of the castle contemplating life and death.',
          '"To be, or not to be: that is the question:',
          'Whether \'tis nobler in the mind to suffer the slings and arrows of outrageous fortune, or to take arms against a sea of troubles, and by opposing end them?"',
          'He weighs the certainty of earthly suffering against the dread of the unknown after death—"the undiscovered country from whose bourn no traveller returns."'
        ],
        vocab: [
          { word: 'Contemplating', trans: 'Thinking profoundly and thoughtfully about something.', ex: 'Hamlet was contemplating life and death.' },
          { word: 'Bourn', trans: 'Archaic term for a boundary, limit, or realm.', ex: 'The undiscovered country from whose bourn no traveler returns.' }
        ],
        questions: [
          { q: 'What central philosophical dilemma does Hamlet explore in his famous soliloquy?', a: 'The dilemma between enduring life’s hardships or ending existence.' }
        ]
      }
    ]
  },
  {
    id: 'a-dolls-house',
    title: "A Doll's House",
    author: 'Henrik Ibsen',
    category: 'Drama',
    level: 'B2',
    duration: 19,
    accent: 'British English',
    narrator: 'James',
    rating: 5.0,
    premium: false,
    desc: 'Henrik Ibsen’s landmark dramatic masterpiece. Nora Helmer realizes her life in a respectable middle-class home is merely a doll-like illusion.',
    cover: "url('/src/assets/images/dolls_house_cover_1786376837300.jpg') center/cover no-repeat",
    icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Act 1 — Christmas in the Parlor',
        label: 'Act 1',
        transcript: [
          'It is Christmas Eve in the cozy home of Torvald and Nora Helmer.',
          'Torvald has just been promoted to manager of the bank, securing their financial future.',
          'He treats Nora like a cherished pet, calling her his "little lark" and "squirrel", enjoying her playful obedience.',
          'However, Nora harbors a dangerous secret: years ago, to save Torvald’s life when he was gravely ill, she secretly forged a signature to obtain a loan from Krogstad.',
          'When Krogstad threatens to expose her crime to her husband, Nora’s peaceful domestic world begins to unravel.'
        ],
        vocab: [
          { word: 'Promoted', trans: 'Raised to a higher position or rank at work.', ex: 'Torvald was promoted to bank manager.' },
          { word: 'Forged', trans: 'Produced a fraudulent copy of a document or signature.', ex: 'She forged a signature to get a loan.' }
        ],
        questions: [
          { q: 'What secret did Nora hide from her husband Torvald?', a: 'She forged her father’s signature on a loan to pay for Torvald’s medical trip.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Act 3 — The Slamming Door',
        label: 'Act 3',
        transcript: [
          'When Torvald discovers Krogstad’s letter detailing the loan, he explodes in selfish outrage, caring only for his own reputation rather than Nora’s sacrifice.',
          'When a second letter arrives returning the forged note, Torvald instantly forgives her, assuming everything can return to normal.',
          'In that moment, Nora undergoes a profound awakening.',
          'She sits Torvald down for their first serious conversation in eight years of marriage.',
          '"Our home has been nothing but a playroom," she says calmly. "I have been your doll-wife here, just as at home I was Papa\'s doll-child."',
          'Determined to discover herself as an independent human being, Nora removes her wedding ring, steps out into the winter night, and slams the door shut behind her.'
        ],
        vocab: [
          { word: 'Awakening', trans: 'An act of becoming suddenly aware of something important.', ex: 'Nora undergoes a profound spiritual awakening.' },
          { word: 'Obedience', trans: 'Compliance with an order, request, or submission to authority.', ex: 'Living in childlike obedience.' }
        ],
        questions: [
          { q: 'Why does Nora decide to leave her husband and children at the end of the play?', a: 'To educate herself and live as an independent human being rather than a doll.' }
        ]
      }
    ]
  },
  {
    id: 'pygmalion',
    title: 'Pygmalion',
    author: 'George Bernard Shaw',
    category: 'Drama',
    level: 'B1',
    duration: 17,
    accent: 'British English',
    narrator: 'Emily',
    rating: 5.0,
    premium: false,
    desc: 'Phonetics professor Henry Higgins wagers he can transform Cockney flower girl Eliza Doolittle into a high-society duchess.',
    cover: "url('/src/assets/images/pygmalion_cover_1786376849459.jpg') center/cover no-repeat",
    icon: 'M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Act 1 — Rain in Covent Garden',
        label: 'Act 1',
        transcript: [
          'A heavy summer rainstorm forces bystanders to take shelter under the portico of St. Paul’s Church in London’s Covent Garden market.',
          'Among them is Eliza Doolittle, a poor young woman selling violet flowers with a thick Cockney accent.',
          'Professor Henry Higgins, an eccentric expert in phonetics, sits nearby meticulously taking notes on her pronunciation.',
          'Higgins boasts to his colleague Colonel Pickering that in six months he could teach this flower girl to speak proper King’s English and pass her off as a duchess at an embassy ball.'
        ],
        vocab: [
          { word: 'Phonetics', trans: 'The study and classification of speech sounds.', ex: 'A distinguished professor of phonetics.' },
          { word: 'Meticulously', trans: 'Taking or showing extreme care about minute details.', ex: 'Meticulously writing notes in his book.' }
        ],
        questions: [
          { q: 'Where do Professor Higgins and Eliza Doolittle first meet?', a: 'Under the shelter of St. Paul’s Church in Covent Garden during a rainstorm.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Act 2 — The Rain in Spain',
        label: 'Act 2',
        transcript: [
          'Next morning, Eliza arrives at Higgins’s laboratory on Wimpole Street offering to pay for speech lessons.',
          'Intrigued by the challenge, Higgins accepts Colonel Pickering’s wager.',
          'Day after day, Eliza endures rigorous articulation drills, repeating vowels with marbles in her mouth and practicing enunciation.',
          'Late one night, exhausted but persistent, Eliza suddenly speaks a sentence with flawless aristocrat tone: "The rain in Spain stays mainly in the plain!"',
          'Higgins, Pickering, and Eliza burst into joyous celebration in the study.'
        ],
        vocab: [
          { word: 'Wager', trans: 'A bet or agreement between two people.', ex: 'Pickering made a wager with Higgins.' },
          { word: 'Flawless', trans: 'Without any defects or errors; perfect.', ex: 'Spoke in a flawless, clear accent.' }
        ],
        questions: [
          { q: 'What famous phrase does Eliza pronounce perfectly to show her progress?', a: '"The rain in Spain stays mainly in the plain."' }
        ]
      }
    ]
  },
  {
    id: 'importance-of-being-earnest',
    title: 'The Importance of Being Earnest',
    author: 'Oscar Wilde',
    category: 'Drama',
    level: 'B2',
    duration: 18,
    accent: 'British English',
    narrator: 'Arthur',
    rating: 5.0,
    premium: false,
    desc: 'Oscar Wilde’s brilliant satirical comedy of mistaken identity, secret double lives, and romantic entanglements in Victorian high society.',
    cover: "url('/src/assets/images/earnest_cover_1786376860121.jpg') center/cover no-repeat",
    icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    isRealAudio: true,
    sections: [
      {
        id: 'chapter1',
        audioKey: 'chapter1',
        title: 'Act 1 — Secret Identities',
        label: 'Act 1',
        transcript: [
          'In a stylish London flat, wealthy bachelor Algernon Moncrieff receives a visit from his friend Jack Worthing.',
          'Jack confesses that while living in the country he goes by the name of Jack, but in London he pretends to be his fictitious, reckless brother "Ernest".',
          'Algernon reveals his own secret strategy: inventing an invalid friend named "Bunbury" to escape unwanted social obligations.',
          'Trouble arises when Jack falls in love with Algernon’s cousin Gwendolen Fairfax, who declares she could only ever love a man named Ernest.'
        ],
        vocab: [
          { word: 'Fictitious', trans: 'Not real or true; imagined or fabricated.', ex: 'Invented a fictitious brother.' },
          { word: 'Obligations', trans: 'Social or legal duties and requirements.', ex: 'To escape dull social obligations.' }
        ],
        questions: [
          { q: 'Why does Gwendolen say she loves Jack?', a: 'Because she believes his name is Ernest, a name she considers musical and trustworthy.' }
        ]
      },
      {
        id: 'chapter2',
        audioKey: 'chapter2',
        title: 'Act 3 — The Handbag in Victoria Station',
        label: 'Act 3',
        transcript: [
          'Formidable Lady Bracknell refuses to grant permission for Jack to marry Gwendolen until he produces respectable parents.',
          'Jack explains that he was found as a baby inside a black leather handbag left in the cloakroom at Victoria Station.',
          'When old Miss Prism is questioned, she confesses she accidentally lost a baby twenty-eight years ago in that very handbag.',
          'The baby was Algernon’s elder brother—and his real Christian name was indeed Ernest all along!',
          '"On the contrary, Aunt Augusta," smiles Ernest, "I have now realized for the first time in my life the vital Importance of Being Earnest."'
        ],
        vocab: [
          { word: 'Formidable', trans: 'Inspiring fear or respect through being impressively large or powerful.', ex: 'The formidable Lady Bracknell.' },
          { word: 'Cloakroom', trans: 'A room where coats and luggage may be left temporarily.', ex: 'Found in a handbag in the cloakroom.' }
        ],
        questions: [
          { q: 'Where was Jack/Ernest originally found as an infant?', a: 'Inside a black leather handbag in the cloakroom at Victoria Station.' }
        ]
      }
    ]
  }
];




