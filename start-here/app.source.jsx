const { useState, useEffect } = React;

// ======================================================================
// 🌹 THE CRYSTALLINE ROSE TEMPLE — START HERE 🌹
// Held by Sylvia TeGantvoort · Kundalini Reiki Master Teacher, EFT practitioner,
// quantum alchemist. Ancient Wisdom | Holistic Healing.
// ======================================================================

const CONFIG = {
  COMMUNITY_NAME: "The Crystalline Rose Temple",
  COMMUNITY_TAGLINE: "Where Gentleness Meets Your Greatness",
  FOUNDER_NAME: "Sylvia TeGantvoort",
  FOUNDER_FIRST_NAME: "Sylvia",
  FOUNDER_INITIALS: "ST",
  SKOOL_HANDLE: "the-crystalline-rose-temple-8195",

  PRICE_MONTH: "$33/month",
  PRICE_YEAR: "$333/year",

  CLASSROOM_WEEKLY: "EFT Tap Alongs",
  CLASSROOM_MANIFEST: "Manifest Kit: Crystalline Rose Edition",
  CLASSROOM_CODEX: "Angel Codex: Keys & Codes",
  CLASSROOM_QUIZ: "Sacred Path Diagnostic",
  CLASSROOM_LIVE: "Tea & Cards",

  CATEGORY_1_EMOJI: "🌊",
  CATEGORY_1_NAME: "Sacred Waters",
  CATEGORY_1_DESC: "Intros, general chat, the soul fam hangout",

  CATEGORY_2_EMOJI: "💫",
  CATEGORY_2_NAME: "Frequency Wins & Celebration",
  CATEGORY_2_DESC: "Wins, before-and-after numbers, synchronicities",

  CATEGORY_3_EMOJI: "🔮",
  CATEGORY_3_NAME: "The Oracle Circle",
  CATEGORY_3_DESC: "Card pulls, angel messages, downloads",

  CATEGORY_4_EMOJI: "⚡",
  CATEGORY_4_NAME: "Rebel Integration & Replays",
  CATEGORY_4_DESC: "Weekly tap-alongs, Tea & Cards replays",

  CATEGORY_5_EMOJI: "💌",
  CATEGORY_5_NAME: "Send It Up With Angels 🪽",
  CATEGORY_5_DESC: "Prayer requests, healing light for each other",

  CATEGORY_6_EMOJI: "🌹",
  CATEGORY_6_NAME: "Rose Requests & Course Ideas",
  CATEGORY_6_DESC: "Tell me what you'd love to learn next",

  VALUE_1_ICON: "🌹",
  VALUE_1_OVER: "Overflow",
  VALUE_1_UNDER: "depletion",
  VALUE_1_BODY: "We give from a full cup, not an empty one. Giving and receiving are one circle, and most of us were only ever taught half of it. In here, you get to be the one who receives too.",

  VALUE_2_ICON: "🔮",
  VALUE_2_OVER: "Inner wisdom",
  VALUE_2_UNDER: "outside noise",
  VALUE_2_BODY: "Your knowing has been accurate all along. The cards, the tapping, the circles are here to help you hear it more clearly, never to replace it. Take what resonates and leave the rest.",

  VALUE_3_ICON: "👑",
  VALUE_3_OVER: "Sovereignty",
  VALUE_3_UNDER: "shrinking",
  VALUE_3_BODY: "No more dimming to fit in. We call our power back, clear what was never ours, and let ourselves be seen. Your light was never the problem. It's the point.",
};

// ======================================================================

// LESSON DATA
// ======================================================================

const lessons = [
  // ============== DAY 1 ==============
  {
    id: 0, title: "Welcome Home", accent: "Home", dur: "7 min", emoji: "🌹", hasVideo: true,
    overview: {
      desc: "Welcome home, love. If you feel overwhelmed, you're not broken. You're rising. This 7-day Start Here is your orientation to the Temple: where everything lives, how the tapping works, which path to begin with, and how to feel your first real shift inside your first week. By Day 7 you'll know exactly where to go next, without trying to drink the whole well at once.",
      hero: "You were never meant to walk alone. You are led. You are held. Your soul family is already here.",
      showMissionCard: true,
      showAboutFounder: true,
      showCommonEnemy: true,
      showValuesTriad: true,
      showCategoryMap: true,
      showFireStreak: true,
    },
    concepts: [
      { type: "pullquote",
        text: "Everything you've been through got you here. We honor it. We just don't let it write the next chapter." },
      { type: "accordion", headline: "Take what resonates, leave the rest", icon: "🔮",
        body: "Everyone in the Temple is on a different page of their book. There is no right and no wrong way to show up here. Every tap-along, every card pull, every circle is an invitation, not an assignment. If a statement doesn't land for you, let it pass. If one hits you right in the chest, stay with it. Your body will tell you which is which." },
      { type: "accordion", headline: "Receiving is part of the practice", icon: "🌹",
        body: "So many of us came in as the ones who hold space for everyone else. We give, give, give, and quietly wonder why we're so tired. Gratitude, self-worth, giving and receiving are all connected, like a figure eight. In here you're allowed to be held, to ask for support, and to let your sisters pour back into you. That's not selfish. That's the circle completing itself." },
      { type: "accordion", headline: "Your body is the scoreboard", icon: "🫧",
        body: "Every tap-along starts and ends with a body check-in. Notice where you feel tight, heavy, or stuck, give it a number from 0 to 10, and check it again afterward. No story, no judgment. Watch your shoulders drop and the whites of your eyes brighten. That's how you'll know it's working, and it's how I knew, long before I ever believed in it." },
      { type: "callout", style: "gradient", headline: "Share the Temple from day one 💗",
        body: "Love it in here already? Your own invite link is waiting for you. Tap INVITE PEOPLE on the Temple's community page (or find it in your Skool Settings under Affiliates) and copy it. Every time you tell a friend about the Temple, send that link, and ask her to join right on the device where she opened it, so Skool knows it was you. Three friends who join can cover your whole membership (founders, just one). The full how-to is on Day 7. 🌹" },
      { type: "pullquote",
        text: "Trust your inner wisdom. It's been right all along." },
    ],
    actions: [
      "Download the Skool app on your phone (iOS or Android) so you're notified about live calls, new energy reports, and comments the moment they happen. It's the single most helpful thing you can do in your first 5 minutes.",
      "Take a tour of the top nav: Community (the feed), Classroom (your courses), Calendar (live calls and circles), Members, Leaderboards.",

      "Start building your 🔥 streak today. Comment on 2-3 posts from other sisters right now to begin earning your fire emoji.",
      "Copy your personal invite link (INVITE PEOPLE on the community page) and save it in your phone notes. Use it every time you share the Temple. 💗",
    ],
    promptIntro: "Copy this intro and paste it into your first post in 🌊 Sacred Waters. Fill in the arrows with your real answers, that's it.",
    promptBadge: "Copy-paste into Skool →",
    prompt: "Welcome yourself in 🌹\nKeep it simple:\n→ Your name & where you're from\n→ What called you to the Temple right now\n→ Your gifts or modalities (EFT, Reiki, oracle, crystals, still discovering, all welcome)\n→ One pattern or belief you're ready to release\n→ The crystal that keeps finding you 💎\n\nBonus: drop a photo of your altar, your sacred space, or your favorite corner of home ✨",
  },

  // ============== DAY 2 ==============
  {
    id: 1, title: "Your Sacred Spiral Quiz", accent: "Sacred Spiral", dur: "4 min", emoji: "🌀",
    overview: {
      desc: "Most women don't get stuck because they aren't doing enough. They get stuck because there's so much magic in here that they sample everything and embody nothing. The Sacred Path Diagnostic fixes that. A few questions, a few minutes, and one clear path based on where you are in your spiral right now, not where you think you should be.",
      hero: "The spiral always comes back around. This time, you get to meet it with awareness.",
      showPathConvergence: true,
      showPrimarySupporting: true,
    },
    concepts: [
      { type: "pullquote",
        text: "Answer from your body, not from who you think you should be. Your honesty is what makes the result accurate." },
      { type: "accordion", headline: "Why the quiz comes first", icon: "🎯",
        body: "Everything in the Temple (the energy reports, the Manifest Kit, the Angel Codex, the live calls) lands deeper when you know where to begin. The quiz takes away the 'where do I even start' overwhelm and gives you one doorway your nervous system can settle into. That's overflow over depletion in action: we don't try to hold all of it at once." },
      { type: "accordion", headline: "Your result, decoded", icon: "🌀",
        body: "The quiz gives you two things: a PRIMARY PATH (the one classroom or practice to focus on first) and a SUPPORTING RESOURCE (a complementary tool that helps the first one stick). That's the whole output. Two things. Not seventeen." },
      { type: "quiz-cta" },
      { type: "callout", style: "white", headline: "Every path lives right here, love",
        body: "Whatever your result, everything it points you to is already inside the Temple Classroom. Nothing extra to buy, nothing to unlock. And the quiz remembers your result on the device you took it on, so you can come back to it anytime." },
      { type: "accordion", headline: "Trust your knowing over the result", icon: "🌙",
        body: "If your result lands and your body says 'no, that's not it,' trust your body. The quiz is a second opinion. Your inner wisdom is the authority here, not me and not a quiz. If it surprises you, sit with it for 24 hours and check in again." },
    ],
    actions: [
      "Take the Sacred Path Diagnostic (tap the button in Key Concepts).",
      "Tap Copy My Result when your path appears.",
      "Share it in a post in 🔮 The Oracle Circle (Community tab), with one sentence about what it confirmed or surprised you. Your sisters will cheer you on. 🌹",

    ],
  },

  // ============== DAY 3 ==============
  {
    id: 2, title: "Your Path, Decoded", accent: "Decoded", dur: "8 min", emoji: "🗝️",
    overview: {
      desc: "Your quiz pointed you somewhere. Now let's make sure it lands in your body. One question decides your doorway: do you want a weekly rhythm that keeps you regulated and clearing as life happens, or a guided journey with a clear start and finish that rewires one specific pattern? Both are sacred. They just open different doors.",
      hero: "When you name the distractions ahead of time, they lose their pull. Awareness is where every shift begins.",
      showInfiniteVsFinite: true,
    },
    concepts: [
      { type: "path-picker" },
      { type: "accordion", headline: "Weekly rhythm vs guided journey", icon: "♾️",
        body: "The EFT TAP ALONGS are a rhythm. Every week I pull cards for the collective and turn the message into a four-round tap-along, so you have steady support while life keeps shifting around you. The MANIFEST KIT is a journey: four weeks, a clear start and finish, focused on rewiring lack mentality with EFT. Neither is better. Pick the one that matches what your heart is asking for this season." },
      { type: "pullquote",
        text: "Hold the vision. Invest your faith, your time, and your energy into what truly matters to you." },
      { type: "accordion", headline: "Commit to ONE doorway", icon: "🎯",
        body: "Pick the path that matches this season. Open that classroom. Do the first lesson fully before you touch anything else. Stacking every practice at once is how we scatter our energy and end up feeling nothing. Your path can evolve, that's the whole point of being on a spiral, but you can only embody one thing at a time." },
      { type: "callout", style: "gradient", headline: "Redirection is protection",
        body: "If you start one path and it stops feeling aligned, that's information, not failure. Hindsight is 20/20. Often it's only later that you see the pivot was bringing you back to your highest path." },
    ],
    actions: [
      "Commit to ONE path for the next 7 days. Write it somewhere you'll see it daily (phone lock screen, a sticky note on your mirror, your altar).",
      "Open that classroom inside the Temple and complete the first lesson fully before opening anything else.",
      "Block two 30-minute sacred-time sessions in your calendar this week. Phone in another room. Crystal in hand if you have one.",
      "Run the prompt below and share your affirmation in the community so we can hold each other to it.",
    ],
    prompt: "I've just committed to one path inside The Crystalline Rose Temple for the next 7 days:\n\nMy committed path: [EFT TAP ALONGS / MANIFEST KIT / ANGEL CODEX / THE LIVING PILLAR]\nWhat I'm calling in this season: [YOUR DESIRE]\nMy body check-in today: [NUMBER 0 TO 10 + WHERE YOU FEEL IT]\nThe pattern I'm most ready to release: [OVERGIVING / DIMMING MY LIGHT / PEOPLE-PLEASING / NOT-ENOUGH / OTHER]\n\nBased on this, help me name the top 3 distractions most likely to pull my energy away from this path this week (a new modality, someone else's needs, a comparison spiral, a 'maybe I'm not ready yet' thought). Then write me one short, grounding affirmation phrased as a question, the way EFT reframes work (for example: 'What if I'm already worthy of receiving this?'). Gentle and true, not toxic-positive.",
  },

  // ============== DAY 4 ==============

  {
    id: 3, title: "EFT Tapping 101", accent: "Tapping 101", dur: "8 min", emoji: "🙌", hasVideo: true,
    overview: {
      desc: "Tapping is the heartbeat of this Temple. Before you dive into any classroom, you want the basics in your body: where the points are, how a tap-along flows, and how to notice what shifted. EFT (emotional freedom technique) combines tapping on meridian points, the same points used in acupressure, with spoken statements that help calm the nervous system and loosen the beliefs and programs we picked up along the way. As long as you have hands, you can do it.",
      hero: "Your cells are listening to every word you say about yourself. Tapping lets you choose those words on purpose.",
      showFocusPoints: true,
      showGrowthTrajectory: true,
    },
    concepts: [
      { type: "callout", style: "white", headline: "You're not behind. You're mid-chapter.",
        body: "There's no wrong way to tap. Left hand or right, tapping or pressing (press if you have a headache), it all works. Burping, yawning, sneezing, watery eyes, an itchy nose? Those are signs of energy moving. Let it move. Keep breathing, even when I forget to remind you." },
      { type: "pullquote",
        text: "The mind builds its forecast from your past. Tapping gives your body a new script to work from." },
      { type: "accordion", headline: "The four rounds of every tap-along", icon: "🔄",
        body: "SETUP (karate chop point): 'Even though...' statements that honor exactly where you are. ROUND 1, SHADOW AWARENESS: naming what you might be carrying, with no judgment. ROUND 2, REFRAME: opening to a new possibility. ROUND 3, AFFIRMATIONS AS QUESTIONS: 'What if I'm already worthy?' A question lets the busy mind solve for yes instead of arguing with you. ROUND 4, EMBODIMENT: empowering statements anchored into the body. Then we seal it on the third eye: It is done. So be it. And so it is." },
      { type: "accordion", headline: "Focus on these three. Skip the rest for now.", icon: "🎯",
        body: "1) BODY CHECK-IN: notice where you feel tension, give it a number from 0 to 10, no story. 2) THE POINTS: karate chop, eyebrow, side of the eye, under the eye, under the nose, chin, collarbone, under the arm (about 4 inches below the armpit), top of the head. 3) THE PORTAL: open it counterclockwise before you begin, close it clockwise when you finish, and let every exhale release what isn't yours. SKIP FOR NOW: meridian theory, the research, advanced recoding, ancestral work. Those come later, once the basics live in your body." },
      { type: "pullquote",
        text: "Before-and-after numbers don't lie. Feel it first. Believe it second." },
      { type: "accordion", headline: "Spiritual hygiene is a daily practice", icon: "🕊️",
        body: "Calling your power and energy back to you, washed in divine light, is something to do every single day, especially if you're the one who pours into everyone else. Dissolve and resolve any cords to relationships or situations that aren't serving your highest good. I keep selenite over every window and door in my home like an energetic car wash. You don't need to go that far, but you do need a rhythm." },
      { type: "accordion", headline: "The beliefs you're clearing were never yours", icon: "🧬",
        body: "Most of our fears and limiting beliefs were formed between the ages of 0 and 7, soaked up from the people we saw as authority figures. They were doing their best with what they were given. But 'I'm not enough,' 'I have to overgive to be accepted,' and 'I should dim to fit in' aren't truths. They're inherited programs. Tapping helps you notice them, thank them for getting you here, and choose again." },
    ],
    actions: [
      "Before you start, do a body check-in: find the tightest spot in your body and write down its number from 0 to 10.",
      "Open the latest tap-along in the EFT Tap Alongs classroom and do it in full, start to finish, portal and all.",
      "Do your body check-in again and write down the new number. Notice your shoulders and your eyes.",
      "Practice the nine tapping points once on your own, without a video, so they start living in your hands.",
      "Tonight, call your power and energy back to you, washed in divine light. Out loud or silently, both count.",
      "Share your before-and-after number in 💫 Frequency Wins & Celebration. This is my favorite thing to read.",
      "(Optional but lovely) Subscribe to my YouTube for the weekly energy reports. The link is in the About page sidebar.",

    ],
    prompt: "My body check-in before tapping was [NUMBER 0 TO 10] in my [BODY AREA]. After the tap-along it was [NEW NUMBER]. The statement that hit hardest was [THE LINE THAT MOVED YOU].\n\nHelp me write a short post for The Crystalline Rose Temple community (category: 💫 Frequency Wins & Celebration). The headline should be: My First Shift 🌹\n\nThe post should share:\n1. My before and after number and where I felt it\n2. The line or moment that moved something for me\n3. A question at the end inviting other sisters to share their numbers\n\nVoice: warm, honest, a little vulnerable, not preachy. No hashtags. Under 120 words. Make it sound like me talking to my soul fam, not a polished testimonial.",
  },

  // ============== DAY 5 ==============
  {
    id: 4, title: "Your Temple Tour", accent: "Temple Tour", dur: "7 min", emoji: "💎",
    overview: {
      desc: "Even if your path isn't resource-heavy, you want to know what's inside the Temple so you can reach for the right tool when life gets loud. The Angel Codex, the EFT Tap Alongs, the Manifest Kit, The Living Pillar, Sovereign Space, and the Replay Vault. You don't need all of it this week. You just need to know where it lives.",
      hero: "What you seek, you ultimately find within. Every tool in here is a doorway back to your own knowing.",
      showSameToolTwoPositions: true,
      showResourceGrid: true,
    },
    concepts: [
      { type: "accordion", headline: "Angel Codex: Keys & Codes", icon: "🪽",
        body: "Twenty-one archangels, complete transmissions, your on-demand angelic oracle. Open it when you need a message, when you're at a crossroads, or when you simply want to feel accompanied. Sit with what comes through, then tap on whatever it stirs up. That's where the message moves from your head into your body." },
      { type: "pullquote",
        text: "Ask for your message to be crystal clear. Then listen deeply." },
      { type: "accordion", headline: "The EFT Tap Alongs", icon: "🔮",
        body: "Every week I tap into the collective energy, pull oracle cards, a crystal, and an angel number, and turn the message into a four-round EFT tap-along. At the end I reveal the cards and share reflection questions to journal on. If you only do one thing in the Temple each week, make it this." },
      { type: "accordion", headline: "The one-practice rule", icon: "✨",
        body: "One practice, done consistently, will shift more than ten practices sampled once. Pick the tool that matches what you're navigating right now. Use it for a week. Notice your numbers. Then add the next." },
      { type: "accordion", headline: "More treasures in the Classroom", icon: "🌈",
        body: "THE LIVING PILLAR: a 14-chakra self-care check-in, from the Earth Star below your feet to the Stellar Gateway above your head. Tap the chakra that's calling you whenever you feel tired, drained or off-center. SOVEREIGN SPACE PROTECTION & ABUNDANCE ALCHEMY: seal your energy, protect your home, and work the Transmute Gossip into Gold ritual. THE MANIFEST KIT: a 4-week EFT journey to recode abundance blocks. THE REPLAY VAULT: every Tea & Cards and circle, saved for you. And the Temple keeps growing. Tell me what you'd love next in 🌹 Rose Requests & Course Ideas." },
    ],
    actions: [
      "Open the Angel Codex and receive one message from one archangel. Just one.",
      "Open the most recent tap-along in EFT Tap Alongs and bookmark it for your quick-reset days.",
      "Decide on your two rhythms: your 6-minute quick tap for busy days and your full tap-along for when you have space.",
      "Use the prompt below to turn your archangel message into a personal tapping script.",
      "Share which archangel came through for you in 🔮 The Oracle Circle. Your message might be exactly what another sister needs.",
    ],

    prompt: "I just received a message from [ARCHANGEL NAME] in the Angel Codex. The part that stood out was [THE MESSAGE OR LINE THAT HIT]. Right now in my life I'm navigating [WHAT'S GOING ON].\n\nHelp me turn this into a short personal EFT tapping script I can do in about 5 minutes:\n1. Two 'Even though...' setup statements for the karate chop point\n2. One round of gentle shadow-awareness statements (eyebrow through top of head)\n3. One round of 'What if...' reframe questions\n4. One round of embodiment statements\nEnd with: It is done. So be it. And so it is.\n\nKeep the language soft, body-based, and honoring. Nothing preachy.",
  },

  // ============== DAY 6 ==============
  {
    id: 5, title: "Your First Shift", accent: "First Shift", dur: "6 min", emoji: "✨",
    overview: {
      desc: "Days 1 through 5 were orientation. Today is embodiment. You don't need to watch every video in the Temple. You need ONE practice you actually do and one shift you actually feel. Choose your practice, commit for 7 days, track your numbers, and share what moves.",
      hero: "Sometimes the most powerful thing you can do is stop waiting until you feel ready, and let yourself be seen anyway.",
      showHalfStartedVsShipped: true,
      showVipReadiness: true,
    },
    concepts: [
      { type: "pullquote",
        text: "Knowledge lives in the mind. Change lives in the body. We tap until it lands." },
      { type: "accordion", headline: "Your first week is ONE practice", icon: "🌱",
        body: "Pick one practice: a daily tap-along from EFT Tap Alongs, one week of the Manifest Kit, or a daily Angel Codex message followed by a quick tap. Do it for 7 days. Write your before-and-after number every time. It doesn't have to be perfect or long. It has to be yours, and it has to be consistent." },
      { type: "callout", style: "white", headline: "The spiral will come back around",
        body: "You may notice an old pattern show up again right after you thought you'd cleared it. That's not you failing. That's the spiral bringing it back so you can meet it at a higher level. Tap on it again. Every loop gets lighter." },
      { type: "accordion", headline: "Sharing your shift IS the practice", icon: "💫",
        body: "Posting in the community isn't optional social stuff. Being witnessed is part of the healing. When you share your numbers, your messages, and your wins, you give other sisters permission to receive too. Tag @Sylvia TeGantvoort if you want to be sure I see it. I read every one." },
      { type: "callout", style: "gradient", headline: "Visibility is how your soul family finds you",
        body: "The only way like-minded souls can find you is if you're visible enough to be found. Leave real comments on at least 3 other posts today. Giving and receiving, remember? It works the same way in here." },
      { type: "accordion", headline: "When you want to go deeper", icon: "🚪",
        body: "Come sit with us at Tea & Cards every Friday at 10am Pacific (noon Central, 1pm Eastern, 6pm UK). And when you're ready to be held one-on-one, the 1:1 Sacred Clarity Session lives in the Classroom. No pressure. The door is open whenever your heart says yes." },
    ],
    actions: [
      "Choose your ONE practice for the next 7 days.",
      "Post your commitment in 💫 Frequency Wins & Celebration. Tag @Sylvia TeGantvoort so I can cheer you on.",
      "Do your practice daily and log your before-and-after number each time (phone notes work beautifully).",
      "Comment on at least 3 other sisters' posts today. Real comments, not just 'love this!'",

      "On Day 7, come back and share what shifted, big or small.",
      "If you're the one who holds space for everyone and you're ready to be held yourself, look at the Sacred Clarity Session below.",
    ],
  },

  // ============== DAY 7 ==============
  {
    id: 6, title: "Make It Free For Life", accent: "Free For Life", dur: "3 min", emoji: "💚",
    overview: {
      desc: `Okay love, fun one. You can make ${CONFIG.COMMUNITY_NAME} free for life (and even receive on top of it) just by sharing your link with the people you'd already tell about it. Every member earns 40% of what each friend they invite pays, every month they stay. Skool handles the whole thing. Just copy, paste, share. 💸`,
      hero: `Three friends who join at ${CONFIG.PRICE_MONTH} and your membership is covered. Founders, just one. Those who give also receive. 🌹`,
      showReferralMath: true,
    },
    concepts: [
      { type: "invite-walkthrough" },
      { type: "accordion", headline: "How the 40% actually works 💰", icon: "💰",
        body: `You receive 40% of whatever your friend pays, for as long as she's a member. A friend at ${CONFIG.PRICE_MONTH} brings you $13.20 every month. A friend at ${CONFIG.PRICE_YEAR} brings you $133.20 every year. Skool tracks it all and pays it out, usually about 14 days after their payment. Two little things: your own membership needs to be active to earn, and your friend should join right on the device where she opened your link, so Skool knows it was you. ✨` },
      { type: "pullquote",
        text: "This is receiving in action. You're being paid for something you'd already do: sharing the space that helped you rise." },
      { type: "accordion", headline: "Who to share it with 💜", icon: "💜",
        body: "The friend who holds space for everyone and has no one holding space for her. The sister in your DMs asking what's been helping you lately. Women in your healing circles, Reiki shares, and spiritual groups. Anyone who's DONE dimming her light. You don't need to sell it. Just be honest about what's shifting for you." },
      { type: "accordion", headline: "Don't overthink it, use the templates 📝", icon: "📝",
        body: "Two copy-paste templates are in the Prompt tab. One for social (Instagram, Facebook, Threads), one for sharing inside your own community or group chat. Fill in the bracketed parts with your real experience and share it." },
    ],
    actions: [
      "Grab your invite link from the community page (walkthrough above in Key Concepts), or from your Skool Settings under Affiliates.",
      "Save it somewhere you'll actually find it again: phone notes, a pinned message to yourself, your journal.",
      "Pick ONE place where your people actually hang out.",
      "Open the Prompt tab, pick the template that fits, and fill in the 2 brackets.",
      "Share it. Even if your audience is 20 people. Every person who's ever earned from this started with one post. 🚀",
      "Come post in 💫 Frequency Wins & Celebration when someone joins through your link so we can celebrate you.",
    ],

    prompt: `Two copy-paste templates below. Pick one, fill in the 2 bracketed spots with YOUR real experience, and share it. That's it. ✨\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n💫 TEMPLATE 1: SOCIAL POST\n(Instagram caption, Facebook, Threads)\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nI've been inside a community called 🌹 ${CONFIG.COMMUNITY_NAME} 🌹 and I have to tell you about it.\n\nIt's held by ${CONFIG.FOUNDER_NAME}, a Kundalini Reiki Master Teacher and EFT practitioner, and it's a space for women who are DONE dimming their light and ready to clear the programming that was never theirs.\n\nWhat's inside:\n\n🔮 Weekly Energy Reports with oracle-guided EFT tap-alongs\n💰 The Manifest Kit, a 4-week journey to rewire lack with tapping\n🪽 The Angel Codex, all 21 archangels on demand\n🫖 Tea & Cards, a weekly live circle with Sylvia\n🌈 The Living Pillar, a 14-chakra self-care check-in\n🌹 A soul family that actually shows up for each other\n\n[WRITE ONE SENTENCE ABOUT A SHIFT YOU'VE FELT IN THERE] ✨\n\nIf you've been looking for your people 👉 [PASTE YOUR AFFILIATE LINK]\n\n(Full transparency: I earn a commission if you join through my link. I'm sharing because it's genuinely helping me.) 💜\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n🏠 TEMPLATE 2: COMMUNITY OR GROUP CHAT POST\n(Your own Skool, Facebook group, or group chat)\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n\nSharing something for anyone here who's tired of holding space for everyone but herself 🌹\n\nI've been inside ${CONFIG.COMMUNITY_NAME} with ${CONFIG.FOUNDER_NAME} and it's been such a gift. [WRITE ONE SENTENCE ABOUT WHAT'S SHIFTED FOR YOU] 💫\n\nWhat makes it different:\n\n🙌 Weekly EFT tap-alongs built from oracle pulls for the collective\n💰 A guided Manifest Kit for rewiring lack and scarcity\n🪽 An Angel Codex you can pull from anytime\n🫖 A weekly live Tea & Cards circle, every replay saved\n💜 Women who actually get it\n\nIf that's calling you 👉 [PASTE YOUR AFFILIATE LINK]\n\n(Affiliate disclosure: yes, I earn a commission. Yes, I only share what I genuinely use.) ✨\n\n━━━━━━━━━━━━━━━━━━━━━━━━━━\n\n💡 HOW TO USE:\n1. Pick the template that fits where you're sharing\n2. Fill in the 2 brackets (your real experience + your affiliate link)\n3. Post it\n\nThat's the whole thing. With infinite love and gratitude. 🌹`,
  },
];

