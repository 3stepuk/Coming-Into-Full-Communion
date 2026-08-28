export interface AppendixACheckItem {
  id: string;
  check: string;
  whatToEstablish: string;
}

export const APPENDIX_A_CHECKS: AppendixACheckItem[] = [
  {
    id: 'baptism',
    check: 'Baptism',
    whatToEstablish: 'Where and when were you baptised? In which Church or ecclesial community? Do you have a certificate or other reliable record?'
  },
  {
    id: 'previous-catholic',
    check: 'Previous Catholic status',
    whatToEstablish: 'Were you ever baptised or received as a Catholic, even as a baby? If yes, you are not a candidate for reception; a different pathway applies.'
  },
  {
    id: 'confirmation-chrismation',
    check: 'Confirmation / Chrismation',
    whatToEstablish: 'Have you ever been confirmed or chrismated? Give the denomination, place and approximate date.'
  },
  {
    id: 'eastern-christian',
    check: 'Eastern Christian background',
    whatToEstablish: 'Were you baptised or chrismated in an Orthodox, Oriental Orthodox or other Eastern Church? Tell the priest before arranging the rite; your sacramental and canonical status may differ from that of a Western Protestant candidate.'
  },
  {
    id: 'marriage-history',
    check: 'Marriage history',
    whatToEstablish: 'Have you ever been married, civilly or religiously? Has your present spouse ever been married? Tell the priest about every prior bond, even if a divorce has occurred.'
  },
  {
    id: 'family-situation',
    check: 'Current family situation',
    whatToEstablish: 'Is there anything in your present marital or family situation that you think may need pastoral or canonical attention? Ask early rather than assuming.'
  },
  {
    id: 'sponsor',
    check: 'Sponsor',
    whatToEstablish: 'Choose, with parish guidance, a practising Catholic who can accompany you. If you are to be confirmed, the sponsor should meet the Church’s requirements for a Confirmation sponsor.'
  },
  {
    id: 'accessibility',
    check: 'Accessibility and learning needs',
    whatToEstablish: 'Tell the parish about disability, literacy, language, neurodiversity, shift work, caring responsibilities or other needs so that preparation can be adapted without lowering the substance of faith.'
  }
];

export interface ExamOfConscienceSection {
  id: string;
  title: string;
  question: string;
}

export const APPENDIX_B_EXAM: ExamOfConscienceSection[] = [
  {
    id: 'god',
    title: 'God',
    question: 'Have I knowingly rejected God, neglected prayer, treated holy things contemptuously, or placed superstition, occult practices, money, status or pleasure in God’s place?'
  },
  {
    id: 'worship',
    title: 'Worship',
    question: 'Have I deliberately neglected the worship I knew I owed God, or treated Sunday as though God had no claim on my life?'
  },
  {
    id: 'family',
    title: 'Family and authority',
    question: 'Have I failed gravely in duties towards parents, spouse, children, dependants, employers, employees or legitimate authority?'
  },
  {
    id: 'life',
    title: 'Life and charity',
    question: 'Have I seriously harmed another person, nourished hatred, refused reasonable forgiveness, abused alcohol or drugs, or endangered myself or others?'
  },
  {
    id: 'chastity',
    title: 'Chastity',
    question: 'Have I deliberately used another person sexually, been unfaithful, used pornography, or chosen sexual acts contrary to chastity?'
  },
  {
    id: 'justice',
    title: 'Justice',
    question: 'Have I stolen, cheated, exploited, withheld what was due, damaged property, or refused restitution where I could make it?'
  },
  {
    id: 'truth',
    title: 'Truth',
    question: 'Have I lied seriously, damaged another’s reputation, betrayed confidences, or manipulated truth for selfish advantage?'
  },
  {
    id: 'desire',
    title: 'Desire',
    question: 'Have envy, greed, resentment or disordered desire become patterns that I knowingly feed rather than resist?'
  }
];

