# How a body really stands, sits, falls and lies (every chat, every scene with a person)

**User, 2027-01-02, on a knocked-out boxer with one arm bent in the air:** "How would he have one arm in the air, bent and stiff, staying there if he's knocked out? How do you not think when you make the videos? Why are the arms square? Put them in natural positions." And on a man who tipped over in one piece: "don't make him fall down like a stick, make him fall down like a real human being, with visible joints."

## 1. The question for EVERY body part, in every shot
**"What is holding this up?"** There are only three good answers: a muscle that has a reason right now, something under it, or nothing, and then it HANGS or LIES.
Go through: head, left arm, left hand, right arm, right hand, back, left leg, right leg. For each raised part, finish the sentence "He holds it there because ...". No reason = let it drop.
Then do the pose yourself in your mind for 5 seconds. Would it hurt, would you fall over, would you look silly? Then it is wrong.

## 2. What each state looks like
| State | Head | Arms and hands | Back and legs | Never |
|---|---|---|---|---|
| **Out cold, asleep, dead weight** | lies on the floor or on his own arm, turned to one side, eyes closed, jaw loose | both LIE on the floor, a little bent, each in another direction; fingers half open | lies on the side or belly, hips and shoulders both touch the floor; one knee bent more than the other | anything in the air, two arms the same, 90 degree elbows, straight as a plank |
| **Hurt, out of breath** | hangs forward | one hand on the knee or the floor carries the weight, the other holds the place that hurts or hangs | round back, one knee down | both arms wide, a fist in the air |
| **Shocked** | goes back a little, chin in, eyes wide, mouth nearly closed | stop where they were, or come slowly to the chest | weight goes to the back foot | arms thrown up, gaping mouth |
| **Afraid** | low between raised shoulders | close to the body, elbows in, one hand in front | small, turned half away | open chest |
| **Angry** | forward, chin down | down along the body, hands closed, or one finger points | leans 5-10 degrees in, feet wide | hands on hips at a real threat |
| **Calm and strong** | level, moves last | in the pockets or hanging; one hand does one thing | straight, weight on one leg | fiddling, leaning back from the other person |
| **Sad, ashamed** | down, eyes to the floor | hang in front, one hand holds the other arm | round, feet close together | gestures |
| **Happy, proud** | up | one clear gesture, then back down | chest open, heels may lift | the same arm up for more than 1 s |
| **Sitting** | over the hips | on the legs, the table or an armrest | hips at the height of the seat, knees bent 90, feet on the floor | legs that stick out like a doll |
| **Waiting, listening** | turned to who speaks | hang, in a pocket, or hold an object | weight on one leg, one knee soft | two straight arms a bit away from the body |
| **Carrying something heavy** | goes the other way | straight, pulled down by it | leans away from the weight, knees bent | bent elbows, upright back |
| **On the phone** | tilted to the phone | elbow close to the ribs, the other hand free | may walk | phone not touching the ear |

**Arms are never square.** An elbow of exactly 90 degrees, a forearm exactly flat or upright, or two arms that mirror each other looks like a puppet. Relaxed elbows are 150-170 degrees. Make left and right different by at least 15 degrees.

## 3. Falling down, joint by joint (about 0.75 s; `fall` in `video/src/co/Film.tsx`)
| Time | What gives way | What you see |
|---|---|---|
| 0 | the hit | head goes first, chest follows, arms stay behind |
| +0.1 to +0.25 | the KNEES | he sinks straight down, back still almost upright, arms drop, head falls forward |
| +0.25 to +0.5 | the HIPS | knees on the floor, the body tips to one side, one hand reaches DOWN to the floor too late |
| +0.5 to +0.7 | shoulder, then head | hip, shoulder, head touch the floor one after another, never together |
| +0.7 to +1.0 | nothing holds any more | a small bounce, the last arm slides down and lies still |
Awake and tripping: the hands come forward first and reach the floor before the chest. Pushed: the hips go back first, he sits down, then the back.
Not one turn of the whole drawing around the feet. That is the stick.

