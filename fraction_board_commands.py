"""Conservative, deterministic visualisation of explicitly named fractions."""
import re
from math import gcd

_WORDS = {"one":1,"two":2,"three":3,"four":4,"five":5,"six":6,"seven":7,"eight":8,"nine":9,"ten":10,"eleven":11,"twelve":12}
_DENOMS = {"half":2,"halves":2,"third":3,"thirds":3,"quarter":4,"quarters":4,"fourth":4,"fourths":4,"fifth":5,"fifths":5,"sixth":6,"sixths":6,"seventh":7,"sevenths":7,"eighth":8,"eighths":8,"ninth":9,"ninths":9,"tenth":10,"tenths":10,"eleventh":11,"elevenths":11,"twelfth":12,"twelfths":12}
_PATTERN = re.compile(r"\b(\d{1,2})\s*/\s*(\d{1,2})\b|\b("+"|".join(_WORDS)+r")[ -]+("+"|".join(_DENOMS)+r")\b")

def fraction_board_command(text):
    if not isinstance(text,str) or not text or len(text)>2000:
        return None
    text=text.lower()
    if not re.search(r"\b(show|draw|illustrate|visualise|visualize|equivalent|equivalence|represent)\b",text):
        return None
    fractions=[]
    for m in _PATTERN.finditer(text):
        n,d=(int(m[1]),int(m[2])) if m[1] else (_WORDS[m[3]],_DENOMS[m[4]])
        if not 0<n<d<=12:
            return None
        g=gcd(n,d)
        fractions.append((n//g,d//g))
    if not fractions or len(set(fractions))!=1:
        return None
    n,d=fractions[0]
    if not 2<=d<=4:
        return None
    return {"type":"fraction_board","numerator":n,"denominator":d}
