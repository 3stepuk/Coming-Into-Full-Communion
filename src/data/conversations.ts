import { Conversation } from '../types';

export const CONVERSATIONS_DATA: Conversation[] = [
  {
    id: 1,
    number: 1,
    title: 'The Call to Full Communion',
    purpose: 'Baptism, Christian unity and what reception means.',
    remember: 'Your valid Baptism already joins you to Christ. Reception into full communion is not another Baptism; it brings an already baptised Christian into full visible communion with the Catholic Church in faith, sacramental life and ecclesial communion.',
    rememberGaps: {
      id: 'c1-remember',
      sentenceWithBlanks: 'Your valid [Baptism] already joins you to Christ. Reception into full communion is not another Baptism; it brings an already baptised Christian into full [visible communion] with the Catholic Church in [faith], sacramental life and [ecclesial] communion.',
      gaps: [
        { index: 0, word: 'Baptism', options: ['Baptism', 'Confirmation', 'Ordination', 'Communion'], hint: 'The first sacrament received' },
        { index: 1, word: 'visible communion', options: ['visible communion', 'private friendship', 'secret membership', 'legal contract'], hint: 'A public and tangible union with the Church' },
        { index: 2, word: 'faith', options: ['faith', 'speculation', 'politics', 'tradition alone'], hint: 'Belief in divine revelation' },
        { index: 3, word: 'ecclesial', options: ['ecclesial', 'social', 'academic', 'ceremonial'], hint: 'Relating to the Church as a body' },
      ],
      explanation: 'The Catholic Church recognizes the validity of Christian Baptism and invites baptized believers into full visible communion.'
    },
    teachingParagraphs: [
      'By Baptism you have already been incorporated into Christ and share a real bond with all who are baptised in the name of the Father, Son and Holy Spirit. The Catholic Church therefore does not speak as though your Christian life begins from nothing on the day of reception.',
      'Full communion means more than joining an organisation. It means freely professing the Catholic faith, sharing the sacramental life of the Catholic Church, and accepting communion with the pastors Christ has given the Church. The Eucharist will become the visible centre of that communion.',
      'You need not despise the Christian community from which you come. Give thanks for whatever was true, holy and fruitful there. At the same time, reception asks for a real decision: you are not merely adding Catholic devotions to your existing identity; you are asking to live as a Catholic Christian.'
    ],
    talkAboutIt: 'When you think about becoming Catholic, what are you moving towards, not merely what are you leaving behind?',
    essentials: [
      {
        id: 101,
        question: 'Am I being baptised again?',
        answer: 'No. A valid Christian Baptism is received only once.',
        keyTerms: ['Valid Baptism', 'Only once', 'Indelible character'],
        gapVersion: {
          textWithBlanks: 'No. A valid Christian Baptism is received [only once].',
          missingWords: ['only once'],
          options: ['only once', 'every year', 'at reception', 'conditionally always']
        }
      },
      {
        id: 102,
        question: 'What is reception into full communion?',
        answer: 'The Church receives an already baptised Christian into full visible communion in Catholic faith and sacramental life.',
        keyTerms: ['Full visible communion', 'Catholic faith', 'Sacramental life'],
        gapVersion: {
          textWithBlanks: 'The Church receives an already baptised Christian into full [visible communion] in Catholic faith and [sacramental life].',
          missingWords: ['visible communion', 'sacramental life'],
          options: ['visible communion', 'sacramental life', 'administrative membership', 'financial union']
        }
      },
      {
        id: 103,
        question: 'Does the Catholic Church recognise anything good in other Christian communities?',
        answer: 'Yes. Baptism creates a real Christian bond, and many elements of sanctification and truth are found beyond the Catholic Church’s visible boundaries.',
        keyTerms: ['Sanctification and truth', 'Real Christian bond'],
        gapVersion: {
          textWithBlanks: 'Yes. Baptism creates a real Christian [bond], and many elements of sanctification and [truth] are found beyond the Catholic Church’s visible boundaries.',
          missingWords: ['bond', 'truth'],
          options: ['bond', 'truth', 'distance', 'myth']
        }
      },
      {
        id: 104,
        question: 'Must the decision be free?',
        answer: 'Yes. No one should be pressured into a profession of Catholic faith.',
        keyTerms: ['Free choice', 'No pressure'],
        gapVersion: {
          textWithBlanks: 'Yes. No one should be [pressured] into a profession of Catholic faith.',
          missingWords: ['pressured'],
          options: ['pressured', 'invited', 'guided', 'welcomed']
        }
      },
      {
        id: 105,
        question: 'What is the goal of preparation?',
        answer: 'Not simply information, but a free and informed Catholic profession of faith and a life of communion with Christ and his Church.',
        keyTerms: ['Informed profession', 'Life of communion'],
        gapVersion: {
          textWithBlanks: 'Not simply information, but a free and [informed] Catholic profession of faith and a life of [communion] with Christ and his Church.',
          missingWords: ['informed', 'communion'],
          options: ['informed', 'communion', 'academic', 'isolation']
        }
      }
    ],
    prayer: 'Lord Jesus Christ, thank you for every grace by which you have led me to this point. Purify my motives, deepen my faith and guide me into the unity you desire for your Church. Amen.',
    thisWeek: 'Write down three graces you have received in your Christian life so far and three reasons you now feel drawn towards full communion with the Catholic Church.',
    scriptureReferences: 'Ephesians 4:4-6; John 17:20-21'
  },
  {
    id: 2,
    number: 2,
    title: 'Scripture, Tradition and the Magisterium',
    purpose: 'How Christ’s revelation is handed on and interpreted.',
    remember: 'God’s one revelation is handed on in Sacred Scripture and Apostolic Tradition. The Church’s Magisterium - the Pope and the bishops in communion with him - serves the Word of God by authentically interpreting what has been handed down.',
    rememberGaps: {
      id: 'c2-remember',
      sentenceWithBlanks: 'God’s one revelation is handed on in Sacred [Scripture] and Apostolic [Tradition]. The Church’s [Magisterium] - the Pope and the bishops in communion with him - serves the Word of God by authentically [interpreting] what has been handed down.',
      gaps: [
        { index: 0, word: 'Scripture', options: ['Scripture', 'Philosophy', 'Law', 'Folklore'], hint: 'Written Word of God' },
        { index: 1, word: 'Tradition', options: ['Tradition', 'Invention', 'Opinion', 'Culture'], hint: 'Living apostolic transmission' },
        { index: 2, word: 'Magisterium', options: ['Magisterium', 'Parliament', 'Academia', 'Congregation'], hint: 'Living teaching office of the Church' },
        { index: 3, word: 'interpreting', options: ['interpreting', 'rewriting', 'overruling', 'inventing'], hint: 'Explaining and guarding faithfully' },
      ],
      explanation: 'Scripture and Tradition flow from the one divine wellspring, faithfully guarded and interpreted by the Magisterium.'
    },
    teachingParagraphs: [
      'Catholics do not place “human tradition” above the Bible. Sacred Scripture is inspired by God and is the written Word of God. Apostolic Tradition is the living transmission of what Christ entrusted to the apostles and what the Holy Spirit taught the apostolic Church.',
      'Scripture and Tradition come from the same divine source and belong together. The New Testament itself emerged within the apostolic Church, and the Church discerned the canon of Scripture within that living Tradition.',
      'The Magisterium is not a third source of revelation and is not above the Word of God. Its task is to guard, explain, and faithfully interpret the deposit of faith. This is why Catholic doctrine is more than the private conclusion of an individual Bible reader, however sincere.'
    ],
    talkAboutIt: 'When faithful Christians read the same biblical text in different ways, how do you think Christ intended the Church to remain one in truth?',
    essentials: [
      {
        id: 201,
        question: 'Is the Bible the Word of God?',
        answer: 'Yes. Sacred Scripture is inspired by the Holy Spirit and truly teaches what God wills for our salvation.',
        keyTerms: ['Inspired by Holy Spirit', 'Written Word of God'],
        gapVersion: {
          textWithBlanks: 'Yes. Sacred Scripture is inspired by the [Holy Spirit] and truly teaches what God wills for our [salvation].',
          missingWords: ['Holy Spirit', 'salvation'],
          options: ['Holy Spirit', 'salvation', 'human ingenuity', 'curiosity']
        }
      },
      {
        id: 202,
        question: 'What is Apostolic Tradition?',
        answer: 'The living transmission in the Church of the faith entrusted by Christ and the Holy Spirit to the apostles.',
        keyTerms: ['Living transmission', 'Entrusted to apostles'],
        gapVersion: {
          textWithBlanks: 'The [living transmission] in the Church of the faith entrusted by Christ and the Holy Spirit to the [apostles].',
          missingWords: ['living transmission', 'apostles'],
          options: ['living transmission', 'apostles', 'written book', 'philosophers']
        }
      },
      {
        id: 203,
        question: 'Are Scripture and Tradition rivals?',
        answer: 'No. They are distinct but inseparably connected modes by which the one apostolic faith is handed on.',
        keyTerms: ['Inseparably connected', 'One apostolic faith'],
        gapVersion: {
          textWithBlanks: 'No. They are distinct but [inseparably connected] modes by which the one apostolic faith is [handed on].',
          missingWords: ['inseparably connected', 'handed on'],
          options: ['inseparably connected', 'handed on', 'contradictory', 'abandoned']
        }
      },
      {
        id: 204,
        question: 'What is the Magisterium?',
        answer: 'The Church’s living teaching office, exercised by the Pope and bishops in communion with him.',
        keyTerms: ['Teaching office', 'Pope and bishops'],
        gapVersion: {
          textWithBlanks: 'The Church’s living [teaching office], exercised by the [Pope] and bishops in communion with him.',
          missingWords: ['teaching office', 'Pope'],
          options: ['teaching office', 'Pope', 'political body', 'monarch']
        }
      },
      {
        id: 205,
        question: 'Does the Magisterium invent new revelation?',
        answer: 'No. It serves, guards and authentically interprets the revelation already entrusted to the Church.',
        keyTerms: ['Guards and interprets', 'Deposit of faith'],
        gapVersion: {
          textWithBlanks: 'No. It [serves], guards and authentically [interprets] the revelation already entrusted to the Church.',
          missingWords: ['serves', 'interprets'],
          options: ['serves', 'interprets', 'replaces', 'invents']
        }
      }
    ],
    prayer: 'Holy Spirit, who inspired the Scriptures and guides the Church, give me humility before your Word and wisdom to receive the apostolic faith faithfully. Amen.',
    thisWeek: 'Read Acts 2:42, 2 Thessalonians 2:15, 1 Timothy 3:15 and 2 Peter 1:20-21. Note one question these passages raise for you about authority and tradition.',
    scriptureReferences: 'Acts 2:42; 2 Thess 2:15; 1 Tim 3:15; 2 Pet 1:20-21'
  },
  {
    id: 3,
    number: 3,
    title: 'The Creed and the Mystery of Salvation',
    purpose: 'Trinity, creation, sin, Christ, the Spirit and eternal life.',
    remember: 'The Catholic faith is the apostolic faith: one God in three divine Persons; creation by God; humanity wounded by sin; the Incarnation, death and Resurrection of Jesus Christ; the gift of the Holy Spirit; the resurrection of the dead and eternal life.',
    rememberGaps: {
      id: 'c3-remember',
      sentenceWithBlanks: 'The Catholic faith is the apostolic faith: one God in three [divine Persons]; creation by God; humanity wounded by [sin]; the [Incarnation], death and Resurrection of Jesus Christ; the gift of the Holy Spirit; the [resurrection] of the dead and eternal life.',
      gaps: [
        { index: 0, word: 'divine Persons', options: ['divine Persons', 'separate gods', 'human prophets', 'metaphors'], hint: 'Father, Son, and Holy Spirit' },
        { index: 1, word: 'sin', options: ['sin', 'fate', 'evolution', 'nature'], hint: 'Original and personal estrangement from God' },
        { index: 2, word: 'Incarnation', options: ['Incarnation', 'Assumption', 'Transfiguration', 'Ascension'], hint: 'The Son of God taking human flesh' },
        { index: 3, word: 'resurrection', options: ['resurrection', 'reincarnation', 'destruction', 'forgetting'], hint: 'Bodily rising on the last day' },
      ],
      explanation: 'The Apostles’ and Nicene Creeds summarize the core mysteries of our triune God and salvation in Jesus Christ.'
    },
    teachingParagraphs: [
      'Catholic faith begins with God, not with ourselves. The one God is Father, Son and Holy Spirit: three divine Persons, one divine nature. God freely creates everything that exists and creates the human person in his image, with reason, freedom and a calling to communion with him.',
      'Humanity is wounded by original sin and every person needs redemption. The eternal Son truly became man without ceasing to be God. Jesus Christ is one divine Person with a true human nature. By his Cross and Resurrection he conquers sin and death and reconciles us to the Father.',
      'The Holy Spirit gives life to the Church and sanctifies us. History is moving towards Christ’s return, the resurrection of the body, judgment and the fulfilment of God’s kingdom. Heaven is eternal communion with God; hell is definitive self-exclusion from that communion by dying unrepentant in grave sin.'
    ],
    talkAboutIt: 'Which line of the Creed feels most familiar to you, and which one do you most want to understand more deeply?',
    essentials: [
      {
        id: 301,
        question: 'How many Gods do Christians believe in?',
        answer: 'One God in three divine Persons: Father, Son and Holy Spirit.',
        keyTerms: ['One God', 'Three divine Persons', 'Trinity'],
        gapVersion: {
          textWithBlanks: 'One God in [three divine Persons]: Father, Son and Holy Spirit.',
          missingWords: ['three divine Persons'],
          options: ['three divine Persons', 'three different gods', 'three historic modes', 'one solitary Person']
        }
      },
      {
        id: 302,
        question: 'Who is Jesus Christ?',
        answer: 'The eternal Son of God made man, true God and true man, one divine Person.',
        keyTerms: ['True God and true man', 'One divine Person', 'Incarnation'],
        gapVersion: {
          textWithBlanks: 'The eternal Son of God made man, [true God] and [true man], one divine Person.',
          missingWords: ['true God', 'true man'],
          options: ['true God', 'true man', 'half God', 'pure spirit']
        }
      },
      {
        id: 303,
        question: 'Why do we need salvation?',
        answer: 'Because humanity is wounded by sin and cannot restore communion with God by its own power.',
        keyTerms: ['Wounded by sin', 'Cannot restore communion by own power'],
        gapVersion: {
          textWithBlanks: 'Because humanity is wounded by [sin] and cannot restore communion with God by its [own power].',
          missingWords: ['sin', 'own power'],
          options: ['sin', 'own power', 'ignorance', 'good deeds']
        }
      },
      {
        id: 304,
        question: 'What saves us?',
        answer: 'The grace of God won for us by the death and Resurrection of Jesus Christ and received in faith.',
        keyTerms: ['Grace of God', 'Death and Resurrection', 'Received in faith'],
        gapVersion: {
          textWithBlanks: 'The [grace] of God won for us by the death and Resurrection of Jesus Christ and received in [faith].',
          missingWords: ['grace', 'faith'],
          options: ['grace', 'faith', 'merit', 'human effort alone']
        }
      },
      {
        id: 305,
        question: 'What do Christians hope for?',
        answer: 'Christ’s return, the resurrection of the body, judgment and eternal life with God.',
        keyTerms: ['Resurrection of the body', 'Eternal life'],
        gapVersion: {
          textWithBlanks: 'Christ’s return, the [resurrection of the body], judgment and [eternal life] with God.',
          missingWords: ['resurrection of the body', 'eternal life'],
          options: ['resurrection of the body', 'eternal life', 'reincarnation', 'endless cycles']
        }
      }
    ],
    prayer: 'Father, Son and Holy Spirit, deepen in me the faith I received at Baptism. Let the Creed become not only words I say but the truth by which I live. Amen.',
    thisWeek: 'Pray the Apostles’ Creed slowly on three days this week. Mark any phrase you could not yet explain in your own words and bring it to your next conversation.',
    scriptureReferences: 'John 1:1-14; 1 Cor 15:1-11; Romans 6:23'
  },
  {
    id: 4,
    number: 4,
    title: 'The Church Christ Founded',
    purpose: 'One, holy, catholic and apostolic; Pope, bishops and visible communion.',
    remember: 'Christ founded one Church and gave it an apostolic and visible structure. The Church is one, holy, catholic and apostolic, and is governed in communion by the successor of Peter and the bishops who succeed the apostles.',
    rememberGaps: {
      id: 'c4-remember',
      sentenceWithBlanks: 'Christ founded [one Church] and gave it an apostolic and visible structure. The Church is [one], [holy], [catholic] and [apostolic], and is governed in communion by the successor of Peter and the bishops who succeed the apostles.',
      gaps: [
        { index: 0, word: 'one Church', options: ['one Church', 'many denominations', 'a loose federation', 'a philosophy club'], hint: 'Unity founded by Christ' },
        { index: 1, word: 'one', options: ['one', 'diverse', 'divided', 'optional'], hint: 'First mark of the Church' },
        { index: 2, word: 'holy', options: ['holy', 'sinless members', 'perfect', 'secular'], hint: 'Sanctified by Christ' },
        { index: 3, word: 'catholic', options: ['catholic', 'regional', 'national', 'exclusive'], hint: 'Universal and holding full truth' },
        { index: 4, word: 'apostolic', options: ['apostolic', 'modern', 'bureaucratic', 'individual'], hint: 'Rooted in the apostles\' succession' },
      ],
      explanation: 'The four marks of the Church express the visible and spiritual reality established by Christ.'
    },
    teachingParagraphs: [
      'The Church is not merely a voluntary association of people with similar beliefs. She is the People of God, the Body of Christ and the Temple of the Holy Spirit. Christ is her Head, and he continues his saving work through her preaching, sacraments, charity and mission.',
      'The Church is one because her source is the Trinity and her faith and sacramental life are one; holy because Christ sanctifies her even though her members are sinners; catholic because Christ is fully present in her and she is sent to all peoples; apostolic because she is founded on the apostles and continues in their teaching and succession.',
      'The Bishop of Rome, the Pope, succeeds St Peter in a unique ministry of unity. Bishops succeed the apostles and teach and govern their local Churches in communion with him. Papal infallibility does not mean that every papal opinion is infallible or that a Pope cannot sin; it is a specific gift protecting the Church from error when the conditions laid down by the Church are fulfilled.'
    ],
    talkAboutIt: 'Why might Christ’s Church need visible unity and a visible teaching office, rather than only a shared invisible faith?',
    essentials: [
      {
        id: 401,
        question: 'What are the four marks of the Church?',
        answer: 'One, holy, catholic and apostolic.',
        keyTerms: ['One', 'Holy', 'Catholic', 'Apostolic'],
        gapVersion: {
          textWithBlanks: '[One], [holy], [catholic] and [apostolic].',
          missingWords: ['One', 'holy', 'catholic', 'apostolic'],
          options: ['One', 'holy', 'catholic', 'apostolic', 'national', 'democratic']
        }
      },
      {
        id: 402,
        question: 'Who is the Head of the Church?',
        answer: 'Jesus Christ.',
        keyTerms: ['Jesus Christ', 'Head of the Body'],
        gapVersion: {
          textWithBlanks: '[Jesus Christ].',
          missingWords: ['Jesus Christ'],
          options: ['Jesus Christ', 'The Pope', 'The Emperor', 'The Parish Council']
        }
      },
      {
        id: 403,
        question: 'What is the Pope’s role?',
        answer: 'As Bishop of Rome and successor of St Peter, he serves the unity and faith of the universal Church.',
        keyTerms: ['Bishop of Rome', 'Successor of St Peter', 'Unity and faith'],
        gapVersion: {
          textWithBlanks: 'As Bishop of Rome and successor of [St Peter], he serves the [unity and faith] of the universal Church.',
          missingWords: ['St Peter', 'unity and faith'],
          options: ['St Peter', 'unity and faith', 'St Paul', 'political power']
        }
      },
      {
        id: 404,
        question: 'What is a bishop?',
        answer: 'A successor of the apostles who teaches, sanctifies and governs a local Church in communion with the Pope.',
        keyTerms: ['Successor of apostles', 'Local Church', 'Communion with Pope'],
        gapVersion: {
          textWithBlanks: 'A successor of the [apostles] who teaches, sanctifies and governs a local Church in [communion with the Pope].',
          missingWords: ['apostles', 'communion with the Pope'],
          options: ['apostles', 'communion with the Pope', 'presidents', 'independence']
        }
      },
      {
        id: 405,
        question: 'Does holiness mean every Catholic is holy?',
        answer: 'No. The Church is holy because Christ is holy and gives her holy doctrine, sacraments and grace, while her members still need conversion.',
        keyTerms: ['Christ is holy', 'Members need conversion'],
        gapVersion: {
          textWithBlanks: 'No. The Church is holy because [Christ is holy] and gives her holy doctrine, sacraments and grace, while her members still [need conversion].',
          missingWords: ['Christ is holy', 'need conversion'],
          options: ['Christ is holy', 'need conversion', 'everyone is perfect', 'nobody sins']
        }
      }
    ],
    prayer: 'Lord Jesus, you prayed that your disciples might be one. Give me love for your whole Church, fidelity to the apostolic faith and humility towards those you have appointed to shepherd your people. Amen.',
    thisWeek: 'At Sunday Mass, notice the references to the Pope, the diocesan bishop and the universal Church. Ask yourself how the local parish is joined to a Church larger than itself.',
    scriptureReferences: 'Matthew 16:18-19; John 17:20-23; 1 Tim 3:15'
  },
  {
    id: 5,
    number: 5,
    title: 'Mary, the Saints and the Communion of Saints',
    purpose: 'Veneration, intercession, purgatory and prayer for the dead.',
    remember: 'Catholics adore God alone. We honour the saints because Christ has made them holy, ask their prayers because the Church is one in Christ, and honour Mary uniquely because she is the Mother of God and the foremost disciple of her Son.',
    rememberGaps: {
      id: 'c5-remember',
      sentenceWithBlanks: 'Catholics [adore God alone]. We honour the saints because Christ has made them holy, ask their prayers because the Church is [one in Christ], and honour Mary uniquely because she is the [Mother of God] and the foremost disciple of her Son.',
      gaps: [
        { index: 0, word: 'adore God alone', options: ['adore God alone', 'worship saints', 'ignore the saints', 'pray only to angels'], hint: 'Adoration/latria belongs solely to the Creator' },
        { index: 1, word: 'one in Christ', options: ['one in Christ', 'divided by death', 'spiritually isolated', 'purely earthly'], hint: 'Communion across heaven and earth' },
        { index: 2, word: 'Mother of God', options: ['Mother of God', 'an ordinary woman', 'a goddess', 'an apostle only'], hint: 'Theotokos - Mother of Jesus who is God' },
      ],
      explanation: 'Devotion to Mary and the saints flows directly from the Incarnation and our life in the Mystical Body of Christ.'
    },
    teachingParagraphs: [
      'Catholic devotion never places Mary or the saints alongside God as rival powers. Adoration belongs to God alone. Asking a saint to pray for us is an extension of the same communion in Christ by which Christians on earth pray for one another.',
      'Mary’s privileges are about Christ and grace: she is truly Mother of God because the one she bore is the divine Son; she was preserved from original sin by Christ’s grace, remained ever Virgin, and at the end of her earthly life was assumed body and soul into heavenly glory. She remains a creature entirely dependent on God.',
      'The communion of saints includes the faithful on earth, those being purified after death, and the saints in heaven. Purgatory is not a second chance after rejecting God; it is the final purification of those who die in God’s friendship but still need purification. For this reason Catholics pray for the dead.'
    ],
    talkAboutIt: 'Which Catholic belief or practice concerning Mary, the saints or prayer for the dead has been hardest for you, and what exactly is the difficulty?',
    essentials: [
      {
        id: 501,
        question: 'Do Catholics worship Mary or the saints?',
        answer: 'No. Adoration is given to God alone; saints are honoured as members of Christ and asked to intercede.',
        keyTerms: ['Adoration to God alone', 'Saints honoured', 'Intercession'],
        gapVersion: {
          textWithBlanks: 'No. [Adoration] is given to God alone; saints are [honoured] as members of Christ and asked to [intercede].',
          missingWords: ['Adoration', 'honoured', 'intercede'],
          options: ['Adoration', 'honoured', 'intercede', 'worshipped', 'ignored']
        }
      },
      {
        id: 502,
        question: 'Why call Mary Mother of God?',
        answer: 'Because Jesus Christ, whom she bore according to his human nature, is one divine Person who is truly God.',
        keyTerms: ['One divine Person', 'Truly God', 'Human nature'],
        gapVersion: {
          textWithBlanks: 'Because Jesus Christ, whom she bore according to his human nature, is [one divine Person] who is [truly God].',
          missingWords: ['one divine Person', 'truly God'],
          options: ['one divine Person', 'truly God', 'two persons', 'merely human']
        }
      },
      {
        id: 503,
        question: 'Why ask saints to pray for us?',
        answer: 'Because all who live in Christ belong to one communion, and the saints in heaven remain alive in him.',
        keyTerms: ['One communion in Christ', 'Alive in him'],
        gapVersion: {
          textWithBlanks: 'Because all who live in Christ belong to [one communion], and the saints in heaven remain [alive in him].',
          missingWords: ['one communion', 'alive in him'],
          options: ['one communion', 'alive in him', 'separate worlds', 'unconscious']
        }
      },
      {
        id: 504,
        question: 'What is purgatory?',
        answer: 'The final purification of those who die in God’s grace and friendship but are not yet perfectly purified.',
        keyTerms: ['Final purification', 'Die in God\'s grace'],
        gapVersion: {
          textWithBlanks: 'The [final purification] of those who die in God’s grace and friendship but are not yet [perfectly purified].',
          missingWords: ['final purification', 'perfectly purified'],
          options: ['final purification', 'perfectly purified', 'second chance', 'eternal punishment']
        }
      },
      {
        id: 505,
        question: 'Why pray for the dead?',
        answer: 'Because the Church’s communion in Christ includes those who have died, and our prayers can assist those undergoing purification.',
        keyTerms: ['Communion includes deceased', 'Prayers assist purification'],
        gapVersion: {
          textWithBlanks: 'Because the Church’s communion in Christ includes those who have [died], and our prayers can assist those undergoing [purification].',
          missingWords: ['died', 'purification'],
          options: ['died', 'purification', 'left the Church', 'perished forever']
        }
      }
    ],
    prayer: 'Mary, Mother of the Church, and all you saints of God, pray that I may belong wholly to Jesus Christ, love his Church faithfully and persevere to eternal life. Amen.',
    thisWeek: 'Choose one saint whose life interests you and read a short reliable account of that person. Ask what their life reveals about following Christ rather than merely collecting facts about them.',
    scriptureReferences: 'Luke 1:28, 42-48; Rev 5:8, 8:3-4; 2 Macc 12:44-46'
  },
  {
    id: 6,
    number: 6,
    title: 'Grace and the Seven Sacraments',
    purpose: 'Sacramental life, Baptism, Confirmation and Christian initiation.',
    remember: 'Christ gives grace through seven sacraments entrusted to the Church: Baptism, Confirmation, Eucharist, Penance, Anointing of the Sick, Holy Orders and Matrimony. Baptism, Confirmation and Eucharist form one Christian initiation.',
    rememberGaps: {
      id: 'c6-remember',
      sentenceWithBlanks: 'Christ gives grace through [seven sacraments] entrusted to the Church: Baptism, Confirmation, Eucharist, Penance, Anointing of the Sick, Holy Orders and Matrimony. Baptism, Confirmation and Eucharist form one [Christian initiation].',
      gaps: [
        { index: 0, word: 'seven sacraments', options: ['seven sacraments', 'two rituals', 'twelve ordinances', 'three symbols'], hint: 'Instituted by Christ' },
        { index: 1, word: 'Christian initiation', options: ['Christian initiation', 'sacraments of healing', 'sacraments of service', 'optional rites'], hint: 'The foundational triad of Catholic entry' },
      ],
      explanation: 'Sacraments are effective signs of grace, instituted by Christ and entrusted to the Church.'
    },
    teachingParagraphs: [
      'A sacrament is more than a religious symbol expressing what we already feel. It is an effective sign of grace instituted by Christ and entrusted to the Church. God acts through the sacramental sign, while fruitful reception calls for faith and proper disposition.',
      'Baptism gives new birth in Christ, forgives sin and leaves a permanent sacramental character. Therefore a valid Baptism is never repeated. The parish will verify your Baptism before reception.',
      'Confirmation strengthens baptismal grace by the gift of the Holy Spirit and also leaves an indelible character. In the Latin Church, a priest who receives a baptised Christian into full communion has by law the faculty to confirm that person when Confirmation is needed. If you were chrismated in an Eastern Church whose sacraments the Catholic Church recognises, you are not confirmed again; tell the priest at the outset.'
    ],
    talkAboutIt: 'What changes when you say a sacrament is something God does, rather than only something the worshipper does?',
    essentials: [
      {
        id: 601,
        question: 'How many sacraments are there?',
        answer: 'Seven: Baptism, Confirmation, Eucharist, Penance, Anointing of the Sick, Holy Orders and Matrimony.',
        keyTerms: ['Seven sacraments'],
        gapVersion: {
          textWithBlanks: 'Seven: [Baptism], [Confirmation], [Eucharist], Penance, Anointing of the Sick, Holy Orders and Matrimony.',
          missingWords: ['Baptism', 'Confirmation', 'Eucharist'],
          options: ['Baptism', 'Confirmation', 'Eucharist', 'Tithing', 'Pilgrimage']
        }
      },
      {
        id: 602,
        question: 'What do sacraments do?',
        answer: 'They signify and truly communicate the grace Christ gives through his Church.',
        keyTerms: ['Signify and communicate grace', 'Effective signs'],
        gapVersion: {
          textWithBlanks: 'They [signify and truly communicate] the grace Christ gives through his Church.',
          missingWords: ['signify and truly communicate'],
          options: ['signify and truly communicate', 'merely illustrate', 'remind us without doing anything', 'symbolize only']
        }
      },
      {
        id: 603,
        question: 'Can Baptism be repeated?',
        answer: 'No. A valid Baptism leaves an indelible spiritual character.',
        keyTerms: ['Never repeated', 'Indelible spiritual character'],
        gapVersion: {
          textWithBlanks: 'No. A valid Baptism leaves an [indelible spiritual character].',
          missingWords: ['indelible spiritual character'],
          options: ['indelible spiritual character', 'temporary impression', 'conditional seal', 'replaceable mark']
        }
      },
      {
        id: 604,
        question: 'Which sacraments complete Christian initiation?',
        answer: 'Baptism, Confirmation and the Eucharist.',
        keyTerms: ['Baptism', 'Confirmation', 'Eucharist'],
        gapVersion: {
          textWithBlanks: '[Baptism], [Confirmation] and the [Eucharist].',
          missingWords: ['Baptism', 'Confirmation', 'Eucharist'],
          options: ['Baptism', 'Confirmation', 'Eucharist', 'Matrimony', 'Penance']
        }
      },
      {
        id: 605,
        question: 'Will every candidate be confirmed at reception?',
        answer: 'A candidate who has not already received valid Confirmation normally receives it; the priest determines this from the person’s sacramental history.',
        keyTerms: ['Valid Confirmation', 'Sacramental history'],
        gapVersion: {
          textWithBlanks: 'A candidate who has not already received valid Confirmation normally [receives it]; the priest determines this from the person’s [sacramental history].',
          missingWords: ['receives it', 'sacramental history'],
          options: ['receives it', 'sacramental history', 'is rebaptised', 'ignores it']
        }
      }
    ],
    prayer: 'Lord Jesus, thank you for the sacramental life of your Church. Make me receptive to your grace and teach me to receive your gifts with faith, reverence and gratitude. Amen.',
    thisWeek: 'Learn the names of the seven sacraments and group them as initiation, healing, and service of communion/mission. Note which ones you have already validly received.',
    scriptureReferences: 'John 3:5; Acts 8:14-17; James 5:14-15'
  },
  {
    id: 7,
    number: 7,
    title: 'The Eucharist and the Holy Mass',
    purpose: 'Real Presence, transubstantiation, sacrifice and Communion.',
    remember: 'In the Eucharist Jesus Christ is truly, really and substantially present - Body, Blood, Soul and Divinity. The Mass sacramentally makes present his one sacrifice of Calvary, and Holy Communion is both union with Christ and a visible sign of full communion with his Church.',
    rememberGaps: {
      id: 'c7-remember',
      sentenceWithBlanks: 'In the Eucharist Jesus Christ is [truly, really and substantially present] - [Body, Blood, Soul and Divinity]. The Mass sacramentally makes present his [one sacrifice of Calvary], and Holy Communion is both union with Christ and a visible sign of [full communion] with his Church.',
      gaps: [
        { index: 0, word: 'truly, really and substantially present', options: ['truly, really and substantially present', 'symbolically remembered', 'figuratively imagined', 'spiritually separated'], hint: 'Real Presence definition' },
        { index: 1, word: 'Body, Blood, Soul and Divinity', options: ['Body, Blood, Soul and Divinity', 'bread and grape juice only', 'memory and goodwill', 'divine power alone'], hint: 'The totality of Christ' },
        { index: 2, word: 'one sacrifice of Calvary', options: ['one sacrifice of Calvary', 'new crucifixion', 'symbolic reenactment', 'repeated martyrdom'], hint: 'The one timeless sacrifice made present' },
        { index: 3, word: 'full communion', options: ['full communion', 'private piety', 'casual friendship', 'open admission'], hint: 'Visible unity in faith and governance' },
      ],
      explanation: 'The Eucharist is the source and summit of the Christian life, where Christ offers himself and feeds his flock.'
    },
    teachingParagraphs: [
      'At the consecration the whole substance of bread and wine becomes the Body and Blood of Christ, while the appearances remain. The Church calls this change transubstantiation. Christ is wholly present under either species and remains present as long as the Eucharistic species remain.',
      'The Mass is not a new crucifixion and Christ does not die again. His one sacrifice, offered once on Calvary, is made sacramentally present so that the Church can unite her worship and self-offering to his perfect sacrifice. The Eucharist is therefore sacrifice, memorial, presence and sacred banquet.',
      'Holy Communion does not express only a private relationship with Jesus. It also manifests communion with the Church’s faith, sacraments and pastors. This is why a candidate normally waits until reception into full communion before receiving the Eucharist. At reception, sharing the Eucharist with the Catholic community is the high point of the rite.'
    ],
    talkAboutIt: 'If Holy Communion expresses both union with Christ and union with his Church, how does that change the way you understand waiting to receive?',
    essentials: [
      {
        id: 701,
        question: 'Is the Eucharist merely a symbol of Jesus?',
        answer: 'No. Jesus Christ is truly, really and substantially present.',
        keyTerms: ['Real Presence', 'Truly, really, substantially present'],
        gapVersion: {
          textWithBlanks: 'No. Jesus Christ is [truly, really and substantially present].',
          missingWords: ['truly, really and substantially present'],
          options: ['truly, really and substantially present', 'symbolically represented', 'metaphorically portrayed', 'spiritually absent']
        }
      },
      {
        id: 702,
        question: 'What is transubstantiation?',
        answer: 'The whole substance of bread and wine is changed into Christ’s Body and Blood while the appearances of bread and wine remain.',
        keyTerms: ['Change of substance', 'Appearances remain', 'Body and Blood'],
        gapVersion: {
          textWithBlanks: 'The whole [substance] of bread and wine is changed into Christ’s Body and Blood while the [appearances] remain.',
          missingWords: ['substance', 'appearances'],
          options: ['substance', 'appearances', 'taste alone', 'molecule']
        }
      },
      {
        id: 703,
        question: 'Does Christ die again at every Mass?',
        answer: 'No. His one sacrifice is made sacramentally present; it is not repeated.',
        keyTerms: ['Made sacramentally present', 'Not repeated', 'One sacrifice of Calvary'],
        gapVersion: {
          textWithBlanks: 'No. His one sacrifice is made [sacramentally present]; it is [not repeated].',
          missingWords: ['sacramentally present', 'not repeated'],
          options: ['sacramentally present', 'not repeated', 're-crucified', 'invented afresh']
        }
      },
      {
        id: 704,
        question: 'Why is Sunday Mass central to Catholic life?',
        answer: 'Because the Eucharist is the source and summit of the Church’s life and Sunday is the Lord’s Day.',
        keyTerms: ['Source and summit', 'Sunday is Lord\'s Day'],
        gapVersion: {
          textWithBlanks: 'Because the Eucharist is the [source and summit] of the Church’s life and Sunday is the [Lord’s Day].',
          missingWords: ['source and summit', 'Lord’s Day'],
          options: ['source and summit', 'Lord’s Day', 'optional meeting', 'weekend hobby']
        }
      },
      {
        id: 705,
        question: 'Why is Communion linked with full communion in the Church?',
        answer: 'Because receiving the one Body of Christ also expresses visible unity in Catholic faith and ecclesial communion.',
        keyTerms: ['Visible unity', 'Ecclesial communion'],
        gapVersion: {
          textWithBlanks: 'Because receiving the one Body of Christ also expresses [visible unity] in Catholic faith and [ecclesial communion].',
          missingWords: ['visible unity', 'ecclesial communion'],
          options: ['visible unity', 'ecclesial communion', 'individual isolation', 'passing hospitality']
        }
      }
    ],
    prayer: 'Jesus, Bread of Life, deepen my faith in your Real Presence. Prepare me to receive you worthily and to offer my whole life with your one perfect sacrifice. Amen.',
    thisWeek: 'At Mass this Sunday, pay particular attention to the Liturgy of the Eucharist. Afterwards write one sentence each about sacrifice, presence, Communion, and thanksgiving.',
    scriptureReferences: 'John 6:51-58; 1 Cor 11:23-29; Luke 22:19-20'
  },
  {
    id: 8,
    number: 8,
    title: 'Conversion and the Sacrament of Penance',
    purpose: 'Sin, grace, contrition, Confession and absolution.',
    remember: 'Christ continues his work of forgiveness after Baptism through the Sacrament of Penance. Candidates for full communion are normally prepared to celebrate Confession before reception so that they approach Confirmation and the Eucharist in a state of grace.',
    rememberGaps: {
      id: 'c8-remember',
      sentenceWithBlanks: 'Christ continues his work of forgiveness after Baptism through the [Sacrament of Penance]. Candidates for full communion are normally prepared to celebrate [Confession] before reception so that they approach Confirmation and the Eucharist in a [state of grace].',
      gaps: [
        { index: 0, word: 'Sacrament of Penance', options: ['Sacrament of Penance', 'Sacrament of Matrimony', 'Rite of Ordination', 'Public Trial'], hint: 'Reconciliation / Confession' },
        { index: 1, word: 'Confession', options: ['Confession', 'Excommunication', 'Re-baptism', 'Debate'], hint: 'Sacramental confession of sins' },
        { index: 2, word: 'state of grace', options: ['state of grace', 'state of trance', 'state of perfection', 'careless attitude'], hint: 'Free from mortal sin, in friendship with God' },
      ],
      explanation: 'Confession brings Christ’s sacramental healing and absolution to post-baptismal sin.'
    },
    teachingParagraphs: [
      'Baptism forgives all sin committed before Baptism. After Baptism, Christians still struggle with sin and need continuing conversion. Mortal sin involves grave matter, sufficient knowledge and deliberate consent; venial sin wounds charity without destroying the life of grace.',
      'In Confession we approach Christ through the ministry he entrusted to the Church. The penitent examines conscience, is contrite, confesses sins honestly, intends to turn from sin, receives absolution and performs the penance given. The priest is bound by the sacramental seal.',
      'First Confession need not be frightening or perfect. You should prepare honestly, especially for serious sins committed after Baptism, and tell the priest that this is your first Catholic Confession. He will guide you. Do not turn an examination of conscience into anxious hunting for faults you cannot remember.'
    ],
    talkAboutIt: 'What might be spiritually different between privately telling God you are sorry and also bringing your sins sacramentally to Christ through the priest?',
    essentials: [
      {
        id: 801,
        question: 'Why do Catholics confess to a priest?',
        answer: 'Because Christ entrusted to his Church a sacramental ministry of reconciliation and forgiveness.',
        keyTerms: ['Ministry of reconciliation', 'Christ entrusted to Church'],
        gapVersion: {
          textWithBlanks: 'Because Christ entrusted to his Church a [sacramental ministry] of [reconciliation and forgiveness].',
          missingWords: ['sacramental ministry', 'reconciliation and forgiveness'],
          options: ['sacramental ministry', 'reconciliation and forgiveness', 'human tribunal', 'political vetting']
        }
      },
      {
        id: 802,
        question: 'What is mortal sin?',
        answer: 'A grave sin committed with sufficient knowledge and deliberate consent.',
        keyTerms: ['Grave matter', 'Sufficient knowledge', 'Deliberate consent'],
        gapVersion: {
          textWithBlanks: 'A [grave sin] committed with [sufficient knowledge] and [deliberate consent].',
          missingWords: ['grave sin', 'sufficient knowledge', 'deliberate consent'],
          options: ['grave sin', 'sufficient knowledge', 'deliberate consent', 'minor mistake', 'accidental slip']
        }
      },
      {
        id: 803,
        question: 'What is contrition?',
        answer: 'Sorrow for sin together with a real intention to turn away from it.',
        keyTerms: ['Sorrow for sin', 'Intention to turn away', 'Amendment of life'],
        gapVersion: {
          textWithBlanks: '[Sorrow for sin] together with a real [intention to turn away] from it.',
          missingWords: ['Sorrow for sin', 'intention to turn away'],
          options: ['Sorrow for sin', 'intention to turn away', 'fear of punishment only', 'excusing oneself']
        }
      },
      {
        id: 804,
        question: 'What does absolution do?',
        answer: 'Christ forgives sins through the ministry of the priest and reconciles the penitent with the Church.',
        keyTerms: ['Forgives sins', 'Reconciles with the Church'],
        gapVersion: {
          textWithBlanks: 'Christ [forgives sins] through the ministry of the priest and [reconciles the penitent] with the Church.',
          missingWords: ['forgives sins', 'reconciles the penitent'],
          options: ['forgives sins', 'reconciles the penitent', 'judges harshly', 'records faults']
        }
      },
      {
        id: 805,
        question: 'Should a candidate go to Confession before reception?',
        answer: 'Normally yes; the priest will prepare and arrange the sacrament as part of immediate preparation.',
        keyTerms: ['Normally yes', 'Immediate preparation', 'Approach in state of grace'],
        gapVersion: {
          textWithBlanks: '[Normally yes]; the priest will prepare and arrange the sacrament as part of [immediate preparation].',
          missingWords: ['Normally yes', 'immediate preparation'],
          options: ['Normally yes', 'immediate preparation', 'Never', 'Only after ten years']
        }
      }
    ],
    prayer: 'Merciful Father, give me honest sorrow for sin, confidence in your mercy and courage to make a good Confession. Create in me a clean heart and renew a right spirit within me. Amen.',
    thisWeek: 'Read Appendix B and begin a peaceful examination of conscience. Arrange the time for Confession with the priest rather than leaving it until the last moment.',
    scriptureReferences: 'John 20:21-23; 1 John 1:9; Psalm 51'
  },
  {
    id: 9,
    number: 9,
    title: 'The Moral Life: Freedom, Conscience and Virtue',
    purpose: 'Grace, faith and works, commandments, beatitudes and conscience.',
    remember: 'The Christian moral life is our response to God’s grace. We are saved by grace, not by earning God’s love; the grace that justifies us also transforms us so that faith becomes active in love, obedience and good works.',
    rememberGaps: {
      id: 'c9-remember',
      sentenceWithBlanks: 'The Christian moral life is our [response to God’s grace]. We are saved by grace, not by [earning God’s love]; the grace that justifies us also transforms us so that faith becomes [active in love], obedience and good works.',
      gaps: [
        { index: 0, word: 'response to God’s grace', options: ['response to God’s grace', 'way to earn salvation', 'legal transaction', 'philosophical system'], hint: 'God acts first in love' },
        { index: 1, word: 'earning God’s love', options: ['earning God’s love', 'receiving baptism', 'living in peace', 'following Christ'], hint: 'Grace is unmerited' },
        { index: 2, word: 'active in love', options: ['active in love', 'passive and hidden', 'merely intellectual', 'unimportant'], hint: 'Faith working through charity' },
      ],
      explanation: 'Catholic morality flows from the primacy of God’s grace healing and elevating human freedom.'
    },
    teachingParagraphs: [
      'Catholic morality is not a way of purchasing salvation. God acts first. Even our good response is sustained by grace. Yet grace does not destroy freedom: it heals and elevates it, calling us to cooperate with God and become holy.',
      'The Beatitudes reveal the character of life in Christ, and the Ten Commandments give enduring moral shape to love of God and neighbour. Virtues form stable habits of choosing the good. The theological virtues are faith, hope and charity; the cardinal virtues are prudence, justice, fortitude and temperance.',
      'Conscience is not simply a private feeling that makes right and wrong true for me. It is the judgement of reason about a concrete act and must be formed by truth, Scripture, prayer and the teaching of the Church. A sincere conscience deserves respect, but sincerity alone does not make an objectively wrong action right.'
    ],
    talkAboutIt: 'What is the difference between “following my conscience” and “forming my conscience”?',
    essentials: [
      {
        id: 901,
        question: 'Are Catholics saved by good works instead of grace?',
        answer: 'No. Salvation is God’s grace; good works are the fruit of grace and living faith, not an independent way of earning salvation.',
        keyTerms: ['Fruit of grace', 'Living faith', 'Not earning salvation'],
        gapVersion: {
          textWithBlanks: 'No. Salvation is [God’s grace]; good works are the [fruit of grace] and living faith, not an independent way of earning salvation.',
          missingWords: ['God’s grace', 'fruit of grace'],
          options: ['God’s grace', 'fruit of grace', 'human salary', 'pure merit alone']
        }
      },
      {
        id: 902,
        question: 'Why do the commandments still matter?',
        answer: 'They express the moral law and teach concrete love of God and neighbour.',
        keyTerms: ['Moral law', 'Love of God and neighbour'],
        gapVersion: {
          textWithBlanks: 'They express the [moral law] and teach concrete [love of God and neighbour].',
          missingWords: ['moral law', 'love of God and neighbour'],
          options: ['moral law', 'love of God and neighbour', 'outdated customs', 'arbitrary rules']
        }
      },
      {
        id: 903,
        question: 'What are the theological virtues?',
        answer: 'Faith, hope and charity.',
        keyTerms: ['Faith', 'Hope', 'Charity'],
        gapVersion: {
          textWithBlanks: '[Faith], [hope] and [charity].',
          missingWords: ['Faith', 'hope', 'charity'],
          options: ['Faith', 'hope', 'charity', 'wealth', 'power']
        }
      },
      {
        id: 904,
        question: 'What is conscience?',
        answer: 'A judgement of reason by which we recognise the moral quality of a concrete act.',
        keyTerms: ['Judgement of reason', 'Moral quality of an act'],
        gapVersion: {
          textWithBlanks: 'A [judgement of reason] by which we recognise the [moral quality] of a concrete act.',
          missingWords: ['judgement of reason', 'moral quality'],
          options: ['judgement of reason', 'moral quality', 'mere emotional impulse', 'social expectation']
        }
      },
      {
        id: 905,
        question: 'Must conscience be formed?',
        answer: 'Yes. Christians have a duty to seek truth and form conscience by God’s Word and the Church’s moral teaching.',
        keyTerms: ['Form conscience', 'God\'s Word', 'Church moral teaching'],
        gapVersion: {
          textWithBlanks: 'Yes. Christians have a duty to seek truth and form conscience by [God’s Word] and the Church’s [moral teaching].',
          missingWords: ['God’s Word', 'moral teaching'],
          options: ['God’s Word', 'moral teaching', 'popular polling', 'personal comfort']
        }
      }
    ],
    prayer: 'Lord Jesus, form my conscience in truth. Free me from both self-righteousness and moral confusion, and teach me the obedience of faith that bears fruit in love. Amen.',
    thisWeek: 'Choose one Beatitude and one Commandment. Ask how each would concretely change one ordinary decision in your life this week.',
    scriptureReferences: 'Matthew 5:1-12; Galatians 5:6; Romans 12:1-2'
  },
  {
    id: 10,
    number: 10,
    title: 'The Moral Life: Love in Concrete Life',
    purpose: 'Life, chastity, marriage, truth, justice, charity and the common good.',
    remember: 'Catholic moral teaching protects the dignity of the human person and the truth of love. Christian discipleship includes reverence for human life, chastity and the dignity of marriage, honesty, justice, care for the poor, forgiveness and responsibility for the common good.',
    rememberGaps: {
      id: 'c10-remember',
      sentenceWithBlanks: 'Catholic moral teaching protects the [dignity of the human person] and the [truth of love]. Christian discipleship includes reverence for [human life], chastity and the dignity of marriage, honesty, justice, [care for the poor], forgiveness and responsibility for the common good.',
      gaps: [
        { index: 0, word: 'dignity of the human person', options: ['dignity of the human person', 'utility of citizens', 'economic profit', 'state authority'], hint: 'Every human made in God\'s image' },
        { index: 1, word: 'truth of love', options: ['truth of love', 'fleeting feeling', 'cultural preference', 'social contract'], hint: 'Self-giving authentic love' },
        { index: 2, word: 'human life', options: ['human life', 'convenience', 'property', 'wealth'], hint: 'Sacred from conception to natural death' },
        { index: 3, word: 'care for the poor', options: ['care for the poor', 'neglect of the weak', 'accumulation of riches', 'individual pride'], hint: 'Solidarity with the vulnerable' },
      ],
      explanation: 'Catholic moral teaching applies the Gospel to every area of human life, defending human dignity unconditionally.'
    },
    teachingParagraphs: [
      'Every human person is made in God’s image and must never be reduced to an object or a problem. Human life is sacred and deserves protection from conception until natural death. Care for the sick, disabled, poor, unborn, elderly, stranger and vulnerable belongs to Christian love.',
      'Chastity integrates sexuality within the dignity of the person. Sexual union belongs within the covenant of marriage between a man and a woman and is ordered both to the good of the spouses and to openness to life. Catholic morality calls every person, married or unmarried, to self-mastery, fidelity and purity of heart.',
      'The moral life also includes work, money, truth, reputation, property, social justice and the use of power. Christians must reject lying, exploitation, racism, revenge and indifference to suffering. Charity goes beyond bare justice: it seeks the true good of neighbour, including enemies.'
    ],
    talkAboutIt: 'Which Catholic moral teaching do you find most challenging to understand or live, and can you name the underlying good the Church believes it is protecting?',
    essentials: [
      {
        id: 1001,
        question: 'Why does the Church defend human life so strongly?',
        answer: 'Because every human person has God-given dignity and may never be treated as disposable.',
        keyTerms: ['God-given dignity', 'Never treated as disposable', 'Image of God'],
        gapVersion: {
          textWithBlanks: 'Because every human person has [God-given dignity] and may never be treated as [disposable].',
          missingWords: ['God-given dignity', 'disposable'],
          options: ['God-given dignity', 'disposable', 'economic utility', 'expendable']
        }
      },
      {
        id: 1002,
        question: 'What is chastity?',
        answer: 'The virtue that integrates sexuality within the person and directs it according to one’s state of life.',
        keyTerms: ['Integrates sexuality', 'State of life', 'Purity of heart'],
        gapVersion: {
          textWithBlanks: 'The virtue that [integrates sexuality] within the person and directs it according to one’s [state of life].',
          missingWords: ['integrates sexuality', 'state of life'],
          options: ['integrates sexuality', 'state of life', 'suppresses feelings', 'ignores humanity']
        }
      },
      {
        id: 1003,
        question: 'What is Christian marriage?',
        answer: 'A lifelong and exclusive covenant between a man and a woman, ordered to their good and to the gift and education of children.',
        keyTerms: ['Lifelong and exclusive covenant', 'Good of spouses', 'Openness to life'],
        gapVersion: {
          textWithBlanks: 'A [lifelong and exclusive] covenant between a man and a woman, ordered to their good and to the gift and education of [children].',
          missingWords: ['lifelong and exclusive', 'children'],
          options: ['lifelong and exclusive', 'children', 'temporary contract', 'convenience']
        }
      },
      {
        id: 1004,
        question: 'Does Catholic morality concern only sexual questions?',
        answer: 'No. It also governs truth, money, work, justice, violence, care for the poor, social responsibility and every area of human action.',
        keyTerms: ['Every area of human action', 'Social justice', 'Care for poor'],
        gapVersion: {
          textWithBlanks: 'No. It also governs [truth, money, work, justice], care for the poor, social responsibility and [every area of human action].',
          missingWords: ['truth, money, work, justice', 'every area of human action'],
          options: ['truth, money, work, justice', 'every area of human action', 'church buildings only', 'academic debates']
        }
      },
      {
        id: 1005,
        question: 'What is the highest moral virtue?',
        answer: 'Charity: the supernatural love of God above all things and of neighbour for God’s sake.',
        keyTerms: ['Charity', 'Love of God above all', 'Love of neighbour'],
        gapVersion: {
          textWithBlanks: '[Charity]: the supernatural [love of God above all things] and of neighbour for God’s sake.',
          missingWords: ['Charity', 'love of God above all things'],
          options: ['Charity', 'love of God above all things', 'Pride', 'Ambition']
        }
      }
    ],
    prayer: 'God of truth and mercy, teach me to love what is truly good. Give me courage where your teaching is demanding and charity towards every person, especially those who are vulnerable or difficult to love. Amen.',
    thisWeek: 'Bring one genuine moral question to the priest or mentor. Do not choose a question merely to “complete the exercise”; choose the one that actually matters for your life.',
    scriptureReferences: 'Genesis 1:27; 1 Cor 13; Matthew 25:31-46'
  },
  {
    id: 11,
    number: 11,
    title: 'Prayer and the Ordinary Catholic Life',
    purpose: 'Sunday Mass, daily prayer, liturgical life, fasting, Scripture and devotions.',
    remember: 'Catholic life is sustained by Sunday Eucharist, daily prayer, Scripture, the sacraments, the liturgical year, works of charity and ongoing conversion. Devotions and sacramentals support this life but never replace the liturgy or the sacraments.',
    rememberGaps: {
      id: 'c11-remember',
      sentenceWithBlanks: 'Catholic life is sustained by [Sunday Eucharist], daily prayer, Scripture, the sacraments, the [liturgical year], works of charity and [ongoing conversion]. Devotions and sacramentals support this life but never replace the liturgy or the sacraments.',
      gaps: [
        { index: 0, word: 'Sunday Eucharist', options: ['Sunday Eucharist', 'occasional reading', 'secular holidays', 'private opinions'], hint: 'The anchor of weekly life' },
        { index: 1, word: 'liturgical year', options: ['liturgical year', 'school semester', 'business quarters', 'solar calendar alone'], hint: 'Advent, Christmas, Lent, Easter, Ordinary Time' },
        { index: 2, word: 'ongoing conversion', options: ['ongoing conversion', 'instant perfection', 'complacency', 'intellectual pride'], hint: 'Continual turning towards Christ' },
      ],
      explanation: 'Prayer is a living relationship with the Father, through the Son, in the Holy Spirit.'
    },
    teachingParagraphs: [
      'Prayer is a living relationship with the Father, through the Son, in the Holy Spirit. Catholics pray with Scripture, the Psalms, the Lord’s Prayer, silent meditation, intercession, thanksgiving and the prayer of the Church. The goal is not to multiply techniques but to remain with God faithfully.',
      'The Church’s liturgical year forms us through Advent, Christmas, Lent, Easter and Ordinary Time, with Sundays and feasts drawing us repeatedly into the mysteries of Christ. Catholics keep Sunday and holy days of obligation by participating in Mass unless excused by a serious reason.',
      'Sacramentals and devotions - holy water, blessings, the Rosary, Stations of the Cross, Eucharistic adoration, novenas and other approved practices - dispose us to grace and extend the Church’s prayer into daily life. They are optional in varying degrees and should lead us to Christ, not become superstition.'
    ],
    talkAboutIt: 'What simple rhythm of prayer and Sunday worship is realistic enough that you could still be living it five years from now?',
    essentials: [
      {
        id: 1101,
        question: 'What is the centre of weekly Catholic life?',
        answer: 'Sunday Mass.',
        keyTerms: ['Sunday Mass', 'The Lord\'s Day'],
        gapVersion: {
          textWithBlanks: '[Sunday Mass].',
          missingWords: ['Sunday Mass'],
          options: ['Sunday Mass', 'A monthly lecture', 'Annual festival', 'Online forum']
        }
      },
      {
        id: 1102,
        question: 'How should Catholics pray?',
        answer: 'Faithfully and in many forms: liturgical prayer, Scripture, vocal prayer, meditation, intercession, thanksgiving and silent prayer.',
        keyTerms: ['Faithfully', 'Many forms', 'Liturgical and personal'],
        gapVersion: {
          textWithBlanks: 'Faithfully and in [many forms]: liturgical prayer, Scripture, vocal prayer, [meditation], intercession, thanksgiving and silent prayer.',
          missingWords: ['many forms', 'meditation'],
          options: ['many forms', 'meditation', 'only one method', 'anxious repeating']
        }
      },
      {
        id: 1103,
        question: 'What are sacramentals?',
        answer: 'Sacred signs instituted by the Church that prepare us to receive grace and sanctify ordinary circumstances of life.',
        keyTerms: ['Sacred signs', 'Instituted by the Church', 'Sanctify ordinary circumstances'],
        gapVersion: {
          textWithBlanks: '[Sacred signs] instituted by the Church that prepare us to [receive grace] and sanctify ordinary circumstances of life.',
          missingWords: ['Sacred signs', 'receive grace'],
          options: ['Sacred signs', 'receive grace', 'magical charms', 'infallible talismans']
        }
      },
      {
        id: 1104,
        question: 'Must every Catholic practise every devotion?',
        answer: 'No. Approved devotions are helps to holiness; the sacramental and liturgical life of the Church remains primary.',
        keyTerms: ['Helps to holiness', 'Liturgy remains primary'],
        gapVersion: {
          textWithBlanks: 'No. Approved devotions are [helps to holiness]; the [sacramental and liturgical] life of the Church remains primary.',
          missingWords: ['helps to holiness', 'sacramental and liturgical'],
          options: ['helps to holiness', 'sacramental and liturgical', 'mandatory for all', 'unimportant rituals']
        }
      },
      {
        id: 1105,
        question: 'Does becoming Catholic end formation?',
        answer: 'No. Every Catholic remains a disciple who must continue learning, praying, converting and serving.',
        keyTerms: ['Lifelong discipleship', 'Continued formation'],
        gapVersion: {
          textWithBlanks: 'No. Every Catholic remains a [disciple] who must continue learning, praying, [converting and serving].',
          missingWords: ['disciple', 'converting and serving'],
          options: ['disciple', 'converting and serving', 'graduate', 'finished spectator']
        }
      }
    ],
    prayer: 'Father, teach me to pray. Make Sunday worship the anchor of my life, your Word my daily light, and the ordinary habits of Catholic life a path of steady holiness. Amen.',
    thisWeek: 'Choose a simple daily rule now: a morning offering or brief prayer, one Scripture reading, evening thanksgiving, and Sunday Mass. Keep it deliberately small enough to become permanent.',
    scriptureReferences: 'Luke 11:1-13; 1 Thess 5:16-18; Acts 2:46-47'
  },
  {
    id: 12,
    number: 12,
    title: 'Profession, Reception, Confirmation and Eucharist',
    purpose: 'What happens at reception and how Catholic life continues afterwards.',
    remember: 'Reception into full communion is a free profession of the Catholic faith by an already baptised Christian. The candidate is received into the Church, ordinarily receives Confirmation if not already validly confirmed, and shares fully in the Eucharist.',
    rememberGaps: {
      id: 'c12-remember',
      sentenceWithBlanks: 'Reception into full communion is a [free profession] of the Catholic faith by an already baptised Christian. The candidate is [received into the Church], ordinarily receives [Confirmation] if not already validly confirmed, and shares fully in the [Eucharist].',
      gaps: [
        { index: 0, word: 'free profession', options: ['free profession', 'automatic transfer', 'compulsory test', 'silent registration'], hint: 'Freely professing the whole Catholic faith' },
        { index: 1, word: 'received into the Church', options: ['received into the Church', 'rebaptised anew', 'ordained a cleric', 'placed on probation'], hint: 'Formally brought into full visible communion' },
        { index: 2, word: 'Confirmation', options: ['Confirmation', 'Matrimony', 'Tonsure', 'Exorcism'], hint: 'Sealed with the gift of the Holy Spirit' },
        { index: 3, word: 'Eucharist', options: ['Eucharist', 'Sunday meal', 'church directory', 'lecture series'], hint: 'The Holy Communion of Christ\'s Body and Blood' },
      ],
      explanation: 'The rite of reception is a joyous culmination and a beginning of ordinary Catholic discipleship.'
    },
    teachingParagraphs: [
      'The profession made at reception is short because you have already made the Christian profession of faith in Baptism. You now profess that you believe and accept the Catholic faith as the Church teaches it. The rite deliberately respects your baptismal identity rather than treating you as unbaptised.',
      'If Confirmation is needed, the priest who receives you into full communion is normally able to confirm you in the same celebration. The Eucharist is the high point: for the first time you share sacramental Communion as one visibly united with the Catholic Church.',
      'Reception is a beginning, not a graduation. You will still have questions, need Confession, need Sunday Mass and need the friendship of other Catholics. Full communion also calls for genuine ecumenical charity: becoming Catholic should deepen love for other Christians and prayer for the unity of all Christ’s disciples, not produce contempt.'
    ],
    talkAboutIt: 'Can you sincerely say, without pretending or mentally adding exceptions, that you intend to live and believe as a Catholic Christian?',
    essentials: [
      {
        id: 1201,
        question: 'What does the candidate profess?',
        answer: 'The Catholic faith in its fullness, not merely a selection of teachings the candidate already prefers.',
        keyTerms: ['Faith in its fullness', 'Not selective preferences'],
        gapVersion: {
          textWithBlanks: 'The Catholic faith [in its fullness], not merely a [selection of teachings] the candidate already prefers.',
          missingWords: ['in its fullness', 'selection of teachings'],
          options: ['in its fullness', 'selection of teachings', 'only pleasant ideas', 'secular opinions']
        }
      },
      {
        id: 1202,
        question: 'What if I still have questions?',
        answer: 'Questions are normal. What matters is honest willingness to receive the Church’s faith; deliberate rejection of a doctrine to be professed should be resolved before reception.',
        keyTerms: ['Questions are normal', 'Willingness to receive faith'],
        gapVersion: {
          textWithBlanks: 'Questions are [normal]. What matters is honest [willingness to receive] the Church’s faith.',
          missingWords: ['normal', 'willingness to receive'],
          options: ['normal', 'willingness to receive', 'forbidden', 'fatal flaws']
        }
      },
      {
        id: 1203,
        question: 'What normally follows the profession of faith?',
        answer: 'The act of reception, Confirmation if needed, and full participation in the Eucharist.',
        keyTerms: ['Act of reception', 'Confirmation if needed', 'Eucharist'],
        gapVersion: {
          textWithBlanks: 'The [act of reception], [Confirmation] if needed, and full participation in the [Eucharist].',
          missingWords: ['act of reception', 'Confirmation', 'Eucharist'],
          options: ['act of reception', 'Confirmation', 'Eucharist', 'written test', 'formal interview']
        }
      },
      {
        id: 1204,
        question: 'Who decides whether I am ready?',
        answer: 'The parish priest makes the pastoral judgement, following the approved rite, canon law and diocesan directions.',
        keyTerms: ['Parish priest', 'Pastoral judgement'],
        gapVersion: {
          textWithBlanks: 'The [parish priest] makes the [pastoral judgement], following the approved rite, canon law and diocesan directions.',
          missingWords: ['parish priest', 'pastoral judgement'],
          options: ['parish priest', 'pastoral judgement', 'civil court', 'candidate alone']
        }
      },
      {
        id: 1205,
        question: 'What happens after reception?',
        answer: 'Ordinary Catholic life begins: Sunday Mass, prayer, Confession, continued formation, parish belonging, charity and mission.',
        keyTerms: ['Ordinary Catholic life begins', 'Mission and charity'],
        gapVersion: {
          textWithBlanks: '[Ordinary Catholic life] begins: Sunday Mass, prayer, [Confession], continued formation, parish belonging, charity and mission.',
          missingWords: ['Ordinary Catholic life', 'Confession'],
          options: ['Ordinary Catholic life', 'Confession', 'Total retirement', 'Passive observation']
        }
      }
    ],
    prayer: 'Lord Jesus Christ, you have led me by paths I did not always foresee. If this is your call, give me the faith to profess it without fear, the humility to keep learning and the charity to live in full communion with your Church. Amen.',
    thisWeek: 'Read the readiness conversation in Appendix F. Write down any sentence you cannot yet say sincerely. Bring that point openly to the priest before setting or finalising a reception date.',
    scriptureReferences: '1 Tim 6:12; Romans 10:9-10; John 15:5'
  }
];