export interface ConfessionStep {
  step: number;
  title: string;
  description: string;
  detailText?: string;
}

export const APPENDIX_B_STEPS: ConfessionStep[] = [
  {
    step: 1,
    title: 'Begin',
    description: 'Make the Sign of the Cross and tell the priest that you are a candidate for reception and this is your first Catholic Confession.'
  },
  {
    step: 2,
    title: 'Confess',
    description: 'State your sins honestly and simply. Ask if you are unsure whether something needs explaining.'
  },
  {
    step: 3,
    title: 'Listen',
    description: 'The priest may offer brief counsel and will give a penance.'
  },
  {
    step: 4,
    title: 'Contrition',
    description: 'Express sorrow for sin in an Act of Contrition or in your own suitable words.',
    detailText: 'Traditional Act of Contrition: "O my God, I am heartily sorry for having offended Thee, and I detest all my sins because of Thy just punishments, but most of all because they offend Thee, my God, who art all good and deserving of all my love. I firmly resolve, with the help of Thy grace, to sin no more and to avoid the near occasions of sin. Amen."'
  },
  {
    step: 5,
    title: 'Absolution',
    description: 'The priest gives sacramental absolution. Listen and receive Christ’s forgiveness with faith.'
  },
  {
    step: 6,
    title: 'Penance',
    description: 'Complete the penance as soon as reasonably possible and make restitution where justice requires it.'
  }
];

export interface RitePart {
  part: string;
  whatItMeans: string;
}

export const APPENDIX_C_RITE: RitePart[] = [
  {
    part: 'Before the celebration',
    whatItMeans: 'The parish has established valid Baptism, freedom and readiness; Confession has normally been celebrated; Confirmation status has been clarified; the candidate and sponsor know where to stand.'
  },
  {
    part: 'Renewal of baptismal faith',
    whatItMeans: 'Depending on the celebration, the candidate may join the community in renewing baptismal promises, recalling the Baptism already received.'
  },
  {
    part: 'Profession of Catholic faith',
    whatItMeans: 'The candidate freely makes the profession required by the rite: “I believe and profess all that the holy Catholic Church believes, teaches, and proclaims to be revealed by God.”'
  },
  {
    part: 'Act of reception',
    whatItMeans: 'The priest formally receives the candidate into the full communion of the Catholic Church.'
  },
  {
    part: 'Confirmation, if needed',
    whatItMeans: 'If the candidate has not already received valid Confirmation, Confirmation normally follows. The priest who receives the candidate has the faculty in law to confirm the person he receives.'
  },
  {
    part: 'Holy Eucharist',
    whatItMeans: 'The celebration continues to the Eucharist. Sharing Holy Communion with the Catholic community is the sacramental high point of reception into full communion.'
  },
  {
    part: 'Afterwards',
    whatItMeans: 'The newly received Catholic continues in Sunday Mass, prayer, Confession, formation, parish life and mission. Reception is the start of ordinary Catholic discipleship, not its completion.'
  }
];

export interface MasterThingToKnow {
  id: number;
  question: string;
  answer: string;
  gapPrompt: {
    clozeText: string;
    correctWords: string[];
    wordOptions: string[];
  };
}