## 4. Getting the coordinates right in the kit
- `R` and `L` turn WITH the chest. Lying down (lean about 108) x+ points to the FLOOR, y- points past the head, y+ points to the feet. An arm on the floor: `{x: 70, y: -360}` (past the head), `{x: 120, y: 330}` (in front of the belly).
- Kneeling (lean 24): a hanging arm is `{x: -70, y: 430}`, not `{x: -215, y: 190}`; that one is stuck in the air.
- The floor is where the lowest part is. Look: is there air between hip, shoulder or head and the floor?
- A big object (bucket, hat, towel) lands on the head only after the head has reached its place.

- **Phone at the ear of a big man:** the kit's `phoneToEar` ends a head away from his ear, because x grows with the shoulders. Use `ear` from `co/Film.tsx` (`x: -104, u: 0.68`): hand at the ear, elbow DOWN.
- Elbow sticks out flat to the side: the hand is right above the shoulder and both halves of the arm are equally long. Make the upper arm look shorter (`u` 0.68).
- Money, a cup, a towel: open the still and check that the FINGERS are at the object, not the elbow or the sleeve.
- **Numbers that look natural (dog3, all stills looked at large; code `dg/Film2.tsx`, `dg/sets.tsx`):**
  - Hands up for the police: `{x: ∓196, y: -14, h: ±186, s: "open", u: 0.74}`, `sh: 10`. The elbows hang at the ribs. With `y: -60` and no `u` the arms made a square.
  - Hands on the head in panic: `{x: ∓116, y: -156, h: ±152, s: "flat", u: 0.9}`. The palms LIE on the hair; 30 further out they hang in the air beside it.
  - Holding something on the head: `{x: ∓122, y: -262, h: ±136, s: "flat", touch: "hand"}`, draw the thing, then `<TouchHand>` with the same props, so that the hands lie ON it. Otherwise it floats between two hands.
  - A big cheque or sign in two hands: `{x: ∓205, y: 330, u: 0.8, f: 0.86}`, `sh: 6`. Elbows low, not out like wings.
  - Pointing at something behind you: one finger up beside the shoulder, `{x: 205, y: -60, h: 172, s: "point", u: 0.8}`, not an open hand waving over the head.
  - Phone on a person with a smaller head (the officer): `{x: -124, y: 34, h: 172, u: 0.66}`. Higher up he holds it at his eye.
  - Fists of a determined person standing between others: `{x: ∓152, y: 412}`; wider pushes into the neighbours.
- After a punch the arm goes back (`rest` in `co/Film.tsx`, 0.3 s after the hit). An arm that stays out during the next sentence looks frozen.

- Ready-made poses (2027-01-02): `stand`, `slump`, `fists`, `handsClasped`, `handsPockets`, `crossArms`, `holdPhone` hang naturally. Avoid `handsOnHips` and `thumbToSelf` (flat forearm, mirrored elbows); `cheer` at most 0.9 s.

## 4b. Found in ONE film by looking at every second (coach1, 2027-01-02)
Square flexing arm after a punch; a shrug with the elbows inside the shirt; arm left out after each punch; both arms thrown out when a phone rings; a phone held in the air next to the head; a winner with a square arm; money growing out of an elbow; a bucket landing before the man had sunk down.
All of these were in a film that had "passed". **Expect 5 to 10 of them in every first render, and go and find them.** None found = not looked well enough.
dog3, the next film we went through: 8 again (hands up like a square, wings at the cheque, a bucket floating between two hands, hands beside the head, a phone at the eye, a waving arm, fists in the neighbours, and the name tag DAD over the little brother). It had passed too.

## 5. Look at it, body part by body part
Open the still LARGE. Write one line per person for the BODY list of the quality check: where is each hand and why, what carries the weight. Writing it down is the check; "looks fine" is how the arm in the air got through.
