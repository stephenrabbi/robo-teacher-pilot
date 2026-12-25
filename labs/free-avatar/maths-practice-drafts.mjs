// Independently authored, low-stakes checks against existing repository topic slots.
// Original questions, not WAEC/NECO papers.
const rows={
 JSS1:[
 ['Whole Numbers','Calculate 38 + 47.',['85','75','815','95'],0,'38 + 40 = 78; 78 + 7 = 85.'],
 ['Factors, Multiples, LCM & HCF','What is the highest common factor of 12 and 18?',['3','6','12','36'],1,'Their common factors are 1, 2, 3 and 6; the greatest is 6.'],
 ['Fractions','Calculate 2/7 + 3/7.',['5/14','6/7','5/7','1/7'],2,'The denominators agree, so add the numerators: 5/7.'],
 ['Estimation','Estimate 198 + 403 by rounding each number to the nearest hundred.',['500','610','700','600'],3,'198 rounds to 200 and 403 to 400; sum 600.'],
 ['Decimals & Approximation','Round 4.768 to two decimal places.',['4.77','4.76','4.8','4.70'],0,'The third decimal digit is 8, so round 4.76 up to 4.77.'],
 ['Number Bases (Binary)','What is binary 1011 in base ten?',['9','11','13','15'],1,'1×8 + 0×4 + 1×2 + 1×1 = 11.'],
 ['Positive & Negative Integers','Calculate −7 + 12.',['−19','−5','5','19'],2,'Moving 12 units up from −7 reaches 5.'],
 ['Introductory Algebra','Simplify 3a + 5a.',['15a','8a²','2a','8a'],3,'The terms are like terms, so add the coefficients: 8a.'],
 ['Simple Equations','Solve x + 7 = 19.',['12','26','19','7'],0,'Subtract 7 from both sides: x = 12.'],
 ['Plane Shapes & Mensuration','Find the area of a rectangle 8 cm by 3 cm.',['22 cm²','24 cm²','11 cm²','16 cm²'],1,'Area = length × width = 8×3 = 24 cm².'],
 ['3D Shapes & Volume','Find the volume of a cube of edge 4 cm.',['12 cm³','16 cm³','64 cm³','48 cm³'],2,'Volume = 4×4×4 = 64 cm³.'],
 ['Angles & Construction','Two adjacent angles form a straight line. One is 65°. Find the other.',['25°','125°','65°','115°'],3,'Angles on a straight line total 180°; 180−65=115°.'],
 ['Data Presentation','A table gives red 8, blue 5, green 7. How many observations in total?',['20','15','13','19'],0,'Add the frequencies: 8+5+7=20.'],
 ['Mean, Median & Mode','Find the median of 3, 8, 5, 9, 2.',['3','5','8','9'],1,'In order: 2,3,5,8,9. The middle value is 5.']
 ],
 JSS2:[
 ['Standard Form','Write 52000 in standard form.',['52 × 10³','0.52 × 10⁵','5.2 × 10⁴','5.2 × 10³'],2,'The coefficient must be at least 1 and less than 10: 5.2 × 10⁴.'],
 ['Prime Factors, Squares & Roots','What is the positive square root of 81?',['8','18','27','9'],3,'9×9=81, so the positive root is 9.'],
 ['Fractions, Ratios, Decimals & Percentages','Convert 0.35 to a percentage.',['35%','3.5%','350%','0.35%'],0,'Multiply by 100 to convert a decimal to a percentage: 35%.'],
 ['Commercial Arithmetic','A fictional item costs ₦800 and is sold for ₦1000. What is the profit?',['₦1800','₦200','₦800','₦100'],1,'Profit = selling price − cost price = ₦200.'],
 ['Approximation','Round 3874 to the nearest hundred.',['3800','3870','3900','4000'],2,'The tens digit is 7, so round up to 3900.'],
 ['Directed Numbers','Calculate (−6)×(−4).',['−24','−10','10','24'],3,'Multiplying two negative numbers gives a positive product: 24.'],
 ['Algebraic Expressions & Factorisation','Factorise 6x + 9.',['3(2x + 3)','6(x + 9)','9(x + 6)','3(x + 9)'],0,'3 is a common factor: 3×2x + 3×3.'],
 ['Algebraic Fractions','Simplify 6x/9 for any real x.',['3x/2','2x/3','6/9x','x/3'],1,'Divide numerator and denominator by 3.'],
 ['Simple Equations','Solve 4x − 3 = 17.',['4','7','5','14'],2,'Add 3: 4x=20. Divide by 4: x=5.'],
 ['Linear Inequalities','Solve −2x < 8.',['x < −4','x > 4','x < 4','x > −4'],3,'Dividing by a negative reverses the inequality: x > −4.'],
 ['Linear Graphs','For y = 2x + 1, find y when x = 3.',['7','6','8','5'],0,'Substitute x=3: y=2(3)+1=7.'],
 ['Plane Shapes & Scale Drawing','A scale drawing uses 1 cm for 5 m. What real length is represented by 4 cm?',['9 m','20 m','0.8 m','4 m'],1,'4 × 5 m = 20 m.'],
 ['Angles & Polygons','Find the sum of the interior angles of a pentagon.',['360°','720°','540°','180°'],2,'(5−2)×180°=540°.'],
 ['Elevation & Depression','An observer looks upward from the horizontal toward a tower. The angle is called what?',['Angle of depression','Reflex angle','Bearing only','Angle of elevation'],3,'An angle measured upward from the horizontal is an angle of elevation.'],
 ['Bearings & Distances','What is the three-figure bearing of due east from north?',['090°','180°','270°','000°'],0,'Bearings are measured clockwise from north; east is 90°.'],
 ['Pythagoras & Mensuration','The perpendicular sides of a right triangle are 6 cm and 8 cm. Find its hypotenuse.',['14 cm','10 cm','7 cm','100 cm'],1,'√(6²+8²)=√100=10 cm.'],
 ['Statistics & Data Presentation','Find the mean of 4, 6, 8 and 10.',['6','8','7','28'],2,'Total 28 divided by four gives 7.'],
 ['Probability','A fair six-sided die is rolled. What is the probability of a number greater than 4?',['1/6','1/2','2/3','1/3'],3,'The favourable outcomes are 5 and 6: 2/6 = 1/3.']
 ],
 JSS3:[
 ['Number Bases','Convert binary 11010 to base ten.',['26','24','28','13'],0,'16+8+0+2+0=26.'],
 ['Rational & Irrational Numbers','Which is irrational?',['3/4','√2','−5','0.25'],1,'√2 cannot be represented as a ratio of two integers.'],
 ['Ratio, Proportion & Variation','If y varies directly as x and y=12 when x=3, find y when x=5.',['15','18','20','60'],2,'y=kx; k=12/3=4; y=4×5=20.'],
 ['Approximation','Round 0.004876 to two significant figures.',['0.0048','0.0050','0.00487','0.0049'],3,'The first two significant digits are 4 and 8; the next digit 7 rounds 8 up to 9.'],
 ['Factorisation & Quadratic Expressions','Factorise x² + 7x + 12.',['(x+3)(x+4)','(x+2)(x+6)','(x−3)(x−4)','(x+1)(x+12)'],0,'3 and 4 have sum 7 and product 12.'],
 ['Formulae & Change of Subject','Make x the subject of y = 3x + 5.',['x = 3y + 5','x = (y − 5)/3','x = (y + 5)/3','x = y − 8'],1,'Subtract 5, then divide by 3.'],
 ['Equations Involving Fractions','Solve x/3 + 2 = 7.',['5','21','15','27'],2,'Subtract 2: x/3=5. Multiply by 3: x=15.'],
 ['Simultaneous Equations','Solve x + y = 9 and x − y = 3.',['x=3, y=6','x=9, y=3','x=5, y=4','x=6, y=3'],3,'Add equations: 2x=12, x=6. Then y=3.'],
 ['Similar Shapes','Two similar triangles have corresponding sides 4 cm and 10 cm. What is the larger side corresponding to a smaller side of 6 cm?',['15 cm','12 cm','2.4 cm','20 cm'],0,'Scale factor = 10/4=2.5; 6×2.5=15 cm.'],
 ['Trigonometry','In a right triangle, relative to angle θ the opposite side is 3 and hypotenuse is 5. Find sin θ.',['4/5','3/5','5/3','3/4'],1,'Sine = opposite/hypotenuse = 3/5.'],
 ['Geometry & Construction','A perpendicular bisector of a line segment meets it at what angle?',['45°','180°','90°','60°'],2,'Perpendicular lines meet at a right angle, 90°.'],
 ['Mensuration & Volumes','Find the volume of a cuboid 5 cm × 4 cm × 3 cm.',['12 cm³','47 cm³','20 cm³','60 cm³'],3,'Volume = 5×4×3 = 60 cm³.'],
 ['Statistics & Averages','Find the mode of 2, 3, 3, 5, 7.',['3','4','5','7'],0,'3 appears twice; other values appear once.'],
 ['Pie Charts','A category represents 25% of a pie chart. Find its angle.',['45°','90°','180°','25°'],1,'25% of 360° = 90°.'],
 ['Commercial Arithmetic','A fictional item marked ₦2000 has a 10% discount. Find the new price.',['₦200','₦2200','₦1800','₦1900'],2,'10% of ₦2000 is ₦200; subtract it to get ₦1800.']
 ]
};
import {catalogue} from './catalogue.mjs';
const examples=catalogue.filter(e=>e.kind==='worked example');
export const mathsPracticeDrafts=Object.freeze(Object.entries(rows).flatMap(([level,items])=>items.map(([topic,prompt,options,correct,feedback])=>{
 const entry=examples.find(e=>e.lesson.level===level&&e.lesson.topic===topic);
 if(!entry)throw Error('No matching repository topic '+level+' '+topic);
 const lessonId=entry.lesson.id;
 return {id:lessonId+'-q1',lessonId,prompt,options,correct,feedback};
})));