export const APPENDIX_D_THINGS_TO_KNOW: MasterThingToKnow[] = [
  {
    id: 1,
    question: 'What is full communion?',
    answer: 'Visible communion in the Catholic faith, sacramental life and ecclesiastical governance.',
    gapPrompt: {
      clozeText: '[Visible communion] in the Catholic faith, sacramental life and [ecclesiastical governance].',
      correctWords: ['Visible communion', 'ecclesiastical governance'],
      wordOptions: ['Visible communion', 'ecclesiastical governance', 'Private friendship', 'Occasional attendance']
    }
  },
  {
    id: 2,
    question: 'Is my valid Baptism repeated?',
    answer: 'No. There is one Baptism, and its sacramental character is permanent.',
    gapPrompt: {
      clozeText: 'No. There is [one Baptism], and its sacramental character is [permanent].',
      correctWords: ['one Baptism', 'permanent'],
      wordOptions: ['one Baptism', 'permanent', 'annual baptism', 'temporary']
    }
  },
  {
    id: 3,
    question: 'What are Scripture and Tradition?',
    answer: 'Two inseparably connected modes by which the one apostolic faith is handed on.',
    gapPrompt: {
      clozeText: 'Two [inseparably connected] modes by which the one [apostolic faith] is handed on.',
      correctWords: ['inseparably connected', 'apostolic faith'],
      wordOptions: ['inseparably connected', 'apostolic faith', 'conflicting views', 'human inventions']
    }
  },
  {
    id: 4,
    question: 'What is the Magisterium?',
    answer: 'The living teaching office of the Pope and bishops in communion with him.',
    gapPrompt: {
      clozeText: 'The living [teaching office] of the [Pope and bishops] in communion with him.',
      correctWords: ['teaching office', 'Pope and bishops'],
      wordOptions: ['teaching office', 'Pope and bishops', 'secular parliament', 'university board']
    }
  },
  {
    id: 5,
    question: 'Who is God?',
    answer: 'The one God: Father, Son and Holy Spirit.',
    gapPrompt: {
      clozeText: 'The one God: [Father, Son and Holy Spirit].',
      correctWords: ['Father, Son and Holy Spirit'],
      wordOptions: ['Father, Son and Holy Spirit', 'Three separate gods', 'A blind cosmic force', 'A metaphor']
    }
  },
  {
    id: 6,
    question: 'Who is Jesus Christ?',
    answer: 'The eternal Son made man, true God and true man, who died and rose for our salvation.',
    gapPrompt: {
      clozeText: 'The eternal Son made man, [true God and true man], who died and [rose for our salvation].',
      correctWords: ['true God and true man', 'rose for our salvation'],
      wordOptions: ['true God and true man', 'rose for our salvation', 'a created prophet', 'an inspiring philosopher']
    }
  },
  {
    id: 7,
    question: 'What are the four marks of the Church?',
    answer: 'One, holy, catholic and apostolic.',
    gapPrompt: {
      clozeText: '[One, holy, catholic and apostolic].',
      correctWords: ['One, holy, catholic and apostolic'],
      wordOptions: ['One, holy, catholic and apostolic', 'Local, modern, divided and independent', 'National, democratic, popular and ancient']
    }
  },
  {
    id: 8,
    question: 'What is the Pope’s role?',
    answer: 'He is Bishop of Rome and successor of St Peter, serving the unity and faith of the universal Church.',
    gapPrompt: {
      clozeText: 'He is Bishop of Rome and successor of [St Peter], serving the [unity and faith] of the universal Church.',
      correctWords: ['St Peter', 'unity and faith'],
      wordOptions: ['St Peter', 'unity and faith', 'St Paul', 'political sovereignty']
    }
  },
  {
    id: 9,
    question: 'How many sacraments are there?',
    answer: 'Seven.',
    gapPrompt: {
      clozeText: '[Seven].',
      correctWords: ['Seven'],
      wordOptions: ['Seven', 'Two', 'Ten', 'Twelve']
    }
  },
  {
    id: 10,
    question: 'Which sacraments form Christian initiation?',
    answer: 'Baptism, Confirmation and the Eucharist.',
    gapPrompt: {
      clozeText: '[Baptism, Confirmation and the Eucharist].',
      correctWords: ['Baptism, Confirmation and the Eucharist'],
      wordOptions: ['Baptism, Confirmation and the Eucharist', 'Penance, Matrimony and Orders', 'Baptism alone']
    }
  },
  {
    id: 11,
    question: 'What is the Eucharist?',
    answer: 'The sacrament in which Christ is truly present and gives us his Body and Blood.',
    gapPrompt: {
      clozeText: 'The sacrament in which Christ is [truly present] and gives us his [Body and Blood].',
      correctWords: ['truly present', 'Body and Blood'],
      wordOptions: ['truly present', 'Body and Blood', 'symbolically remembered', 'a mere likeness']
    }
  },
  {
    id: 12,
    question: 'What is transubstantiation?',
    answer: 'The change of the whole substance of bread and wine into Christ’s Body and Blood while the appearances remain.',
    gapPrompt: {
      clozeText: 'The change of the whole [substance] of bread and wine into Christ’s Body and Blood while the [appearances] remain.',
      correctWords: ['substance', 'appearances'],
      wordOptions: ['substance', 'appearances', 'flavor', 'container']
    }
  },
  {
    id: 13,
    question: 'What is the Mass?',
    answer: 'The sacramental making-present of Christ’s one sacrifice, the Church’s supreme act of worship and the Eucharistic banquet.',
    gapPrompt: {
      clozeText: 'The sacramental [making-present] of Christ’s [one sacrifice], the Church’s supreme act of worship and the Eucharistic banquet.',
      correctWords: ['making-present', 'one sacrifice'],
      wordOptions: ['making-present', 'one sacrifice', 'repeated death', 'social meeting']
    }
  },
  {
    id: 14,
    question: 'What is Confession?',
    answer: 'The sacrament in which Christ forgives post-baptismal sins through the ministry of the priest.',
    gapPrompt: {
      clozeText: 'The sacrament in which Christ [forgives post-baptismal sins] through the [ministry of the priest].',
      correctWords: ['forgives post-baptismal sins', 'ministry of the priest'],
      wordOptions: ['forgives post-baptismal sins', 'ministry of the priest', 'tests theological memory', 'publicly shames']
    }
  },
  {
    id: 15,
    question: 'What is mortal sin?',
    answer: 'Grave sin committed with sufficient knowledge and deliberate consent.',
    gapPrompt: {
      clozeText: '[Grave sin] committed with [sufficient knowledge] and [deliberate consent].',
      correctWords: ['Grave sin', 'sufficient knowledge', 'deliberate consent'],
      wordOptions: ['Grave sin', 'sufficient knowledge', 'deliberate consent', 'Accidental mistake', 'Unavoidable flaw']
    }
  },
  {
    id: 16,
    question: 'Do Catholics worship Mary and the saints?',
    answer: 'No. God alone is adored; saints are honoured and asked to pray for us.',
    gapPrompt: {
      clozeText: 'No. God alone is [adored]; saints are [honoured] and asked to [pray for us].',
      correctWords: ['adored', 'honoured', 'pray for us'],
      wordOptions: ['adored', 'honoured', 'pray for us', 'deified', 'ignored']
    }
  },
  {
    id: 17,
    question: 'What is purgatory?',
    answer: 'The final purification of those who die in God’s grace but are not yet perfectly purified.',
    gapPrompt: {
      clozeText: 'The [final purification] of those who die in [God’s grace] but are not yet perfectly purified.',
      correctWords: ['final purification', 'God’s grace'],
      wordOptions: ['final purification', 'God’s grace', 'second chance for lost souls', 'place of permanent punishment']
    }
  },
  {
    id: 18,
    question: 'Are we saved by our own works?',
    answer: 'No. Salvation is grace; living faith cooperates with grace and bears fruit in love and good works.',
    gapPrompt: {
      clozeText: 'No. Salvation is [grace]; living faith [cooperates with grace] and bears fruit in love and good works.',
      correctWords: ['grace', 'cooperates with grace'],
      wordOptions: ['grace', 'cooperates with grace', 'wages earned', 'human pride']
    }
  },
  {
    id: 19,
    question: 'What is conscience?',
    answer: 'The judgement of reason about the moral quality of a concrete act; it must be formed in truth.',
    gapPrompt: {
      clozeText: 'The [judgement of reason] about the moral quality of a concrete act; it must be [formed in truth].',
      correctWords: ['judgement of reason', 'formed in truth'],
      wordOptions: ['judgement of reason', 'formed in truth', 'arbitrary feeling', 'social conformity']
    }
  },
  {
    id: 20,
    question: 'What is the centre of ordinary weekly Catholic life?',
    answer: 'Sunday Mass.',
    gapPrompt: {
      clozeText: '[Sunday Mass].',
      correctWords: ['Sunday Mass'],
      wordOptions: ['Sunday Mass', 'Private meditation only', 'Monthly meetings', 'Yearly festival']
    }
  },
  {
    id: 21,
    question: 'What does reception require of belief?',
    answer: 'A sincere profession of the Catholic faith as a whole, not a private selection of preferred doctrines.',
    gapPrompt: {
      clozeText: 'A sincere profession of the Catholic faith [as a whole], not a [private selection] of preferred doctrines.',
      correctWords: ['as a whole', 'private selection'],
      wordOptions: ['as a whole', 'private selection', 'loose agreement', 'secular philosophy']
    }
  },
  {
    id: 22,
    question: 'What if I have a question after reception?',
    answer: 'Keep learning. Catholic faith seeks understanding throughout life.',
    gapPrompt: {
      clozeText: 'Keep learning. Catholic faith [seeks understanding] throughout life.',
      correctWords: ['seeks understanding'],
      wordOptions: ['seeks understanding', 'ends all questions', 'demands blind silence', 'forbids study']
    }
  },
  {
    id: 23,
    question: 'What is the Christian mission?',
    answer: 'To worship God, become holy, love neighbour and bear witness to Christ in the Church and the world.',
    gapPrompt: {
      clozeText: 'To [worship God], become holy, [love neighbour] and bear witness to Christ in the Church and the world.',
      correctWords: ['worship God', 'love neighbour'],
      wordOptions: ['worship God', 'love neighbour', 'gain political power', 'isolate from society']
    }
  },
  {
    id: 24,
    question: 'What is the goal of Christian life?',
    answer: 'Union with the Triune God in holiness and eternal life.',
    gapPrompt: {
      clozeText: '[Union with the Triune God] in holiness and [eternal life].',
      correctWords: ['Union with the Triune God', 'eternal life'],
      wordOptions: ['Union with the Triune God', 'eternal life', 'earthly prosperity', 'philosophical debate']
    }
  }
];

