type Section = {
  title: string;
  video?: string;
  exercises: { name: string; reps: string; cue: string; slug?: string; alt?: string }[];
};

// From Coach Jay Johnson's videos, not the SAM PDFs.
export const WARM_UP: { sections: Section[] } = {
  "sections": [
    {
      "title": "Lunge Matrix",
      "video": "GJo7_MiRLkU",
      "exercises": [
        {
          "name": "Forward Lunge",
          "reps": "10",
          "cue": "Stand tall, opposite arm and leg. Bring the heel to your butt as you step through."
        },
        {
          "name": "Lunge with Twist",
          "reps": "10",
          "cue": "Stay tall and twist toward the front leg."
        },
        {
          "name": "Lateral Lunge",
          "reps": "10",
          "cue": "Step to the side and sit down over that leg."
        },
        {
          "name": "Back and to the Side Lunge",
          "reps": "10",
          "cue": "Step back at a 45° angle. Stay tall."
        },
        {
          "name": "Backward Lunge",
          "reps": "10",
          "cue": "Kick your butt, then reach the leg back. Opposite arm and leg."
        }
      ]
    },
    {
      "title": "Leg Swings",
      "video": "korxBhGzzJE",
      "exercises": [
        {
          "name": "Forward/Backward Leg Swing",
          "reps": "10",
          "cue": "Hold a wall, fence or tree. Swing the leg front to back."
        },
        {
          "name": "Side-to-Side Leg Swing",
          "reps": "10",
          "cue": "Swing the leg across your body. Keep the hips from rotating."
        },
        {
          "name": "Hurdle Trail-Leg Forward",
          "reps": "10",
          "cue": "Bring the foot up to hip height and forward over an imaginary hurdle."
        },
        {
          "name": "Hurdle Trail-Leg Backward",
          "reps": "10",
          "cue": "Same hurdle, in reverse."
        },
        {
          "name": "Bent-Knee Side-to-Side Leg Swing",
          "reps": "10",
          "cue": "Drive the knee across your body."
        },
        {
          "name": "Bent-Knee Forward/Backward Leg Swing",
          "reps": "10",
          "cue": "Knee bent, and swing faster than the first one."
        }
      ]
    }
  ]
};