// ====================== TIER COMPARISON DATA ======================
const tiers = [];

// ====================== PATH PICKER DATA ======================
const pathOptions = [
  {
    id: "path_a",
    question: "Steady weekly support to stay regulated as life shifts",
    path: CONFIG.CLASSROOM_WEEKLY,
    tier: "the Classroom",
    whyPoints: [
      "A new tap-along every week, built from Sylvia's oracle pull for the collective",
      "A rhythm, not a to-do list. Take what resonates, leave the rest",
      "Short enough for busy weeks, deep enough to actually shift your numbers",
    ],
    cta: `Open ${CONFIG.CLASSROOM_WEEKLY} →`,
    url: "https://www.skool.com/the-crystalline-rose-temple-8195/classroom/08c753a3",

  },
  {
    id: "path_b",
    question: "Rewire lack, scarcity, and not-enough with a guided journey",
    path: CONFIG.CLASSROOM_MANIFEST,
    tier: "the Classroom",
    whyPoints: [
      "A 4-week journey with a clear start and finish",
      "Uses EFT to loosen the money and worthiness programs you inherited",
      "Pairs beautifully with the Weekly Energy Reports as your supporting practice",
    ],
    cta: `Open ${CONFIG.CLASSROOM_MANIFEST} →`,
    url: "https://www.skool.com/the-crystalline-rose-temple-8195/classroom/7d15c7f1",
  },
  {
    id: "path_c",
    question: "Feel accompanied: your angels, the oracle, and live circle",
    path: `${CONFIG.CLASSROOM_CODEX} + ${CONFIG.CLASSROOM_LIVE}`,
    tier: "the Classroom",
    whyPoints: [
      "All 21 archangels with their crystals, herbs, oils and chakras, ready whenever you need a message",
      "Tea & Cards every Friday at 10am Pacific: tea, cards, and a circle who actually gets it",
      "Every replay saved in the Replay Vault, so you never miss the magic",
    ],
    cta: `Open the ${CONFIG.CLASSROOM_CODEX} →`,
    url: "https://www.skool.com/the-crystalline-rose-temple-8195/classroom/ebd2fd52",
  },
];

// ====================== VALUES TRIAD ======================
const values = [
  {
    icon: CONFIG.VALUE_1_ICON,
    over: CONFIG.VALUE_1_OVER,

    under: CONFIG.VALUE_1_UNDER,
    body: CONFIG.VALUE_1_BODY,
    accent: "pink",
  },
  {
    icon: CONFIG.VALUE_2_ICON,
    over: CONFIG.VALUE_2_OVER,
    under: CONFIG.VALUE_2_UNDER,
    body: CONFIG.VALUE_2_BODY,
    accent: "mint",
  },
  {
    icon: CONFIG.VALUE_3_ICON,
    over: CONFIG.VALUE_3_OVER,
    under: CONFIG.VALUE_3_UNDER,
    body: CONFIG.VALUE_3_BODY,
    accent: "cyan",
  },
];

// ====================== COMMUNITY CATEGORY MAP ======================
const categories = [
  { emoji: CONFIG.CATEGORY_1_EMOJI, name: CONFIG.CATEGORY_1_NAME, desc: CONFIG.CATEGORY_1_DESC, color: "pink" },
  { emoji: CONFIG.CATEGORY_2_EMOJI, name: CONFIG.CATEGORY_2_NAME, desc: CONFIG.CATEGORY_2_DESC, color: "lime" },
  { emoji: CONFIG.CATEGORY_3_EMOJI, name: CONFIG.CATEGORY_3_NAME, desc: CONFIG.CATEGORY_3_DESC, color: "cyan" },
  { emoji: CONFIG.CATEGORY_4_EMOJI, name: CONFIG.CATEGORY_4_NAME, desc: CONFIG.CATEGORY_4_DESC, color: "purple" },
  { emoji: CONFIG.CATEGORY_5_EMOJI, name: CONFIG.CATEGORY_5_NAME, desc: CONFIG.CATEGORY_5_DESC, color: "mint" },
  { emoji: CONFIG.CATEGORY_6_EMOJI, name: CONFIG.CATEGORY_6_NAME, desc: CONFIG.CATEGORY_6_DESC, color: "pink" },
];

// ======================================================================
// MAIN COMPONENT
// ======================================================================


