import { CategoryData } from '../types';

export const STATIC_TOPICS: Record<string, CategoryData> = {
  "marriage": {
    topic: "Marriage",
    description: "Marriage is not merely a contract between two people but a covenant before God. It is designed to mirror Christ's love for the Church—sacrificial, faithful, and sanctifying. Biblical marriage prioritizes mutual submission, oneness, and holiness over temporary happiness.",
    items: [
      {
        id: "m-q-1",
        type: "question",
        title: "My wife makes more money than me. Is this biblical?",
        preview: "God’s design is mutual flourishing, not rigid roles based on income. Your worth is in Christ, not your paycheck.",
        tags: ["Identity", "Finances"]
      },
      {
        id: "m-q-2",
        type: "question",
        title: "We have fallen out of love. Should we separate?",
        preview: "Love in the Kingdom is a commitment, not just a feeling. Discover how to rekindle covenant love through service.",
        tags: ["Commitment", "Suffering"]
      },
      {
        id: "m-q-3",
        type: "question",
        title: "How do we handle constant fighting?",
        preview: "Conflict often stems from unmet desires. Learn to fight 'for' your marriage, not 'against' your spouse.",
        tags: ["Conflict", "Communication"]
      },
      {
        id: "m-p-1",
        type: "principle",
        title: "The Principle of Oneness",
        preview: "Genesis 2:24 calls for leaving and cleaving. True oneness requires severing old dependencies to build a new union.",
        tags: ["Unity", "Covenant"]
      },
      {
        id: "m-p-2",
        type: "principle",
        title: "Love & Respect Cycle",
        preview: "Ephesians 5 reveals the core needs: a husband needs respect, a wife needs love. When one fails, the cycle breaks.",
        tags: ["Psychology", "Scripture"]
      },
      {
        id: "m-p-3",
        type: "principle",
        title: "Forgiveness as a Lifestyle",
        preview: "Marriage is a union of two good forgivers. Holding records of wrongs is the quickest way to kill intimacy.",
        tags: ["Grace", "Mercy"]
      }
    ]
  },
  "finances": {
    topic: "Finances",
    description: "Money is a tool for worship and a test of stewardship. The Bible speaks more about money than heaven or hell because it competes for the lordship of our hearts. True financial freedom is not having more, but needing less and trusting God more.",
    items: [
      {
        id: "f-q-1",
        type: "question",
        title: "I keep blowing my budget. How do I stop?",
        preview: "A budget is a theological document—it shows who you trust. Self-control is a fruit of the Spirit that can be cultivated.",
        tags: ["Stewardship", "Self-Control"]
      },
      {
        id: "f-q-2",
        type: "question",
        title: "Is investing in the stock market gambling?",
        preview: "Scripture commends wise planning and steady growth (Proverbs 21:5) while warning against 'get rich quick' schemes.",
        tags: ["Wisdom", "Investing"]
      },
      {
        id: "f-q-3",
        type: "question",
        title: "Should I tithe if I have high-interest debt?",
        preview: "Tithing is a principle of firstfruits. God honors obedience, but He also calls us to pay what we owe. Wisdom is key here.",
        tags: ["Tithing", "Debt"]
      },
      {
        id: "f-p-1",
        type: "principle",
        title: "The Law of Sowing and Reaping",
        preview: "Generosity breaks the grip of greed. You cannot out-give God, and what you sow, you will eventually reap.",
        tags: ["Generosity", "Harvest"]
      },
      {
        id: "f-p-2",
        type: "principle",
        title: "Stewardship vs. Ownership",
        preview: "Psalm 24:1 says 'The earth is the Lord's.' We own nothing; we manage everything. This shift changes every spending decision.",
        tags: ["Ownership", "Humility"]
      },
      {
        id: "f-p-3",
        type: "principle",
        title: "Contentment as Great Gain",
        preview: "Paul learned the secret of being content in plenty or want. Financial peace is an internal state, not an account balance.",
        tags: ["Peace", "Contentment"]
      }
    ]
  },
  "identity": {
    topic: "Identity",
    description: "In a world that defines us by what we do, have, or feel, the Bible defines us by whose we are. Your identity is settled in Christ: chosen, holy, and dearly loved. All other labels are secondary.",
    items: [
      {
        id: "i-q-1",
        type: "question",
        title: "I feel like a failure in my career.",
        preview: "Your work is what you do, not who you are. God values your faithfulness over your worldly success metrics.",
        tags: ["Work", "Worth"]
      },
      {
        id: "i-q-2",
        type: "question",
        title: "I struggle with believing God loves me.",
        preview: "Feelings are real but not reliable. The Cross is the objective, historical proof of your value to God.",
        tags: ["Faith", "Emotions"]
      },
      {
        id: "i-p-1",
        type: "principle",
        title: "Imago Dei (Image of God)",
        preview: "You were created to mirror God's nature. This gives you inherent dignity regardless of your performance or utility.",
        tags: ["Creation", "Value"]
      },
      {
        id: "i-p-2",
        type: "principle",
        title: "Adoption as Sons & Daughters",
        preview: "Salvation isn't just legal pardon; it's familial adoption. You have full rights and access to the Father.",
        tags: ["Family", "Grace"]
      }
    ]
  },
  "parenting": {
    topic: "Parenting",
    description: "Children are a heritage from the Lord, not a distraction from your 'real' life. Parenting is a primary disciple-making ministry. It requires patience, consistency, and modeling the grace we wish to receive.",
    items: [
      {
        id: "p-q-1",
        type: "question",
        title: "My teenager is walking away from the faith.",
        preview: "You cannot save your child, but you can influence them. Keep the door open, pray without ceasing, and model joy.",
        tags: ["Prodigal", "Teens"]
      },
      {
        id: "p-q-2",
        type: "question",
        title: "I lose my temper with my kids constantly.",
        preview: "Anger often reveals our desire for control. Parenting is a sanctification process for you as much as for them.",
        tags: ["Anger", "Patience"]
      },
      {
        id: "p-p-1",
        type: "principle",
        title: "Discipline vs. Punishment",
        preview: "Punishment looks back at the wrong; discipline looks forward to the growth. God disciplines those He loves.",
        tags: ["Discipline", "Growth"]
      },
      {
        id: "p-p-2",
        type: "principle",
        title: "The Deuteronomy 6 Model",
        preview: "Faith isn't just for Sunday school. Talk about God when you sit, walk, lie down, and rise up.",
        tags: ["Habits", "Home"]
      }
    ]
  },
  "discipline": {
    topic: "Discipline",
    description: "True biblical discipline is not about punishment, but training. It is the loving structure that guides us toward holiness. Just as an athlete disciplines their body for a prize, we discipline our lives for godliness.",
    items: [
      {
        id: "d-q-1",
        type: "question",
        title: "Why does God discipline us if He loves us?",
        preview: "Hebrews 12 tells us that discipline is proof of sonship. God refuses to leave us in our destructive patterns.",
        tags: ["Love", "Growth"]
      },
      {
        id: "d-q-2",
        type: "question",
        title: "I lack self-discipline. How do I start?",
        preview: "Start small. Faithfulness in the little things (Luke 16:10) builds the spiritual muscle for larger challenges.",
        tags: ["Habits", "Self-Control"]
      },
      {
        id: "d-p-1",
        type: "principle",
        title: "The Easy Yoke",
        preview: "Discipline seems hard, but the 'yoke' of Christ actually makes life lighter by removing the burden of sin.",
        tags: ["Rest", "Obedience"]
      },
      {
        id: "d-p-2",
        type: "principle",
        title: "Training vs. Trying",
        preview: "Don't just 'try' harder to be good. 'Train' yourself through spiritual disciplines like prayer and fasting.",
        tags: ["Spiritual Growth", "Practice"]
      }
    ]
  },
  "spiritual growth": {
    topic: "Spiritual Growth",
    description: "Spiritual growth is not linear, but it is expected. We are called to move from milk to meat. This happens not by striving, but by abiding in the Vine (John 15). We grow as we behold His glory.",
    items: [
      {
        id: "sg-q-1",
        type: "question",
        title: "I feel stuck in my faith. What's wrong?",
        preview: "Dry seasons are normal. Often, God withdraws the 'feeling' of His presence to teach us to walk by faith, not sight.",
        tags: ["Faith", "Seasons"]
      },
      {
        id: "sg-p-1",
        type: "principle",
        title: "Abiding Over Striving",
        preview: "Fruit is produced by connection, not effort. Focus on staying connected to Jesus, and the growth will happen naturally.",
        tags: ["John 15", "Rest"]
      }
    ]
  },
  "sin": {
    topic: "Sin",
    description: "Sin is not just breaking a rule; it is breaking a relationship and missing the mark of our design. The solution to sin is not just willpower, but confession, repentance, and the superior pleasure of knowing Christ.",
    items: [
      {
        id: "s-q-1",
        type: "question",
        title: "How do I overcome a habitual sin?",
        preview: "Confess it to another believer (James 5:16). Secrecy is the soil where sin grows; light is where it dies.",
        tags: ["Confession", "Freedom"]
      },
      {
        id: "s-p-1",
        type: "principle",
        title: "The Expulsive Power of a New Affection",
        preview: "We only stop loving sin when we love something else more. Fall more in love with Jesus, and sin loses its taste.",
        tags: ["Worship", "Desire"]
      }
    ]
  },
  "obstacles": {
    topic: "Obstacles",
    description: "Trials and obstacles are not always signs of God's absence; they are often the gym equipment for our faith. God uses what the enemy meant for evil to strengthen our character and endurance.",
    items: [
      {
        id: "o-q-1",
        type: "question",
        title: "Why is my life so hard right now?",
        preview: "James 1 tells us to count it joy. Your testing produces steadfastness, which makes you complete and lacking nothing.",
        tags: ["Suffering", "Endurance"]
      },
      {
        id: "o-p-1",
        type: "principle",
        title: "The Red Sea Principle",
        preview: "Sometimes God leads us to a dead end so that we have to rely solely on His miraculous deliverance.",
        tags: ["Trust", "Deliverance"]
      }
    ]
  },
  "multiplication": {
    topic: "Multiplication",
    description: "God's foundational command to 'be fruitful and multiply' extends beyond physical procreation to encompass spiritual growth, influence, and the expansion of His kingdom. This biblical principle emphasizes productivity, wise stewardship, and the divine power that enables increase in various aspects of life.",
    items: [
      {
        id: "mu-q-1",
        type: "question",
        title: "How can I be fruitful in a season of waiting?",
        preview: "Fruitfulness isn't always visible production. Sometimes it is the root growth that happens in the dark soil of waiting.",
        tags: ["Patience", "Growth"]
      },
      {
        id: "mu-q-2",
        type: "question",
        title: "Is it wrong to want to multiply my wealth?",
        preview: "Not if the goal is Kingdom expansion. Wealth is a resource to be multiplied for the Master's use, not hoarded.",
        tags: ["Stewardship", "Generosity"]
      },
      {
        id: "mu-p-1",
        type: "principle",
        title: "The Parable of the Talents",
        preview: "God expects a return on His investment. He has given you gifts, time, and resources to multiply, not bury.",
        tags: ["Diligence", "Risk"]
      },
      {
        id: "mu-p-2",
        type: "principle",
        title: "Multiplication via Discipleship",
        preview: "True addition to the Kingdom happens through multiplication. Pouring your life into a few produces exponential results.",
        tags: ["Mentoring", "Influence"]
      }
    ]
  }
};