// Generated from stretches/DRAWINGS.md (names/reps from the SAM PDFs). Edit here from now on.
export const ROUTINES: { phase: number; day: string; sections: Section[] }[] = [
  {
    "phase": 1,
    "day": "easy",
    "sections": [
      {
        "title": "Planks",
        "exercises": [
          {
            "name": "Prone Plank",
            "reps": "10 seconds",
            "slug": "prone-plank",
            "cue": "Straight line, head to heels.",
            "alt": "Person holding a forearm plank, body straight from head to heels."
          },
          {
            "name": "Side Plank",
            "reps": "10 seconds",
            "slug": "side-plank",
            "cue": "Hips up, don't let them sag.",
            "alt": "Person in a side plank on one forearm, hips lifted, top hand on hip."
          }
        ]
      },
      {
        "title": "Hips & glutes",
        "exercises": [
          {
            "name": "Double Hip Bridge",
            "reps": "6",
            "slug": "double-hip-bridge",
            "cue": "Push through the heels, squeeze the glutes.",
            "alt": "Two panels: a person lies on their back with knees bent, then lifts their hips into a bridge."
          },
          {
            "name": "Clams",
            "reps": "6",
            "slug": "clams",
            "cue": "Feet together, open the knee.",
            "alt": "Person lying on their side with knees bent, opening the top knee while the feet stay together."
          },
          {
            "name": "Reverse Clams",
            "reps": "6",
            "slug": "reverse-clams",
            "cue": "Knees together, lift the foot.",
            "alt": "Person lying on their side with knees together, lifting the top foot upward."
          },
          {
            "name": "Reverse Air Clams",
            "reps": "6",
            "slug": "reverse-air-clams",
            "cue": "Knee stays up and still. Lift the foot.",
            "alt": "Person lying on their side, top knee held in the air, raising the top foot."
          },
          {
            "name": "Lateral Leg Raise",
            "reps": "6 (each: toe in, toe natural, toe out)",
            "slug": "lateral-leg-raise",
            "cue": "Do the set three ways: toe in, toe natural, toe out.",
            "alt": "Person lying on their side, raising their straight top leg."
          }
        ]
      },
      {
        "title": "All fours",
        "exercises": [
          {
            "name": "Donkey Kicks",
            "reps": "8",
            "slug": "donkey-kicks",
            "cue": "Sole to the sky, back flat.",
            "alt": "Person on hands and knees, kicking one bent leg up behind with the sole facing up."
          },
          {
            "name": "Donkey Whips",
            "reps": "8",
            "slug": "donkey-whips",
            "cue": "Back, out to the side, knee to elbow.",
            "alt": "Two panels: a person on hands and knees sweeps a straight leg from behind out to the side, then pulls the knee forward toward their elbow."
          },
          {
            "name": "Fire Hydrants",
            "reps": "8",
            "slug": "fire-hydrants",
            "cue": "Lift out to the side, hips square.",
            "alt": "Person on hands and knees, seen from behind, lifting one bent leg out to the side."
          },
          {
            "name": "Knee Circles Forward",
            "reps": "8",
            "slug": "knee-circles-forward",
            "cue": "Draw a big circle with your knee.",
            "alt": "Person on hands and knees drawing a big circle with one bent knee, arrow showing forward direction."
          },
          {
            "name": "Knee Circles Backward",
            "reps": "8",
            "slug": "knee-circles-backward",
            "cue": "Same circle, reverse direction.",
            "alt": "Person on hands and knees drawing a big circle with one bent knee, arrow showing backward direction."
          },
          {
            "name": "Cat Cow",
            "reps": "5 Cycles",
            "slug": "cat-cow",
            "cue": "Round up, then let the belly drop. That's 1 cycle.",
            "alt": "Two panels: a person on hands and knees rounds their back up, then lets their belly sag and lifts their head."
          }
        ]
      }
    ]
  },
  {
    "phase": 1,
    "day": "hard",
    "sections": [
      {
        "title": "Planks",
        "exercises": [
          {
            "name": "Prone Plank",
            "reps": "20 seconds",
            "slug": "prone-plank",
            "cue": "Straight line, head to heels.",
            "alt": "Person holding a forearm plank, body straight from head to heels."
          },
          {
            "name": "Side Plank",
            "reps": "20 seconds",
            "slug": "side-plank",
            "cue": "Hips up, don't let them sag.",
            "alt": "Person in a side plank on one forearm, hips lifted, top hand on hip."
          },
          {
            "name": "Supine Plank",
            "reps": "10 seconds",
            "slug": "supine-plank",
            "cue": "Hips up, body straight.",
            "alt": "Person lying face up on their forearms, hips lifted in a straight line to the heels."
          }
        ]
      },
      {
        "title": "Legs & hips",
        "exercises": [
          {
            "name": "Split Squat",
            "reps": "5 each leg",
            "slug": "split-squat",
            "cue": "Straight down, straight up. Then switch legs.",
            "alt": "Two panels: a person stands in a split stance, then lowers until their back knee nearly touches the ground."
          },
          {
            "name": "Side Walk Squat",
            "reps": "5 each leg",
            "slug": "side-walk-squat",
            "cue": "Stay low. Step out, step together.",
            "alt": "Two panels: a person in a half squat steps one foot out to the side while staying low."
          },
          {
            "name": "Good Morning",
            "reps": "8",
            "slug": "good-morning",
            "cue": "Push hips back, keep a flat back.",
            "alt": "Two panels: a person stands tall, then bends forward from the hips with a flat back."
          },
          {
            "name": "Bird Dog",
            "reps": "5",
            "slug": "bird-dog",
            "cue": "Opposite arm and leg. Reach long.",
            "alt": "Person on hands and knees reaching one arm forward and the opposite leg back."
          },
          {
            "name": "Clams",
            "reps": "8",
            "slug": "clams",
            "cue": "Feet together, open the knee.",
            "alt": "Person lying on their side with knees bent, opening the top knee while the feet stay together."
          },
          {
            "name": "Reverse Clams",
            "reps": "8",
            "slug": "reverse-clams",
            "cue": "Knees together, lift the foot.",
            "alt": "Person lying on their side with knees together, lifting the top foot upward."
          },
          {
            "name": "Reverse Air Clams",
            "reps": "8",
            "slug": "reverse-air-clams",
            "cue": "Knee stays up and still. Lift the foot.",
            "alt": "Person lying on their side, top knee held in the air, raising the top foot."
          },
          {
            "name": "Lateral Leg Raise",
            "reps": "8 (each: toe in, toe natural, toe out)",
            "slug": "lateral-leg-raise",
            "cue": "Do the set three ways: toe in, toe natural, toe out.",
            "alt": "Person lying on their side, raising their straight top leg."
          }
        ]
      },
      {
        "title": "All fours",
        "exercises": [
          {
            "name": "Donkey Kicks",
            "reps": "8",
            "slug": "donkey-kicks",
            "cue": "Sole to the sky, back flat.",
            "alt": "Person on hands and knees, kicking one bent leg up behind with the sole facing up."
          },
          {
            "name": "Donkey Whips",
            "reps": "8",
            "slug": "donkey-whips",
            "cue": "Back, out to the side, knee to elbow.",
            "alt": "Two panels: a person on hands and knees sweeps a straight leg from behind out to the side, then pulls the knee forward toward their elbow."
          },
          {
            "name": "Fire Hydrants",
            "reps": "8",
            "slug": "fire-hydrants",
            "cue": "Lift out to the side, hips square.",
            "alt": "Person on hands and knees, seen from behind, lifting one bent leg out to the side."
          },
          {
            "name": "Knee Circles Forward",
            "reps": "8",
            "slug": "knee-circles-forward",
            "cue": "Draw a big circle with your knee.",
            "alt": "Person on hands and knees drawing a big circle with one bent knee, arrow showing forward direction."
          },
          {
            "name": "Knee Circles Backward",
            "reps": "8",
            "slug": "knee-circles-backward",
            "cue": "Same circle, reverse direction.",
            "alt": "Person on hands and knees drawing a big circle with one bent knee, arrow showing backward direction."
          },
          {
            "name": "Cat Cow",
            "reps": "5 Cycles",
            "slug": "cat-cow",
            "cue": "Round up, then let the belly drop. That's 1 cycle.",
            "alt": "Two panels: a person on hands and knees rounds their back up, then lets their belly sag and lifts their head."
          }
        ]
      }
    ]
  },
  {
    "phase": 2,
    "day": "easy",
    "sections": [
      {
        "title": "Planks",
        "exercises": [
          {
            "name": "Prone Plank",
            "reps": "20 seconds",
            "slug": "prone-plank",
            "cue": "Straight line, head to heels.",
            "alt": "Person holding a forearm plank, body straight from head to heels."
          },
          {
            "name": "Side Plank",
            "reps": "20 seconds",
            "slug": "side-plank",
            "cue": "Hips up, don't let them sag.",
            "alt": "Person in a side plank on one forearm, hips lifted, top hand on hip."
          },
          {
            "name": "Supine Plank",
            "reps": "10 seconds",
            "slug": "supine-plank",
            "cue": "Hips up, body straight.",
            "alt": "Person lying face up on their forearms, hips lifted in a straight line to the heels."
          }
        ]
      },
      {
        "title": "Hips & glutes",
        "exercises": [
          {
            "name": "Single Leg Bridge",
            "reps": "8",
            "slug": "single-leg-bridge",
            "cue": "Keep the hips level.",
            "alt": "Two panels: a person lies on their back with one leg raised, then lifts their hips using the other leg."
          },
          {
            "name": "Clams",
            "reps": "8",
            "slug": "clams",
            "cue": "Feet together, open the knee.",
            "alt": "Person lying on their side with knees bent, opening the top knee while the feet stay together."
          },
          {
            "name": "Reverse Clams",
            "reps": "8",
            "slug": "reverse-clams",
            "cue": "Knees together, lift the foot.",
            "alt": "Person lying on their side with knees together, lifting the top foot upward."
          },
          {
            "name": "Reverse Air Clams",
            "reps": "8",
            "slug": "reverse-air-clams",
            "cue": "Knee stays up and still. Lift the foot.",
            "alt": "Person lying on their side, top knee held in the air, raising the top foot."
          },
          {
            "name": "Lateral Leg Raise",
            "reps": "8 (each: toe in, toe natural, toe out)",
            "slug": "lateral-leg-raise",
            "cue": "Do the set three ways: toe in, toe natural, toe out.",
            "alt": "Person lying on their side, raising their straight top leg."
          }
        ]
      },
      {
        "title": "All fours & floor",
        "exercises": [
          {
            "name": "Donkey Kicks",
            "reps": "8",
            "slug": "donkey-kicks",
            "cue": "Sole to the sky, back flat.",
            "alt": "Person on hands and knees, kicking one bent leg up behind with the sole facing up."
          },
          {
            "name": "Donkey Whips",
            "reps": "8",
            "slug": "donkey-whips",
            "cue": "Back, out to the side, knee to elbow.",
            "alt": "Two panels: a person on hands and knees sweeps a straight leg from behind out to the side, then pulls the knee forward toward their elbow."
          },
          {
            "name": "Fire Hydrants",
            "reps": "8",
            "slug": "fire-hydrants",
            "cue": "Lift out to the side, hips square.",
            "alt": "Person on hands and knees, seen from behind, lifting one bent leg out to the side."
          },
          {
            "name": "Knee Circles Forward",
            "reps": "8",
            "slug": "knee-circles-forward",
            "cue": "Draw a big circle with your knee.",
            "alt": "Person on hands and knees drawing a big circle with one bent knee, arrow showing forward direction."
          },
          {
            "name": "Knee Circles Backward",
            "reps": "8",
            "slug": "knee-circles-backward",
            "cue": "Same circle, reverse direction.",
            "alt": "Person on hands and knees drawing a big circle with one bent knee, arrow showing backward direction."
          },
          {
            "name": "Lower Body Crawl",
            "reps": "10",
            "slug": "lower-body-crawl",
            "cue": "Slide the knee up toward the elbow.",
            "alt": "Seen from above: a person lies face down and slides one knee out to the side and up toward their elbow."
          },
          {
            "name": "Iron Cross",
            "reps": "10",
            "slug": "iron-cross",
            "cue": "Shoulders down, swing the leg across.",
            "alt": "Seen from above: a person lies on their back with arms out wide and swings one straight leg across toward the opposite hand."
          },
          {
            "name": "Australian Crawl",
            "reps": "10",
            "slug": "australian-crawl",
            "cue": "Swim freestyle on the ground.",
            "alt": "Person lying face down doing a freestyle swimming stroke, one arm forward and one at their hip."
          },
          {
            "name": "Iron Cross (again)",
            "reps": "10",
            "slug": "iron-cross",
            "cue": "Shoulders down, swing the leg across.",
            "alt": "Seen from above: a person lies on their back with arms out wide and swings one straight leg across toward the opposite hand."
          },
          {
            "name": "Groiners",
            "reps": "10",
            "slug": "groiners",
            "cue": "Windshield wipers: knees side to side.",
            "alt": "Person sitting with hands behind them, dropping both bent knees to one side, then the other."
          },
          {
            "name": "Cat Cow",
            "reps": "5 Cycles",
            "slug": "cat-cow",
            "cue": "Round up, then let the belly drop. That's 1 cycle.",
            "alt": "Two panels: a person on hands and knees rounds their back up, then lets their belly sag and lifts their head."
          }
        ]
      }
    ]
  },
  {
    "phase": 2,
    "day": "hard",
    "sections": [
      {
        "title": "Warm-up drills",
        "exercises": [
          {
            "name": "Skipping Forward",
            "reps": "30 Meters",
            "slug": "skipping-forward",
            "cue": "Drive the knee, swing the arm.",
            "alt": "Person skipping forward with one knee driven high and the opposite arm swinging up."
          },
          {
            "name": "Skipping Side to Side",
            "reps": "30 Meters",
            "slug": "skipping-side-to-side",
            "cue": "Bouncy skips, swing the arms side to side.",
            "alt": "Person skipping with their arms swinging up across their body."
          },
          {
            "name": "Lateral Shuffle",
            "reps": "10 Each Direction",
            "slug": "lateral-shuffle",
            "cue": "Stay low, don't cross your feet.",
            "alt": "Person in a low athletic stance shuffling sideways."
          },
          {
            "name": "Forward Walking Lunge",
            "reps": "5 Each Side",
            "slug": "forward-walking-lunge",
            "cue": "Step long, drop the back knee, walk it forward.",
            "alt": "Two panels: a person steps forward into a deep lunge."
          },
          {
            "name": "Wide Outs",
            "reps": "10",
            "slug": "wide-outs",
            "cue": "Quick hop: feet in, feet out.",
            "alt": "Two panels: a person in a half squat hops their feet from narrow to wide."
          },
          {
            "name": "Mountain Climbers (In)",
            "reps": "10",
            "slug": "mountain-climbers-in",
            "cue": "Drive the foot up to your hands, switch.",
            "alt": "Person in a high plank driving one foot forward to their hands."
          },
          {
            "name": "Lateral Lunge",
            "reps": "10",
            "slug": "lateral-lunge",
            "cue": "Step wide, sit into the hip.",
            "alt": "Two panels: a person stands, then steps wide to one side and bends that knee while the other leg stays straight."
          },
          {
            "name": "Wave Lunges",
            "reps": "10",
            "slug": "wave-lunges",
            "cue": "Stay low and wave side to side.",
            "alt": "Two panels: a person in a wide stance shifts their weight low from one bent knee to the other."
          }
        ]
      },
      {
        "title": "Core",
        "exercises": [
          {
            "name": "Prone Plank",
            "reps": "25 seconds",
            "slug": "prone-plank",
            "cue": "Straight line, head to heels.",
            "alt": "Person holding a forearm plank, body straight from head to heels."
          },
          {
            "name": "Side Plank",
            "reps": "25 seconds",
            "slug": "side-plank",
            "cue": "Hips up, don't let them sag.",
            "alt": "Person in a side plank on one forearm, hips lifted, top hand on hip."
          },
          {
            "name": "Supine Plank",
            "reps": "25 seconds",
            "slug": "supine-plank",
            "cue": "Hips up, body straight.",
            "alt": "Person lying face up on their forearms, hips lifted in a straight line to the heels."
          },
          {
            "name": "V-Sit",
            "reps": "10 Seconds",
            "slug": "v-sit",
            "cue": "Long back, hold steady.",
            "alt": "Person balancing on their seat with straight legs raised, body in a V shape."
          },
          {
            "name": "Superman",
            "reps": "10",
            "slug": "superman",
            "cue": "Lift arms and legs together, then lower.",
            "alt": "Person lying face down, lifting their arms, chest and legs off the ground."
          },
          {
            "name": "V-Sit (again)",
            "reps": "10 Seconds",
            "slug": "v-sit",
            "cue": "Long back, hold steady.",
            "alt": "Person balancing on their seat with straight legs raised, body in a V shape."
          }
        ]
      },
      {
        "title": "Legs & hips",
        "exercises": [
          {
            "name": "Split Squat",
            "reps": "5 each leg",
            "slug": "split-squat",
            "cue": "Straight down, straight up. Then switch legs.",
            "alt": "Two panels: a person stands in a split stance, then lowers until their back knee nearly touches the ground."
          },
          {
            "name": "Side Walk Squat",
            "reps": "5 each leg",
            "slug": "side-walk-squat",
            "cue": "Stay low. Step out, step together.",
            "alt": "Two panels: a person in a half squat steps one foot out to the side while staying low."
          },
          {
            "name": "Good Morning",
            "reps": "8",
            "slug": "good-morning",
            "cue": "Push hips back, keep a flat back.",
            "alt": "Two panels: a person stands tall, then bends forward from the hips with a flat back."
          },
          {
            "name": "Bird Dog",
            "reps": "5",
            "slug": "bird-dog",
            "cue": "Opposite arm and leg. Reach long.",
            "alt": "Person on hands and knees reaching one arm forward and the opposite leg back."
          },
          {
            "name": "Clams",
            "reps": "8",
            "slug": "clams",
            "cue": "Feet together, open the knee.",
            "alt": "Person lying on their side with knees bent, opening the top knee while the feet stay together."
          },
          {
            "name": "Reverse Clams",
            "reps": "8",
            "slug": "reverse-clams",
            "cue": "Knees together, lift the foot.",
            "alt": "Person lying on their side with knees together, lifting the top foot upward."
          },
          {
            "name": "Reverse Air Clams",
            "reps": "8",
            "slug": "reverse-air-clams",
            "cue": "Knee stays up and still. Lift the foot.",
            "alt": "Person lying on their side, top knee held in the air, raising the top foot."
          },
          {
            "name": "Lateral Leg Raise",
            "reps": "8 (each: toe in, toe natural, toe out)",
            "slug": "lateral-leg-raise",
            "cue": "Do the set three ways: toe in, toe natural, toe out.",
            "alt": "Person lying on their side, raising their straight top leg."
          }
        ]
      },
      {
        "title": "All fours & floor",
        "exercises": [
          {
            "name": "Donkey Kicks",
            "reps": "8",
            "slug": "donkey-kicks",
            "cue": "Sole to the sky, back flat.",
            "alt": "Person on hands and knees, kicking one bent leg up behind with the sole facing up."
          },
          {
            "name": "Donkey Whips",
            "reps": "8",
            "slug": "donkey-whips",
            "cue": "Back, out to the side, knee to elbow.",
            "alt": "Two panels: a person on hands and knees sweeps a straight leg from behind out to the side, then pulls the knee forward toward their elbow."
          },
          {
            "name": "Fire Hydrants",
            "reps": "8",
            "slug": "fire-hydrants",
            "cue": "Lift out to the side, hips square.",
            "alt": "Person on hands and knees, seen from behind, lifting one bent leg out to the side."
          },
          {
            "name": "Knee Circles Forward",
            "reps": "8",
            "slug": "knee-circles-forward",
            "cue": "Draw a big circle with your knee.",
            "alt": "Person on hands and knees drawing a big circle with one bent knee, arrow showing forward direction."
          },
          {
            "name": "Knee Circles Backward",
            "reps": "8",
            "slug": "knee-circles-backward",
            "cue": "Same circle, reverse direction.",
            "alt": "Person on hands and knees drawing a big circle with one bent knee, arrow showing backward direction."
          },
          {
            "name": "Lower Body Crawl",
            "reps": "10",
            "slug": "lower-body-crawl",
            "cue": "Slide the knee up toward the elbow.",
            "alt": "Seen from above: a person lies face down and slides one knee out to the side and up toward their elbow."
          },
          {
            "name": "Iron Cross",
            "reps": "10",
            "slug": "iron-cross",
            "cue": "Shoulders down, swing the leg across.",
            "alt": "Seen from above: a person lies on their back with arms out wide and swings one straight leg across toward the opposite hand."
          },
          {
            "name": "Australian Crawl",
            "reps": "10",
            "slug": "australian-crawl",
            "cue": "Swim freestyle on the ground.",
            "alt": "Person lying face down doing a freestyle swimming stroke, one arm forward and one at their hip."
          },
          {
            "name": "Iron Cross (again)",
            "reps": "10",
            "slug": "iron-cross",
            "cue": "Shoulders down, swing the leg across.",
            "alt": "Seen from above: a person lies on their back with arms out wide and swings one straight leg across toward the opposite hand."
          },
          {
            "name": "Groiners",
            "reps": "10",
            "slug": "groiners",
            "cue": "Windshield wipers: knees side to side.",
            "alt": "Person sitting with hands behind them, dropping both bent knees to one side, then the other."
          },
          {
            "name": "Cat Cow",
            "reps": "5 Cycles",
            "slug": "cat-cow",
            "cue": "Round up, then let the belly drop. That's 1 cycle.",
            "alt": "Two panels: a person on hands and knees rounds their back up, then lets their belly sag and lifts their head."
          }
        ]
      }
    ]
  }
];
