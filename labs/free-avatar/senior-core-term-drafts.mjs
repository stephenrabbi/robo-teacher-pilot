import {prepareLesson} from '../../classroom/lesson-conversation.mjs';
// Original proposed sequences: two short lessons per class/subject/term.
// Rows: topic | concept | worked board | worked explanation
// followed by two independent practice prompts | correct answer | distractors | feedback.
// Each assessment has its own question context, not the worked answer.
const rows={
'General Mathematics':`
Sets and intersections|A set is a collection of distinct objects; intersection contains elements shared by both sets.|A={1,2,3}, B={2,3,4}; A∩B={2,3}|Only 2 and 3 occur in both sets.
A={2,4,6}, B={4,8}; find A∩B.|{4}|{2,6}|{2,4,6,8}|4 is the only common element.
A={1,2}, B={2,3}; find A∪B.|{1,2,3}|{2}|{1,3}|The union includes all distinct members of both sets.
Indices|For the same nonzero base, multiply powers by adding their exponents.|2³ × 2⁴ = 2⁷ = 128|The three factors of 2 join the four factors of 2, making seven.
Simplify 3² × 3⁴.|3⁶|3⁸|9⁶|Add the exponents: 2+4=6.
Simplify 5⁷ ÷ 5³.|5⁴|5¹⁰|5²¹|Subtract the exponents: 7−3=4.
Linear equations|Apply the same valid operation to both sides to preserve equality.|3x+5=20 → 3x=15 → x=5|Subtract 5 from both sides and divide by 3.
Solve 4x−3=17.|5|3.5|14|4x=20, so x=5.
Solve 2x+9=3x−4.|13|5|−13|Subtract 2x and add 4: x=13.
Factorising quadratics|For x²+bx+c, seek two numbers with sum b and product c.|x²+5x+6=(x+2)(x+3)|2+3=5 and 2×3=6.
Factorise x²+7x+12.|(x+3)(x+4)|(x+2)(x+6)|(x−3)(x−4)|3+4=7 and 3×4=12.
Solve x²−9=0.|x=±3|x=9 only|x=±9|x²=9 gives both 3 and −3.
Simultaneous equations|Elimination combines equations to remove one variable.|x+y=10; x−y=2 → 2x=12 → x=6, y=4|Adding removes y; substitution finds y.
Solve x+y=9, x−y=3. What is x?|6|3|12|Add the equations: 2x=12.
Solve x+y=9, x−y=3. What is y?|3|6|9|Substitute x=6 into x+y=9.
Angles in triangles|Interior angles of a Euclidean triangle sum to 180°.|50°+60°+x=180° → x=70°|Subtract the known 110° from 180°.
A triangle has angles 42° and 83°. Find the third.|55°|45°|65°|180−42−83=55.
A right triangle has another angle 35°. Find the remaining angle.|55°|35°|145°|180−90−35=55.
Arithmetic sequences|An arithmetic sequence has a constant difference d; its nth term is a+(n−1)d.|3,7,11,...; a₅=3+4×4=19|The fifth term is four differences after the first.
Find the 8th term of 5,8,11,...|26|29|24|5+7×3=26.
Find d for 20,16,12,...|−4|4|−8|Each term is four less than the previous.
Geometric sequences|A geometric sequence has a constant ratio r; the nth term is ar^(n−1).|2,6,18,...; a₄=2×3³=54|Multiply the first term by three ratios.
Find the 5th term of 1,2,4,...|16|32|10|1×2⁴=16.
Find r for 81,27,9,...|1/3|3|−3|27÷81=1/3.
Right-triangle trigonometry|For an acute angle, sine is opposite/hypotenuse, cosine adjacent/hypotenuse and tangent opposite/adjacent.|Opposite=3, adjacent=4, hypotenuse=5; tan θ=3/4|The tangent ratio uses the two perpendicular sides.
Opposite=5, hypotenuse=13. Find sin θ.|5/13|12/13|13/5|Sine is opposite divided by hypotenuse.
Adjacent=12, hypotenuse=13. Find cos θ.|12/13|5/13|13/12|Cosine is adjacent divided by hypotenuse.
Circle mensuration|A circle with radius r has circumference 2πr and area πr².|r=4 cm; C=8π cm, A=16π cm²|Use radius, not diameter, in both formulas.
Find the exact area of a circle of radius 7 cm.|49π cm²|14π cm²|7π cm²|Square 7 and multiply by π.
Find the exact circumference for diameter 10 cm.|10π cm|20π cm|25π cm|Circumference is π times diameter.
Mean and median|The arithmetic mean is sum divided by count; the median is the middle of ordered data (or mean of two middle values).|2,4,9; mean=5, median=4|The sum is 15, and 4 is the middle value.
Find the mean of 3,6,9,14.|8|7.5|9|32÷4=8.
Find the median of 2,8,3,15.|5.5|8|7|Order 2,3,8,15 and average 3 and 8.
Probability|With equally likely outcomes, probability equals favourable outcomes divided by total outcomes.|One fair six-sided die: P(even)=3/6=1/2|The even outcomes are 2,4,6.
A fair die is rolled. Find P(number greater than 4).|1/3|1/2|2/3|There are two favourable outcomes, 5 and 6, out of six.
A bag has 3 red and 5 blue identical-sized counters. A random counter is selected. Find P(red).|3/8|5/8|3/5|Three of eight counters are red.
Logarithms|log_b(a)=c means b^c=a, for b>0, b≠1 and a>0.|log₂(32)=5 because 2⁵=32|A logarithm reverses exponentiation.
Evaluate log₃(81).|4|3|27|3⁴=81.
Evaluate log₁₀(0.01).|−2|2|−1|10 raised to −2 is 0.01.
Quadratic formula|For ax²+bx+c=0 with a≠0, the real roots when the discriminant is nonnegative are (−b±√(b²−4ac))/(2a).|x²−5x+6=0: D=1; x=(5±1)/2=2 or 3|Substitute a=1, b=−5, c=6.
Find the discriminant of x²+4x+4=0.|0|16|32|4²−4×1×4=0.
Which are roots of 2x²−8=0?|−2 and 2|−4 and 4|0 and 4|x²=4 gives ±2.
Coordinate gradients|For two points with different x coordinates, gradient is change in y divided by change in x.|(1,2) to (4,8): m=(8−2)/(4−1)=2|Divide vertical change 6 by horizontal change 3.
Find the gradient from (2,3) to (6,11).|2|4|1/2|8÷4=2.
What is the gradient of a horizontal line?|0|1|Undefined|The vertical change is zero.
Surface area and volume|A rectangular prism has volume lwh and surface area 2(lw+lh+wh).|l=4, w=3, h=2 cm; V=24 cm³, S=52 cm²|Multiply dimensions for volume; sum pairs of face areas for surface area.
Find the volume of a 6 cm × 3 cm × 2 cm prism.|36 cm³|22 cm³|72 cm³|6×3×2=36.
Find the surface area of a cube of edge 4 cm.|96 cm²|64 cm²|16 cm²|Six square faces each have area 16.
Percentages and simple interest|Simple interest is I=Prt when r is annual rate as a decimal and t is years; no compounding is assumed.|Fictional principal ₦1000, 5% per year, 2 years: I=₦100|1000×0.05×2=100.
A fictional exercise uses ₦2000 at 4% per year for 3 years. Find simple interest.|₦240|₦80|₦2240|2000×0.04×3=240.
What is 15% of 240?|36|24|40|0.15×240=36.
Grouped frequency estimates|For grouped data, the estimated mean is sum of frequency times class midpoint divided by total frequency.|Intervals 0–10 (f=2), 10–20 (f=3); midpoints 5 and 15; mean≈(10+45)/5=11|Here intervals include the lower but not upper endpoint; midpoints approximate actual data.
Intervals 0–10 (f=4), 10–20 (f=6). Find estimated mean.|11|10|15|(4×5+6×15)/10=11.
Why is the grouped mean an estimate?|Actual values within each interval are unknown.|Frequencies are always incorrect.|The midpoint cannot be calculated.|The midpoint represents potentially different observed values.`,
'English Language':`
Reading for main ideas|A main idea summarises the central message; details support it.|The school added library hours. More pupils borrowed books and completed reading tasks.|Both details relate to improved library access.
Passage: The school repaired its taps. Pupils could fill bottles at break and fewer queued at one tap. What is the main idea?|Repairs improved access to water.|Pupils bought bottles.|The school cancelled breaks.|Both details concern easier water access.
Passage: The school repaired its taps. Pupils could fill bottles at break and fewer queued at one tap. Which detail supports improved water access?|Fewer pupils queued at one tap.|The date was omitted.|Pupils wore uniforms.|The shorter queue indicates improved access.
Subject–verb agreement|A finite verb agrees with its subject in person and number where the verb form changes.|The box of pencils is on the desk.|The subject is singular box, not pencils.
Choose the standard form: The list of names ___ ready.|is|are|were|The head noun list is singular.
Choose the standard form: The pupils and their teacher ___ present.|are|is|was|The coordinated subject is plural.
Formal and informal register|Register is language chosen to suit audience, purpose and situation.|Formal: I would appreciate further information. Informal: Can you tell me more?|Both request information but suit different contexts.
Which sentence suits a formal application?|I would like to request consideration.|Hey, pick me!|Wanna give me a chance?|A formal application uses respectful, clear language.
Which factor should guide register?|Audience and purpose|Only sentence length|Only the writer's age|Register depends on the communicative situation.
Narrative structure|Narrative structure organises events, often with an opening, complication and resolution.|A pupil loses a notebook, searches with a friend, then finds it under a desk.|The lost notebook creates a complication and recovery resolves it.
What is the complication?|The notebook is lost.|The pupil finds the notebook.|The story ends.|The loss interrupts the initial situation.
What is the resolution?|The notebook is found.|A notebook is lost.|A new problem is invented.|The original problem is resolved by finding it.
Context clues|Surrounding words may suggest an unfamiliar word's meaning.|The room was tranquil: everyone worked quietly and no one shouted.|Quiet activity suggests tranquil means peaceful.
The path was narrow; only one person could pass at a time. What does narrow mean?|Not wide|Very long|Very bright|The one-person limit suggests limited width.
The path was narrow; only one person could pass at a time. Which clue indicates limited width?|Only one person could pass.|The path was a path.|The sentence has a full stop.|The capacity of the path clarifies its width.
Sentence boundaries|A complete independent clause can stand as a sentence; related clauses may be joined with suitable punctuation or conjunctions.|The rain stopped. We returned to class.|Two independent clauses have been separated with a full stop.
Choose the correctly joined sentence.|The bell rang, and we entered.|The bell rang we entered.|When the bell rang.|A comma with a coordinating conjunction correctly joins clauses.
Which is a complete sentence?|We opened the window.|Because the window was shut.|While the room was quiet.|The first option expresses a complete independent thought.
Direct and reported speech|Reported speech conveys another speaker's message; pronouns and time expressions may need adjustment.|Ada said, “I am ready.” → Ada said that she was ready.|The reporting context shifts I to she and am to was in this example.
Which suitably reports Musa's earlier words “I am tired”?|Musa said that he was tired.|Musa said that I am tired.|Musa said that they were tired.|The speaker is Musa, and the earlier statement is reported in the past.
What does direct speech normally preserve?|The speaker's quoted words|Only the topic|Only the reporter's opinion|Direct speech presents the words attributed to the speaker.
Active and passive voice|In active clauses the subject performs the action; in passive clauses the subject is affected by it.|The class planted a tree. → A tree was planted by the class.|The object becomes the passive subject; the agent can be stated or omitted.
Choose the passive voice form of “The mechanic checked the car.”|The car was checked by the mechanic.|The car checked the mechanic.|The mechanic is checking the car.|The car receives the action and was checked is passive.
Which clause is active?|The pupils cleaned the room.|The room was cleaned.|The room was cleaned by pupils.|The subject pupils performs the action.
Argumentative writing|A reasoned argument states a claim, supports it with relevant evidence and considers competing views.|Claim: the reading club needs a second meeting. Evidence: a fictional survey found 18 of 24 members wanted one.|The survey supports the claim but does not represent all students.
Which is a claim?|The club needs a second meeting.|18 of 24 members answered.|The survey was fictional.|The claim is the position for which support is offered.
What is a limitation of the evidence?|It concerns only the surveyed members.|It proves every pupil agrees.|Numbers cannot support arguments.|The sample has limited scope.
Summary writing|A summary preserves essential ideas in concise language without adding unsupported claims.|Volunteers organised books, opened a reading room and encouraged group reading.|Summary: Volunteers promoted reading through a new organised space.
Passage: The class collected paper, sorted it and sent it for recycling. Choose the best summary.|The class organised paper for recycling.|The class bought new books.|The class stopped recycling.|The summary preserves the activity and purpose.
Which should be excluded from a summary?|Unsupported personal opinions|Central meaning|Essential conclusions|A summary represents source meaning rather than adding opinion.
Cohesion and transitions|Cohesion links ideas through reference words, conjunctions and related vocabulary.|It rained heavily; therefore, the outdoor meeting moved inside.|Therefore marks consequence.
Choose a connector: It was late; ___, we finished the task.|however|because|first|However signals contrast between lateness and finishing.
Which word signals a consequence?|therefore|although|meanwhile|Therefore links an outcome to a reason.
Word formation|Prefixes and suffixes can modify meaning or grammatical category.|Unhappy uses un- to signal a negative meaning; happiness uses -ness to form a noun.|Affixes attach to a base.
Which word uses a prefix meaning again?|rewrite|writer|writing|Re- can mean again; rewrite means write again.
Which suffix forms a noun in kindness?|-ness|-kind|-ind|Kindness names a quality using -ness.
Inference and evidence|An inference is a reasoned conclusion drawn from clues rather than explicitly stated information.|Bisi carried an umbrella, and droplets covered her shoes.|It may have been raining, though the passage does not directly say so.
Passage: The library door was locked and a notice said “Closed today.” What is a reasonable inference?|The library is unavailable today.|The library has been demolished.|The library has no books.|The locked door and notice support temporary closure.
Passage: The library door was locked and a notice said “Closed today.” Which clue most directly supports closure?|The notice says closed today.|The narrator uses a comma.|The door has a name.|The explicit notice supports the conclusion.
Concord with indefinite pronouns|In standard usage, some indefinite pronouns such as everyone and each take singular finite verbs.|Everyone has submitted a response.|Everyone is grammatically singular in this construction.
Choose the standard form: Each of the books ___ a label.|has|have|having|Each is singular in this construction.
Choose the standard form: Nobody ___ the answer.|knows|know|knowing|Nobody takes a singular finite verb.
Formal letter structure|A formal letter uses appropriate address conventions, salutation, purpose, organised details and closing.|Subject: Request for library access. Opening: I am writing to request access for our reading group.|The opening states the specific purpose.
Which opening states a formal purpose clearly?|I am writing to request a meeting.|Well, you know what I mean.|Guess what happened?|A clear purpose helps the recipient understand the request.
Which detail belongs in a formal request?|Relevant date or requested action|An unrelated joke|An invented approval|Specific relevant information aids the response.
Editing and precision|Editing removes unnecessary repetition and checks grammar, punctuation and meaning.|Original: We returned back to the hall. Revised: We returned to the hall.|Returned already conveys the idea of going back.
Choose the concise revision of “The pupils they completed the task.”|The pupils completed the task.|The pupils they finished it completed.|The pupils completes the task.|Remove the repeated subject while preserving meaning.
Why revise “It was a very unique event” to “It was a unique event” in formal prose?|Remove an unnecessary intensifier.|Change the event into two events.|Remove the subject.|Unique already implies one of a kind in its strict sense.
Tone and rhetorical purpose|Tone signals attitude; rhetorical purpose is what the language seeks to achieve.|We appreciate your contribution and look forward to working together.|Appreciate and look forward suggest gratitude and cooperation.
Passage: “Thank you for your time and thoughtful assistance.” What tone is clearest?|Appreciative|Hostile|Indifferent|The speaker expresses thanks.
Passage: “Thank you for your time and thoughtful assistance.” Which phrase supports an appreciative tone?|thoughtful assistance|your time alone|the full stop|The positive description of assistance supports appreciation.
Evaluating sources|Reliable reading considers evidence, attribution, accuracy and limitations.|A fictional school survey reports 30 responses, not the preferences of every Nigerian pupil.|The scope of a claim should match its evidence.
A poll has ten respondents in one class. Which claim is justified?|It describes those ten responses.|It proves every school agrees.|It describes all Nigerian students.|The data support a statement about the sample.
What should a reader check before repeating a factual claim?|Source and supporting evidence|Font colour only|Whether it sounds confident|Attribution and evidence help evaluate reliability.`,
'Further Mathematics':`
Set notation and complements|A complement A′ contains elements of the universal set U that are not in A.|U={1,2,3,4}, A={1,3}; A′={2,4}|Remove A's elements from U.
U={a,b,c,d}, A={b,d}. Find A′.|{a,c}|{b,d}|{a,b,c,d}|The complement excludes b and d.
If A∩B=∅, what are A and B called?|Disjoint|Equal in every case|Universal|Disjoint sets have no common member.
Functions and domain|A function assigns exactly one output to each input in its domain.|f(x)=2x+1; f(3)=7|Substitute 3 for x.
If f(x)=3x−2, find f(4).|10|14|5|3×4−2=10.
For real f(x)=1/(x−5), which input is excluded?|5|0|−5|The denominator becomes zero at x=5.
Binary operations|A binary operation on a set combines two elements to give one element in that set.|On integers define a★b=a+b+1; 2★3=6|Substitute 2 and 3 in the stated rule.
If a★b=2a+b, find 3★4.|10|11|14|2×3+4=10.
If a★b=a+b−2, find 5★1.|4|6|8|5+1−2=4.
Polynomial remainder theorem|The remainder when polynomial P(x) is divided by x−a is P(a).|P(x)=x²+2x+1; dividing by x−2 gives remainder P(2)=9|Substitute 2 instead of performing long division.
Find the remainder of x²−3x+2 divided by x−4.|6|2|−6|16−12+2=6.
If P(3)=0, which is a factor?|x−3|x+3|x−1 always|A zero at 3 implies x−3 is a factor.
Vectors in two dimensions|Vectors have magnitude and direction; component addition adds corresponding components.|(2,3)+(4,−1)=(6,2)|Add 2+4 and 3−1.
Find (3,−2)+(−1,5).|(2,3)|(4,−7)|(−3,10)|Add corresponding components.
Find the magnitude of (6,8).|10|14|100|√(36+64)=10.
Matrices and addition|Matrices of the same dimensions can be added entry by entry.|[1  2; 3  4]+[2  0; 1  5]=[3  2; 4  9]|Corresponding entries are added.
What is the top-left entry of [4  1; 2  3]+[−2  3; 0  1]?|2|6|1|4+(−2)=2.
Can a 2×3 and a 3×2 matrix be added entrywise?|No|Yes, always|Only if all entries are positive|Dimensions must match.
Matrix multiplication|For A×B, each result entry is a row-by-column dot product; inner dimensions must agree.|[1  2; 0  1] × [3; 4] = [11; 4]|First row: 1×3+2×4; second: 4.
Find the first entry of [2  1; 1  0] × [3; 5].|11|16|8|2×3+1×5=11.
What is the size of (2×3) times (3×4)?|2×4|3×3|4×2|The outer dimensions give the product size.
Determinants|For a 2×2 matrix [a b; c d], determinant is ad−bc.|det [3  1; 2  4]=12−2=10|Multiply the main diagonal and subtract the other product.
Find det [2  3; 1  5].|7|13|−7|2×5−3×1=7.
When is a 2×2 real matrix invertible?|When its determinant is nonzero.|When all entries equal zero.|When its determinant is zero.|A zero determinant means the matrix is singular.
Permutations|The number of ordered arrangements of r distinct objects chosen from n distinct objects is n!/(n−r)!.|Arrange 2 of 4 objects: 4×3=12|Order matters and objects are not repeated.
How many ordered arrangements of 2 from 5 distinct objects?|20|10|25|5 choices then 4 choices.
How many arrangements of 3 distinct objects using all 3?|6|3|9|3!=3×2×1=6.
Combinations|The number of unordered selections of r distinct objects from n is n!/(r!(n−r)!).|Choose 2 of 5 objects: 5×4/2=10|Divide ordered selections by the two possible orders.
How many pairs can be chosen from 6 distinct learners?|15|30|12|6×5/2=15.
What is C(7,0)?|1|0|7|There is one empty selection.
Binomial expansion|The binomial theorem expands (a+b)^n using coefficients C(n,k) for nonnegative integer n.|(x+2)²=x²+4x+4|Coefficients for n=2 are 1,2,1.
Find the coefficient of x in (x+3)².|6|3|9|The middle term is 2×x×3=6x.
Expand (x+1)³.|x³+3x²+3x+1|x³+1|x³+2x²+2x+1|The coefficients are 1,3,3,1.
Trigonometric identities|For real θ, sin²θ+cos²θ=1.|sin θ=3/5 → cos²θ=1−9/25=16/25|The cosine sign depends on the quadrant.
If sin²θ=1/4, find cos²θ.|3/4|1/4|5/4|1−1/4=3/4.
Simplify 1−cos²θ.|sin²θ|cos²θ|tan²θ|Rearrange the fundamental identity.
Complex numbers|A complex number a+bi uses i²=−1.|(2+3i)+(4−i)=6+2i|Add real and imaginary parts separately.
Simplify (5+2i)+(−1+3i).|4+5i|6+i|4−5i|5−1=4 and 2+3=5.
Evaluate i².|−1|1|0|By definition, i²=−1.
Differentiation power rule|For differentiable powers in their domain, d(x^n)/dx=nx^(n−1).|d(3x⁴)/dx=12x³|Multiply by the exponent and lower it by one.
Differentiate 5x³.|15x²|5x²|15x³|5×3=15, and 3−1=2.
Differentiate x²+7.|2x|2x+7|x|The constant derivative is zero.
Stationary points|A differentiable function has a stationary point where its first derivative equals zero; classification requires further evidence.|y=x²−4x+5; y′=2x−4=0 gives x=2, y=1|The positive second derivative 2 identifies a local minimum.
Find the stationary x for y=x²−6x+10.|3|6|−3|2x−6=0 gives x=3.
What is the second derivative of y=x²−6x+10?|2|0|2x−6|Differentiate 2x−6 to obtain 2.
Indefinite integration|For n≠−1, the integral of x^n is x^(n+1)/(n+1)+C on an appropriate interval.|∫3x² dx=x³+C|Differentiating x³+C recovers 3x².
Evaluate ∫4x³ dx.|x⁴+C|12x²+C|4x⁴+C|Divide 4x⁴ by the new exponent 4.
Evaluate ∫6x dx.|3x²+C|6x²+C|6+C|6x²/2=3x², plus the constant.
Definite integration|A definite integral of a continuous function uses an antiderivative F and equals F(b)−F(a).|∫ from 0 to 2 of x dx=[x²/2]₀²=2|Evaluate the antiderivative at the two limits and subtract.
Evaluate ∫ from 0 to 3 of 2x dx.|9|6|18|[x²]₀³=9.
Evaluate ∫ from 1 to 4 of 1 dx.|3|4|5|[x]₁⁴=4−1=3.
Conditional probability|P(A given B)=P(A∩B)/P(B) when P(B)>0.|P(A∩B)=0.2, P(B)=0.5 → P(A given B)=0.4|Restrict the denominator to the conditioning event.
If P(A∩B)=0.12 and P(B)=0.4, find P(A given B).|0.3|0.48|0.12|0.12÷0.4=0.3.
When is the stated conditional probability formula undefined?|When P(B)=0|When P(B)=1|Whenever A and B overlap|Division by zero is undefined.`,
'Technical Drawing':`
Drawing line conventions|Technical drawings distinguish visible outlines, hidden features, dimensions and centre lines by conventions.|Visible outline: continuous; hidden feature: dashed; centre line: alternating long and short dashes.|Different line types convey different meanings; consult the applicable drawing standard.
Which line convention commonly indicates a hidden edge?|Dashed|Thick continuous outline|Dimension text only|A hidden edge is commonly drawn with a dashed line.
Why use a centre line?|To indicate an axis or centre of symmetry.|To show a filled surface.|To label the drawing date.|Centre lines identify axes or centres.
Drawing scales|A scale compares drawing distance to actual distance in common units.|1:2 scale: a real 60 mm edge is drawn 30 mm long.|Divide the actual length by two for this reduction.
At 1:5 scale, a 100 mm real edge has what drawing length?|20 mm|500 mm|50 mm|100÷5=20 mm.
What does 2:1 scale mean?|Drawing twice actual size.|Drawing half actual size.|Actual size.|Drawing length is twice real length.
Dimensioning|Dimensions communicate intended sizes; dimension values normally describe actual feature size rather than measured drawing size.|A scaled line has an annotation 80 mm.|The annotation states the intended real length, even if the line is drawn smaller.
A 1:2 drawing shows a 40 mm line labelled 80 mm. What is the actual intended length?|80 mm|40 mm|160 mm|The dimension value specifies intended actual size.
Why include units or a drawing-wide unit convention?|To remove ambiguity about measurement.|To change view direction.|To replace all line conventions.|Units clarify how values are interpreted.
Geometric shapes|A regular polygon has equal side lengths and equal interior angles.|A regular hexagon has six equal sides and six equal angles.|This distinguishes regular polygons from polygons that merely have the same number of sides.
How many sides has a regular octagon?|8|6|10|Oct means eight.
What defines a regular pentagon?|Five equal sides and equal interior angles.|Five sides of arbitrary lengths.|Five unequal angles.|Regularity requires equality of sides and angles.
Circle terminology|Radius joins centre to circumference; diameter passes through the centre between two circumference points; a chord joins two circumference points.|Circle radius=15 mm; diameter=30 mm.|A diameter is twice the radius.
A circle has diameter 54 mm. Find radius.|27 mm|54 mm|108 mm|54÷2=27 mm.
What is a chord?|A segment joining two points on the circle.|A segment always joining centre to circumference.|A curve outside the circle.|A chord joins two circumference points.
Perpendicular and parallel lines|Perpendicular lines intersect at right angles; distinct parallel lines in a plane do not meet.|A diagram of a rectangular frame has adjacent perpendicular edges and opposite parallel edges.|The rectangle has 90° corners and parallel opposite edges.
At what angle do perpendicular lines meet?|90°|45°|180°|Perpendicular lines meet at a right angle.
Which edges of a rectangle are parallel?|Opposite edges|Adjacent edges|All pairs of edges|Opposite edges have the same direction.
Orthographic views|Orthographic projection represents objects with perpendicular viewing directions and no perspective convergence.|A rectangular block 60 mm wide, 40 mm deep, 20 mm high: front 60×20; top 60×40; side 40×20.|Each view shows two of the three principal dimensions.
For a 50-wide, 30-deep, 20-high block, what dimensions appear in the top view?|50×30 mm|50×20 mm|30×20 mm|The top view shows width and depth.
For a 50-wide, 30-deep, 20-high block, what dimensions appear in the front view?|50×20 mm|50×30 mm|30×20 mm|The front view shows width and height.
First-angle projection|First-angle projection commonly places the top view below the front view and the right-side view to its left.|Top view below front; right-side view left of front.|The convention specifies placement, not the physical location of surfaces.
In first-angle projection, where is the top view placed?|Below the front view|Above the front view|Always to the right|That is the conventional first-angle arrangement.
In first-angle projection, where is the right-side view placed?|Left of the front view|Right of the front view|Above the front view|First-angle projection places it opposite the viewing side.
Third-angle projection|Third-angle projection commonly places the top view above the front view and the right-side view to its right.|Top view above front; right-side view right of front.|Identify the projection convention before reading a drawing.
In third-angle projection, where is the top view placed?|Above the front view|Below the front view|Always left|Third-angle places the view on the viewing side.
How should an unfamiliar drawing's projection be checked?|Read its projection symbol or stated convention.|Assume one convention everywhere.|Measure the page width only.|The stated convention determines view placement.
Isometric representation|An isometric representation uses three principal axes equally spaced at 120° on the drawing plane; an isometric drawing often uses true-length axis dimensions.|A block is represented along three axes rather than three separate views.|Unlike a front view, it conveys three dimensions in one image.
What angle separates the projected isometric axes?|120°|90°|60°|The three axes are equally spaced around 360°.
Which dimensions can an isometric representation communicate?|Width, height and depth|Only width|Only height|Three principal axes represent three dimensions.
Sectional views|A section view represents the interior exposed by an imagined cutting plane.|A hollow block shown in section reveals its internal space.|Section lines often identify material intersected by the cutting plane.
Why use a section view?|To reveal internal features.|To hide all internal features.|To change actual dimensions.|A section clarifies interior geometry.
What does section hatching commonly indicate?|Material intersected by the cutting plane.|Empty space in every case.|A title block.|Hatching identifies the cut material.
Surface development|A development lays the faces of a solid in a flat arrangement without stretching ideal planar faces.|A cube net contains six equal squares joined along edges.|A suitable arrangement folds into a cube.
How many square faces does a cube have?|6|4|8|A cube has six faces.
What is a development of the curved lateral surface of a right circular cylinder?|A rectangle|A triangle|A circle alone|The rectangle has width equal to circumference and height equal to cylinder height.
Geometric loci|A locus is the set of all points satisfying a stated geometric condition.|All points a fixed distance r from a given centre form a circle.|The condition defines the possible positions.
What is the locus of points at a fixed positive distance from a point in a plane?|A circle|A single line|A rectangle|Every point lies on the same radius.
In a plane, the locus equidistant from two distinct points is what?|Their perpendicular bisector|A circle centred at one point|The segment joining them only|The perpendicular bisector consists of points equally distant from both.
Tangency|A tangent to a circle is perpendicular to the radius at the point of tangency.|Radius OP meets tangent at P at 90°.|The tangent touches the circle at that point.
What angle is formed by a tangent and the radius at contact?|90°|0°|45°|The radius and tangent are perpendicular at contact.
What is the point where a tangent touches a circle called?|Point of tangency|Centre of mass|Vertex of a triangle|The point where tangent meets circle is the point of tangency.
Oblique representation|Oblique drawings show a front face in its true shape, with receding parallel lines representing depth.|A rectangular front face stays rectangular; side edges recede along a chosen direction.|Depth convention should be specified.
Which face is typically shown in true shape in an oblique drawing?|Front face|Every face simultaneously|No face|The chosen front face is shown in true shape.
What do receding lines convey?|Depth|Only height|Only the title|Receding lines represent the third dimension.
Assembly and detail drawings|An assembly drawing shows how parts relate; a detail drawing specifies individual component geometry and dimensions.|A fictional bracket assembly shows two parts together; detail sheets describe each part individually.|Both drawing types support unambiguous communication.
Which drawing shows the relationship among parts?|Assembly drawing|Only a title block|A dimension list with no context|Assembly drawings communicate how parts fit together.
Which drawing specifies an individual part?|Detail drawing|Only an assembly overview|A scale ruler|A detail drawing specifies the individual geometry.
Drawing tolerances|A dimensional tolerance describes permissible variation around a specified dimension.|20.0 ± 0.2 mm allows 19.8 to 20.2 mm inclusive.|Subtract and add the stated variation to the nominal dimension.
For 35 ± 0.5 mm, what is the lower limit?|34.5 mm|35.5 mm|35 mm|35−0.5=34.5.
For 35 ± 0.5 mm, is 35.8 mm within the stated limits?|No|Yes|It is exactly at the upper limit|The upper limit is 35.5 mm.
Drawing review|A drawing review checks consistency of dimensions, units, views, projection and stated requirements.|A paper review finds a 50 mm width in one view and 55 mm in another for the same edge.|Resolve the conflicting information before relying on the drawing.
What should happen when two views give conflicting sizes for the same edge?|Flag and resolve the inconsistency.|Silently choose the larger.|Ignore dimensions.|Conflicting specifications require clarification.
What should a drawing title block help identify?|Drawing identity and revision information.|Only the colour of the paper.|The viewer's age.|Identification and revision information support traceability.`
};
const terms=['First Term','Second Term','Third Term'];
export const seniorCoreTermEntries=Object.freeze(Object.entries(rows).flatMap(([subject,raw])=>{
 const lines=raw.trim().split('\n').map(line=>line.split('|'));
 if(lines.length!==54)throw Error('Invalid Phase 19 lesson count: '+subject);
 const subjectId={'General Mathematics':'maths','English Language':'english','Further Mathematics':'further-maths','Technical Drawing':'drawing'}[subject];
 return Array.from({length:18},(_,index)=>{
  const [topic,concept,board,example]=lines[index*3],checks=lines.slice(index*3+1,index*3+3);
  if(lines[index*3].length!==4||checks.some(q=>q.length!==5))throw Error('Invalid Phase 19 row '+subject+' '+index);
  const level='SS'+(Math.floor(index/6)+1),term=terms[Math.floor(index/2)%3],id='p19-'+level.toLowerCase()+'-'+subjectId+'-'+(index%6+1);
  const questions=checks.map(([prompt,answer,d1,d2,feedback],i)=>{
   const correct=(index+i)%3,options=[d1,d2];options.splice(correct,0,answer);
   return {id:id+'-q'+(i+1),lessonId:id,prompt,options,correct,feedback};
  });
  const lesson=prepareLesson({id,product:'school',level,subject,topic,
   steps:[{title:'Understand '+topic,board:topic,explanation:concept,example},{title:'Worked example',board,explanation:example,example},{title:'Review the method',board:concept,explanation:concept,example}],
   summary:concept,questions:[{aliases:['Explain '+topic],board:topic,text:concept},{aliases:[checks[0][0]],board:checks[0][0],text:checks[0][4]}]});
  return Object.freeze({term,lesson,questions:Object.freeze(questions)});
 });
}));
