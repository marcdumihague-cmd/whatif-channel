"""Are both vote letters really SAID? (user, 2027-01-01: the end of debt1 was "...while he sleeps? or B?", the A was missing; also in jail1, blind1, will1)"""
import re


def letters_ok(text: str, heard: str) -> bool:
    t, h = (" ".join(re.sub(r"[^a-z0-9 ]", " ", s.lower()).split()) for s in (text, heard))
    if "option a" in t: return "option a" in h and re.search(r"option (b|be|bee)\b", h) is not None
    return not re.search(r"\ba or b$", t) or re.search(r"\ba or (b|be|bee)$", h) is not None


assert letters_ok("Run? Or hide? A or B?", "Run or hide, A or B.") and letters_ok("Just a line.", "anything")
assert not letters_ok("Take it while he sleeps? A or B?", "take it while he sleeps or be")
assert letters_ok("Option A: run. Or option B: hide?", "Option A, run, or option B, hide.") and not letters_ok("Option A: run. Or option B: hide?", "Run, or option B, hide.")
