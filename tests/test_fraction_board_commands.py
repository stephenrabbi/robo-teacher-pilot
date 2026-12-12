import unittest
from fraction_board_commands import fraction_board_command

class FractionCommandTests(unittest.TestCase):
    def test_supported(self):
        for phrase,n,d in [
            ("Show me one-half",1,2),
            ("Show me why two-thirds is equivalent to four-sixths",2,3),
            ("Illustrate three quarters",3,4),
            ("Show 6/8 and 9/12",3,4),
            ("Draw 1/4",1,4),
            ("Visualise one third",1,3)]:
            with self.subTest(phrase=phrase):
                self.assertEqual(fraction_board_command(phrase),{"type":"fraction_board","numerator":n,"denominator":d})
    def test_rejected(self):
        for phrase in ["Show 1/2 and 2/3","Show 1/0","Show five fifths","Show 1/5","What is two thirds?","Show me a picture",None,"show "+"x"*2000]:
            with self.subTest(phrase=phrase):
                self.assertIsNone(fraction_board_command(phrase))
if __name__ == "__main__":
    unittest.main()
