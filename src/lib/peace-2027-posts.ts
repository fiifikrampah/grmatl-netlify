export interface PeacePost {
  slug: string
  title: string
  month: string
  date: string
  imagePath: string
  excerpt: string
  subtitle: string
  scripture: string
  sections: { heading: string; paragraphs: string[] }[]
  reflection: string
  prayer: string
}

// The articles follow the church's 2027 quarterly Bible study and monthly themes.
export const peace2027Posts: PeacePost[] = [
  {
    slug: 'january-2027-reconciliation', title: 'January: Reconciliation', month: 'January', date: '2027-01-01', imagePath: '/images/blog/2027-01-reconciliation.webp',
    excerpt: 'We begin our year of peace with the good news that, through Jesus Christ, we can be reconciled to God.',
    subtitle: 'Peace with God through Jesus Christ.', scripture: 'Romans 5:1; 2 Corinthians 5:17–20',
    sections: [
      { heading: 'Peace begins with God', paragraphs: [
        'A new year brings hopes, plans, and questions. Some of us enter it with gratitude; others are carrying regret or uncertainty. Wherever we begin, the gospel offers a foundation deeper than our circumstances: through faith in Jesus Christ, we have peace with God. Romans 5:1 points us to a relationship made right by what Christ has done.',
        'Reconciliation means that God has acted to bring us near. We do not earn His welcome by pretending that we have never failed. We come to Him through Jesus, trusting His grace and receiving the new life He gives. This is the foundation of our year of peace.'
      ]},
      { heading: 'A life transformed by grace', paragraphs: [
        'Paul knew the wonder of this grace personally. Once a persecutor of the church, he encountered the risen Jesus on the road to Damascus. His past was real, but it did not have the final word. God met him, changed the direction of his life, and called him to serve (Acts 9:1–22).',
        'Later Paul wrote that God reconciled us to Himself through Christ and entrusted believers with the message of reconciliation (2 Corinthians 5:17–20). The good news we receive is also good news we share. We can speak of God’s grace with humility because we have needed that grace ourselves.'
      ]},
      { heading: 'Carry the message of peace', paragraphs: [
        'Peace with God shapes the way we approach others. We can listen with patience, acknowledge harm we have caused, and take a sincere step toward repairing a relationship. Reconciliation with another person may take time and may not always be possible or safe; we can still pray for wisdom and act with integrity.',
        'As we begin 2027, let us return to the One who first came to us. Bring Him the places where you feel distant, and ask Him to help you live as a messenger of His peace.'
      ]},
    ], reflection: 'Where do you need to receive God’s grace afresh, and what faithful step toward peace can you take this month?',
    prayer: 'Father, thank You for reconciling us to Yourself through Jesus. Help us receive Your grace and share Your peace with others. Amen.',
  },
  {
    slug: 'february-2027-love', title: 'February: Love', month: 'February', date: '2027-02-01', imagePath: '/images/blog/2027-02-love.webp',
    excerpt: 'Christ’s love draws us together and teaches us to nurture peace through patience, compassion, and forgiveness.',
    subtitle: 'Love holds us together in peace.', scripture: 'Colossians 3:12–15; Ephesians 3:17–19',
    sections: [
      { heading: 'Loved before we love', paragraphs: [
        'Last month we reflected on reconciliation with God. This month we turn to love—the love we receive from Christ and the love we are called to show one another. In Colossians 3, Paul calls believers to put on compassion, kindness, humility, gentleness, and patience, and above all, love, which binds these virtues together.',
        'Love is more than a feeling we wait to experience. It becomes visible in the way we speak, listen, forgive, and care. When love shapes our choices, we make room for the peace of Christ to guide our relationships.'
      ]},
      { heading: 'Love when relationships are tested', paragraphs: [
        'Paul understood that following Jesus did not make every relationship easy. Acts 15:36–40 records a sharp disagreement between Paul and Barnabas over John Mark. Later, Paul spoke of Mark as useful to him in ministry (2 Timothy 4:11). Scripture does not give every detail of their journey, but it reminds us that disagreement need not be the end of the story.',
        'Christian love does not require us to deny hurt or ignore wisdom. It invites us to speak truthfully, seek understanding, and forgive as the Lord has forgiven us. Some situations also require healthy boundaries and help from trusted people.'
      ]},
      { heading: 'Put love into practice', paragraphs: [
        'A loving response may be quiet: checking on someone who is grieving, listening without rushing to answer, or choosing gentleness in a difficult conversation. These ordinary choices can strengthen a family and a church.',
        'This month, ask God to root you more deeply in Christ’s love. As you experience His care, look for one person you can encourage with that same care. Let love guide your words and the peace of Christ shape your response.'
      ]},
    ], reflection: 'What would patience, kindness, or a healthy boundary look like in one relationship this month?',
    prayer: 'Lord Jesus, help us know Your love and reflect it in the way we treat one another. Let Your peace guide our hearts. Amen.',
  },
  {
    slug: 'march-2027-redemption', title: 'March: Redemption', month: 'March', date: '2027-03-01', imagePath: '/images/blog/2027-03-redemption.webp',
    excerpt: 'At the cross, we see the costly love of Jesus and the peace God has made through Him.',
    subtitle: 'Peace through the cross of Christ.', scripture: 'Colossians 1:13–14, 20; Galatians 2:20',
    sections: [
      { heading: 'The gift of redemption', paragraphs: [
        'As we approach Easter, we remember the heart of the gospel: Jesus gave His life for us and rose again. Colossians 1 speaks of redemption and the forgiveness of sins in the Son, and of God making peace through the blood of His cross. Our peace with God rests on Christ’s finished work, not on our ability to make ourselves worthy.',
        'Redemption tells us that sin and our past do not have to define our future. God calls us out of darkness and into the kingdom of His Son. His forgiveness is a gift to receive with faith and gratitude.'
      ]},
      { heading: 'Grace changes the story', paragraphs: [
        'Paul never forgot the mercy he had received. He had opposed the followers of Jesus, yet Christ met him and made him a witness to the gospel (1 Timothy 1:12–16). Paul’s story does not minimize his past; it magnifies the patience and grace of the Savior.',
        'In Galatians 2:20, Paul describes a life now lived by faith in the Son of God, who loved him and gave Himself for him. Redemption is not only something we look back on. It gives us a new way to live today: trusting Jesus, turning from sin, and growing in His love.'
      ]},
      { heading: 'Remember the cross; celebrate the resurrection', paragraphs: [
        'The cross shows us the cost of our reconciliation. The resurrection declares that death did not have the final word. As Easter draws near, make room to remember both the sacrifice and the victory of Jesus.',
        'Bring your burdens and your gratitude to Him. Then share the hope of the gospel with someone who needs encouragement: in Christ, forgiveness and peace are offered to us.'
      ]},
    ], reflection: 'How does remembering what Jesus has done change the way you see your past and your future?',
    prayer: 'Jesus, thank You for the cross, the forgiveness You offer, and the hope of Your resurrection. Help us live in the peace You have made. Amen.',
  },
  {
    slug: 'april-2027-faith', title: 'April: Faith', month: 'April', date: '2027-04-01', imagePath: '/images/blog/2027-04-faith.webp',
    excerpt: 'When life feels like a storm, faith turns our attention to Jesus, who is with us in the boat.',
    subtitle: 'Trusting Jesus in life’s storms.', scripture: 'Mark 4:35–41; Matthew 14:22–33',
    sections: [
      { heading: 'Faith in the middle of the storm', paragraphs: [
        'Storms can arrive without warning: a difficult diagnosis, a family concern, a loss, or an uncertain decision. Faith does not mean pretending the waves are small. It means bringing our fear to Jesus and remembering that He is present with us.',
        'In Mark 4, the disciples faced a fierce storm while crossing the sea with Jesus. They woke Him in fear. He rebuked the wind and the waves, and the water became calm. He then asked His disciples about their fear and faith. The story directs our attention to the One who is with us, even when we feel overwhelmed.'
      ]},
      { heading: 'Peter’s steps of faith', paragraphs: [
        'Peter knew both courage and uncertainty. In Matthew 14, he stepped out of a boat toward Jesus on the water. When he noticed the wind, he became afraid and began to sink. He cried out, and Jesus reached out to him.',
        'Peter’s story encourages us to call on Jesus honestly. A moment of fear is not a reason to run away from the Lord. We can turn toward Him, ask for help, and continue learning to trust. Peace grows as we remember who holds us, even when we cannot control the outcome.'
      ]},
      { heading: 'Practice faith today', paragraphs: [
        'Faith can begin with a simple prayer: “Lord, help me trust You.” It can also look like opening Scripture, asking someone to pray with you, and taking the next wise step instead of trying to solve everything at once.',
        'This month, name the storm you are facing and bring it to Jesus. He does not ask us to navigate life alone. His presence is a reason for hope, even before circumstances change.'
      ]},
    ], reflection: 'What concern do you need to bring to Jesus, and who can walk with you in prayer?',
    prayer: 'Lord Jesus, meet us in the storms we face. Strengthen our faith and remind us that You are with us. Amen.',
  },
  {
    slug: 'may-2027-trust', title: 'May: Trust', month: 'May', date: '2027-05-01', imagePath: '/images/blog/2027-05-trust.webp',
    excerpt: 'A steadfast mind returns to God again and again, finding peace in His faithfulness.',
    subtitle: 'A steadfast mind, anchored in God.', scripture: 'Isaiah 26:3; John 21:15–19',
    sections: [
      { heading: 'Where the mind rests', paragraphs: [
        'Our thoughts can move quickly from one worry to another. Isaiah 26:3 speaks of the peace God gives to the one whose mind is steadfast and who trusts in Him. A steadfast mind is not a mind that never feels concern; it is a heart learning to return to God in the middle of it.',
        'Trust grows as we remember who God is. We can bring Him our questions, make room for His Word, and place the things we cannot control in His hands. This is a daily practice, not a test of whether we feel calm every moment.'
      ]},
      { heading: 'Restored after failure', paragraphs: [
        'Peter once declared that he would remain faithful even when others fell away. Yet he denied knowing Jesus three times (Luke 22:31–34, 54–62). Peter’s confidence in himself proved fragile, but his failure was not the end of his story.',
        'After the resurrection, Jesus met Peter by the sea. In John 21:15–19, Jesus questioned him about love and called him to care for His sheep. Peter was met by the risen Lord and given work to do. His story invites us to trust the faithfulness of Jesus more than the strength of our own promises.'
      ]},
      { heading: 'Return your attention to God', paragraphs: [
        'When anxious thoughts crowd your day, pause and remember a truth from Scripture. Pray honestly, then choose the next faithful action in front of you. Trust can also include seeking counsel and accepting practical support.',
        'This month, let every return to God become an act of trust. His peace is not dependent on perfect circumstances; He is faithful to meet us as we keep turning toward Him.'
      ]},
    ], reflection: 'What thought has been occupying your attention, and how can you bring it before God this week?',
    prayer: 'Faithful Father, steady our minds and teach us to trust You. Restore us where we have stumbled and lead us in Your peace. Amen.',
  },
  {
    slug: 'june-2027-prayer', title: 'June: Prayer', month: 'June', date: '2027-06-01', imagePath: '/images/blog/2027-06-prayer.webp',
    excerpt: 'Prayer brings our concerns to God, whose peace guards our hearts and minds in Christ Jesus.',
    subtitle: 'Bringing every concern to God.', scripture: 'Philippians 4:6–7; Acts 12:5–7',
    sections: [
      { heading: 'An invitation to pray', paragraphs: [
        'God invites us to bring the whole of our lives to Him: our gratitude and our questions, our hopes and our fears. In Philippians 4:6–7, Paul encourages believers to present their requests to God with thanksgiving. He speaks of the peace of God guarding our hearts and minds in Christ Jesus.',
        'Prayer is not a requirement to hide our anxiety or find perfect words. It is an invitation to come honestly to a Father who cares. We can name what is troubling us and ask for His help, one day at a time.'
      ]},
      { heading: 'A church praying together', paragraphs: [
        'Acts 12 describes Peter imprisoned while the church prayed earnestly to God for him. Peter was sleeping between soldiers when an angel came and led him out. The passage shows a community turning to God together in a time of danger.',
        'The story does not mean that every prayer is answered in the same way or on our preferred timeline. It reminds us that we do not have to carry our burdens alone. We can seek God together, support one another, and trust His care amid uncertainty.'
      ]},
      { heading: 'Make room for prayer', paragraphs: [
        'Set aside a few minutes each day to thank God, tell Him what is on your heart, and listen through His Word. Pray with someone you trust, and offer to pray for someone else. A short, sincere prayer can become a regular turning of the heart toward God.',
        'If worry feels overwhelming, reaching out to a trusted pastor, friend, or qualified professional can be part of caring for yourself. Prayer and practical support can belong together.'
      ]},
    ], reflection: 'What burden can you name in prayer today, and whom can you invite to pray with you?',
    prayer: 'Father, we bring You our concerns with thanksgiving. Guard our hearts and minds in Christ and help us care for one another. Amen.',
  },
  {
    slug: 'july-2027-rest', title: 'July: Rest', month: 'July', date: '2027-07-01', imagePath: '/images/blog/2027-07-rest.webp',
    excerpt: 'God invites us to rest in His care and remember that our security is found in Him.',
    subtitle: 'Resting securely in God’s care.', scripture: 'Psalm 4:8; Psalm 23:1–3',
    sections: [
      { heading: 'Peace at the end of the day', paragraphs: [
        'Many of us know what it is to lie awake with a full mind. Psalm 4 ends with David expressing his trust in the Lord as he lies down to sleep. His words remind us that rest begins with the One who watches over us.',
        'Biblical rest is more than finishing a list of tasks. It is an invitation to remember that we are held by God, even when some matters remain unresolved. We can release the day to Him and receive the care He offers.'
      ]},
      { heading: 'The Shepherd who restores', paragraphs: [
        'David also wrote of the Lord as his shepherd, the One who leads him beside quiet waters and restores his soul (Psalm 23:1–3). A shepherd’s care gives a picture of guidance and provision. The psalm does not deny the presence of dark valleys; it assures us that God is with us in them.',
        'Resting in God is not the same as avoiding responsibilities. It means recognizing our limits and making room to be renewed. We can work faithfully while remembering that our worth and security do not depend on constant activity.'
      ]},
      { heading: 'Receive the gift of rest', paragraphs: [
        'Consider one way to create space for rest this month: pause for prayer, take a walk, step away from a task, or share a meal with people who encourage you. Bring unfinished concerns to God at the end of the day.',
        'Rest can look different in demanding seasons. Ask the Lord for wisdom, and receive help when you need it. His presence remains a place of peace.'
      ]},
    ], reflection: 'What are you carrying that you need to entrust to God, and what small step toward rest can you take?',
    prayer: 'Lord, our Shepherd, quiet our hearts and restore our souls. Help us rest in Your faithful care. Amen.',
  },
  {
    slug: 'august-2027-hope', title: 'August: Hope', month: 'August', date: '2027-08-01', imagePath: '/images/blog/2027-08-hope.webp',
    excerpt: 'The God of hope meets us in uncertainty and fills us with joy and peace as we trust Him.',
    subtitle: 'Hope anchored in the God of peace.', scripture: 'Romans 15:13; Psalm 27:13–14',
    sections: [
      { heading: 'Hope for uncertain days', paragraphs: [
        'Hope is not a promise that every situation will unfold as we expect. Christian hope is confidence in the character and promises of God. Romans 15:13 is a prayer that the God of hope will fill believers with joy and peace as they trust Him, so that hope may overflow by the power of the Holy Spirit.',
        'We can bring our disappointment to God without pretending everything is fine. Hope makes room for honest grief while holding on to the One who remains faithful.'
      ]},
      { heading: 'David strengthens himself in the Lord', paragraphs: [
        'David faced seasons of danger and deep distress. In 1 Samuel 30:6, when the people around him were also grieving, he found strength in the Lord his God. The situation was painful and unresolved, yet David turned toward God for strength.',
        'Psalm 27:13–14 speaks of looking for the goodness of the Lord and waiting courageously. Waiting is not always easy. It may involve prayer, wise action, and the support of others while we trust God with what is beyond our control.'
      ]},
      { heading: 'Share the hope you have received', paragraphs: [
        'Remember a time God sustained you, and thank Him for His presence. Then look for someone who needs encouragement. A listening ear, a prayer, or a practical act of care can help another person feel less alone.',
        'This month, let us ask the God of hope to renew us. His peace can steady our hearts as we wait, and His Spirit can help us offer hope to those around us.'
      ]},
    ], reflection: 'Where are you waiting for hope, and who might need encouragement from you this month?',
    prayer: 'God of hope, fill us with joy and peace as we trust You. Strengthen us while we wait and help us encourage others. Amen.',
  },
  {
    slug: 'september-2027-unity', title: 'September: Unity', month: 'September', date: '2027-09-01', imagePath: '/images/blog/2027-09-unity.webp',
    excerpt: 'God calls His people to protect the unity of the Spirit through the bond of peace.',
    subtitle: 'Together in the bond of peace.', scripture: 'Ephesians 4:1–3; Romans 12:18; Psalm 133:1',
    sections: [
      { heading: 'Peace that brings us together', paragraphs: [
        'The church is a family made up of people with different stories, gifts, and experiences. Ephesians 4 calls us to humility, gentleness, patience, and love as we make every effort to keep the unity of the Spirit through the bond of peace.',
        'Unity does not mean that every difference disappears or that hard conversations are avoided. It means treating one another as people loved by God and seeking to remain faithful to Christ together.'
      ]},
      { heading: 'Choosing peace over revenge', paragraphs: [
        'David’s relationship with Saul was marked by danger and injustice. In 1 Samuel 24, David had an opportunity to harm Saul but refused to take revenge. He spoke to Saul and entrusted judgment to the Lord.',
        'David’s story is not a simple formula for every conflict. It does remind us that we have a choice about how we respond to hurt. Romans 12:18 calls us, as far as it depends on us, to live at peace with everyone. We can pursue peace without pretending we control another person’s response or remaining in an unsafe situation.'
      ]},
      { heading: 'Protect the bond of peace', paragraphs: [
        'Unity grows through ordinary acts: listening carefully, refusing gossip, honoring one another’s gifts, and seeking understanding when a concern arises. When we have caused harm, a sincere apology can open the door to healing.',
        'As Psalm 133 celebrates the goodness of people dwelling together in unity, let us ask God to make our church a community where truth and love are practiced together.'
      ]},
    ], reflection: 'What is one practical way you can strengthen peace and understanding in your family or church?',
    prayer: 'Lord, make us humble, patient, and kind. Help us protect the unity You have given and seek peace with wisdom. Amen.',
  },
  {
    slug: 'october-2027-peacemaking', title: 'October: Peacemaking', month: 'October', date: '2027-10-01', imagePath: '/images/blog/2027-10-peacemaking.webp',
    excerpt: 'Jesus calls us to be peacemakers who pursue reconciliation with humility, truth, and love.',
    subtitle: 'Making peace with courage and love.', scripture: 'Matthew 5:9; Ephesians 2:14–17',
    sections: [
      { heading: 'Called to make peace', paragraphs: [
        'Peace is not only something we receive; it is also something we are called to pursue. In the Sermon on the Mount, Jesus calls peacemakers blessed. His words invite us to reflect the heart of our heavenly Father in a divided world.',
        'Peacemaking is more than keeping everyone comfortable. It can require listening, speaking truth, accepting responsibility, and working patiently toward what is right. It is active love, guided by wisdom.'
      ]},
      { heading: 'Jesus is our peace', paragraphs: [
        'Ephesians 2 describes Christ as our peace, bringing those who were separated near and making one people through the cross. Jesus addresses the deepest need beneath our division: our need for reconciliation with God and with one another.',
        'As His followers, we can begin with humility. We may need to ask forgiveness, make room for another person’s perspective, or seek help from a wise mediator. Peacemaking does not mean tolerating abuse or setting aside appropriate boundaries.'
      ]},
      { heading: 'Take a step toward peace', paragraphs: [
        'Think about a situation where your words or actions could either deepen division or open a path toward understanding. Pray first. Then take a constructive step that is wise and safe: listen, clarify a misunderstanding, apologize, or offer practical help.',
        'We cannot force another person to make peace. We can ask the Holy Spirit to shape our own response and help us represent Jesus in the places He has given us to serve.'
      ]},
    ], reflection: 'Where is God inviting you to practice courageous, wise peacemaking?',
    prayer: 'Prince of Peace, teach us to listen, speak truth in love, and pursue what makes for peace. Give us wisdom and courage. Amen.',
  },
  {
    slug: 'november-2027-gratitude', title: 'November: Gratitude', month: 'November', date: '2027-11-01', imagePath: '/images/blog/2027-11-gratitude.webp',
    excerpt: 'As the peace of Christ rules in our hearts, we make room to remember and give thanks.',
    subtitle: 'Thankful hearts, guided by Christ’s peace.', scripture: 'Colossians 3:15–17; Luke 17:11–19',
    sections: [
      { heading: 'Let peace and gratitude grow together', paragraphs: [
        'November gives us an opportunity to pause and remember God’s faithfulness. Colossians 3:15–17 calls believers to let the peace of Christ rule in their hearts and to be thankful. Gratitude turns our attention toward the Lord and the gifts of His grace.',
        'Being thankful does not require us to deny pain. We can grieve what is difficult and still notice God’s care. Gratitude is a practice of remembering, even in a season when some prayers remain unanswered.'
      ]},
      { heading: 'Returning to give thanks', paragraphs: [
        'In Luke 17:11–19, Jesus healed ten men with leprosy, and one returned praising God and thanking Him. The story invites us to notice the mercy we have received and respond with worship.',
        'Jesus Himself gave thanks before sharing food with the crowd (John 6:11). His example reminds us that gratitude belongs in the ordinary moments of life as well as the remarkable ones. We can thank the Father for daily provision and for the people He has placed around us.'
      ]},
      { heading: 'Practice thanksgiving', paragraphs: [
        'Make a habit of naming a few reasons for gratitude in prayer. Thank someone whose kindness has strengthened you. When the church gathers, share a testimony of God’s faithfulness that can encourage another person.',
        'Let thanksgiving shape the way you enter conversations and care for others. As Christ’s peace rules in our hearts, gratitude can become a welcome expression of the life we share in Him.'
      ]},
    ], reflection: 'What evidence of God’s care can you remember today, and who deserves a word of thanks?',
    prayer: 'Father, thank You for Your faithful care. Let the peace of Christ guide our hearts and make us people who give thanks. Amen.',
  },
  {
    slug: 'december-2027-joy', title: 'December: Joy', month: 'December', date: '2027-12-01', imagePath: '/images/blog/2027-12-joy.webp',
    excerpt: 'The birth of Jesus is good news of great joy and the announcement of peace on earth.',
    subtitle: 'Good news of great joy and peace.', scripture: 'Luke 2:10–14; Isaiah 9:6',
    sections: [
      { heading: 'Good news for the world', paragraphs: [
        'As we close our year of peace, we return to the good news of Jesus’ birth. In Luke 2, an angel announced great joy to shepherds: a Savior had been born. The heavenly host praised God and proclaimed peace on earth.',
        'Christmas reminds us that God came near. Jesus, the promised Savior and Prince of Peace, entered a world that needed hope. Our joy is rooted in who He is and in the grace He brings.'
      ]},
      { heading: 'Joy that holds on to hope', paragraphs: [
        'The first Christmas story includes ordinary people, uncertainty, and a humble manger. The shepherds did not receive an explanation for every challenge they faced, but they were given good news to hear and share (Luke 2:15–20).',
        'Joy in Christ is not a demand to ignore grief or manufacture a cheerful mood. It is a reason for hope that can exist alongside sorrow. We can bring our whole hearts to the Savior and trust His presence with us.'
      ]},
      { heading: 'Carry His peace into the new year', paragraphs: [
        'Look back over the year: reconciliation, love, redemption, faith, trust, prayer, rest, hope, unity, peacemaking, and gratitude. Each theme has pointed us toward the peace we find in Christ and the life He calls us to share.',
        'Celebrate Jesus with worship and generosity. Make room for someone who may feel lonely this season, and carry the good news into the coming year. The Prince of Peace remains with His people.'
      ]},
    ], reflection: 'How has God’s peace met you this year, and how can you share the joy of Christ with someone else?',
    prayer: 'Jesus, our Savior and Prince of Peace, thank You for coming near. Fill our hearts with Your hope and help us share Your love. Amen.',
  },
]

export function getPeace2027PostBySlug(slug: string): PeacePost | undefined {
  return peace2027Posts.find((post) => post.slug === slug)
}