export interface AppendixEQuestion {
  id: number;
  question: string;
  answer: string;
  category: 'Ecumenism' | 'Scripture & Authority' | 'Sacraments & Mass' | 'Saints & Prayer' | 'Morality & Grace';
}

export const APPENDIX_E_QUESTIONS: AppendixEQuestion[] = [
  {
    id: 1,
    category: 'Ecumenism',
    question: 'Do Catholics believe non-Catholic Christians are not Christians?',
    answer: 'No. Those validly baptised and believing in Christ are truly joined to him and share a real, though imperfect, communion with the Catholic Church.'
  },
  {
    id: 2,
    category: 'Ecumenism',
    question: 'Am I expected to say that everything in my former church was wrong?',
    answer: 'No. Give thanks for what was true and holy. Reception means accepting the fullness of Catholic faith, not denying every grace received before.'
  },
  {
    id: 3,
    category: 'Scripture & Authority',
    question: 'Why not “Bible alone”?',
    answer: 'Because the apostolic faith was transmitted both in inspired Scripture and in the living apostolic Tradition, and the Church preceded and discerned the New Testament canon.'
  },
  {
    id: 4,
    category: 'Scripture & Authority',
    question: 'Why do Catholics need a Pope?',
    answer: 'Catholics believe Christ gave Peter a distinctive pastoral role and that the Petrine ministry continues in the Bishop of Rome as a visible service of unity and faith.'
  },
  {
    id: 5,
    category: 'Scripture & Authority',
    question: 'Is every papal statement infallible?',
    answer: 'No. Infallibility has defined conditions. The Pope can make prudential judgements, personal remarks or disciplinary decisions that are not infallible definitions.'
  },
  {
    id: 6,
    category: 'Sacraments & Mass',
    question: 'Why confess sins to a priest?',
    answer: 'Because Christ gave the apostles and their successors a real ministry of reconciliation. The priest is the sacramental minister; God is the source of forgiveness.'
  },
  {
    id: 7,
    category: 'Saints & Prayer',
    question: 'Why pray to Mary and saints if Jesus is the one mediator?',
    answer: 'All Christian prayer and intercession depends entirely on Christ’s unique mediation. Asking another member of Christ’s Body to pray for us does not create a rival mediator.'
  },
  {
    id: 8,
    category: 'Saints & Prayer',
    question: 'Why use statues, icons and relics?',
    answer: 'Catholics do not believe wood, plaster or relics are gods. Sacred images direct the mind to Christ and his saints; honour shown to an image is not adoration of the material object.'
  },
  {
    id: 9,
    category: 'Sacraments & Mass',
    question: 'Why call the Mass a sacrifice if Jesus died once?',
    answer: 'Because the one sacrifice of Calvary is made sacramentally present; Christ is not crucified again.'
  },
  {
    id: 10,
    category: 'Morality & Grace',
    question: 'What about “faith alone” and works?',
    answer: 'Catholics affirm that justification is entirely by God’s grace. The faith that receives grace is called to become living faith expressed in love, obedience and works made possible by grace.'
  },
  {
    id: 11,
    category: 'Saints & Prayer',
    question: 'Is purgatory a second chance to be saved?',
    answer: 'No. It is purification for those who die already in God’s grace and assured of salvation.'
  },
  {
    id: 12,
    category: 'Sacraments & Mass',
    question: 'Why can I not normally receive Communion before reception?',
    answer: 'Because Eucharistic Communion expresses full visible communion in the Church’s faith, sacraments and pastoral governance as well as personal faith in Christ.'
  },
  {
    id: 13,
    category: 'Scripture & Authority',
    question: 'Must I believe every apparition or private revelation?',
    answer: 'No. Private revelations do not belong to the deposit of faith. Even approved ones are not placed on the same level as Scripture and apostolic Tradition.'
  },
  {
    id: 14,
    category: 'Scripture & Authority',
    question: 'Can Catholics have legitimate differences of opinion?',
    answer: 'Yes, on many prudential, political, theological and devotional questions. Full communion does not require identical tastes; it does require faithful acceptance of what the Church definitively teaches in faith and morals.'
  }
];

