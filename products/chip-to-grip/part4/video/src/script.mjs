// Generated from ../OUTLINE.md (sections, slide order) and ../narration/main (the recorded script): one scene per recorded frame.
// The narration is already recorded (public/audio); vo is kept for chapters, captions and the storyboard page.
export const TITLE = "Where Is the Hand?";
export const SLUG = "where-is-the-hand";
export const CHAPTERS = ["Cold open","Frames: rulers glued to things","Rotations and the 4 × 4 trick","Four numbers per joint","Forward and inverse","How fast: the Jacobian","Outro"];
export const SCENES = [
 {
  "id": "F01",
  "ch": 0,
  "ti": "Pick up the cup",
  "vo": "Tell a robot: pick up the cup. Simple. But where is the cup? {s1} The camera sees it at one set of coordinates, measured from the camera, along the camera's own axes. {s2} Measured from the corner of the table, it's somewhere else entirely. {s3} And from the robot's gripper, it's somewhere else again. {s4} It's one cup, with three different sets of numbers. Before a robot can reach for anything, it needs a way to translate between them. That's what this video is about."
 },
 {
  "id": "F02",
  "ch": 0,
  "ti": "Title and road map",
  "vo": "Here's the road. {s1} First, frames: coordinate systems glued to things, and the matrices that translate between them. {s2} Then a recipe that describes any robot arm with four numbers per joint. {s3} Then the two big questions: given the joint angles, where is the hand? And given where you want the hand, what should the joints be? {s4} And finally, how fast the hand moves when the joints do."
 },
 {
  "id": "F03",
  "ch": 1,
  "ti": "Rulers glued to things",
  "vo": "The fix is to think of coordinate systems as rulers glued to things. Paint one on the floor: that's the fixed frame. Glue another to a block: that's a moving frame, and it goes wherever the block goes. {s1} Slide the block, and its frame slides with it. That's a translation: you just add a vector. {s2} Turn the block, and its frame turns too. That's a rotation. {s3} So to say where the block is, and which way it faces, you give the position and the direction of its frame, measured in the floor's frame. Together, those are called its pose."
 },
 {
  "id": "F04",
  "ch": 1,
  "ti": "Two ways to give a point",
  "vo": "Within one frame, there are two common ways to give a point. {s1} Cartesian coordinates say how far to go along each of three perpendicular axes: x, then y, then z. {s2} Spherical coordinates say how far away the point is, rho; how far it tips down from straight up, theta; and how far round it is from the x axis, phi. Same point, different numbers. Robots mostly use Cartesian, because those are easy to add."
 },
 {
  "id": "F05",
  "ch": 1,
  "ti": "A pose takes six numbers",
  "vo": "A pose takes six numbers. Three are easy: where, x, y and z. But which way something faces is trickier. {s1} A tempting answer is the angles between the object and the three axes. {s2} But spin this pen about its own length. Its angles to the axes don't change at all, yet the clip has rolled round to the side, so it's clearly facing a different way. Those angles only fix a direction, and only two of them are even independent. {s3} A full orientation needs three independent numbers, like roll, pitch and yaw, or, better for calculation, a three-by-three rotation matrix."
 },
 {
  "id": "F06",
  "ch": 2,
  "ti": "Where the axes go",
  "vo": "Rotation matrices aren't handed down from above. You can build one. Start with a frame's two unit arrows, one along x and one along y. {s1} Turn the x arrow by an angle theta. Its tip lands at cos theta across and sin theta up. {s2} Turn the y arrow by the same angle. It lands at minus sin theta across, and cos theta up. {s3} Now stack those two results side by side, as the columns of a matrix. That's the rotation matrix. {s4} The columns of a rotation matrix are simply where the axes go. Multiply any point by it, and the point turns with the frame."
 },
 {
  "id": "F07",
  "ch": 2,
  "ti": "Up to three dimensions",
  "vo": "In three dimensions, there's one basic rotation for each axis. Write c for cos theta and s for sin theta. {s1} Turning about z is the flat rotation again, with z left alone: a one in the corner. {s2} Turning about x uses the same block, moved down to where y and z live. y turns towards z. {s3} Turning about y looks almost the same, but the minus sign has moved to the bottom row. {s4} That's because the axes go round in a cycle: x to y, y to z, z to x. For y, the pair that turns is z then x, in that order, so the sign lands on the other side. Any orientation at all can be built by chaining these three."
 },
 {
  "id": "F08",
  "ch": 2,
  "ti": "Order matters",
  "vo": "One warning: the order of rotations matters. Take two identical books, lying flat, cover up. {s1} Turn the first one 90 degrees about x. {s2} Then 90 degrees about z. The cover ends up facing you. {s3} Now do the same two turns to the second book in the other order. 90 degrees about z first, {s4} then about x. This time the spine is on top and the cover faces sideways. {s5} Same two turns, different order, different result. In matrix language, rotation matrices don't commute: A times B is not B times A."
 },
 {
  "id": "F09",
  "ch": 2,
  "ti": "The 4 × 4 trick",
  "vo": "Here's an annoyance. Turning a point is a multiplication, but sliding it is an addition. Chain two moves and you get this: messy, and it gets worse with every joint. {s1} The fix is a small trick. Give every point a fourth coordinate that's always one. {s2} Then build a four-by-four matrix: the rotation in the top-left corner, the slide down the last column, and zero, zero, zero, one along the bottom. It's called a homogeneous transformation. {s3} Multiply it by the point, and out comes the point turned and slid, in one go. The one at the end is what picks up the slide. {s4} Now a whole chain of moves is just one product of four-by-four matrices, multiplied in order."
 },
 {
  "id": "F10",
  "ch": 2,
  "ti": "Worked: turn, then slide",
  "vo": "Let's run one. A block's frame is turned 90 degrees about z, then slid by 2 along x and 1 up. Here's its matrix: the turn in the corner, the slide down the side. Where does the point one unit along the block's own x axis end up? Multiply. {s1} The first row gives 2. {s2} The second gives 1. {s3} The third gives 1. {s4} So the point at 1, 0, 0 on the block is at 2, 1, 1 on the floor. You can see why: the turn swings the block's x axis round to point along y, and the slide lifts it and carries it over by 2."
 },
 {
  "id": "F11",
  "ch": 3,
  "ti": "A frame on every joint",
  "vo": "Now apply this to an arm. The idea is to glue a frame to every link. {s1} One at the base. {s2} One at the elbow, pointing along the first link. The hop from the base frame to this one is a single four-by-four matrix: call it T one. {s3} One at the hand, pointing along the second link. The hop from the elbow to the hand is T two. {s4} To get from the base to the hand, multiply the hops in order: T one times T two. With six joints, it's six matrices in a row."
 },
 {
  "id": "F12",
  "ch": 3,
  "ti": "Four moves per hop",
  "vo": "There's a standard recipe for these hops, and it needs just four numbers per joint. {s1} First, turn about the joint's z axis. That's the joint angle, theta. {s2} Second, slide along z. That's the joint offset, b. {s3} Third, slide along the new x axis. That's the link length, a. {s4} Fourth, twist about that x axis. That's the twist angle, alpha. {s5} Always these four, always in this order, because each move happens in the frame the previous one left behind. It's called the Denavit–Hartenberg convention, from 1955, and it describes almost every robot arm ever built."
 },
 {
  "id": "F13",
  "ch": 3,
  "ti": "The arm as a table",
  "vo": "So the whole arm becomes a small table, {s1} one row per joint. For a flat two-link arm, the offsets and twists are all zero. All that's left is each joint's angle, and each link's length. {s2} Each row turns into one four-by-four matrix. With no twist, the turn sits in the corner, and the slide down the last column is the link length, pointed along the joint angle. {s3} Multiply the two, and the last column tells you exactly where the hand is: l one cos theta one, plus l two cos of theta one plus theta two, across; and the same with sines, up."
 },
 {
  "id": "F14",
  "ch": 4,
  "ti": "Two questions",
  "vo": "That formula answers the first of two big questions. On one side are the joint angles, the numbers the motors control. On the other is where the hand is in the room. {s1} Going this way is forward kinematics: I set the joints, where is the hand? It's always easy, and there's always exactly one answer. {s2} Going back is inverse kinematics: I want the hand there, how do I set the joints? That's harder. There may be two answers, or one, or none at all."
 },
 {
  "id": "F15",
  "ch": 4,
  "ti": "Forward: add the arrows",
  "vo": "For a flat arm, you can even see forward kinematics without matrices. {s1} Link one is an arrow of length l one, pointing at angle theta one. {s2} Link two is another arrow, starting at the elbow. Its joint angle, theta two, is measured from link one, so compared with the floor it points at theta one plus theta two. Angles add up along the chain. {s3} The hand is just the sum of the two arrows: l one times cos and sin of theta one, plus l two times cos and sin of theta one plus theta two. That's the same answer the matrices gave. {s4} A third link adds a third arrow, and the direction the hand faces is all three angles added together."
 },
 {
  "id": "F16",
  "ch": 4,
  "ti": "Worked: forward",
  "vo": "Let's put numbers in. Both links are one unit long. {s1} Set the shoulder to zero degrees: link one lies flat along x, ending at one, zero. {s2} Set the elbow to 90 degrees: link two points straight up. {s3} Add the arrows: one, zero, plus zero, one, puts the hand at one, one. {s4} For a real arm in three dimensions, the chaining is the product of the four-by-four matrices, one per joint, and the result describes the hand's position and orientation together. That product is sometimes called the closure equation."
 },
 {
  "id": "F17",
  "ch": 4,
  "ti": "Inverse: find the triangle",
  "vo": "Now the hard direction. Here's a target for the hand. {s1} Draw a line from the shoulder to it, of length r. {s2} The shoulder, the elbow and the target make a triangle, with sides l one, l two, and r. All three lengths are known, so the law of cosines gives the angle at the elbow: cos theta two is r squared minus l one squared minus l two squared, over twice l one l two. {s3} But a triangle on a given base can flip over. So there are two answers: elbow up, and elbow down. {s4} Once you've picked one, the shoulder angle follows: the direction to the target, minus the angle the triangle makes at the shoulder."
 },
 {
  "id": "F18",
  "ch": 4,
  "ti": "Out of reach",
  "vo": "Sometimes there's no answer at all. {s1} If the target is farther than the two links laid end to end, no triangle can reach it. The arm stretches out straight and still falls short. {s2} And if the links have different lengths, there's a hole in the middle: a target too close to the shoulder can't be reached either, because the elbow can't fold the hand in that far. {s3} So the places a flat two-link arm can reach form a ring. It's the arm's reachable workspace. Inverse kinematics has an answer only inside it."
 },
 {
  "id": "F19",
  "ch": 4,
  "ti": "Worked: inverse",
  "vo": "Same arm, both links one unit, and the target is the point one, one. {s1} r squared is one plus one, so two. Then cos theta two is two minus one minus one, over two: zero. So the elbow is at plus or minus 90 degrees. {s2} The direction to the target is 45 degrees, and the triangle's angle at the shoulder is another 45. So the shoulder is at either zero or 90 degrees. {s3} Answer one: shoulder at zero, elbow at 90. That's exactly the arm from the forward example. {s4} Answer two: shoulder at 90, elbow at minus 90. Two different arms, one hand position."
 },
 {
  "id": "F20",
  "ch": 4,
  "ti": "Bigger arms",
  "vo": "For a full six-joint arm, there's no single triangle to draw. Two approaches are used. {s1} The first peels the matrices off one at a time. Multiply both sides by the inverse of the first joint's matrix, and the left side no longer depends on theta one, so you can solve for it. Then repeat for theta two, and so on down the chain. {s2} The second is a numerical search. Guess some joint angles, see how far the hand misses, nudge the joints to shrink the miss, and repeat until it's close enough. {s3} Either way, more joints mean more answers. A general six-joint arm can have up to sixteen ways to put its hand in the same place."
 },
 {
  "id": "F21",
  "ch": 5,
  "ti": "Wiggle one joint",
  "vo": "The last question: when the joints move, how fast does the hand move, and which way? Take the arm at zero and 90 degrees. {s1} Freeze the elbow and turn only the shoulder, at one radian per second. The whole arm swings round the shoulder, so the tip moves at right angles to the line from the shoulder to the tip. Here, that's minus one, one. {s2} Now freeze the shoulder and turn only the elbow. The tip swings round the elbow instead, at right angles to the second link: minus one, zero. {s3} Put those two velocities side by side as columns, and you have the Jacobian matrix. One column per joint: what that joint, alone, does to the hand."
 },
 {
  "id": "F22",
  "ch": 5,
  "ti": "Joint speeds in, hand speed out",
  "vo": "Written out for any pose, the Jacobian looks like this. Each entry is how fast the hand's x or y changes as one joint turns. And the rule is simple: hand velocity equals the Jacobian times the joint speeds. {s1} At our pose, it's just minus one, minus one; one, zero. {s2} Turn only the shoulder, and the hand moves at minus one, one, as before. {s3} Now turn the shoulder forward and the elbow back at the same rate. Multiply, and you get zero, one: the hand moves straight up. That's how a controller plans a straight-line move: pick the hand velocity you want, and solve for the joint speeds. {s4} In three dimensions, the Jacobian has six rows: three for how fast the hand moves, and three for how fast it turns."
 },
 {
  "id": "F23",
  "ch": 5,
  "ti": "Singularity",
  "vo": "Now straighten the arm out completely. {s1} Turning the shoulder moves the tip up. Turning the elbow also moves the tip up, just more slowly. Both columns point the same way. {s2} The Jacobian's determinant, which for this arm is l one times l two times the sine of the elbow angle, has dropped to zero. At our earlier pose it was one. {s3} That means there's a direction the hand simply can't move in, at any joint speed: straight out along the arm. This is called a singularity. {s4} Near one, even a small hand movement can demand enormous joint speeds, so robot controllers are built to steer well clear."
 },
 {
  "id": "F24",
  "ch": 6,
  "ti": "Recap",
  "vo": "So. {s1} Every part of a robot carries its own frame, and a four-by-four matrix gets you from one frame to the next. {s2} Multiply them along the arm, or just add the arrows, and you know where the hand is: forward kinematics. {s3} Work backwards from where you want the hand, and you find the joint angles: inverse kinematics, with two answers, or one, or none. {s4} And the Jacobian, one column per joint, says how fast the hand moves when the joints do. {s5} Kinematics says where the hand goes; the Jacobian says how fast."
 },
 {
  "id": "F25",
  "ch": 6,
  "ti": "Title card",
  "vo": "Now you know {s1} where the hand is."
 }
];