function StartHereCourse() {
  const STORE = "crt-start-here-v2";
  const saved = (() => { try { return JSON.parse(localStorage.getItem(STORE) || "{}"); } catch (e) { return {}; } })();
  const urlDay = (() => { try { const d = parseInt(new URLSearchParams(window.location.search).get("day"), 10); return d >= 1 && d <= lessons.length ? d - 1 : null; } catch (e) { return null; } })();
  const [active, setActive] = useState(urlDay !== null ? urlDay : (typeof saved.active === "number" ? saved.active : 0));
  const [done, setDone] = useState(saved.done || {});
  useEffect(() => {
    try { localStorage.setItem(STORE, JSON.stringify({ active, done })); } catch (e) {}
  }, [active, done]);
  const [activeTab, setActiveTab] = useState("overview");
  const [expanded, setExpanded] = useState({});
  const [pickedPath, setPickedPath] = useState(null);
  const [copied, setCopied] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [reveal, setReveal] = useState(0);

  useEffect(() => {
    setActiveTab("overview");
    setExpanded({});
    setPickedPath(null);
    setReveal((n) => n + 1);
  }, [active]);

  useEffect(() => {
    setReveal((n) => n + 1);
  }, [activeTab]);

  const lesson = lessons[active];
  const doneCount = Object.values(done).filter(Boolean).length;
  const progress = Math.round((doneCount / lessons.length) * 100);

  const toggleDone = (i) => {
    const wasDone = done[i];
    setDone((p) => ({ ...p, [i]: !p[i] }));
    if (!wasDone) {
      setCelebrating(true);

      setTimeout(() => setCelebrating(false), 1800);
    }
  };

  const toggleAccordion = (key) => {
    setExpanded((p) => ({ ...p, [key]: !p[key] }));
  };

  const copyText = (text) => {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {}
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: "✦" },
    { id: "concepts", label: "Key Concepts", icon: "💎" },
    { id: "actions", label: "Do This", icon: "🌟" },
    ...(lesson.prompt ? [{ id: "prompt", label: "Prompt", icon: "✨" }] : []),
  ];

  return (
    <div className="app">

      <style>{styles}</style>

      {/* Glitter starfield */}
      <div className="stars-bg">
        {[...Array(55)].map((_, i) => {
          const variants = ["", "lg", "pink", "cyan", "mint"];
          const v = variants[i % variants.length];
          return (
            <div
              key={i}
              className={`s-star ${v}`}
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                animationDelay: `${(i * 0.17) % 4}s`,
                animationDuration: `${3 + (i % 4)}s`,
              }}
            />
          );
        })}
      </div>

      {celebrating && (
        <div className="celebration">
          {[...Array(24)].map((_, i) => (
            <div
              key={i}
              className="celeb-spark"
              style={{
                left: `${45 + Math.random() * 10}%`,
                top: `${40 + Math.random() * 10}%`,
                animationDelay: `${i * 30}ms`,

                transform: `rotate(${i * 15}deg) translateY(-${80 + Math.random() * 80}px)`,
              }}
            />
          ))}
        </div>
      )}

      {/* Top Bar */}
      <div className="topbar">
        <div className="topbar-left">
          <button className="mobile-toggle" onClick={() => setMobileNav(!mobileNav)}>☰</button>
          <div className="topbar-icon">✦</div>
          <div className="topbar-title">{CONFIG.COMMUNITY_NAME} · <em>Start Here</em></div>
        </div>
        <div className="topbar-nav">
          <a className="topbar-link active" href="https://www.skool.com/the-crystalline-rose-temple-8195/classroom" target="_blank" rel="noopener noreferrer" style={{textDecoration:"none",cursor:"pointer"}}>Classroom ↗</a>
        </div>
      </div>

      <div className="layout">
        <div className={`sidebar-overlay ${mobileNav ? "show" : ""}`} onClick={() => setMobileNav(false)} />

        {/* Sidebar */}
        <div className={`sidebar ${mobileNav ? "open" : ""}`}>
          <div className="side-header">
            <div className="side-eyebrow">✦ Start Here</div>
            <div className="side-title">{CONFIG.COMMUNITY_NAME} · Start Here</div>
            <div className="side-prog-row">
              <div className="side-prog-bg">
                <div className={`side-prog-fill ${celebrating ? "shimmer" : ""}`} style={{ width: `${progress}%` }} />
              </div>
              <div className="side-prog-pct">{progress}%</div>

            </div>
          </div>
          <div className="side-list">
            {lessons.map((l, i) => (
              <div
                key={i}
                className={`side-item ${active === i ? "active" : ""}`}
                onClick={() => { setActive(i); setMobileNav(false); }}
              >
                <div className={`side-check ${done[i] ? "done" : "pending"}`}>
                  {done[i] && (
                    <svg width="11" height="11" viewBox="0 0 14 14" fill="none">
                      <path d="M2.5 7.5L5.5 10.5L11.5 3.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <div className="side-item-emoji">{l.emoji}</div>
                <div className="side-item-title">{l.title}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Main */}
        <div className="main" key={`${active}-${reveal}`}>
          <div className="main-inner">
            <div className="lesson-meta-row reveal" style={{ animationDelay: "40ms" }}>
              <div className="lesson-num-badge">
                Day {lesson.id + 1} of {lessons.length} · {lesson.dur}
              </div>
              <div className={`lesson-mode-chip ${lesson.hasVideo ? "has-video" : "quick-day"}`}>
                {lesson.hasVideo ? "🎬 Video lesson" : "⚡ Quick day · take action"}

              </div>
            </div>
            <div className="lesson-top reveal" style={{ animationDelay: "120ms" }}>
              <div className="lesson-title">
                <span className="lesson-emoji">{lesson.emoji}</span>{" "}
                {lesson.accent && lesson.title.includes(lesson.accent) ? (
                  <>
                    {lesson.title.split(lesson.accent)[0]}
                    <span className="accent-gradient">{lesson.accent}</span>
                    {lesson.title.split(lesson.accent)[1]}
                  </>
                ) : (
                  lesson.title
                )}
              </div>
              <div className="lesson-top-actions">
                <button
                  className={`lesson-done-top ${done[active] ? "complete" : "pending"}`}
                  onClick={() => toggleDone(active)}
                >
                  {done[active] ? "✦ Completed" : "○ Mark Complete"}
                </button>
              </div>
            </div>

            <div className="tabs reveal" style={{ animationDelay: "200ms" }}>
              {tabs.map((t) => (
                <button
                  key={t.id}
                  className={`tab ${activeTab === t.id ? "active" : ""}`}
                  onClick={() => setActiveTab(t.id)}
                >

                  <span className="tab-icon">{t.icon}</span>
                  <span className="tab-label">{t.label}</span>
                </button>
              ))}
            </div>

            <div className="tab-content" key={activeTab}>
              {activeTab === "overview" && (
                <div className="pane">
                  <div className="lesson-desc reveal" style={{ animationDelay: "80ms" }}>
                    {lesson.overview.desc}
                  </div>
                  {lesson.overview.hero && (
                    <div className="hero-callout reveal" style={{ animationDelay: "200ms" }}>
                      <div className="hero-mark">"</div>
                      <div className="hero-text">{lesson.overview.hero}</div>
                    </div>
                  )}
                  {lesson.overview.showAboutFounder && <AboutFounder />}
                  {lesson.overview.showMissionCard && <MissionCard />}
                  {lesson.overview.showCommonEnemy && <CommonEnemyCard />}
                  {lesson.overview.showValuesTriad && <ValuesTriad />}
                  {lesson.overview.showCategoryMap && <CategoryMap />}
                  {lesson.overview.showFireStreak && <FireStreakCard />}
                  {lesson.overview.showPathConvergence && <PathConvergence />}
                  {lesson.overview.showPrimarySupporting && <PrimarySupporting />}
                  {lesson.overview.showInfiniteVsFinite && <InfiniteVsFinite />}
                  {lesson.overview.showSameToolTwoPositions && <SameToolTwoPositions />}
                  {lesson.overview.showResourceGrid && <ResourceGrid />}
                  {lesson.overview.showFocusPoints && <FocusPoints />}
                  {lesson.overview.showGrowthTrajectory && <GrowthTrajectory />}
                  {lesson.overview.showHalfStartedVsShipped && <HalfStartedVsShipped />}

                  {lesson.overview.showReferralMath && <ReferralMathHero />}
                  
                  {lesson.overview.showVipReadiness && <VipReadiness />}
                </div>
              )}

              {activeTab === "concepts" && (
                <div className="pane">
                  {lesson.concepts.map((c, i) => (
                    <div
                      key={i}
                      className="concept-wrap reveal"
                      style={{ animationDelay: `${80 + i * 70}ms` }}
                    >
                      {c.type === "accordion" && (
                        <Accordion
                          item={c}
                          isOpen={!!expanded[`${active}-${i}`]}
                          onToggle={() => toggleAccordion(`${active}-${i}`)}
                        />
                      )}
                      {c.type === "pullquote" && <PullQuote text={c.text} />}
                      {c.type === "callout" && <Callout item={c} />}
                      {c.type === "path-picker" && (
                        <PathPicker picked={pickedPath} setPicked={setPickedPath} />
                      )}
                      {c.type === "invite-walkthrough" && <InviteWalkthrough />}
                      {c.type === "quiz-cta" && (
                        <div className="callout callout-gradient" style={{textAlign:"center"}}>
                          <div className="callout-headline">🌀 Your Sacred Path Diagnostic</div>
                          <div className="callout-body" style={{marginBottom:"14px"}}>Five questions, about 3 minutes, one clear doorway.</div>
                          <a href="../quiz/" target="_blank" rel="noopener noreferrer" className="bottom-done-btn pending" style={{textDecoration:"none"}}>Take the quiz →</a>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}


              {activeTab === "actions" && (
                <div className="pane actions-pane">
                  <div className="actions-lead reveal" style={{ animationDelay: "60ms" }}>
                    <div className="actions-lead-badge">Do this today</div>
                    <div className="actions-lead-text">
                      These are the small moves that compound. Don't skip. This is where momentum starts.
                    </div>
                  </div>
                  {lesson.actions.map((a, i) => (
                    <div
                      key={i}
                      className="action-card reveal"
                      style={{ animationDelay: `${120 + i * 90}ms` }}
                    >
                      <div className="action-num">{String(i + 1).padStart(2, "0")}</div>
                      <div className="action-text">{a}</div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "prompt" && lesson.prompt && (
                <div className="pane">
                  <div className="prompt-intro reveal" style={{ animationDelay: "60ms" }}>
                    {lesson.promptIntro || "Paste this into Claude and fill in the brackets. You'll get your custom output in under a minute."}
                  </div>
                  <div className="prompt-box reveal" style={{ animationDelay: "160ms" }}>
                    <div className="prompt-hdr">
                      <span className="prompt-badge">{lesson.promptBadge || "Copy-paste into Claude →"}</span>
                      <button className="prompt-copy-btn" onClick={() => copyText(lesson.prompt)}>
                        {copied ? "✦ Copied!" : "📋 Copy Prompt"}
                      </button>

                    </div>
                    <div className="prompt-text">{lesson.prompt}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="lesson-bottom reveal" style={{ animationDelay: "600ms" }}>
              <button
                className={`bottom-done-btn ${done[active] ? "complete" : "pending"}`}
                onClick={() => toggleDone(active)}
              >
                {done[active] ? "✦ Lesson Complete" : "✎ Mark Lesson Complete"}
              </button>
              {active < lessons.length - 1 && (
                <button className="bottom-next" onClick={() => setActive(active + 1)}>
                  Next: {lessons[active + 1].title} →
                </button>
              )}
            </div>

            <div className="lesson-footer">
              <div className="lf-brand">✦ {CONFIG.COMMUNITY_NAME} ✦</div>
              <div className="lf-links">
                <a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Disclaimer</a> · <a href="#">Contact</a>
              </div>
              <div className="lf-credit">{CONFIG.COMMUNITY_NAME} · Start Here · {CONFIG.COMMUNITY_TAGLINE}</div>
            </div>
          </div>
        </div>
      </div>
    </div>

  );
}

// ======================================================================
// SHARED TEXT-BASED COMPONENTS (unchanged from v8)
// ======================================================================

function Accordion({ item, isOpen, onToggle }) {
  return (
    <div className={`accordion ${isOpen ? "open" : ""}`}>
      <button className="accordion-btn" onClick={onToggle}>
        <div className="accordion-left">
          {item.icon && <span className="accordion-icon">{item.icon}</span>}
          <span className="accordion-headline">{item.headline}</span>
        </div>
        <div className="accordion-chev">{isOpen ? "−" : "+"}</div>
      </button>
      <div className="accordion-panel" style={{ maxHeight: isOpen ? "400px" : "0" }}>
        <div className="accordion-body">{item.body}</div>
      </div>
    </div>
  );
}

function PullQuote({ text }) {
  return (
    <div className="pullquote">
      <div className="pullquote-mark">❝</div>
      <div className="pullquote-text">{text}</div>
    </div>
  );
}


function Callout({ item }) {
  return (
    <div className={`callout callout-${item.style}`}>
      <div className="callout-headline">{item.headline}</div>
      <div className="callout-body">{item.body}</div>
    </div>
  );
}

// ======================================================================
// DAY 1 — ABOUT FOUNDER (who I am card)
// ======================================================================

function AboutFounder() {
  return (
    <div className="aa-wrap reveal" style={{ animationDelay: "280ms" }}>
      <div className="aa-card">
        <div className="aa-avatar">
          <div className="aa-avatar-inner">
            <div className="aa-initials">{CONFIG.FOUNDER_INITIALS}</div>
          </div>
          <div className="aa-sparkle" aria-hidden="true">✦</div>
        </div>
        <div className="aa-body">
          <div className="aa-eyebrow">✦ Who I am</div>
          <div className="aa-bio">
            Hey love, I'm <strong>Sylvia</strong>. I'm a Kundalini Reiki Master Teacher, EFT practitioner, and quantum alchemist. I found EFT when I was bedridden, working to heal a body that was carrying far more than the physical. I felt it shift me long before I believed in it, and that's the only reason I teach anything: I have to feel it myself first. Every week I pull oracle cards for the collective and turn the message into a tap-along, and this Temple is where that work goes deeper. I'm a lifelong lemons-into-lemonade alchemist, usually filming with my little black cat Mischief as my audience. Not your guru. Just a sister who has walked it, and is still walking it right beside you.
          </div>
          <div className="aa-sig">— {CONFIG.FOUNDER_NAME} · Founder</div>
        </div>
      </div>

    </div>
  );
}

// ======================================================================
// DAY 1 — MISSION CARD (generic version)
// Shows the shared mission of your community. The flame + crown visual is preserved
// as an aspirational transformation metaphor — customize the copy to match your mission.
// ======================================================================

function MissionCard() {
  return (
    <div className="mission-wrap reveal" style={{ animationDelay: "340ms" }}>
      <div className="mission-badge">✦ Our Shared Mission</div>
      <div className="mission-card">
        <div className="mission-flame-bg" aria-hidden="true">
          <svg viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="missionFlame" cx="50%" cy="75%" r="65%">
                <stop offset="0%" stopColor="#ff8ad1" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#b26bff" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#6bd5ff" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="crownGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#c78fff" />
                <stop offset="50%" stopColor="#ff8ad1" />
                <stop offset="100%" stopColor="#8effd5" />
              </linearGradient>
            </defs>
            {/* flame shape (bottom) */}
            <path
              d="M 100 220 Q 60 180 70 130 Q 78 95 100 80 Q 122 95 130 130 Q 140 180 100 220 Z"

              fill="url(#missionFlame)"
              opacity="0.7"
            />
            {/* inner flame */}
            <path
              d="M 100 200 Q 80 175 85 145 Q 92 120 100 110 Q 108 120 115 145 Q 120 175 100 200 Z"
              fill="#ff8ad1"
              opacity="0.4"
            />
            {/* crown (top, becoming) */}
            <g transform="translate(100 45)" opacity="0.95">
              <path
                d="M -28 8 L -22 -12 L -14 4 L -8 -18 L 0 0 L 8 -18 L 14 4 L 22 -12 L 28 8 Z"
                fill="url(#crownGrad)"
              />
              <circle cx="-22" cy="-12" r="2" fill="#8effd5" />
              <circle cx="0" cy="-22" r="2.5" fill="#fff" />
              <circle cx="22" cy="-12" r="2" fill="#8effd5" />
              <rect x="-28" y="8" width="56" height="3" rx="1" fill="url(#crownGrad)" />
            </g>
            {/* arrow/spark between flame and crown */}
            <path
              d="M 100 90 L 100 65"
              stroke="#f5f0ff"
              strokeWidth="1.5"
              strokeDasharray="2 3"
              opacity="0.6"
            />
          </svg>
        </div>
        <div className="mission-body">
          <div className="mission-line-1">

            We're here to help women who've spent years <span className="mission-hl">holding space for everyone else</span> come home to themselves and step fully into their light.
          </div>
          <div className="mission-line-2">
            Because every woman who clears the patterns that were never hers sends that healing through her whole lineage, backward and forward.
          </div>
          <div className="mission-divider" />
          <div className="mission-line-3">
            We're in the season where the old programming (overgive to survive, dim to fit in, wait until you're ready) is finally falling away. <span className="mission-hl-alt">Good. Let it.</span>
          </div>
          <div className="mission-punch">You are the generational curse breaker.</div>
        </div>
      </div>
    </div>
  );
}

// ======================================================================
// DAY 1 — COMMON ENEMY CARD (what we're fighting against)
// This is the cultural pattern / bad bargain / limiting belief system
// that your community rejects. Define YOUR version of "The Old Bargain."
// ======================================================================

function CommonEnemyCard() {
  const enemyForms = [
    "overgiving to survive",
    "dimming your light",
    "people-pleasing",
    "not-enough stories",
    "giving your power away",
    "waiting until you're ready",
  ];
  return (

    <div className="bargain-wrap reveal" style={{ animationDelay: "420ms" }}>
      <div className="bargain-badge">⚔️ Our Common Enemy</div>
      <div className="bargain-card">
        <div className="bargain-header">
          <div className="bargain-stamp">VOID</div>
          <div className="bargain-title">The Inherited Program</div>
        </div>
        <div className="bargain-body">
          Most of what we believe about our worth was downloaded between the ages of 0 and 7, from the people around us who were doing their best with what they were given. That you have to overgive to be accepted. That you should shrink so others feel comfortable. That receiving is selfish. That you're not enough, not deserving, not ready yet. None of it was yours to begin with.
        </div>
        <div className="bargain-forms">
          <div className="bargain-form-label">It shows up as:</div>
          <div className="bargain-form-tags">
            {enemyForms.map((form, i) => (
              <span key={i} className="b-tag">{form}</span>
            ))}
          </div>
        </div>
        <div className="bargain-break">
          <span className="bargain-break-line">We don't keep what was never ours.</span>
        </div>
      </div>
    </div>
  );
}

// ======================================================================
// NEW: DAY 1 — VALUES TRIAD (Simplicity / Freedom / Momentum)
// ======================================================================

function ValuesTriad() {
  return (

    <div className="values-wrap reveal" style={{ animationDelay: "500ms" }}>
      <div className="values-badge">✦ How we rise</div>
      <div className="values-title">Our three values</div>
      <div className="values-grid">
        {values.map((v, i) => (
          <div
            key={v.over}
            className={`value-card value-${v.accent} reveal`}
            style={{ animationDelay: `${580 + i * 120}ms` }}
          >
            <div className="value-icon">{v.icon}</div>
            <div className="value-headline">
              <span className="value-over">{v.over}</span>
              <span className="value-over-sep">over</span>
              <span className="value-under">{v.under}</span>
            </div>
            <div className="value-body">{v.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ======================================================================
// NEW: DAY 1 — COMMUNITY CATEGORY MAP
// ======================================================================

function CategoryMap() {
  return (
    <div className="catmap-wrap reveal" style={{ animationDelay: "300ms" }}>
      <div className="catmap-badge">✦ Where to post what</div>

      <div className="catmap-title">The 6 community categories</div>
      <div className="catmap-grid">
        {categories.map((c, i) => (
          <div
            key={c.name}
            className={`catmap-card catmap-${c.color} reveal`}
            style={{ animationDelay: `${380 + i * 90}ms` }}
          >
            <div className="catmap-emoji">{c.emoji}</div>
            <div className="catmap-name">{c.name}</div>
            <div className="catmap-desc">{c.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ======================================================================
// NEW: DAY 1 — FIRE STREAK VISUAL
// ======================================================================

function FireStreakCard() {
  return (
    <div className="fire-wrap reveal" style={{ animationDelay: "340ms" }}>
      <div className="fire-card">
        <div className="fire-left">
          <div className="fire-badge">🔥 The Fire Streak</div>
          <div className="fire-title">10 actions a day · 30 days · you get the 🔥</div>
          <div className="fire-body">
            Skool gives you a fire emoji next to your name when you take 10 community actions per day for 30 days straight. Every post, comment, and like you receive counts. If you're a Skool owner yourself, it's instant social proof that you're active on the platform. Easiest trust-builder out there.
          </div>

        </div>
        <div className="fire-visual">
          <div className="fire-bars">
            {[...Array(30)].map((_, i) => (
              <div
                key={i}
                className="fire-bar"
                style={{
                  animationDelay: `${i * 40}ms`,
                  height: `${30 + (i % 5) * 10}%`,
                }}
              />
            ))}
          </div>
          <div className="fire-streak-label">30-day streak</div>
          <div className="fire-emoji-float">🔥</div>
        </div>
      </div>
    </div>
  );
}

// ======================================================================
// NEW: DAY 2 — PATH CONVERGENCE VISUAL
// ======================================================================

function PathConvergence() {
  return (
    <div className="pc-wrap reveal" style={{ animationDelay: "300ms" }}>
      <div className="pc-badge">✦ So much magic, so little embodiment</div>
      <div className="pc-visual">
        <svg viewBox="0 0 800 260" xmlns="http://www.w3.org/2000/svg">

          <defs>
            <linearGradient id="pcBright" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ff6bc1" />
              <stop offset="50%" stopColor="#b26bff" />
              <stop offset="100%" stopColor="#8effd5" />
            </linearGradient>
            <filter id="pcGlow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* faded tangled paths */}
          <path d="M 30 40 Q 200 80 380 90 T 770 110" stroke="rgba(245,240,255,0.14)" strokeWidth="1.5" fill="none" />
          <path d="M 30 70 Q 220 30 400 120 T 770 130" stroke="rgba(245,240,255,0.12)" strokeWidth="1.5" fill="none" />
          <path d="M 30 100 Q 180 160 380 100 T 770 120" stroke="rgba(245,240,255,0.14)" strokeWidth="1.5" fill="none" />
          <path d="M 30 130 Q 240 90 410 140 T 770 125" stroke="rgba(245,240,255,0.1)" strokeWidth="1.5" fill="none" />
          <path d="M 30 160 Q 200 200 380 130 T 770 125" stroke="rgba(245,240,255,0.12)" strokeWidth="1.5" fill="none" />
          <path d="M 30 190 Q 220 140 400 150 T 770 130" stroke="rgba(245,240,255,0.1)" strokeWidth="1.5" fill="none" />
          <path d="M 30 220 Q 180 180 390 140 T 770 130" stroke="rgba(245,240,255,0.12)" strokeWidth="1.5" fill="none" />
          {/* bright convergence line */}
          <path
            d="M 30 130 Q 250 130 430 128 T 770 125"
            stroke="url(#pcBright)"
            strokeWidth="4"
            fill="none"
            filter="url(#pcGlow)"
            strokeLinecap="round"
          />
          {/* end dot */}

          <circle cx="770" cy="125" r="10" fill="#ff8ad1" filter="url(#pcGlow)" />
          <circle cx="770" cy="125" r="4" fill="#fff" />
          {/* labels */}
          <text x="30" y="22" fill="rgba(245,240,255,0.55)" fontSize="11" fontFamily="DM Mono, monospace" letterSpacing="1.5">ALL THE MAGIC</text>
          <text x="670" y="22" fill="#ff8ad1" fontSize="11" fontFamily="DM Mono, monospace" letterSpacing="1.5">YOUR PATH →</text>
        </svg>
      </div>
      <div className="pc-caption">
        The quiz doesn't hand you a new practice. It picks the right one from everything in the Temple, so you stop sampling and start feeling the shift.
      </div>
    </div>
  );
}

// ======================================================================
// NEW: DAY 2 — PRIMARY + SUPPORTING PAIR
// ======================================================================

function PrimarySupporting() {
  return (
    <div className="ps-wrap reveal" style={{ animationDelay: "420ms" }}>
      <div className="ps-badge">✦ What you get from the quiz</div>
      <div className="ps-cards">
        <div className="ps-card ps-primary">
          <div className="ps-card-label">01 · PRIMARY PATH</div>
          <div className="ps-card-title">The ONE thing</div>
          <div className="ps-card-body">The one classroom or practice to focus on first. Every path lives right inside the Temple.</div>
        </div>
        <div className="ps-connector">
          <div className="ps-plus">+</div>
        </div>
        <div className="ps-card ps-support">

          <div className="ps-card-label">02 · SUPPORTING RESOURCE</div>
          <div className="ps-card-title">The complement</div>
          <div className="ps-card-body">A tool or course that reinforces the primary. It's the layer that makes the first one stick.</div>
        </div>
      </div>
      <div className="ps-footer">That's it. Two things. Not seventeen.</div>
    </div>
  );
}

// ======================================================================
// DAY 3 — INFINITE VS FINITE GAME (generic)
// ======================================================================

function InfiniteVsFinite() {
  return (
    <div className="ivf-wrap reveal" style={{ animationDelay: "300ms" }}>
      <div className="ivf-badge">✦ Two doorways in</div>
      <div className="ivf-grid">
        {/* Infinite side */}
        <div className="ivf-card ivf-infinite">
          <div className="ivf-svg">
            <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="ivfInf" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#b26bff" />
                  <stop offset="100%" stopColor="#8effd5" />
                </linearGradient>
              </defs>
              <path
                d="M 30 40 C 30 20 50 20 60 40 C 70 60 90 60 90 40 C 90 20 70 20 60 40 C 50 60 30 60 30 40 Z"
                stroke="url(#ivfInf)"

                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="ivf-label">Weekly rhythm</div>
          <div className="ivf-offer">Weekly Energy Reports</div>
          <div className="ivf-body">Ongoing support with no end date. A fresh oracle-guided tap-along every week so you keep clearing and stay regulated while life keeps shifting around you.</div>
        </div>
        {/* Finite side */}
        <div className="ivf-card ivf-finite">
          <div className="ivf-svg">
            <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="ivfFin" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ff6bc1" />
                  <stop offset="100%" stopColor="#6bd5ff" />
                </linearGradient>
              </defs>
              <circle cx="22" cy="40" r="5" fill="#ff6bc1" />
              <line x1="22" y1="40" x2="95" y2="40" stroke="url(#ivfFin)" strokeWidth="3" strokeLinecap="round" />
              <polygon points="95,33 107,40 95,47" fill="#6bd5ff" />
            </svg>
          </div>
          <div className="ivf-label">Guided journey</div>
          <div className="ivf-offer">Manifest Kit</div>
          <div className="ivf-body">Clear start, clear finish, one focused pattern. Four weeks of rewiring lack mentality with EFT, so you come out the other side with a new baseline around worth and receiving.</div>
        </div>
      </div>
      <div className="ivf-footer">Match the doorway to this season.</div>
    </div>

  );
}

// ======================================================================
// DAY 5 — SAME RESOURCE, TWO POSITIONS
// Shows how a single resource/asset can be deployed as FREE or PAID.
// ======================================================================

function SameToolTwoPositions() {
  return (
    <div className="sttp-wrap reveal" style={{ animationDelay: "300ms" }}>
      <div className="sttp-badge">✦ One practice, two rhythms</div>
      <div className="sttp-diagram">
        <svg viewBox="0 0 500 180" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="sttpLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#b26bff" />
              <stop offset="100%" stopColor="#ff8ad1" />
            </linearGradient>
          </defs>
          {/* center tool */}
          <rect x="200" y="70" width="100" height="40" rx="10" fill="#161e3a" stroke="url(#sttpLine)" strokeWidth="2" />
          <text x="250" y="95" textAnchor="middle" fill="#f5f0ff" fontSize="12" fontFamily="DM Mono, monospace" letterSpacing="1">1 PRACTICE</text>
          {/* left branch to FREE */}
          <path d="M 200 90 Q 130 90 60 50" stroke="url(#sttpLine)" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="60" cy="50" r="6" fill="#8effd5" />
          {/* right branch to PAID */}
          <path d="M 300 90 Q 370 90 440 50" stroke="url(#sttpLine)" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="440" cy="50" r="6" fill="#ff8ad1" />
          {/* labels */}
          <text x="60" y="35" textAnchor="middle" fill="#8effd5" fontSize="11" fontFamily="DM Mono, monospace" letterSpacing="1.5">⚡ QUICK TAP</text>
          <text x="60" y="20" textAnchor="middle" fill="rgba(245,240,255,0.6)" fontSize="9" fontFamily="DM Mono, monospace">6-MIN RESET</text>

          <text x="440" y="35" textAnchor="middle" fill="#ff8ad1" fontSize="11" fontFamily="DM Mono, monospace" letterSpacing="1.5">🌊 DEEP DIVE</text>
          <text x="440" y="20" textAnchor="middle" fill="rgba(245,240,255,0.6)" fontSize="9" fontFamily="DM Mono, monospace">FULL TAP-ALONG</text>
          {/* bottom labels */}
          <text x="60" y="80" textAnchor="middle" fill="rgba(245,240,255,0.5)" fontSize="10" fontFamily="Nunito, sans-serif">busy days</text>
          <text x="60" y="95" textAnchor="middle" fill="rgba(245,240,255,0.5)" fontSize="10" fontFamily="Nunito, sans-serif">calm the system</text>
          <text x="440" y="80" textAnchor="middle" fill="rgba(245,240,255,0.5)" fontSize="10" fontFamily="Nunito, sans-serif">real clearing</text>
          <text x="440" y="95" textAnchor="middle" fill="rgba(245,240,255,0.5)" fontSize="10" fontFamily="Nunito, sans-serif">pattern work</text>
        </svg>
      </div>
      <div className="sttp-caption">Every practice in the Temple works both ways: a quick reset on a busy day, or the full ceremony when you have space for it.</div>
    </div>
  );
}

// ======================================================================
// DAY 5 — RESOURCE GRID (visual preview of what's inside the community)
// that matches the vibe. Name the resource in 2–3 words (short is better).
// YOU actually have inside YOUR Skool. If you have fewer than 14, duplicate
// ======================================================================

function ResourceGrid() {
  const tiles = [
    { e: "🪽", n: "Angel Codex" },
    { e: "🔮", n: "Energy Reports" },
    { e: "💰", n: "Manifest Kit" },
    { e: "🌀", n: "Identity Quiz" },
    { e: "🙌", n: "Tapping Points" },
    { e: "🕊️", n: "Call Back Power" },
    { e: "💎", n: "Crystal Guide" },
    { e: "🌈", n: "Chakra Check-In" },
    { e: "🛡️", n: "Energy Protection" },
    { e: "💜", n: "Violet Flame" },

    { e: "💧", n: "Diamond Waterfall" },
    { e: "🃏", n: "Oracle & Tarot" },
    { e: "🧬", n: "Ancestral Clearing" },
    { e: "🎬", n: "Circle Replays" },
    { e: "➕", n: "More landing" },
  ];
  return (
    <div className="tg-wrap reveal" style={{ animationDelay: "420ms" }}>
      <div className="tg-badge">✦ Inside the Temple (a sample)</div>
      <div className="tg-grid">
        {tiles.map((t, i) => (
          <div
            key={i}
            className={`tg-tile ${i === tiles.length - 1 ? "tg-more" : ""}`}
            style={{ animationDelay: `${500 + i * 40}ms` }}
          >
            <div className="tg-e">{t.e}</div>
            <div className="tg-n">{t.n}</div>
          </div>
        ))}
      </div>
      <div className="tg-caption">Some of these are live now and some are landing soon. Every one is built from my real practice, not pulled from a textbook.</div>
    </div>
  );
}

// ======================================================================
// DAY 4 — GROWTH TRAJECTORY (before → after arrow)
// Generic "where you started → where you're going" visual. This replaces
// Amanda's South Node → North Node visual. Customize the labels to your modality.
// ======================================================================


function GrowthTrajectory() {
  return (
    <div className="na-wrap reveal" style={{ animationDelay: "420ms" }}>
      
      <div className="na-badge">✦ Your recoding trajectory</div>
      <div className="na-diagram">
        <svg viewBox="0 0 500 140" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="naLine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(245,240,255,0.35)" />
              <stop offset="70%" stopColor="#b26bff" />
              <stop offset="100%" stopColor="#8effd5" />
            </linearGradient>
            <filter id="naGlow">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* starting point (faded) */}
          <circle cx="60" cy="70" r="24" fill="none" stroke="rgba(245,240,255,0.3)" strokeWidth="1.5" strokeDasharray="3 3" />
          <text x="60" y="76" textAnchor="middle" fill="rgba(245,240,255,0.6)" fontSize="16">◦</text>
          <text x="60" y="115" textAnchor="middle" fill="rgba(245,240,255,0.55)" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="1">INHERITED PROGRAMS</text>
          <text x="60" y="130" textAnchor="middle" fill="rgba(245,240,255,0.4)" fontSize="9" fontFamily="Nunito">picked up before age 7</text>
          {/* arrow */}
          <path
            d="M 90 70 L 400 70"
            stroke="url(#naLine)"
            strokeWidth="3"
            fill="none"

            strokeLinecap="round"
            filter="url(#naGlow)"
          />
          <polygon points="400,63 415,70 400,77" fill="#8effd5" filter="url(#naGlow)" />
          {/* growth label on arrow */}
          <text x="245" y="58" textAnchor="middle" fill="#c78fff" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="2">RECODING →</text>
          {/* destination (bright) */}
          <circle cx="440" cy="70" r="28" fill="none" stroke="#8effd5" strokeWidth="2" filter="url(#naGlow)" />
          <circle cx="440" cy="70" r="4" fill="#8effd5" />
          <text x="440" y="76" textAnchor="middle" fill="#f5f0ff" fontSize="18">✦</text>
          <text x="440" y="115" textAnchor="middle" fill="#8effd5" fontSize="10" fontFamily="DM Mono, monospace" letterSpacing="1">CHOSEN BELIEFS</text>
          <text x="440" y="130" textAnchor="middle" fill="rgba(245,240,255,0.6)" fontSize="9" fontFamily="Nunito">what you decide is true now</text>
        </svg>
      </div>
      <div className="na-caption">Most of what you believe about your worth was downloaded before you could choose. Every tap-along is a chance to choose again.</div>
    </div>
  );
}

// ======================================================================
// NEW: DAY 6 — 10 HALF-STARTED VS 1 SHIPPED
// ======================================================================

function HalfStartedVsShipped() {
  return (
    <div className="hss-wrap reveal" style={{ animationDelay: "300ms" }}>
      <div className="hss-badge">✦ Pick one. Embody one.</div>
      <div className="hss-grid">
        <div className="hss-side hss-half">
          <div className="hss-side-label">10 videos half-watched</div>
          <div className="hss-tiles">
            {[...Array(10)].map((_, i) => (

              <div
                key={i}
                className="hss-tile-half"
                style={{
                  opacity: 0.25 + (i % 3) * 0.1,
                  transform: `rotate(${(i % 5) * 2 - 4}deg)`,
                }}
              >
                <div className="hss-tile-bar" style={{ width: `${20 + (i * 13) % 60}%` }} />
              </div>
            ))}
          </div>
          <div className="hss-side-caption">Saved for later. Still in the head. Still not felt.</div>
        </div>
        <div className="hss-arrow">
          <svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="hssArrow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#ff6bc1" />
                <stop offset="100%" stopColor="#8effd5" />
              </linearGradient>
            </defs>
            <path d="M 5 20 L 30 20" stroke="url(#hssArrow)" strokeWidth="3" strokeLinecap="round" fill="none" />
            <polygon points="28,14 38,20 28,26" fill="#8effd5" />
          </svg>
        </div>
        <div className="hss-side hss-ship">
          <div className="hss-side-label">1 practice embodied</div>
          <div className="hss-shipped">
            <div className="hss-shipped-check">✓</div>
            <div className="hss-shipped-bar" />
            <div className="hss-shipped-bar full" />

            <div className="hss-shipped-bar" />
          </div>
          <div className="hss-side-caption">In the body. Numbers shifting. Already becoming who you're becoming.</div>
        </div>
      </div>
    </div>
  );
}

// ======================================================================
// NEW: DAY 7 — REFERRAL MATH HERO
// ======================================================================

function ReferralMathHero() {
  const rows = [
    { n: "1", tier: "a founder", result: "Your Temple = free", color: "mint" },
    { n: "3", tier: "$33/month", result: "Your Temple = free", color: "pink" },
    { n: "10", tier: "$33/month", result: "$132 a month back to you", color: "purple" },
  ];
  return (
    <div className="rm-wrap reveal" style={{ animationDelay: "300ms" }}>
      <div className="rm-badge">✦ The math (kind of wild)</div>
      <div className="rm-rows">
        {rows.map((r, i) => (
          <div
            key={i}
            className={`rm-row rm-${r.color} reveal`}
            style={{ animationDelay: `${400 + i * 140}ms` }}
          >
            <div className="rm-num">{r.n}</div>
            <div className="rm-label">{r.n === "1" ? "referral for" : "referrals at"} <strong>{r.tier}</strong></div>
            <div className="rm-equal">=</div>

            <div className="rm-result">{r.result}</div>
          </div>
        ))}
      </div>
      <div className="rm-footer">Your audience doesn't have to be huge. It just has to be the right people.</div>
    </div>
  );
}

// ======================================================================
// EXISTING COMPONENTS (preserved from v8)
// ======================================================================

function VipReadiness() {
  const signals = [
    { icon: "🌹", text: "You're the one who holds space for everyone, and you don't have anyone who can hold you at your capacity" },
    { icon: "🔄", text: "You keep looping on the same pattern, even after the tap-alongs, and you're ready to find the missing puzzle piece" },
    { icon: "🚪", text: "You're in the hallway between chapters and want real clarity on your next aligned step" },
    { icon: "👑", text: "You're ready to be seen, heard, and supported one-on-one while you step into the next version of you" },
  ];
  return (
    <div className="vip-ready-wrap">
      <div className="vip-ready-intro">
        <div className="vip-ready-badge">💎 Curious about a 1:1 with {CONFIG.FOUNDER_FIRST_NAME}?</div>
        <div className="vip-ready-title">How to know you're ready</div>
        <div className="vip-ready-sub">
          A Sacred Clarity Session is 60 to 90 minutes, just you and {CONFIG.FOUNDER_FIRST_NAME}. Most sisters are beautifully held in the Temple until one (or more) of these starts feeling true:

        </div>
      </div>
      <div className="vip-ready-grid">
        {signals.map((s, i) => (
          <div
            key={i}
            className="vip-ready-card reveal"
            style={{ animationDelay: `${220 + i * 110}ms` }}
          >
            <div className="vip-ready-icon">{s.icon}</div>
            <div className="vip-ready-text">{s.text}</div>
          </div>
        ))}
      </div>
      <div className="vip-ready-footer reveal" style={{ animationDelay: "700ms" }}>
        <span className="vip-ready-dot">✦</span>
        If that's you, <a href="https://www.skool.com/the-crystalline-rose-temple-8195/classroom/abfcd5a8" target="_blank" rel="noopener noreferrer" className="vip-ready-link">open the 1:1 Sacred Clarity Session in the Classroom</a>. Sisters often leave with deeper self-trust, renewed confidence, and clarity on their next best step. If you're feeling the pull and have questions first, DM me.
      </div>
    </div>
  );
}

function PathPicker({ picked, setPicked }) {
  const chosen = pathOptions.find((p) => p.id === picked);
  return (
    <div className="pathpicker">
      <div className="pp-question">
        <div className="pp-q-badge">✦ One question</div>
        <div className="pp-q-text">What are you here for right now?</div>
      </div>
      <div className="pp-options">
        {pathOptions.map((opt, i) => (

          <button
            key={opt.id}
            className={`pp-option reveal ${picked === opt.id ? "picked" : ""} ${picked && picked !== opt.id ? "dim" : ""}`}
            style={{ animationDelay: `${150 + i * 120}ms` }}
            onClick={() => setPicked(picked === opt.id ? null : opt.id)}
          >
            <div className="pp-option-text">{opt.question}</div>
            <div className="pp-option-arrow">→</div>
          </button>
        ))}
      </div>
      {chosen && (
        <div className="pp-result">
          <div className="pp-result-eyebrow">Your path →</div>
          <div className="pp-result-name">{chosen.path}</div>
          <div className="pp-result-tier">Lives in <strong>{chosen.tier}</strong></div>
          <div className="pp-result-points">
            {chosen.whyPoints.map((pt, i) => (
              <div key={i} className="pp-result-point">
                <span className="pp-point-dot">✦</span>
                <span>{pt}</span>
              </div>
            ))}
          </div>
          <a className="pp-result-cta" href={chosen.url} target="_blank" rel="noopener noreferrer" style={{display:"block",textDecoration:"none"}}>{chosen.cta}</a>
        </div>
      )}
    </div>
  );
}

function ChartFocus_Legacy_Deleted() { return null; } // PhilosophyTriad removed — was dead code, replaced with no-op to keep file stable


function FocusPoints() {
  const focus = [
    { label: "Check-In", desc: "Where you feel it, 0 to 10, no story" },
    { label: "Points", desc: "Nine spots from karate chop to crown" },
    { label: "Portal", desc: "Open before, close after, exhale it out" },
  ];
  const skip = ["Meridian Theory", "The Research", "Advanced Recoding", "Ancestral Work"];
  return (
    <div className="cf-wrap">
      <div className="cf-intro">
        <div className="cf-badge">✦ EFT, simplified</div>
        <div className="cf-title">Focus here. Skip the rest for now.</div>
      </div>
      <div className="cf-grid">
        {focus.map((f, i) => (
          <div
            key={f.label}
            className="cf-focus-card reveal"
            style={{ animationDelay: `${260 + i * 130}ms` }}
          >
            <div className="cf-focus-num">{String(i + 1).padStart(2, "0")}</div>
            <div className="cf-focus-label">{f.label}</div>
            <div className="cf-focus-desc">{f.desc}</div>
          </div>
        ))}
      </div>
      <div className="cf-skip-row reveal" style={{ animationDelay: "700ms" }}>
        <span className="cf-skip-label">Skip for now:</span>
        {skip.map((s) => (
          <span key={s} className="cf-skip-chip">{s}</span>
        ))}

      </div>
    </div>
  );
}

function InviteWalkthrough() {
  return (
    <div className="iw-wrap">
      <div className="iw-intro">
        <div className="iw-badge">✦ How to grab your affiliate link</div>
        <div className="iw-title">3 clicks. That's the whole thing.</div>
      </div>
      <div className="iw-steps">
        <div className="iw-step reveal" style={{ animationDelay: "200ms" }}>
          <div className="iw-step-left">
            <div className="iw-step-num">01</div>
            <div className="iw-step-title">Find the sidebar</div>
            <div className="iw-step-desc">
              On the {CONFIG.COMMUNITY_NAME} community page, look to the right side, just below the group description and member count.
            </div>
          </div>
          <div className="iw-step-visual">
            <div className="mock-sidebar">
              <div className="mock-sb-banner">
                <div className="mock-sb-banner-title">✨ {CONFIG.COMMUNITY_NAME} ✨</div>
              </div>
              <div className="mock-sb-url">skool.com/{CONFIG.SKOOL_HANDLE}</div>
              <div className="mock-sb-desc">
                <div className="mock-sb-line" style={{ width: "85%" }} />
                <div className="mock-sb-line" style={{ width: "95%" }} />
                <div className="mock-sb-line" style={{ width: "60%" }} />
              </div>

              <div className="mock-sb-stats">
                {/* Fake-realistic member counts for the visual — these don't have to match your real numbers. */}
                <div className="mock-sb-stat"><div className="mock-sb-stat-num">281</div><div className="mock-sb-stat-lbl">Members</div></div>
                <div className="mock-sb-stat"><div className="mock-sb-stat-num">9</div><div className="mock-sb-stat-lbl">Online</div></div>
                <div className="mock-sb-stat"><div className="mock-sb-stat-num">2</div><div className="mock-sb-stat-lbl">Admins</div></div>
              </div>
              <div className="mock-sb-avatars">
                {[...Array(6)].map((_, i) => <div key={i} className="mock-sb-avatar" style={{ background: ["#ffb3d9","#b3d9ff","#d9b3ff","#b3ffd9","#ffd9b3","#d9ffb3"][i] }} />)}
              </div>
              <div className="mock-sb-btn-wrap">
                <div className="mock-sb-btn">INVITE PEOPLE</div>
                <div className="mock-sb-arrow">👈 click here</div>
              </div>
            </div>
          </div>
        </div>
        <div className="iw-step reveal" style={{ animationDelay: "380ms" }}>
          <div className="iw-step-left">
            <div className="iw-step-num">02</div>
            <div className="iw-step-title">Hit the INVITE PEOPLE button</div>
            <div className="iw-step-desc">
              A popup opens showing your personal affiliate link. (It's unique to you. Skool generates it automatically.)
            </div>
          </div>
          <div className="iw-step-visual">
            <div className="mock-popup">
              <div className="mock-pop-title">Invite people</div>
              <div className="mock-pop-body">
                Earn <span className="mock-pop-pct">40% commission for life</span> when you invite a friend to ✨ {CONFIG.COMMUNITY_NAME} ✨.
              </div>
              <div className="mock-pop-link-row">
                <div className="mock-pop-link">https://www.skool.com/{CONFIG.SKOOL_HANDLE}/about?ref=YOU</div>

                <div className="mock-pop-copy">COPY</div>
                <div className="mock-pop-arrow">👈 tap this</div>
              </div>
            </div>
          </div>
        </div>
        <div className="iw-step reveal" style={{ animationDelay: "560ms" }}>
          <div className="iw-step-left">
            <div className="iw-step-num">03</div>
            <div className="iw-step-title">Click COPY, and you're done 💚</div>
            <div className="iw-step-desc">
              That link is yours for life. Every person who joins any tier through it earns you 40% automatically. No tracking, no setup, no follow-up. Skool handles the whole thing on their end.
            </div>
          </div>
          <div className="iw-step-visual">
            <div className="mock-saved">
              <div className="mock-saved-check">✓</div>
              <div className="mock-saved-text">
                <div className="mock-saved-title">Link copied</div>
                <div className="mock-saved-sub">Paste it into a post, a DM, an email, wherever your people are.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="iw-outro reveal" style={{ animationDelay: "760ms" }}>
        <span className="iw-outro-dot">✦</span>
        Pro tip: save your link somewhere you'll actually find it again (phone notes, a pinned message to yourself, Notion). You'll use it more than you think. 💚
      </div>
    </div>
  );
}


const styles = `
@import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700;1,900&family=Nunito:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=DM+Mono:wght@400;500&family=Fraunces:ital,wght@0,400;0,600;0,700;1,400;1,600&display=swap');

*{margin:0;padding:0;box-sizing:border-box}

:root {
  --bg: #10172e;
  --bg-2: #161e3a;
  --bg-3: #0a1024;
  --ink: #f5f0ff;
  --ink-soft: rgba(245,240,255,0.78);
  --ink-faint: rgba(245,240,255,0.5);
  --pink: #ff6bc1;
  --pink-2: #ff8ad1;
  --purple: #b26bff;
  --purple-2: #c78fff;
  --cyan: #6bd5ff;
  --mint: #8effd5;
  --lime: #d4ff00;
  --cream: #f8f3ec;
  --cream-2: #fdfaf4;
  --ink-dark: #1a1530;
  --holo: linear-gradient(135deg,#c78fff 0%,#ff8ad1 50%,#8effd5 100%);
  --holo-2: linear-gradient(135deg,#ff6bc1,#b26bff,#6bd5ff);
  --card: rgba(255,255,255,0.04);
  --card-2: rgba(255,255,255,0.06);
  --border: rgba(178,107,255,0.22);
  --border-strong: rgba(178,107,255,0.4);
}

.app{

  font-family:'Nunito',sans-serif;
  height:100vh;
  display:flex;
  flex-direction:column;
  background:var(--bg);
  color:var(--ink);
  overflow:hidden;
  position:relative;
}

.app::before{
  content:'';
  position:fixed;
  inset:0;
  background:
    radial-gradient(ellipse at 15% 0%, rgba(255,107,193,0.12) 0%, transparent 45%),
    radial-gradient(ellipse at 85% 0%, rgba(107,213,255,0.10) 0%, transparent 45%),
    radial-gradient(ellipse at 50% 100%, rgba(178,107,255,0.12) 0%, transparent 50%),
    radial-gradient(ellipse at 90% 80%, rgba(107,140,255,0.08) 0%, transparent 45%);
  pointer-events:none;
  z-index:0;
  animation:aurora 25s ease-in-out infinite alternate;
}

.app::after{
  content:'';
  position:fixed;
  inset:0;
  background-image:
    linear-gradient(rgba(178,107,255,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(178,107,255,0.04) 1px, transparent 1px);
  background-size:60px 60px;

  pointer-events:none;
  z-index:0;
}
@keyframes aurora{
  0%{transform:translate(0,0) scale(1)}
  50%{transform:translate(-8px,12px) scale(1.03)}
  100%{transform:translate(8px,-8px) scale(1)}
}

.stars-bg{position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden}
.s-star{position:absolute;width:2px;height:2px;background:#fff;border-radius:50%;box-shadow:0 0 6px 1px rgba(255,255,255,0.9);animation:twinkle 4s ease-in-out infinite}
.s-star.lg{width:3px;height:3px;box-shadow:0 0 10px 2px rgba(255,200,255,0.9)}
.s-star.pink{background:#ff6bc1;box-shadow:0 0 8px 2px rgba(255,107,193,0.7)}
.s-star.cyan{background:#6bd5ff;box-shadow:0 0 8px 2px rgba(107,213,255,0.7)}
.s-star.mint{background:#8effd5;box-shadow:0 0 8px 2px rgba(142,255,213,0.6)}
@keyframes twinkle{
  0%,100%{opacity:0.15;transform:scale(0.8)}
  50%{opacity:0.9;transform:scale(1.3)}
}

/* ======== Celebration sparkles ======== */
.celebration{position:fixed;inset:0;pointer-events:none;z-index:200}
.celeb-spark{
  position:absolute;width:6px;height:6px;border-radius:50%;
  background:var(--holo);
  box-shadow:0 0 16px 4px rgba(255,138,209,0.9);
  animation:celeb-burst 1.5s cubic-bezier(.25,.9,.3,1) forwards;
}
@keyframes celeb-burst{
  0%{opacity:0;transform:scale(0) rotate(0) translateY(0)}
  20%{opacity:1;transform:scale(1.4) rotate(180deg) translateY(-40px)}
  100%{opacity:0;transform:scale(0.5) rotate(720deg) translateY(-220px)}

}

/* ======== Reveal animation ======== */
.reveal{
  opacity:0;
  animation:fadeup 0.55s cubic-bezier(.25,.9,.3,1) forwards;
}
@keyframes fadeup{
  from{opacity:0;transform:translateY(14px)}
  to{opacity:1;transform:translateY(0)}
}

/* ======== Top Bar ======== */
.topbar{
  background:linear-gradient(135deg, rgba(255,107,193,0.12) 0%, rgba(178,107,255,0.15) 50%, rgba(107,213,255,0.12) 100%);
  backdrop-filter:blur(12px);
  padding:0 24px;
  height:62px;
  display:flex;align-items:center;justify-content:space-between;
  flex-shrink:0;
  border-bottom:1px solid var(--border);
  position:relative;z-index:10;
}
.topbar::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg, rgba(255,255,255,0.05) 0%, transparent 100%);pointer-events:none}
.topbar-left{display:flex;align-items:center;gap:12px;position:relative;z-index:1}
.topbar-icon{
  width:38px;height:38px;border-radius:12px;background:var(--holo);
  display:flex;align-items:center;justify-content:center;
  font-size:18px;color:#fff;
  box-shadow:0 4px 16px rgba(178,107,255,0.4),inset 0 1px 0 rgba(255,255,255,0.3);
}
.topbar-title{font-family:'Poppins',sans-serif;font-weight:700;font-size:17px;color:var(--ink);letter-spacing:0.2px}

.topbar-title em{font-style:italic;background:var(--holo);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.topbar-nav{display:flex;gap:28px;position:relative;z-index:1}
.topbar-link{font-size:12px;color:var(--ink-faint);text-decoration:none;padding:20px 0;border-bottom:2px solid transparent;transition:all .15s;cursor:default;font-weight:700;letter-spacing:1px;text-transform:uppercase}
.topbar-link.active{color:var(--ink);border-bottom-color:var(--pink)}
.mobile-toggle{display:none;background:none;border:none;color:var(--ink);font-size:22px;cursor:pointer;padding:4px}

/* ======== Layout ======== */
.layout{flex:1;display:flex;overflow:hidden;position:relative;z-index:2}

/* ======== Sidebar ======== */
.sidebar{
  width:300px;min-width:300px;
  background:rgba(13,9,34,0.6);
  backdrop-filter:blur(14px);
  border-right:1px solid var(--border);
  display:flex;flex-direction:column;overflow:hidden;
}
.side-header{
  padding:24px 22px 20px;
  background:linear-gradient(180deg, rgba(178,107,255,0.08) 0%, transparent 100%);
  border-bottom:1px solid var(--border);
}
.side-eyebrow{
  font-family:'DM Mono',monospace;
  font-size:9px;letter-spacing:2.5px;text-transform:uppercase;
  color:var(--pink);margin-bottom:8px;font-weight:500;
}
.side-title{font-family:'Poppins',sans-serif;font-weight:700;font-size:15px;color:var(--ink);margin-bottom:16px;line-height:1.35}
.side-prog-row{display:flex;align-items:center;gap:10px}
.side-prog-bg{flex:1;height:6px;background:rgba(255,255,255,0.06);border-radius:100px;overflow:hidden;position:relative}
.side-prog-fill{
  height:100%;

  background:var(--holo);
  border-radius:100px;
  transition:width .5s cubic-bezier(.34,1.56,.64,1);
  box-shadow:0 0 12px rgba(178,107,255,0.5);
  position:relative;
}
.side-prog-fill.shimmer::after{
  content:'';position:absolute;inset:0;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,0.6),transparent);
  animation:shimmer-pass 1.4s ease;
}
@keyframes shimmer-pass{
  0%{transform:translateX(-100%)}
  100%{transform:translateX(100%)}
}
.side-prog-pct{font-family:'DM Mono',monospace;font-size:11px;font-weight:500;color:var(--ink-soft);min-width:34px;text-align:right}

.side-list{flex:1;overflow-y:auto;padding:12px 12px 24px}
.side-item{
  display:flex;align-items:center;gap:10px;
  padding:12px 14px;border-radius:12px;
  cursor:pointer;transition:all .15s;margin-bottom:3px;position:relative;
}
.side-item:hover{background:rgba(255,255,255,0.04)}
.side-item.active{
  background:linear-gradient(135deg, rgba(255,107,193,0.12), rgba(178,107,255,0.12));
  border:1px solid var(--border);
}
.side-item-emoji{font-size:14px;flex-shrink:0;opacity:0.85}
.side-item-title{flex:1;font-size:13px;color:var(--ink-soft);font-weight:500;line-height:1.35}
.side-item.active .side-item-title{color:var(--ink);font-weight:700}
.side-check{

  width:22px;height:22px;min-width:22px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;flex-shrink:0;
  transition:all .25s;
}
.side-check.pending{border:2px solid rgba(178,107,255,0.35)}
.side-check.done{
  background:var(--holo);border:none;
  box-shadow:0 2px 12px rgba(255,107,193,0.5), 0 0 20px rgba(178,107,255,0.3);
  animation:check-pop .4s cubic-bezier(.34,1.56,.64,1);
}
@keyframes check-pop{
  0%{transform:scale(0.7)}
  60%{transform:scale(1.2)}
  100%{transform:scale(1)}
}

/* ======== Main ======== */
.main{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch}
.main-inner{max-width:820px;padding:36px 44px 80px}

.lesson-meta-row{
  display:flex;align-items:center;gap:12px;margin-bottom:10px;flex-wrap:wrap;
}
.lesson-num-badge{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  background:var(--holo);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  font-weight:500;text-transform:uppercase;
}
.lesson-mode-chip{
  font-family:'DM Mono',monospace;font-size:9.5px;letter-spacing:1.6px;
  text-transform:uppercase;font-weight:500;
  padding:5px 11px;border-radius:50px;

  border:1px solid;
}
.lesson-mode-chip.has-video{
  color:var(--mint);border-color:rgba(142,255,213,0.35);
  background:rgba(142,255,213,0.06);
}
.lesson-mode-chip.quick-day{
  color:var(--pink-2);border-color:rgba(255,138,209,0.35);
  background:rgba(255,138,209,0.06);
}
.lesson-top{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:24px}
.lesson-title{
  font-family:'Poppins',sans-serif;font-weight:900;
  font-size:clamp(26px,3.2vw,38px);line-height:1.12;
  color:var(--ink);letter-spacing:-0.4px;
}
.lesson-emoji{font-size:0.85em;margin-right:4px;display:inline-block;filter:drop-shadow(0 2px 10px rgba(178,107,255,0.4))}
.accent-gradient{
  background:var(--holo);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  font-style:italic;font-weight:900;
}
.lesson-top-actions{display:flex;align-items:center;gap:8px;flex-shrink:0;margin-top:6px}
.lesson-done-top{
  display:inline-flex;align-items:center;gap:6px;
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:1.5px;font-weight:500;
  padding:9px 16px;border-radius:50px;border:none;cursor:pointer;transition:all .2s;
}
.lesson-done-top.pending{background:rgba(255,255,255,0.04);color:var(--ink-soft);border:1px solid var(--border)}
.lesson-done-top.pending:hover{background:rgba(255,255,255,0.08);border-color:var(--border-strong)}
.lesson-done-top.complete{background:var(--holo);color:#fff;box-shadow:0 4px 16px rgba(178,107,255,0.4)}

/* ======== Tabs ======== */

.tabs{
  display:flex;gap:6px;padding:4px;
  background:rgba(13,9,34,0.5);
  border:1px solid var(--border);
  border-radius:14px;margin-bottom:32px;
  backdrop-filter:blur(10px);
  overflow-x:auto;
}
.tab{
  display:flex;align-items:center;gap:6px;
  padding:10px 18px;border:none;background:transparent;
  color:var(--ink-faint);cursor:pointer;
  font-family:'Nunito',sans-serif;font-weight:700;font-size:13px;
  border-radius:10px;transition:all .2s;
  letter-spacing:0.2px;white-space:nowrap;
}
.tab:hover{color:var(--ink-soft);background:rgba(255,255,255,0.03)}
.tab.active{
  background:var(--holo);color:#fff;
  box-shadow:0 3px 14px rgba(178,107,255,0.4), inset 0 1px 0 rgba(255,255,255,0.25);
}
.tab-icon{font-size:13px}
.tab-label{font-size:13px}

/* ======== Tab content ======== */
.tab-content{animation:tab-fade .35s ease}
@keyframes tab-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
.pane{display:flex;flex-direction:column;gap:16px}

/* ======== Overview: description + hero callout ======== */
.lesson-desc{
  font-size:16px;line-height:1.85;color:var(--ink-soft);

  padding:20px 22px;
  background:rgba(255,255,255,0.035);
  border-left:3px solid var(--purple);
  border-radius:0 14px 14px 0;
}

.hero-callout{
  position:relative;padding:32px 28px;margin:10px 0;
  background:var(--cream);
  color:var(--ink-dark);
  border-radius:20px;
  box-shadow:0 12px 48px rgba(178,107,255,0.25), 0 0 0 1px rgba(255,255,255,0.4) inset;
  overflow:hidden;
}
.hero-callout::before{
  content:'';position:absolute;top:-50%;right:-30%;
  width:70%;height:200%;
  background:radial-gradient(ellipse,rgba(255,107,193,0.15),transparent 70%);
  pointer-events:none;
}
.hero-mark{
  position:absolute;top:8px;left:18px;
  font-family:'Fraunces',serif;font-size:80px;line-height:1;
  color:var(--purple);opacity:0.22;font-weight:900;pointer-events:none;
}
.hero-text{
  position:relative;z-index:1;
  font-family:'Fraunces',serif;font-style:italic;font-weight:600;
  font-size:clamp(18px,2.2vw,24px);line-height:1.45;
  color:#332756;
}


/* ======== Tier Comparison ======== */
.tier-wrap{margin-top:28px}
.tier-intro{text-align:center;margin-bottom:20px}
.tier-intro-badge{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  color:var(--cyan);text-transform:uppercase;font-weight:500;margin-bottom:8px;
}
.tier-intro-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:22px;color:var(--ink);margin-bottom:6px;
}
.tier-intro-sub{font-size:13px;color:var(--ink-faint)}
.tier-link{color:var(--cyan);font-weight:600}

.tier-cards{
  display:grid;grid-template-columns:repeat(3,1fr);gap:14px;
  margin-top:8px;
}
.tier-card{
  border-radius:18px;padding:22px 20px;
  position:relative;overflow:hidden;
  transition:all .35s cubic-bezier(.34,1.56,.64,1);
  display:flex;flex-direction:column;
}
.tier-card:hover{transform:translateY(-4px);box-shadow:0 16px 40px rgba(178,107,255,0.3)}

.tier-light{
  background:var(--cream);
  color:var(--ink-dark);
  box-shadow:0 8px 32px rgba(178,107,255,0.15), 0 0 0 1px rgba(255,255,255,0.4) inset;
}
.tier-light .tier-name{color:var(--ink-dark)}
.tier-light .tier-tagline{color:#6b5d8a}

.tier-light .tier-desc{color:#4d4268}
.tier-light .tier-item-text{color:#332756}
.tier-light .tier-cta{color:var(--purple);border-top:1px dashed rgba(178,107,255,0.3)}
.tier-light .tier-divider{background:rgba(178,107,255,0.2)}

.tier-dark{
  background:linear-gradient(145deg, #1c1340 0%, #13092a 100%);
  border:1px solid var(--border-strong);
  color:var(--ink);
}
.tier-dark .tier-cta{color:var(--purple-2);border-top:1px dashed rgba(178,107,255,0.3)}
.tier-dark .tier-divider{background:rgba(178,107,255,0.25)}

.tier-holo{
  background:
    linear-gradient(145deg, rgba(255,107,193,0.15), rgba(107,213,255,0.1)),
    linear-gradient(145deg, #2a1a4d 0%, #1a0f36 100%);
  border:1px solid rgba(255,138,209,0.4);
  color:var(--ink);
  box-shadow:0 0 40px rgba(255,138,209,0.15);
  position:relative;
}
.tier-holo::before{
  content:'';position:absolute;inset:0;border-radius:18px;padding:1px;
  background:var(--holo);
  -webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);
  -webkit-mask-composite:xor;mask-composite:exclude;
  pointer-events:none;opacity:0.6;
}
.tier-holo .tier-name{background:var(--holo);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.tier-holo .tier-cta{color:var(--mint);border-top:1px dashed rgba(142,255,213,0.4)}
.tier-holo .tier-divider{background:rgba(142,255,213,0.25)}


.tier-name{
  font-family:'Poppins',sans-serif;font-weight:900;font-size:22px;
  letter-spacing:-0.3px;margin-bottom:4px;
}
.tier-tagline{
  font-family:'Fraunces',serif;font-style:italic;font-weight:500;
  font-size:13px;color:var(--ink-soft);margin-bottom:10px;line-height:1.3;
}
.tier-desc{font-size:12.5px;color:var(--ink-faint);line-height:1.5;margin-bottom:14px}
.tier-divider{height:1px;margin-bottom:14px;background:rgba(178,107,255,0.25)}
.tier-items{display:flex;flex-direction:column;gap:9px;flex:1;margin-bottom:14px}
.tier-item{display:flex;gap:10px;align-items:flex-start;font-size:12.5px;line-height:1.4}
.tier-item-icon{flex-shrink:0;font-size:14px;margin-top:1px}
.tier-item-text{color:var(--ink-soft);flex:1}

.tier-cta{
  padding-top:12px;
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:1.5px;
  text-transform:uppercase;font-weight:500;
}

/* Clickable tier link */
a.tier-link{
  color:var(--cyan);font-weight:600;text-decoration:none;
  font-family:'DM Mono',monospace;font-size:12px;letter-spacing:1.2px;
  text-transform:uppercase;
  padding:6px 14px;border-radius:50px;
  border:1px solid rgba(107,213,255,0.35);
  background:rgba(107,213,255,0.06);
  display:inline-block;
  transition:all .2s;

}
a.tier-link:hover{
  background:rgba(107,213,255,0.15);border-color:rgba(107,213,255,0.55);
  transform:translateY(-1px);
}

/* ======== VIP Readiness (Day 6) ======== */
.vip-ready-wrap{
  margin-top:28px;padding:28px 26px;
  border-radius:22px;
  background:
    linear-gradient(160deg, rgba(255,107,193,0.1), rgba(107,213,255,0.06)),
    linear-gradient(145deg, #1c1340 0%, #13092a 100%);
  border:1px solid rgba(255,138,209,0.35);
  position:relative;overflow:hidden;
}
.vip-ready-wrap::before{
  content:'';position:absolute;top:-80px;left:-40px;
  width:220px;height:220px;
  background:radial-gradient(circle,rgba(255,107,193,0.18),transparent 70%);
  pointer-events:none;
}
.vip-ready-wrap::after{
  content:'';position:absolute;bottom:-60px;right:-30px;
  width:180px;height:180px;
  background:radial-gradient(circle,rgba(142,255,213,0.12),transparent 70%);
  pointer-events:none;
}
.vip-ready-intro{text-align:center;margin-bottom:22px;position:relative;z-index:1}
.vip-ready-badge{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  background:var(--holo);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;

  text-transform:uppercase;font-weight:500;margin-bottom:8px;
}
.vip-ready-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:22px;
  color:var(--ink);letter-spacing:-0.3px;margin-bottom:8px;
}
.vip-ready-sub{
  font-size:13.5px;line-height:1.65;color:var(--ink-soft);
  max-width:520px;margin:0 auto;
}
.vip-ready-grid{
  display:grid;grid-template-columns:repeat(2,1fr);gap:12px;
  position:relative;z-index:1;
}
.vip-ready-card{
  display:flex;gap:14px;align-items:flex-start;
  padding:16px 18px;border-radius:14px;
  background:rgba(255,255,255,0.04);
  border:1px solid var(--border);
  transition:all .25s;
}
.vip-ready-card:hover{
  transform:translateY(-2px);
  background:rgba(255,255,255,0.06);
  border-color:var(--border-strong);
  box-shadow:0 8px 24px rgba(178,107,255,0.18);
}
.vip-ready-icon{
  font-size:22px;line-height:1;flex-shrink:0;margin-top:2px;
  filter:drop-shadow(0 3px 10px rgba(255,107,193,0.3));
}
.vip-ready-text{

  font-size:13.5px;line-height:1.55;color:var(--ink);
  font-family:'Nunito',sans-serif;font-weight:500;
}
.vip-ready-footer{
  margin-top:18px;padding:14px 18px;border-radius:12px;
  background:rgba(255,255,255,0.035);
  border:1px dashed rgba(255,138,209,0.3);
  font-size:13px;line-height:1.65;color:var(--ink-soft);
  position:relative;z-index:1;
}
.vip-ready-dot{color:var(--pink);margin-right:6px;font-weight:700}
a.vip-ready-link{
  color:var(--mint);font-weight:700;text-decoration:none;
  border-bottom:1px dashed rgba(142,255,213,0.4);
  transition:all .2s;
}
a.vip-ready-link:hover{color:var(--cyan);border-bottom-color:var(--cyan)}

/* ======== Philosophy Triad (Day 1) ======== */
.triad-wrap{margin-top:24px;position:relative}
.triad-intro{text-align:center;margin-bottom:22px}
.triad-badge{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  color:var(--cyan);text-transform:uppercase;font-weight:500;
}
.triad-grid{
  display:grid;grid-template-columns:repeat(3,1fr);gap:14px;
  position:relative;z-index:1;
}
.triad-card{
  position:relative;
  padding:28px 20px 24px;border-radius:20px;

  background:linear-gradient(160deg,var(--cream) 0%,var(--cream-2) 100%);
  color:var(--ink-dark);text-align:center;
  box-shadow:0 8px 28px rgba(178,107,255,0.18), 0 0 0 1px rgba(255,255,255,0.4) inset;
  transition:all .35s cubic-bezier(.34,1.56,.64,1);
  overflow:hidden;
}
.triad-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:3px;
  background:var(--holo);opacity:0.85;
}
.triad-card:hover{transform:translateY(-5px) scale(1.02);box-shadow:0 14px 38px rgba(178,107,255,0.28)}
.triad-emoji{
  font-size:36px;line-height:1;margin-bottom:10px;
  filter:drop-shadow(0 4px 12px rgba(178,107,255,0.3));
  animation:triad-float 4s ease-in-out infinite;
}
.triad-card:nth-child(2) .triad-emoji{animation-delay:.8s}
.triad-card:nth-child(3) .triad-emoji{animation-delay:1.6s}
@keyframes triad-float{
  0%,100%{transform:translateY(0)}
  50%{transform:translateY(-6px)}
}
.triad-label{
  font-family:'Poppins',sans-serif;font-weight:900;font-size:18px;
  color:var(--ink-dark);letter-spacing:-0.2px;margin-bottom:4px;
}
.triad-sub{font-size:12.5px;color:#5d5280;line-height:1.45;font-weight:500}
.triad-ring{display:none}

/* ======== Chart Focus (Day 5) ======== */
.cf-wrap{margin-top:18px;position:relative}
.cf-intro{text-align:center;margin-bottom:20px}

.cf-badge{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  color:var(--cyan);text-transform:uppercase;font-weight:500;margin-bottom:6px;
}
.cf-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:20px;color:var(--ink);
  letter-spacing:-0.2px;
}
.cf-grid{
  display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:20px;
}
.cf-focus-card{
  position:relative;
  padding:24px 18px 22px;border-radius:18px;
  background:linear-gradient(145deg,#1c1340 0%,#13092a 100%);
  border:1px solid rgba(178,107,255,0.35);
  text-align:center;
  transition:all .3s cubic-bezier(.34,1.56,.64,1);
  overflow:hidden;
}
.cf-focus-card::before{
  content:'';position:absolute;inset:0;border-radius:18px;padding:1px;
  background:var(--holo);opacity:0.5;
  -webkit-mask:linear-gradient(#fff 0 0) content-box,linear-gradient(#fff 0 0);
  -webkit-mask-composite:xor;mask-composite:exclude;
  pointer-events:none;
}
.cf-focus-card::after{
  content:'';position:absolute;top:-40px;left:50%;transform:translateX(-50%);
  width:110px;height:110px;border-radius:50%;
  background:radial-gradient(circle,rgba(255,107,193,0.22),transparent 70%);
  pointer-events:none;

}
.cf-focus-card:hover{transform:translateY(-4px);box-shadow:0 12px 32px rgba(178,107,255,0.3)}
.cf-focus-num{
  font-family:'DM Mono',monospace;font-size:11px;letter-spacing:2px;
  color:var(--pink-2);margin-bottom:6px;font-weight:500;
  position:relative;z-index:1;
}
.cf-focus-label{
  font-family:'Poppins',sans-serif;font-weight:900;font-size:22px;
  background:var(--holo);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  letter-spacing:-0.3px;margin-bottom:4px;
  position:relative;z-index:1;
}
.cf-focus-desc{
  font-size:12.5px;color:var(--ink-soft);line-height:1.45;
  position:relative;z-index:1;
}
.cf-skip-row{
  display:flex;flex-wrap:wrap;align-items:center;gap:8px;
  padding:14px 18px;border-radius:14px;
  background:rgba(255,255,255,0.03);
  border:1px dashed rgba(178,107,255,0.25);
}
.cf-skip-label{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2px;
  color:var(--ink-faint);text-transform:uppercase;font-weight:500;
  margin-right:4px;
}
.cf-skip-chip{
  padding:4px 11px;border-radius:50px;
  background:rgba(255,255,255,0.04);
  font-size:11.5px;color:var(--ink-faint);font-weight:600;

  letter-spacing:0.2px;
  text-decoration:line-through;
  text-decoration-color:rgba(255,107,193,0.5);
  text-decoration-thickness:1.5px;
}

/* ======== Invite Walkthrough (Day 7) ======== */
.iw-wrap{
  padding:26px 22px;border-radius:22px;
  background:linear-gradient(160deg, rgba(142,255,213,0.08), rgba(178,107,255,0.08));
  border:1px solid rgba(142,255,213,0.25);
  position:relative;overflow:hidden;
}
.iw-wrap::before{
  content:'';position:absolute;top:-80px;right:-40px;
  width:220px;height:220px;
  background:radial-gradient(circle,rgba(142,255,213,0.15),transparent 70%);
  pointer-events:none;
}
.iw-intro{text-align:center;margin-bottom:22px;position:relative;z-index:1}
.iw-badge{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  color:var(--mint);text-transform:uppercase;font-weight:500;margin-bottom:6px;
}
.iw-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:22px;
  color:var(--ink);letter-spacing:-0.3px;
}
.iw-steps{display:flex;flex-direction:column;gap:14px;position:relative;z-index:1}
.iw-step{
  display:grid;grid-template-columns:1fr 1fr;gap:20px;align-items:center;
  padding:20px 22px;border-radius:16px;

  background:rgba(255,255,255,0.035);
  border:1px solid var(--border);
}
.iw-step-left{display:flex;flex-direction:column;gap:6px}
.iw-step-num{
  font-family:'DM Mono',monospace;font-size:12px;letter-spacing:2px;
  color:var(--mint);font-weight:500;
}
.iw-step-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:17px;
  color:var(--ink);letter-spacing:-0.2px;line-height:1.25;
}
.iw-step-desc{font-size:13.5px;line-height:1.65;color:var(--ink-soft)}
.iw-step-visual{display:flex;align-items:center;justify-content:center;min-height:180px}

/* ---- Mock Skool sidebar (Step 1) ---- */
.mock-sidebar{
  width:100%;max-width:260px;
  background:#fff;border-radius:14px;padding:12px;
  box-shadow:0 8px 28px rgba(0,0,0,0.25);
  font-family:'Nunito',sans-serif;
  color:#1a1530;
}
.mock-sb-banner{
  height:70px;border-radius:10px;margin-bottom:10px;
  background:linear-gradient(135deg,#b69cd8 0%,#7d5ca8 50%,#5a3f88 100%);
  display:flex;align-items:center;justify-content:center;
  position:relative;overflow:hidden;
}
.mock-sb-banner::before{
  content:'';position:absolute;top:20%;right:10%;width:20px;height:20px;
  background:radial-gradient(circle,#fff,transparent 70%);opacity:0.6;

}
.mock-sb-banner-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:10px;
  color:#fff;text-align:center;line-height:1.2;
}
.mock-sb-url{font-size:10px;color:#888;margin-bottom:8px}
.mock-sb-desc{display:flex;flex-direction:column;gap:4px;margin-bottom:10px}
.mock-sb-line{height:6px;background:#e8e3f0;border-radius:3px}
.mock-sb-stats{
  display:flex;justify-content:space-around;padding:8px 0;
  border-top:1px solid #eee;border-bottom:1px solid #eee;margin-bottom:8px;
}
.mock-sb-stat{text-align:center}
.mock-sb-stat-num{font-family:'Poppins',sans-serif;font-weight:700;font-size:13px;color:#1a1530;line-height:1}
.mock-sb-stat-lbl{font-size:8px;color:#888;margin-top:2px}
.mock-sb-avatars{display:flex;gap:-4px;margin-bottom:10px;justify-content:center}
.mock-sb-avatar{
  width:20px;height:20px;border-radius:50%;border:2px solid #fff;
  margin-left:-4px;
}
.mock-sb-avatar:first-child{margin-left:0}
.mock-sb-btn-wrap{position:relative}
.mock-sb-btn{
  padding:10px 14px;border:2px solid #e8a84d;border-radius:8px;
  text-align:center;font-family:'Nunito',sans-serif;font-weight:700;
  font-size:11px;color:#8a7355;letter-spacing:0.5px;
  animation:iw-pulse 2s ease-in-out infinite;
}
@keyframes iw-pulse{
  0%,100%{box-shadow:0 0 0 0 rgba(232,168,77,0.4)}
  50%{box-shadow:0 0 0 8px rgba(232,168,77,0)}
}

.mock-sb-arrow{
  position:absolute;top:50%;right:-90px;transform:translateY(-50%);
  font-family:'Fraunces',serif;font-style:italic;font-size:12px;
  color:var(--mint);white-space:nowrap;font-weight:600;
}

/* ---- Mock popup (Step 2) ---- */
.mock-popup{
  width:100%;max-width:300px;
  background:#fff;border-radius:14px;padding:20px 18px;
  box-shadow:0 12px 40px rgba(0,0,0,0.35);
  font-family:'Nunito',sans-serif;color:#1a1530;
}
.mock-pop-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:14px;
  color:#1a1530;margin-bottom:10px;
}
.mock-pop-body{
  font-size:11px;line-height:1.5;color:#444;margin-bottom:14px;
}
.mock-pop-pct{color:#22a566;font-weight:700}
.mock-pop-link-row{
  display:flex;gap:0;border:1px solid #e8e3f0;border-radius:6px;
  overflow:hidden;position:relative;align-items:stretch;
}
.mock-pop-link{
  flex:1;padding:8px 10px;font-size:9.5px;color:#5e8fd4;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  font-family:'DM Mono',monospace;
  display:flex;align-items:center;
}
.mock-pop-copy{

  padding:8px 14px;background:#f4d98a;color:#8a7355;
  font-weight:700;font-size:10px;letter-spacing:0.5px;
  display:flex;align-items:center;justify-content:center;
  animation:iw-pulse-gold 2s ease-in-out infinite;
}
@keyframes iw-pulse-gold{
  0%,100%{background:#f4d98a}
  50%{background:#ffd560}
}
.mock-pop-arrow{
  position:absolute;top:50%;right:-90px;transform:translateY(-50%);
  font-family:'Fraunces',serif;font-style:italic;font-size:12px;
  color:var(--mint);white-space:nowrap;font-weight:600;
}

/* ---- Mock "saved" confirmation (Step 3) ---- */
.mock-saved{
  display:flex;gap:14px;align-items:flex-start;
  width:100%;max-width:300px;
  padding:18px 20px;border-radius:14px;
  background:linear-gradient(135deg, rgba(142,255,213,0.2), rgba(142,255,213,0.08));
  border:1px solid rgba(142,255,213,0.4);
}
.mock-saved-check{
  width:32px;height:32px;border-radius:50%;
  background:var(--mint);color:#0a1024;
  display:flex;align-items:center;justify-content:center;
  font-weight:900;font-size:16px;flex-shrink:0;
  box-shadow:0 0 20px rgba(142,255,213,0.5);
}
.mock-saved-text{flex:1}
.mock-saved-title{

  font-family:'Poppins',sans-serif;font-weight:700;font-size:14px;
  color:var(--mint);margin-bottom:3px;
}
.mock-saved-sub{font-size:12.5px;color:var(--ink-soft);line-height:1.5}

.iw-outro{
  margin-top:16px;padding:14px 18px;border-radius:12px;
  background:rgba(142,255,213,0.08);
  border:1px dashed rgba(142,255,213,0.35);
  font-size:13px;line-height:1.6;color:var(--ink-soft);
  position:relative;z-index:1;
}
.iw-outro-dot{color:var(--mint);margin-right:6px;font-weight:700}

/* ======== Accordion ======== */
.concept-wrap{width:100%}
.accordion{
  border-radius:14px;overflow:hidden;
  background:rgba(255,255,255,0.04);
  border:1px solid var(--border);
  transition:all .25s;
}
.accordion:hover{background:rgba(255,255,255,0.06);border-color:var(--border-strong)}
.accordion.open{
  background:rgba(255,255,255,0.07);
  border-color:rgba(178,107,255,0.45);
  box-shadow:0 8px 24px rgba(178,107,255,0.12);
}
.accordion-btn{
  width:100%;display:flex;align-items:center;justify-content:space-between;
  gap:16px;padding:16px 20px;
  background:transparent;border:none;cursor:pointer;

  color:var(--ink);text-align:left;
  font-family:'Nunito',sans-serif;
}
.accordion-left{display:flex;align-items:center;gap:12px;flex:1}
.accordion-icon{font-size:18px;flex-shrink:0}
.accordion-headline{
  font-family:'Poppins',sans-serif;font-weight:700;font-size:15.5px;
  line-height:1.35;color:var(--ink);letter-spacing:-0.1px;
}
.accordion-chev{
  font-family:'DM Mono',monospace;font-size:22px;line-height:1;
  color:var(--purple-2);font-weight:400;
  transition:transform .25s;width:24px;text-align:center;
}
.accordion.open .accordion-chev{color:var(--pink)}
.accordion-panel{
  overflow:hidden;transition:max-height .35s cubic-bezier(.4,0,.2,1);
}
.accordion-body{
  padding:0 20px 18px;
  font-size:14.5px;line-height:1.75;color:var(--ink-soft);
  font-family:'Nunito',sans-serif;
}

/* ======== Pull Quote ======== */
.pullquote{
  position:relative;padding:28px 32px 28px 70px;
  background:linear-gradient(135deg, #0d0922, #1c1340, #0d0922);
  border-radius:18px;
  border:1px solid var(--border-strong);
  overflow:hidden;margin:4px 0;
}

.pullquote::before{
  content:'';position:absolute;top:-40px;right:-40px;
  width:140px;height:140px;
  background:radial-gradient(circle, rgba(255,107,193,0.2) 0%, transparent 70%);
  pointer-events:none;
}
.pullquote-mark{
  position:absolute;top:10px;left:18px;
  font-family:'Fraunces',serif;font-size:72px;line-height:1;
  color:var(--pink);opacity:0.5;font-weight:900;pointer-events:none;
}
.pullquote-text{
  position:relative;z-index:1;
  font-family:'Fraunces',serif;font-style:italic;font-weight:600;
  font-size:clamp(16px,2vw,20px);line-height:1.5;
  color:var(--ink);
}

/* ======== Callout ======== */
.callout{border-radius:16px;padding:22px 24px;margin:4px 0;position:relative;overflow:hidden}
.callout-white{
  background:var(--cream-2);color:var(--ink-dark);
  box-shadow:0 8px 28px rgba(178,107,255,0.15), 0 0 0 1px rgba(255,255,255,0.5) inset;
}
.callout-white .callout-headline{color:var(--ink-dark);font-family:'Poppins',sans-serif;font-weight:800;font-size:16px;margin-bottom:8px;letter-spacing:-0.1px}
.callout-white .callout-body{color:#4d4268;font-size:14px;line-height:1.7}
.callout-white::before{
  content:'';position:absolute;top:0;left:0;width:4px;height:100%;
  background:var(--holo);
}
.callout-gradient{
  background:linear-gradient(135deg, rgba(255,107,193,0.18), rgba(178,107,255,0.18));

  border:1px solid var(--border-strong);
  color:var(--ink);
}
.callout-gradient .callout-headline{color:var(--ink);font-family:'Poppins',sans-serif;font-weight:800;font-size:16px;margin-bottom:8px;letter-spacing:-0.1px}
.callout-gradient .callout-body{color:var(--ink-soft);font-size:14px;line-height:1.7}
.callout-gradient::before{
  content:'✦';position:absolute;top:14px;right:16px;
  color:var(--pink);opacity:0.5;font-size:16px;
}

/* ======== Path Picker ======== */
.pathpicker{
  padding:28px;border-radius:22px;
  background:linear-gradient(145deg, rgba(255,107,193,0.08), rgba(107,213,255,0.06));
  border:1px solid var(--border);
  position:relative;overflow:hidden;
}
.pathpicker::before{
  content:'';position:absolute;top:-60px;left:-30px;
  width:180px;height:180px;
  background:radial-gradient(circle,rgba(178,107,255,0.15),transparent 70%);
  pointer-events:none;
}
.pp-question{text-align:center;margin-bottom:22px;position:relative;z-index:1}
.pp-q-badge{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  color:var(--cyan);text-transform:uppercase;font-weight:500;margin-bottom:6px;
}
.pp-q-text{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:22px;
  color:var(--ink);letter-spacing:-0.3px;
}

.pp-options{display:flex;flex-direction:column;gap:10px;position:relative;z-index:1}
.pp-option{
  width:100%;padding:18px 22px;
  background:var(--cream-2);color:var(--ink-dark);
  border:2px solid transparent;border-radius:14px;
  cursor:pointer;transition:all .25s cubic-bezier(.34,1.56,.64,1);
  display:flex;align-items:center;justify-content:space-between;gap:14px;
  font-family:'Nunito',sans-serif;font-weight:700;font-size:15px;text-align:left;
  box-shadow:0 4px 16px rgba(178,107,255,0.12);
}
.pp-option:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(178,107,255,0.2)}
.pp-option.picked{
  background:var(--holo);color:#fff;border-color:#fff;
  box-shadow:0 8px 28px rgba(255,107,193,0.4);
}
.pp-option.dim{opacity:0.45;transform:scale(0.98)}
.pp-option-arrow{
  font-family:'DM Mono',monospace;font-size:18px;
  color:var(--purple);transition:transform .2s;
}
.pp-option.picked .pp-option-arrow{color:#fff;transform:translateX(4px)}

.pp-result{
  margin-top:20px;padding:22px 24px;
  background:linear-gradient(145deg, #1c1340 0%, #13092a 100%);
  border:1px solid var(--border-strong);
  border-radius:16px;
  animation:fadeup .45s cubic-bezier(.25,.9,.3,1);
  position:relative;z-index:1;
}
.pp-result-eyebrow{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;

  color:var(--mint);text-transform:uppercase;font-weight:500;margin-bottom:6px;
}
.pp-result-name{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:20px;
  background:var(--holo);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  margin-bottom:6px;letter-spacing:-0.2px;
}
.pp-result-tier{font-size:12.5px;color:var(--ink-soft);margin-bottom:16px}
.pp-result-tier strong{color:var(--pink-2)}
.pp-result-points{display:flex;flex-direction:column;gap:8px;margin-bottom:16px}
.pp-result-point{display:flex;gap:10px;font-size:13.5px;color:var(--ink-soft);line-height:1.5}
.pp-point-dot{color:var(--pink);flex-shrink:0;margin-top:1px;font-size:11px}
.pp-result-cta{
  font-family:'DM Mono',monospace;font-size:11px;letter-spacing:1.5px;
  color:var(--mint);text-transform:uppercase;font-weight:500;
  padding-top:12px;border-top:1px dashed rgba(142,255,213,0.3);
}

/* ======== Philosophy Triad (Day 1) ======== */
.triad-wrap{margin-top:22px}
.triad-intro{text-align:center;margin-bottom:16px}
.triad-badge{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  color:var(--mint);text-transform:uppercase;font-weight:500;
}
.triad-grid{
  display:grid;grid-template-columns:repeat(3,1fr);gap:14px;
  position:relative;padding:8px 0;
}
.triad-ring{
  position:absolute;inset:10% 12%;
  border-radius:50%;

  background:radial-gradient(ellipse, rgba(255,138,209,0.15), transparent 60%);
  pointer-events:none;z-index:0;
  animation:triad-pulse 4s ease-in-out infinite alternate;
}
@keyframes triad-pulse{
  0%{opacity:0.4;transform:scale(0.95)}
  100%{opacity:0.8;transform:scale(1.05)}
}
.triad-card{
  position:relative;z-index:1;
  background:var(--cream-2);color:var(--ink-dark);
  border-radius:18px;padding:22px 18px;text-align:center;
  box-shadow:0 8px 24px rgba(178,107,255,0.15), 0 0 0 1px rgba(255,255,255,0.5) inset;
  transition:all .3s cubic-bezier(.34,1.56,.64,1);
}
.triad-card:hover{transform:translateY(-4px) rotate(-1deg);box-shadow:0 14px 32px rgba(178,107,255,0.25)}
.triad-card:nth-child(2):hover{transform:translateY(-4px) rotate(0deg)}
.triad-card:nth-child(3):hover{transform:translateY(-4px) rotate(1deg)}
.triad-emoji{font-size:34px;line-height:1;margin-bottom:10px;filter:drop-shadow(0 2px 10px rgba(178,107,255,0.3))}
.triad-label{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:16px;
  color:var(--ink-dark);letter-spacing:-0.2px;margin-bottom:4px;
}
.triad-sub{
  font-family:'Fraunces',serif;font-style:italic;font-weight:500;
  font-size:12.5px;color:#6b5d8a;line-height:1.35;
}

/* ======== Chart Focus (Day 5) ======== */
.cf-wrap{margin-top:22px;padding:26px;border-radius:22px;
  background:linear-gradient(145deg, rgba(107,213,255,0.08), rgba(178,107,255,0.08));
  border:1px solid var(--border);position:relative;overflow:hidden;

}
.cf-wrap::before{
  content:'';position:absolute;top:-50px;right:-50px;
  width:160px;height:160px;
  background:radial-gradient(circle,rgba(142,255,213,0.12),transparent 70%);
  pointer-events:none;
}
.cf-intro{text-align:center;margin-bottom:16px;position:relative;z-index:1}
.cf-badge{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  color:var(--cyan);text-transform:uppercase;font-weight:500;margin-bottom:6px;
}
.cf-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:19px;
  color:var(--ink);letter-spacing:-0.3px;
}
.cf-grid{
  display:grid;grid-template-columns:repeat(3,1fr);gap:10px;
  position:relative;z-index:1;margin-bottom:18px;
}
.cf-focus-card{
  background:var(--cream-2);color:var(--ink-dark);
  border-radius:14px;padding:18px 14px;text-align:center;
  box-shadow:0 6px 18px rgba(178,107,255,0.15), 0 0 0 1px rgba(255,255,255,0.4) inset;
  transition:all .25s;position:relative;
}
.cf-focus-card::before{
  content:'';position:absolute;top:0;left:50%;transform:translateX(-50%);
  width:30%;height:3px;
  background:var(--holo);border-radius:0 0 6px 6px;
}
.cf-focus-card:hover{transform:translateY(-3px);box-shadow:0 10px 24px rgba(178,107,255,0.22)}

.cf-focus-num{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:1.5px;
  color:var(--purple);margin-bottom:6px;font-weight:500;
}
.cf-focus-label{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:17px;
  color:var(--ink-dark);letter-spacing:-0.2px;margin-bottom:4px;
}
.cf-focus-desc{
  font-family:'Fraunces',serif;font-style:italic;font-weight:500;
  font-size:12px;color:#6b5d8a;line-height:1.35;
}
.cf-skip-row{
  display:flex;align-items:center;gap:8px;flex-wrap:wrap;
  padding:14px 16px;border-radius:12px;
  background:rgba(0,0,0,0.2);border:1px dashed rgba(178,107,255,0.25);
  position:relative;z-index:1;
}
.cf-skip-label{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:1.5px;
  color:var(--ink-faint);text-transform:uppercase;font-weight:500;margin-right:4px;
}
.cf-skip-chip{
  font-size:11.5px;color:var(--ink-faint);
  padding:4px 10px;border-radius:50px;
  background:rgba(255,255,255,0.04);
  text-decoration:line-through;text-decoration-color:rgba(255,107,193,0.5);
  text-decoration-thickness:1.5px;
}

/* ======== Actions pane ======== */
.actions-pane{gap:12px}

.actions-lead{
  padding:18px 20px;border-radius:14px;
  background:linear-gradient(135deg, rgba(255,138,209,0.1), rgba(178,107,255,0.1));
  border:1px solid var(--border);
  margin-bottom:8px;
}
.actions-lead-badge{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  color:var(--pink-2);text-transform:uppercase;font-weight:500;margin-bottom:4px;
}
.actions-lead-text{font-size:13.5px;line-height:1.6;color:var(--ink-soft)}

.action-card{
  display:flex;gap:16px;padding:18px 22px;
  background:var(--cream-2);
  border-radius:14px;
  box-shadow:0 4px 18px rgba(178,107,255,0.1), 0 0 0 1px rgba(255,255,255,0.4) inset;
  transition:all .25s;
}
.action-card:hover{transform:translateX(4px);box-shadow:0 6px 24px rgba(178,107,255,0.18)}
.action-num{
  font-family:'DM Mono',monospace;font-size:14px;font-weight:500;
  color:var(--purple);
  min-width:32px;padding-top:2px;
  letter-spacing:1px;
}
.action-text{
  font-size:14.5px;line-height:1.65;color:var(--ink-dark);
  flex:1;font-family:'Nunito',sans-serif;font-weight:500;
}

/* ======== Prompt pane ======== */

.prompt-intro{font-size:14px;line-height:1.65;color:var(--ink-soft);padding:0 4px}
.prompt-box{
  background:linear-gradient(135deg, #0d0922, #1c1340, #0d0922);
  border-radius:18px;padding:26px;position:relative;
  border:1px solid var(--border-strong);overflow:hidden;
}
.prompt-box::before{
  content:'';position:absolute;top:-60px;right:-60px;
  width:180px;height:180px;
  background:radial-gradient(circle, rgba(255,107,193,0.18) 0%, transparent 70%);
  pointer-events:none;
}
.prompt-box::after{
  content:'';position:absolute;bottom:-40px;left:-40px;
  width:140px;height:140px;
  background:radial-gradient(circle, rgba(107,213,255,0.12) 0%, transparent 70%);
  pointer-events:none;
}
.prompt-hdr{
  display:flex;align-items:center;justify-content:space-between;
  margin-bottom:18px;position:relative;z-index:1;
}
.prompt-badge{
  font-family:'DM Mono',monospace;font-size:9px;letter-spacing:2.5px;
  text-transform:uppercase;color:var(--cyan);font-weight:500;
}
.prompt-copy-btn{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:0.5px;
  font-weight:600;color:#fff;background:var(--holo);
  padding:8px 16px;border-radius:8px;border:none;cursor:pointer;transition:all .15s;
  box-shadow:0 2px 12px rgba(178,107,255,0.4);
}

.prompt-copy-btn:hover{transform:translateY(-1px);box-shadow:0 4px 16px rgba(178,107,255,0.55)}
.prompt-text{
  font-family:'DM Mono',monospace;font-size:12px;line-height:1.9;
  color:rgba(245,240,255,0.78);white-space:pre-wrap;
  position:relative;z-index:1;
}

/* ======== Bottom + footer ======== */
.lesson-bottom{
  margin-top:40px;padding-top:28px;
  border-top:1px solid var(--border);
  display:flex;align-items:center;justify-content:space-between;gap:16px;
}
.bottom-done-btn{
  display:inline-flex;align-items:center;gap:8px;
  font-family:'Nunito',sans-serif;font-weight:800;font-size:14px;
  padding:14px 30px;border-radius:50px;border:none;cursor:pointer;transition:all .2s;
  letter-spacing:0.3px;
}
.bottom-done-btn.pending{
  background:var(--holo);color:#fff;
  box-shadow:0 6px 24px rgba(178,107,255,0.4),inset 0 1px 0 rgba(255,255,255,0.25);
}
.bottom-done-btn.pending:hover{transform:translateY(-1px);box-shadow:0 8px 28px rgba(178,107,255,0.55)}
.bottom-done-btn.complete{background:rgba(255,107,193,0.15);color:var(--pink);border:1px solid var(--border-strong)}
.bottom-next{
  display:inline-flex;align-items:center;gap:6px;
  font-size:13px;color:var(--ink-soft);cursor:pointer;transition:color .15s;
  background:none;border:none;font-family:'Nunito',sans-serif;font-weight:600;
}
.bottom-next:hover{color:var(--cyan)}


.lesson-footer{margin-top:52px;padding-top:28px;border-top:1px solid var(--border);text-align:center}
.lf-brand{font-family:'Poppins',sans-serif;font-weight:700;font-size:15px;color:var(--ink);margin-bottom:6px}
.lf-brand em{font-style:italic;background:var(--holo);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.lf-details{font-size:11px;color:var(--ink-faint);margin-bottom:4px}
.lf-links{font-size:11px;color:var(--ink-faint)}
.lf-links a{color:var(--purple-2);text-decoration:none}
.lf-links a:hover{color:var(--pink)}
.lf-credit{font-family:'DM Mono',monospace;font-size:9px;letter-spacing:2px;text-transform:uppercase;color:var(--ink-faint);margin-top:10px;opacity:0.7}

/* ======== Scrollbars ======== */
.side-list::-webkit-scrollbar,.main::-webkit-scrollbar{width:4px}
.side-list::-webkit-scrollbar-thumb,.main::-webkit-scrollbar-thumb{background:rgba(178,107,255,0.3);border-radius:2px}
.side-list::-webkit-scrollbar-track,.main::-webkit-scrollbar-track{background:transparent}

/* ======== Mobile ======== */
@media(max-width:900px){
  .tier-cards{grid-template-columns:1fr;gap:14px}
  .triad-grid{grid-template-columns:1fr;gap:12px}
  .cf-grid{grid-template-columns:1fr;gap:10px}
  .vip-ready-grid{grid-template-columns:1fr;gap:10px}
  .iw-step{grid-template-columns:1fr;gap:18px}
  .mock-sb-arrow,.mock-pop-arrow{position:static;transform:none;margin-top:8px;text-align:center;display:block}
}
@media(max-width:768px){
  .topbar-nav{gap:12px}
  .topbar-link{font-size:11px !important}
  .mobile-toggle{display:block}
  .layout{position:relative}
  .sidebar{position:absolute;left:0;top:0;bottom:0;z-index:100;transform:translateX(-100%);transition:transform .25s ease;box-shadow:4px 0 24px rgba(0,0,0,0.5)}
  .sidebar.open{transform:translateX(0)}
  .sidebar-overlay{display:none;position:absolute;inset:0;background:rgba(0,0,0,0.6);z-index:99}
  .sidebar-overlay.show{display:block}
  .main-inner{padding:28px 22px 80px}

  .lesson-top{flex-direction:column;gap:10px}
  .lesson-bottom{flex-direction:column;gap:12px;align-items:stretch}
  .bottom-done-btn{justify-content:center}
  .bottom-next{justify-content:center}
  .tabs{margin-left:-6px;margin-right:-6px;padding-left:4px;padding-right:4px}
  .tab{padding:9px 14px;font-size:12px}
  .accordion-headline{font-size:14.5px}
  .hero-text{font-size:17px}
  .pullquote{padding:24px 22px 24px 60px}
}


/* ======================================================================
   NEW COMPONENTS FOR V9
   ====================================================================== */

/* ===== MISSION CARD (Day 1) ===== */
.mission-wrap{margin-top:32px}
.mission-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--pink);margin-bottom:12px;display:flex;align-items:center;gap:6px;
}
.mission-card{
  position:relative;
  background:linear-gradient(135deg, #1a0e2e 0%, #0f0620 60%, #1a0e2e 100%);
  border:1px solid var(--border-strong);
  border-radius:24px;
  padding:38px 40px 42px;
  overflow:hidden;
  display:grid;grid-template-columns:120px 1fr;gap:28px;align-items:center;
}

.mission-card::before{
  content:'';position:absolute;inset:0;
  background:
    radial-gradient(ellipse at 30% 120%, rgba(255,138,209,0.28) 0%, transparent 55%),
    radial-gradient(ellipse at 70% -10%, rgba(142,255,213,0.12) 0%, transparent 50%);
  pointer-events:none;
}
.mission-flame-bg{position:relative;z-index:1;display:flex;align-items:center;justify-content:center}
.mission-flame-bg svg{width:100%;max-width:120px;height:auto;filter:drop-shadow(0 0 24px rgba(255,138,209,0.4))}
.mission-body{position:relative;z-index:1}
.mission-line-1{
  font-family:'Fraunces',serif;font-weight:600;font-style:italic;
  font-size:22px;line-height:1.3;color:var(--ink);margin-bottom:10px;
  letter-spacing:-0.3px;
}
.mission-hl{
  background:var(--holo);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  font-weight:700;font-style:normal;
}
.mission-hl-alt{
  color:var(--mint);font-weight:700;font-style:normal;
}
.mission-line-2{
  font-size:14.5px;line-height:1.7;color:var(--ink-soft);margin-bottom:22px;
}
.mission-divider{
  height:1px;background:linear-gradient(90deg, transparent, var(--border-strong), transparent);
  margin:4px 0 18px;
}
.mission-line-3{
  font-size:13.5px;line-height:1.7;color:var(--ink-soft);margin-bottom:14px;

  font-family:'Nunito',sans-serif;
}
.mission-punch{
  font-family:'Poppins',sans-serif;font-weight:900;font-style:italic;
  font-size:24px;letter-spacing:-0.3px;
  background:var(--holo);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  line-height:1.2;
}

/* ===== ABOUT FOUNDER CARD (Day 1) ===== */
.aa-wrap{margin-top:30px}
.aa-card{
  position:relative;
  background:linear-gradient(135deg, var(--cream-2) 0%, var(--cream) 100%);
  border-radius:20px;
  padding:26px 30px 26px 26px;
  display:grid;grid-template-columns:88px 1fr;gap:22px;align-items:center;
  box-shadow:0 12px 40px rgba(178,107,255,0.18), 0 2px 6px rgba(0,0,0,0.2);
  overflow:hidden;
}
.aa-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:3px;
  background:var(--holo);
}
.aa-avatar{
  position:relative;
  width:88px;height:88px;
  border-radius:50%;
  padding:3px;
  background:var(--holo);
  flex-shrink:0;

}
.aa-avatar-inner{
  width:100%;height:100%;border-radius:50%;
  background:linear-gradient(135deg, #1a0e2e 0%, #10172e 100%);
  display:flex;align-items:center;justify-content:center;
  position:relative;overflow:hidden;
}
.aa-avatar-inner::before{
  content:'';position:absolute;inset:0;
  background:
    radial-gradient(circle at 30% 30%, rgba(255,138,209,0.3) 0%, transparent 50%),
    radial-gradient(circle at 70% 70%, rgba(142,255,213,0.2) 0%, transparent 50%);
}
.aa-initials{
  position:relative;z-index:1;
  font-family:'Fraunces',serif;font-weight:700;font-style:italic;
  font-size:30px;
  background:var(--holo);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  letter-spacing:-1px;
}
.aa-sparkle{
  position:absolute;top:-2px;right:-4px;
  font-size:18px;color:var(--pink);
  filter:drop-shadow(0 0 6px rgba(255,107,193,0.6));
  animation:aaSparkle 2.5s ease-in-out infinite;
}
@keyframes aaSparkle{
  0%,100%{transform:scale(1) rotate(0deg);opacity:0.9}
  50%{transform:scale(1.15) rotate(15deg);opacity:1}
}
.aa-body{min-width:0}

.aa-eyebrow{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2.5px;
  text-transform:uppercase;font-weight:500;
  color:#b26bff;margin-bottom:10px;
}
.aa-bio{
  font-size:14.5px;line-height:1.7;color:var(--ink-dark);
  font-family:'Nunito',sans-serif;font-weight:500;
}
.aa-bio strong{
  font-weight:800;color:#b26bff;
}
.aa-sig{
  margin-top:10px;
  font-family:'Fraunces',serif;font-weight:400;font-style:italic;
  font-size:13px;color:var(--ink-dark);opacity:0.7;letter-spacing:0.2px;
}

/* ===== OLD BARGAIN CARD (Day 1) ===== */
.bargain-wrap{margin-top:30px}
.bargain-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--cyan);margin-bottom:12px;
}
.bargain-card{
  position:relative;
  background:
    linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%),
    linear-gradient(135deg, #12192e, #0e1428);
  border:1px solid var(--border);
  border-radius:20px;

  padding:36px 40px;
  overflow:hidden;
}
.bargain-card::before{
  content:'';position:absolute;inset:0;
  background-image:
    repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,107,193,0.025) 20px, rgba(255,107,193,0.025) 21px);
  pointer-events:none;
}
.bargain-header{position:relative;z-index:1;display:flex;align-items:center;gap:16px;margin-bottom:16px}
.bargain-stamp{
  font-family:'DM Mono',monospace;font-weight:500;font-size:11px;letter-spacing:3px;
  color:#ff6bc1;border:2px solid #ff6bc1;border-radius:4px;
  padding:4px 10px;transform:rotate(-8deg);opacity:0.75;
}
.bargain-title{
  font-family:'Fraunces',serif;font-weight:700;font-size:30px;
  color:var(--ink);letter-spacing:-0.5px;
  text-decoration:line-through;
  text-decoration-color:rgba(255,107,193,0.55);
  text-decoration-thickness:2px;
}
.bargain-body{
  position:relative;z-index:1;
  font-size:15.5px;line-height:1.75;color:var(--ink-soft);margin-bottom:22px;
}
.bargain-forms{position:relative;z-index:1;margin-bottom:22px}
.bargain-form-label{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2px;
  text-transform:uppercase;color:var(--ink-faint);margin-bottom:10px;font-weight:500;
}
.bargain-form-tags{display:flex;flex-wrap:wrap;gap:7px}

.b-tag{
  font-size:12px;font-weight:600;
  padding:6px 12px;border-radius:100px;
  background:rgba(255,107,193,0.08);
  border:1px solid rgba(255,107,193,0.25);
  color:var(--pink-2);
  letter-spacing:0.2px;
}
.bargain-break{
  position:relative;z-index:1;
  padding-top:18px;border-top:1px solid var(--border);
  display:flex;justify-content:center;
}
.bargain-break-line{
  font-family:'Poppins',sans-serif;font-weight:800;font-style:italic;
  font-size:20px;
  background:var(--holo);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  letter-spacing:-0.3px;
}

/* ===== VALUES TRIAD (Day 1) ===== */
.values-wrap{margin-top:32px}
.values-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--mint);margin-bottom:8px;
}
.values-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:20px;
  color:var(--ink);margin-bottom:18px;letter-spacing:-0.3px;
}

.values-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.value-card{
  position:relative;
  background:var(--card-2);
  border:1px solid var(--border);
  border-radius:18px;
  padding:24px 22px;
  overflow:hidden;
  transition:all .2s;
}
.value-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:2px;
  background:var(--holo);
}
.value-card.value-pink::before{background:linear-gradient(90deg,#ff6bc1,#ff8ad1)}
.value-card.value-mint::before{background:linear-gradient(90deg,#8effd5,#6bd5ff)}
.value-card.value-cyan::before{background:linear-gradient(90deg,#6bd5ff,#b26bff)}
.value-card:hover{transform:translateY(-2px);border-color:var(--border-strong)}
.value-icon{font-size:28px;margin-bottom:14px}
.value-headline{display:flex;flex-direction:column;gap:2px;margin-bottom:14px}
.value-over{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:22px;
  color:var(--ink);letter-spacing:-0.3px;line-height:1.1;
}
.value-over-sep{
  font-family:'DM Mono',monospace;font-size:9px;letter-spacing:2.5px;
  text-transform:uppercase;color:var(--ink-faint);font-weight:500;
  margin:2px 0;
}
.value-under{
  font-family:'Fraunces',serif;font-weight:400;font-style:italic;
  font-size:16px;color:var(--ink-soft);opacity:0.7;

  text-decoration:line-through;text-decoration-thickness:1px;
  text-decoration-color:rgba(245,240,255,0.35);
}
.value-body{
  font-size:13px;line-height:1.7;color:var(--ink-soft);
}

/* ===== CATEGORY MAP (Day 1) ===== */
.catmap-wrap{margin-top:30px}
.catmap-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--purple-2);margin-bottom:8px;
}
.catmap-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:20px;
  color:var(--ink);margin-bottom:16px;letter-spacing:-0.3px;
}
.catmap-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
.catmap-card{
  background:var(--card-2);
  border:1px solid var(--border);
  border-radius:14px;
  padding:18px 14px;
  text-align:center;
  transition:all .2s;
  position:relative;
  overflow:hidden;
}
.catmap-card::before{
  content:'';position:absolute;top:0;left:0;right:0;height:2px;
}

.catmap-purple::before{background:linear-gradient(90deg,#b26bff,#c78fff)}
.catmap-pink::before{background:linear-gradient(90deg,#ff6bc1,#ff8ad1)}
.catmap-lime::before{background:linear-gradient(90deg,#d4ff00,#8effd5)}
.catmap-cyan::before{background:linear-gradient(90deg,#6bd5ff,#b26bff)}
.catmap-mint::before{background:linear-gradient(90deg,#8effd5,#d4ff00)}
.catmap-card:hover{transform:translateY(-2px);border-color:var(--border-strong)}
.catmap-emoji{font-size:26px;margin-bottom:8px}
.catmap-name{
  font-family:'Poppins',sans-serif;font-weight:700;font-size:13px;
  color:var(--ink);margin-bottom:6px;letter-spacing:-0.2px;line-height:1.2;
}
.catmap-desc{
  font-size:11.5px;line-height:1.5;color:var(--ink-soft);
}

/* ===== FIRE STREAK CARD (Day 1) ===== */
.fire-wrap{margin-top:30px}
.fire-card{
  background:linear-gradient(135deg, rgba(255,107,193,0.08) 0%, rgba(178,107,255,0.08) 100%);
  border:1px solid var(--border);
  border-radius:20px;
  padding:28px 32px;
  display:grid;grid-template-columns:1fr auto;gap:32px;align-items:center;
  overflow:hidden;position:relative;
}
.fire-left{position:relative;z-index:1}
.fire-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--pink);margin-bottom:6px;
}
.fire-title{

  font-family:'Poppins',sans-serif;font-weight:800;font-size:18px;
  color:var(--ink);margin-bottom:10px;letter-spacing:-0.3px;
}
.fire-body{
  font-size:13.5px;line-height:1.7;color:var(--ink-soft);
}
.fire-visual{
  position:relative;width:220px;min-width:220px;
  display:flex;flex-direction:column;align-items:center;
}
.fire-bars{
  display:flex;align-items:flex-end;gap:3px;
  width:220px;height:70px;padding:6px;
  background:rgba(0,0,0,0.15);border-radius:10px;
  border:1px solid var(--border);
}
.fire-bar{
  flex:1;background:linear-gradient(180deg, #ff6bc1, #b26bff);
  border-radius:2px;opacity:0;
  animation:fireBarUp .5s ease forwards;
  box-shadow:0 0 6px rgba(255,107,193,0.4);
}
@keyframes fireBarUp{
  from{opacity:0;transform:scaleY(0.3);transform-origin:bottom}
  to{opacity:1;transform:scaleY(1);transform-origin:bottom}
}
.fire-streak-label{
  font-family:'DM Mono',monospace;font-size:9px;letter-spacing:2px;
  text-transform:uppercase;color:var(--ink-faint);margin-top:6px;font-weight:500;
}
.fire-emoji-float{
  position:absolute;top:-4px;right:-6px;

  font-size:28px;
  animation:fireFloat 2.4s ease-in-out infinite;
  filter:drop-shadow(0 0 10px rgba(255,107,193,0.6));
}
@keyframes fireFloat{
  0%,100%{transform:translateY(0) rotate(-3deg)}
  50%{transform:translateY(-6px) rotate(3deg)}
}

/* ===== ABOUT PAGE RECORDING GUIDE (Day 1) ===== */
.recguide-wrap{margin-top:32px;border:1px dashed rgba(178,107,255,0.4);border-radius:16px;overflow:hidden}
.recguide-banner{
  display:flex;align-items:center;justify-content:space-between;gap:14px;
  padding:18px 22px;cursor:pointer;
  background:linear-gradient(135deg, rgba(199,143,255,0.08), rgba(107,213,255,0.06));
  transition:background .2s;
}
.recguide-banner:hover{background:linear-gradient(135deg, rgba(199,143,255,0.14), rgba(107,213,255,0.1))}
.recguide-banner-left{display:flex;align-items:center;gap:14px;flex:1}
.recguide-icon{
  width:42px;height:42px;border-radius:12px;
  background:var(--holo);display:flex;align-items:center;justify-content:center;font-size:20px;
  box-shadow:0 4px 14px rgba(178,107,255,0.4);
}
.recguide-eyebrow{
  font-family:'DM Mono',monospace;font-size:9px;letter-spacing:2px;
  text-transform:uppercase;color:var(--purple-2);font-weight:500;margin-bottom:3px;
}
.recguide-title{
  font-family:'Poppins',sans-serif;font-weight:700;font-size:14.5px;
  color:var(--ink);letter-spacing:-0.2px;
}

.recguide-chev{
  font-family:'Poppins',sans-serif;font-weight:400;font-size:24px;color:var(--ink-soft);
  width:32px;height:32px;display:flex;align-items:center;justify-content:center;
  border-radius:50%;background:rgba(255,255,255,0.04);
}
.recguide-body{
  padding:22px 28px 28px;
  background:rgba(15,9,34,0.5);
  border-top:1px solid var(--border);
}
.recguide-intro{
  font-size:14px;line-height:1.7;color:var(--ink-soft);margin-bottom:22px;
  padding:14px 18px;background:rgba(255,255,255,0.02);border-radius:10px;
  border-left:3px solid var(--purple);
}
.recguide-timeline{display:flex;flex-direction:column;gap:10px}
.recguide-row{
  display:grid;grid-template-columns:44px 1fr;gap:14px;
  padding:14px 16px;background:rgba(255,255,255,0.02);border-radius:10px;
  border:1px solid var(--border);
}
.recguide-n{
  font-family:'DM Mono',monospace;font-weight:600;font-size:14px;
  color:var(--purple-2);text-align:center;padding-top:2px;letter-spacing:0.5px;
}
.recguide-beat-top{display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin-bottom:5px}
.recguide-beat{
  font-family:'Poppins',sans-serif;font-weight:700;font-size:14px;
  color:var(--ink);letter-spacing:-0.2px;
}
.recguide-time{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:1.5px;

  color:var(--cyan);font-weight:500;text-transform:uppercase;flex-shrink:0;
}
.recguide-note{
  font-size:13px;line-height:1.65;color:var(--ink-soft);
}
.recguide-outro{
  margin-top:18px;padding:14px 18px;
  background:linear-gradient(135deg, rgba(255,107,193,0.06), rgba(142,255,213,0.04));
  border-radius:10px;font-size:13px;line-height:1.65;color:var(--ink-soft);
  border:1px solid var(--border);
}

/* ===== PATH CONVERGENCE (Day 2) ===== */
.pc-wrap{margin-top:30px}
.pc-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--pink);margin-bottom:12px;
}
.pc-visual{
  background:linear-gradient(135deg, #0e1428 0%, #161e3a 100%);
  border:1px solid var(--border);
  border-radius:18px;
  padding:26px 30px;
  overflow:hidden;
}
.pc-visual svg{width:100%;height:auto;display:block}
.pc-caption{
  margin-top:14px;font-size:13.5px;line-height:1.7;color:var(--ink-soft);
  font-style:italic;text-align:center;padding:0 18px;
}


/* ===== PRIMARY + SUPPORTING (Day 2) ===== */
.ps-wrap{margin-top:30px}
.ps-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--cyan);margin-bottom:14px;
}
.ps-cards{
  display:grid;grid-template-columns:1fr 50px 1fr;gap:14px;align-items:stretch;
}
.ps-card{
  background:var(--card-2);
  border:1px solid var(--border);
  border-radius:18px;
  padding:22px 24px;
  position:relative;overflow:hidden;
  transition:all .2s;
}
.ps-card.ps-primary{border-color:rgba(255,107,193,0.4)}
.ps-card.ps-primary::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#ff6bc1,#b26bff)}
.ps-card.ps-support{border-color:rgba(107,213,255,0.4)}
.ps-card.ps-support::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,#6bd5ff,#8effd5)}
.ps-card-label{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2px;
  text-transform:uppercase;color:var(--ink-faint);font-weight:500;margin-bottom:8px;
}
.ps-card-title{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:22px;
  color:var(--ink);margin-bottom:10px;letter-spacing:-0.3px;
}
.ps-card-body{
  font-size:13.5px;line-height:1.65;color:var(--ink-soft);

}
.ps-connector{display:flex;align-items:center;justify-content:center}
.ps-plus{
  font-family:'Poppins',sans-serif;font-weight:300;font-size:36px;
  color:var(--purple-2);opacity:0.7;
}
.ps-footer{
  margin-top:16px;text-align:center;
  font-family:'Fraunces',serif;font-style:italic;font-size:15px;
  color:var(--ink-soft);
}

/* ===== INFINITE VS FINITE (Day 3) ===== */
.ivf-wrap{margin-top:30px}
.ivf-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--mint);margin-bottom:14px;
}
.ivf-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.ivf-card{
  background:var(--card-2);
  border:1px solid var(--border);
  border-radius:18px;
  padding:26px 26px 24px;
  text-align:center;position:relative;overflow:hidden;
}
.ivf-card.ivf-infinite{border-top:3px solid #b26bff}
.ivf-card.ivf-finite{border-top:3px solid #ff6bc1}
.ivf-svg{margin-bottom:14px}
.ivf-svg svg{width:120px;height:80px}
.ivf-label{

  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2px;
  text-transform:uppercase;color:var(--ink-faint);font-weight:500;margin-bottom:4px;
}
.ivf-offer{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:18px;
  color:var(--ink);margin-bottom:10px;letter-spacing:-0.3px;
}
.ivf-body{
  font-size:13px;line-height:1.7;color:var(--ink-soft);
}
.ivf-footer{
  margin-top:16px;text-align:center;
  font-family:'Fraunces',serif;font-style:italic;font-size:15px;
  color:var(--ink-soft);
}

/* ===== SAME TOOL TWO POSITIONS (Day 4) ===== */
.sttp-wrap{margin-top:30px}
.sttp-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--cyan);margin-bottom:14px;
}
.sttp-diagram{
  background:linear-gradient(135deg, #0e1428, #161e3a);
  border:1px solid var(--border);border-radius:18px;
  padding:28px 24px;
}
.sttp-diagram svg{width:100%;height:auto;max-height:180px;display:block}
.sttp-caption{
  margin-top:14px;font-size:13.5px;line-height:1.7;color:var(--ink-soft);
  font-style:italic;text-align:center;padding:0 18px;

}

/* ===== TREASURE GRID (Day 4) ===== */
.tg-wrap{margin-top:30px}
.tg-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--purple-2);margin-bottom:14px;
}
.tg-grid{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}
.tg-tile{
  aspect-ratio:1;
  background:var(--card-2);
  border:1px solid var(--border);
  border-radius:12px;
  padding:10px 6px;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;
  text-align:center;
  transition:all .2s;
  opacity:0;
  animation:tgIn .4s ease forwards;
}
@keyframes tgIn{
  from{opacity:0;transform:scale(0.85)}
  to{opacity:1;transform:scale(1)}
}
.tg-tile:hover{transform:translateY(-2px);border-color:var(--border-strong)}
.tg-tile.tg-more{
  background:linear-gradient(135deg, rgba(255,107,193,0.12), rgba(178,107,255,0.12));
  border-color:var(--border-strong);
}
.tg-e{font-size:20px}

.tg-n{
  font-family:'Nunito',sans-serif;font-weight:700;font-size:10.5px;
  color:var(--ink);line-height:1.2;letter-spacing:-0.1px;
}
.tg-caption{
  margin-top:14px;font-size:13.5px;line-height:1.7;color:var(--ink-soft);
  font-style:italic;text-align:center;
}

/* ===== NODE ARROW (Day 5) ===== */
.na-wrap{margin-top:30px}
.na-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--mint);margin-bottom:14px;
}
.na-diagram{
  background:linear-gradient(135deg, #0e1428, #161e3a);
  border:1px solid var(--border);border-radius:18px;
  padding:24px 20px;
}
.na-diagram svg{width:100%;height:auto;max-height:150px;display:block}
.na-caption{
  margin-top:14px;font-size:13.5px;line-height:1.7;color:var(--ink-soft);
  font-style:italic;text-align:center;padding:0 18px;
}

/* ===== HALF-STARTED VS SHIPPED (Day 6) ===== */
.hss-wrap{margin-top:30px}
.hss-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;

  color:var(--pink);margin-bottom:14px;
}
.hss-grid{
  display:grid;grid-template-columns:1fr 60px 1fr;gap:14px;align-items:center;
  background:linear-gradient(135deg, #0e1428, #161e3a);
  border:1px solid var(--border);border-radius:18px;
  padding:28px 24px;
}
.hss-side{display:flex;flex-direction:column;gap:14px;align-items:center}
.hss-side-label{
  font-family:'DM Mono',monospace;font-size:10px;letter-spacing:2px;
  text-transform:uppercase;color:var(--ink-faint);font-weight:500;
}
.hss-tiles{
  display:grid;grid-template-columns:repeat(5,1fr);gap:6px;width:100%;
}
.hss-tile-half{
  background:rgba(245,240,255,0.04);
  border:1px dashed rgba(245,240,255,0.15);
  border-radius:6px;
  height:38px;padding:6px;
  display:flex;align-items:center;
}
.hss-tile-bar{
  height:4px;background:rgba(245,240,255,0.25);border-radius:100px;
}
.hss-side-caption{
  font-size:12px;line-height:1.6;color:var(--ink-faint);
  text-align:center;font-style:italic;
}
.hss-arrow{display:flex;align-items:center;justify-content:center}
.hss-arrow svg{width:44px;height:44px;filter:drop-shadow(0 0 8px rgba(255,107,193,0.4))}

.hss-shipped{
  background:linear-gradient(135deg, rgba(255,107,193,0.12), rgba(142,255,213,0.08));
  border:1px solid var(--border-strong);
  border-radius:12px;
  padding:20px 18px;width:100%;
  display:flex;flex-direction:column;gap:7px;align-items:center;
  box-shadow:0 8px 24px rgba(178,107,255,0.15);
  position:relative;
}
.hss-shipped-check{
  position:absolute;top:-10px;right:-10px;
  width:28px;height:28px;border-radius:50%;
  background:var(--holo);color:#fff;
  display:flex;align-items:center;justify-content:center;
  font-size:14px;font-weight:700;
  box-shadow:0 4px 12px rgba(178,107,255,0.5);
}
.hss-shipped-bar{
  width:100%;height:6px;background:rgba(245,240,255,0.25);border-radius:100px;
}
.hss-shipped-bar.full{background:var(--holo);box-shadow:0 0 10px rgba(255,107,193,0.4)}
.hss-ship .hss-side-caption{color:var(--mint);font-style:normal;font-weight:600}

/* ===== REFERRAL MATH HERO (Day 7) ===== */
.rm-wrap{margin-top:30px}
.rm-badge{
  font-family:'DM Mono',monospace;font-size:10px;
  letter-spacing:2.5px;text-transform:uppercase;font-weight:500;
  color:var(--mint);margin-bottom:14px;
}
.rm-rows{display:flex;flex-direction:column;gap:10px}
.rm-row{

  display:grid;grid-template-columns:60px 1fr 30px 1.4fr;gap:14px;align-items:center;
  padding:18px 22px;
  background:var(--card-2);
  border:1px solid var(--border);
  border-radius:14px;
  position:relative;overflow:hidden;
}
.rm-row::before{content:'';position:absolute;top:0;bottom:0;left:0;width:4px}
.rm-mint::before{background:linear-gradient(180deg,#8effd5,#6bd5ff)}
.rm-pink::before{background:linear-gradient(180deg,#ff6bc1,#ff8ad1)}
.rm-purple::before{background:linear-gradient(180deg,#b26bff,#c78fff)}
.rm-num{
  font-family:'Poppins',sans-serif;font-weight:900;font-size:40px;
  background:var(--holo);
  -webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;
  text-align:center;line-height:1;
}
.rm-label{
  font-size:14px;color:var(--ink-soft);line-height:1.4;
}
.rm-label strong{color:var(--ink);font-weight:700}
.rm-equal{
  font-family:'DM Mono',monospace;font-size:22px;color:var(--ink-faint);text-align:center;
}
.rm-result{
  font-family:'Poppins',sans-serif;font-weight:800;font-size:16px;
  color:var(--ink);letter-spacing:-0.2px;line-height:1.3;
}
.rm-footer{
  margin-top:16px;text-align:center;
  font-family:'Fraunces',serif;font-style:italic;font-size:15px;
  color:var(--ink-soft);

}

/* ===== MOBILE RESPONSIVE FOR NEW COMPONENTS ===== */
@media(max-width:900px){
  .mission-card{grid-template-columns:1fr;gap:18px;padding:28px 24px;text-align:center}
  .mission-flame-bg{max-width:90px;margin:0 auto}
  .mission-line-1{font-size:18px}
  .mission-punch{font-size:20px}
  .aa-card{grid-template-columns:72px 1fr;gap:16px;padding:22px 22px 22px 20px}
  .aa-avatar{width:72px;height:72px}
  .aa-initials{font-size:26px}
  .aa-bio{font-size:13.5px;line-height:1.65}
  .values-grid{grid-template-columns:1fr;gap:12px}
  .catmap-grid{grid-template-columns:repeat(2,1fr)}
  .fire-card{grid-template-columns:1fr;gap:20px;padding:24px}
  .fire-visual{width:100%;max-width:280px;margin:0 auto}
  .fire-bars{width:100%;max-width:260px}
  .ps-cards{grid-template-columns:1fr;gap:12px}
  .ps-connector{padding:6px 0}
  .ps-plus{transform:rotate(90deg)}
  .ivf-grid{grid-template-columns:1fr;gap:12px}
  .tg-grid{grid-template-columns:repeat(3,1fr)}
  .hss-grid{grid-template-columns:1fr;gap:18px;padding:24px 20px}
  .hss-arrow{transform:rotate(90deg)}
  .rm-row{grid-template-columns:50px 1fr;grid-template-rows:auto auto;gap:8px 12px;padding:16px 18px}
  .rm-num{grid-row:span 2;font-size:32px}
  .rm-equal{display:none}
  .rm-result{font-size:14px}
  .bargain-card{padding:28px 24px}
  .bargain-title{font-size:24px}
  .bargain-header{flex-wrap:wrap}
  .recguide-body{padding:20px}

  .recguide-row{grid-template-columns:34px 1fr;padding:12px 14px}
}
@media(max-width:600px){
  .catmap-grid{grid-template-columns:1fr}
  .tg-grid{grid-template-columns:repeat(2,1fr)}
  .bargain-stamp{font-size:10px;padding:3px 8px}
  .aa-card{grid-template-columns:1fr;text-align:center;padding:24px 22px 22px;gap:14px}
  .aa-avatar{margin:0 auto}
}

`;

ReactDOM.createRoot(document.getElementById("root")).render(<StartHereCourse />);