export interface AppendixFItem {
  id: string;
  area: string;
  readinessLooksLike: string;
  doNotRequire: string;
}

export const APPENDIX_F_AREAS: AppendixFItem[] = [
  {
    id: 'f-baptism',
    area: 'Baptism',
    readinessLooksLike: 'A valid Christian Baptism has been established, or any genuine doubt has been resolved according to Church law.',
    doNotRequire: 'A second Baptism “just to be safe”.'
  },
  {
    id: 'f-free-intention',
    area: 'Free intention',
    readinessLooksLike: 'You freely ask for full communion and understand that becoming Catholic is a real ecclesial commitment.',
    doNotRequire: 'Pressure from family, partner or parish.'
  },
  {
    id: 'f-catholic-faith',
    area: 'Catholic faith',
    readinessLooksLike: 'You understand the main shape of Catholic faith and are prepared sincerely to profess what the Catholic Church believes, teaches and proclaims as revealed by God.',
    doNotRequire: 'Perfect theological vocabulary or the absence of every question.'
  },
  {
    id: 'f-authority',
    area: 'Authority',
    readinessLooksLike: 'You understand Scripture, Tradition and the Magisterium and accept the Church’s teaching authority.',
    doNotRequire: 'Knowing every canonical distinction.'
  },
  {
    id: 'f-sacramental-faith',
    area: 'Sacramental faith',
    readinessLooksLike: 'You understand Baptism, Confirmation, Penance, the Eucharist and the Mass at a level proportionate to your capacity and background.',
    doNotRequire: 'Academic sacramental theology.'
  },
  {
    id: 'f-moral-life',
    area: 'Moral life',
    readinessLooksLike: 'You intend to live according to Catholic moral teaching and are honest about areas requiring conversion or pastoral help.',
    doNotRequire: 'A claim that you will never sin again.'
  },
  {
    id: 'f-state-of-life',
    area: 'State of life',
    readinessLooksLike: 'Marriage history and any other canonical situation affecting sacramental life have been honestly discussed and appropriately resolved.',
    doNotRequire: 'An idealised personal history.'
  },
  {
    id: 'f-penance',
    area: 'Penance',
    readinessLooksLike: 'You have been prepared for Confession and normally celebrate it before reception.',
    doNotRequire: 'Scrupulous recall of every venial fault.'
  },
  {
    id: 'f-confirmation',
    area: 'Confirmation',
    readinessLooksLike: 'The parish has established whether valid Confirmation/Chrismation has already been received and what is required at reception.',
    doNotRequire: 'Automatic re-Confirmation.'
  },
  {
    id: 'f-catholic-practice',
    area: 'Catholic practice',
    readinessLooksLike: 'Sunday Mass, prayer and parish belonging are becoming ordinary parts of your life.',
    doNotRequire: 'A polished public testimony.'
  },
  {
    id: 'f-sponsor',
    area: 'Sponsor and support',
    readinessLooksLike: 'A suitable sponsor or other Catholic support is in place as appropriate.',
    doNotRequire: 'A sponsor chosen only for social reasons.'
  },
  {
    id: 'f-pastoral-judgement',
    area: 'Pastoral judgement',
    readinessLooksLike: 'Questions have been brought honestly to the priest, who makes the final judgement of readiness according to Church law and diocesan practice.',
    doNotRequire: 'Self-certification by completing pages or attending a fixed number of meetings.'
  }
];

export interface AppendixGRuleItem {
  id: string;
  rhythm: string;
  practice: string;
}

export const APPENDIX_G_RULES: AppendixGRuleItem[] = [
  {
    id: 'g-sunday',
    rhythm: 'Every Sunday',
    practice: 'Participate at Mass unless excused for a serious reason; prepare for Communion and make thanksgiving afterwards.'
  },
  {
    id: 'g-daily',
    rhythm: 'Daily',
    practice: 'Make the Sign of the Cross; offer the day to God; read a short passage of Scripture; pray briefly morning and evening.'
  },
  {
    id: 'g-regularly',
    rhythm: 'Regularly',
    practice: 'Receive the Sacrament of Penance; do not wait for a crisis before returning to mercy.'
  },
  {
    id: 'g-during-year',
    rhythm: 'During the year',
    practice: 'Live Advent, Christmas, Lent and Easter with the Church; observe days of fasting and abstinence according to Church law.'
  },
  {
    id: 'g-learn',
    rhythm: 'Learn',
    practice: 'Keep a Catechism or reliable Catholic source available. When a question arises, look for the Church’s actual teaching before arguing with a caricature.'
  },
  {
    id: 'g-belong',
    rhythm: 'Belong',
    practice: 'Know people in the parish. Do not make Catholic life only a private relationship with the priest.'
  },
  {
    id: 'g-serve',
    rhythm: 'Serve',
    practice: 'Practise concrete charity in family, parish and community. Ask where your gifts can serve others.'
  },
  {
    id: 'g-money',
    rhythm: 'With money and possessions',
    practice: 'Give responsibly, live justly, avoid greed and remember the poor.'
  },
  {
    id: 'g-fail',
    rhythm: 'When you fail',
    practice: 'Repent, go to Confession when needed, repair harm where possible and begin again.'
  },
  {
    id: 'g-unity',
    rhythm: 'For Christian unity',
    practice: 'Pray for other Christians, speak about them with charity and bear witness to Catholic faith without contempt or triumphalism.'
  }
];
