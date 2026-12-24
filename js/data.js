/* ALL THE CONTENT OF THE SITE IS IN THIS FILE.
   To add a card, copy one line, then change: picture, title, sentence, small label, link.
   Pictures are in the img folder. A name that starts with "@" is a drawn icon (see ICONS). */
const SITE = {
  teacherFolder: '',   // paste the SharePoint or OneDrive folder link between the quotes
  certificateForm: 'https://forms.cloud.microsoft/r/mGQFwpneCi'   // the Microsoft Form that teachers fill in to ask for a certificate
};
const TE = 'https://www.teachengineering.org/activities/', TK = 'https://www.tinkercad.com/projects/', SB = 'https://www.sciencebuddies.org/science-fair-projects/', YT = 'https://youtu.be/';
const RAMP = 'https://ramp.physicslearninghub.com', HOPE = 'https://hopeprobe.physicslearninghub.com', TETHER = 'https://plasmacontactorresearch.physicslearninghub.com';

const ICONS = {
  charger: '<circle cx="150" cy="131" r="34"/><path d="M150 66v-16M150 212v-16M85 131H69M231 131h-16M104 85L93 74M196 177l11 11M104 177l-11 11M196 85l11-11M262 131h66M306 109l24 22-24 22M424 88l-20 44h28l-18 42"/><rect x="374" y="56" width="88" height="150" rx="12"/>',
  star: '<circle cx="190" cy="86" r="46" fill="#5ce1e6"/><circle cx="322" cy="86" r="28"/><path d="M60 192h84c14 0 14 40 28 40s14-40 28-40h96c10 0 10 20 24 20s14-20 24-20h136"/>',
  steps: '<path d="M96 206v-44h116v44zM212 206v-88h116v88zM328 206V72h116v134zM126 118l84-60M182 56h30l-4 30"/>',
  book: '<path d="M270 70c-40-22-96-22-140-8v132c44-14 100-14 140 8 40-22 96-22 140-8V62c-44-14-100-14-140 8zM270 70v132"/>',
  code: '<path d="M200 80l-60 51 60 51M340 80l60 51-60 51M296 62l-52 138"/>',
  wave: '<path d="M90 131c22-90 44-90 66 0s44 90 66 0 44-90 66 0 44 90 66 0 44-90 66 0M90 214h360"/>',
  data: '<path d="M130 60v146h290M176 206v-50M232 206v-92M288 206v-70M344 206V84"/>',
  search: '<circle cx="246" cy="116" r="62"/><path d="M292 162l62 58M218 116h56M246 88v56"/>',
  quote: '<path d="M170 150h56V94h-56zM226 150c0 30-18 46-44 50M314 150h56V94h-56zM370 150c0 30-18 46-44 50"/>',
  paper: '<path d="M186 48h116l52 52v114H186zM302 48v52h52M216 128h106M216 156h106M216 184h70"/>',
  flask: '<path d="M236 52h68M250 52v60l-62 96h164l-62-96V52M214 168h112"/>',
  play: '<rect x="140" y="56" width="260" height="150" rx="14"/><path d="M246 98l58 33-58 33z"/>',
  slides: '<path d="M130 58h280v116H130zM270 174v40M220 214h100M176 140l46-36 36 22 62-44"/>',
  phone: '<rect x="222" y="40" width="96" height="182" rx="14"/><path d="M156 100c-16 20-16 42 0 62M384 100c16 20 16 42 0 62M258 200h24"/>',
  group: '<circle cx="270" cy="96" r="34"/><path d="M206 206c6-44 32-62 64-62s58 18 64 62"/><circle cx="170" cy="116" r="24"/><circle cx="370" cy="116" r="24"/><path d="M122 200c4-30 20-44 44-46M418 200c-4-30-20-44-44-46"/>',
  board: '<rect x="134" y="50" width="272" height="150" rx="8"/><path d="M174 160l56-60 40 36 66-54M306 82h30v30"/>'
};

const DOORS = [
  ['bicycle', 'bicycle', 'Learn', 'Courses and practice', '#learn', 'A moving bicycle'],
  ['prism', 'prism', 'Labs', 'Test it yourself', '#labs', 'Light splitting in a prism'],
  ['power', 'powerlines', 'STEM', 'Projects and circuits', '#stem', 'An engineer with a laptop at sunset'],
  ['', '', 'Research', 'Real data, real questions', '#research', 'The TESS telescope collects light from two stars that orbit each other']
];

const CARDS = {
  courses: [
    ['ramp', 'Physics 11', 'Investigate motion, forces, momentum, energy and waves.', 'Grade 11', '#learn'],
    ['led', 'Applied Physics 12', 'Build circuits and study a real binary star.', 'Grade 12', '#stem'],
    ['mars', 'AP Physics 1', 'Solve problems from motion to fluids, and practise exam questions.', 'AP', '#learn']],
  made: [
    ['ramp', 'Virtual Ramp Lab', 'Change the angle. What happens to the acceleration?', 'Interactive lab', RAMP],
    ['mars', 'Hope Probe', 'Explore gravity on Mars.', 'AP Physics 1 lesson', HOPE],
    ['tether', 'Space debris tether', 'Test a way to bring space debris down.', 'Grade 12 research', TETHER],
    ['oodra', 'OO Draconis', 'Study a binary star with real TESS data.', 'Supervised by AUS', '#research'],
    ['truss', 'Bridge challenge', 'Design and test a coffee stirrer bridge.', 'Grade 11 competition', '#achievements']],
  ap: [
    ['khan', 'Learn a unit', 'Follow the full course, from kinematics to fluids.', 'Khan Academy', 'https://www.khanacademy.org/science/ap-college-physics-1/xf557a762645cccc5:kinematics'],
    ['sme', 'Revise the notes', 'Review the key ideas before a test.', 'Save My Exams', 'https://www.savemyexams.com/ap/physics/college-board/1-algebra-based/24/revision-notes/'],
    ['plab', 'Practise problems', 'Work through more AP questions.', 'Physics Lab', 'https://physicslab.app/courses/559004/lectures/52642914#Pacing-Guide'],
    ['nerd', 'Ask the tutor', 'Get step-by-step help when you are stuck.', 'Nerd Notes', 'https://nerd-notes.com/physics_resources/'],
    ['cb', 'Know the exam', 'Read the official course and exam details.', 'College Board', 'https://apcentral.collegeboard.org'],
    ['@play', 'Watch workbook lessons', 'See workbook problems solved step by step.', 'YouTube playlist', 'https://www.youtube.com/playlist?list=PLcGwBuuyleFf6bBs3FunB6Xx5xQeWuL1n'],
    ['albert', 'Estimate your score', 'Turn practice marks into a likely AP score.', 'Albert', 'https://www.albert.io/blog/ap-physics-1-score-calculator/']],
  ourlabs: [
    ['ramp', 'Virtual Ramp Lab', 'How does the angle change a cart’s acceleration?', 'Grade 11 and AP', RAMP],
    ['mars', 'Hope Probe', 'How does gravity on Mars compare with Earth?', 'AP Physics 1', HOPE],
    ['tether', 'Space debris tether', 'Which design brings debris down fastest?', 'Grade 12 research', TETHER]],
  morelabs: [
    ['phet', 'PhET', 'Explore almost any physics topic.', 'Simulations', 'https://phet.colorado.edu/en/simulations/filter?subjects=physics&type=html'],
    ['gizmos', 'Gizmos', 'Follow a guided investigation.', 'School login', 'https://gizmos.explorelearning.com'],
    ['ophysics', 'oPhysics', 'See motion, waves and light move.', 'Simulations', 'https://ophysics.com/index.html'],
    ['aviary', 'The Physics Aviary', 'Collect data as in a real lab.', 'Virtual labs', 'https://thephysicsaviary.com/Physics/Programs/Labs/find.php'],
    ['javalab', 'JavaLab', 'Watch mechanics in simple animations.', 'Simulations', 'https://javalab.org/en/category/mechanics_en/'],
    ['labx', 'LabXchange', 'Learn through short lab activities.', 'Library', 'https://www.labxchange.org/subjects#Physics'],
    ['scope', 'Solar System Scope', 'Travel through the solar system.', '3D model', 'https://www.solarsystemscope.com'],
    ['leifi', 'LEIFIphysik', 'Study experiments step by step.', 'In German', 'https://www.leifiphysik.de/node/5715']],
  datatools: [
    ['@data', 'Desmos', 'Plot your data and fit a line or curve.', 'Graphing tool', 'https://www.desmos.com'],
    ['@phone', 'Physics Toolbox', 'Use the sensors in a phone to measure.', 'Android app', 'https://play.google.com/store/apps/details?id=com.chrystianvieyra.physicstoolboxsuite&hl=en'],
    ['@wave', 'Vibration meter', 'Record shaking like a seismograph.', 'iPhone app', 'https://apps.apple.com/us/app/vibration-meter-seismograph/id1137580201']],
  startools: [
    ['@search', 'MAST archive', 'Find space telescope data for a star.', 'NASA data', 'https://mast.stsci.edu/portal/Mashup/Clients/Mast/Portal.html'],
    ['@code', 'Google Colab', 'Run Python code to plot a light curve.', 'Coding notebook', 'https://colab.research.google.com'],
    ['@wave', 'Period04', 'Find repeating patterns in the brightness.', 'Analysis software', 'https://www.period04.net']],
  writing: [
    ['@paper', 'OpenAlex', 'Search open research papers.', 'Research index', 'https://openalex.org'],
    ['@search', 'Semantic Scholar', 'Find related papers on your question.', 'Research search', 'https://www.semanticscholar.org'],
    ['@quote', 'MyBib', 'Make correct APA references.', 'Citation tool', 'https://www.mybib.com'],
    ['@play', 'Research writing', 'Learn how to plan a research essay.', 'Coursera course', 'https://www.coursera.org/learn/introduction-to-research-for-essay-writing']],
  uni: [
    ['@book', 'OpenStax', 'Read a free physics textbook.', 'Textbooks', 'https://openstax.org/subjects/science'],
    ['@paper', 'LibreTexts', 'Look up a topic in more depth.', 'University notes', 'https://phys.libretexts.org'],
    ['@flask', 'UCLA demonstrations', 'See how physics demos are set up.', 'Demo manual', 'https://demoweb.physics.ucla.edu/demo-manual'],
    ['@play', 'UNSW animations', 'Watch films and animations of key ideas.', 'Multimedia', 'https://www.animations.physics.unsw.edu.au']],
  design: [
    ['@slides', 'Canva', 'Design a poster or slides.', 'Design tool', 'https://www.canva.com'],
    ['@board', 'Prezi', 'Build a talk that moves between ideas.', 'Presentations', 'https://prezi.com'],
    ['@book', 'NotebookLM', 'Ask questions about your own sources.', 'Study tool', 'https://notebooklm.google.com'],
    ['@play', 'iMovie', 'Edit a short science film.', 'iPhone and iPad', 'https://apps.apple.com/us/app/imovie/id377298193']],
  platforms: [
    ['@book', 'McGraw Hill', 'Open the Inspire Physics textbook and tasks.', 'School login', 'https://my.mheducation.com'],
    ['@board', 'Classkick', 'See every student’s work as they write.', 'Live feedback', 'https://app.classkick.com/login'],
    ['@play', 'Nearpod', 'Add questions inside your slides.', 'Interactive lessons', 'https://nearpod.com'],
    ['@group', 'Padlet', 'Collect ideas on one shared wall.', 'Collaboration', 'https://padlet.com'],
    ['@steps', 'Wayground', 'Use ready-made Inspire Physics quizzes.', 'Quizzes', 'https://wayground.com/admin/resource-library/curriculums/science/high-school/us/all/inspire-physics'],
    ['@slides', 'ClassPoint', 'Ask live questions from PowerPoint.', 'PowerPoint tool', 'https://www.classpoint.app'],
    ['@data', 'SMART Suite', 'Teach and collect answers on one screen.', 'Interactive lessons', 'https://suite.smarttech-prod.com/student/login']],
  wins: [
    ['oodra', 'OO Draconis research', 'Students study a binary star with real TESS data, under the supervision of AUS.', 'Grade 12 research', '#research'],
    ['tether', 'Space debris tether', 'Students built a simulator for bringing debris down.', 'Grade 12 research', TETHER],
    ['truss', 'Stirrer bridge challenge', 'Teams design, build and test a coffee stirrer bridge.', 'Grade 11 competition', '#stem'],
    ['vestra', 'VESTRA airbag vest', 'Students built a simulation that tests how a smart vest protects motorbike riders.', 'Grade 11 simulation', '#vestra'],
    ['damper', 'Tuned mass dampers', 'Students tested a pendulum–spring damper that calms a swaying tower.', 'Grade 11 research', '#damper'],
    ['traffic', 'Traffic flow optimisation', 'Students studied Dubai’s jams as waves and simulated an AI traffic light to calm them.', 'Grade 11 research', '#traffic']]
};

/* id, picture, title, sentence, label, link, quick check: [question, right answer, wrong, wrong, why] */
const BASICS = [
  ['Key concepts', 'Understand the physics before you build.', [
    ['ohm', 'ohm', 'Ohm’s law', 'Find voltage, current or resistance.', 'Video', YT + 'HsLLq6Rm5tU', ['A 9 V battery is connected to a 450 Ω resistor. What is the current?', '20 mA', '50 mA', '4050 mA', 'I = V ÷ R = 9 V ÷ 450 Ω = 0.020 A, which is 20 mA.']],
    ['series', 'series', 'Series circuits', 'See how one path shares the voltage.', 'Video', YT + 'VV6tZ3Aqfuc', ['A 100 Ω and a 200 Ω resistor are in series with 6 V. What is the current in the 200 Ω resistor?', '20 mA', '30 mA', '60 mA', 'The total resistance is 300 Ω, so I = 6 V ÷ 300 Ω = 20 mA. It is the same everywhere in a series circuit.']],
    ['parallel', 'parallel', 'Parallel circuits', 'See how branches share the current.', 'Video', YT + '5uyJezQNSHw', ['Two 100 Ω resistors are in parallel. What is their total resistance?', '50 Ω', '100 Ω', '200 Ω', 'A second path makes it easier for charge to flow, so two equal resistors give half of one: 50 Ω. (In the video, the sum at 8:05 should be 1.3.)']],
    ['components', 'components', 'Electronic components', 'Recognise the parts on your board.', 'Video playlist', 'https://www.youtube.com/watch?v=DYcLFHgVCn0&list=PLWv9VM947MKhtI0EN2WfYUyuJvz4coCy-', ['Which component stores charge and can release it quickly?', 'Capacitor', 'Resistor', 'Diode', 'A capacitor stores charge on two plates. A resistor limits current, and a diode lets it flow one way.']],
    ['transistor', 'transistor', 'Transistors', 'Use a small current to control a bigger one.', 'Video', YT + 'J4oO7PT_nzQ', ['In an NPN transistor, what does a small base current control?', 'A larger collector current', 'The battery voltage', 'The direction of the LED', 'A small current into the base lets a much larger current flow from collector to emitter.']],
    ['motor', 'motor', 'DC motors', 'Turn electric current into rotation.', 'Video', YT + 'GQatiB-JHdI', ['Which part reverses the current in the coil every half turn, so the motor keeps spinning?', 'Commutator', 'Shaft', 'Permanent magnet', 'The commutator swaps the connections each half turn, so the turning force stays in the same direction.']],
    ['solar', 'solarcell', 'Solar cells', 'Turn sunlight into electricity.', 'Video', YT + 'Yxt72aDjFgY', ['Each solar cell gives about 0.5 V. How many in series give about 5 V?', '10', '5', '2', 'Voltages add in series: 10 × 0.5 V = 5 V. (In the video, the power at 6:01 should be 8.0 A × 30 V.)']],
    ['design', 'design', 'Design process', 'Plan, test and improve an idea.', 'Science Buddies', SB + 'engineering-design-process/engineering-design-process-steps', ['Your prototype fails its test. What is the best next step?', 'Change one thing and test again', 'Change everything at once', 'Write the report as if it worked', 'Changing one thing at a time shows you what caused the difference.']]]],
  ['Tools and skills', 'Practise safely before you use real parts.', [
    ['multimeter', 'multimeter', 'Multimeter', 'Measure voltage, current and resistance.', 'Video', YT + '4lAyzRxsbDc', ['How do you connect a multimeter to measure current?', 'In series, so the current passes through it', 'In parallel, across the resistor', 'Directly across the battery', 'Current must flow through the meter. Connecting an ammeter across a battery can blow its fuse.']],
    ['breadboard', 'breadboard', 'Breadboard', 'Connect a circuit without solder.', 'Science Buddies', SB + 'references/how-to-use-a-breadboard', ['On a breadboard, which holes are joined inside the board?', 'The five holes in one short row', 'Every hole on the board', 'Rows on both sides of the centre gap', 'Each short row of five is one connection. The centre gap separates the two sides.']],
    ['tinkercad', 'tinkercad', 'Tinkercad', 'Build and test a circuit on screen.', 'Tutorials', 'https://www.tinkercad.com/learn', ['Your LED burns out in the simulation. What is missing?', 'A resistor in series', 'A second battery', 'A longer wire', 'The resistor limits the current. Without it, too much current flows through the LED.']],
    ['solder', 'solder', 'Soldering', 'Make a strong joint safely.', 'SparkFun', 'https://learn.sparkfun.com/tutorials/how-to-solder-through-hole-soldering', ['What should you heat with the iron before adding solder?', 'The pad and the component leg together', 'Only the solder', 'Only the component', 'Solder flows onto hot metal. Heat both parts, then feed solder into the joint. Wear eye protection and use good ventilation.']]]],
  ['Arduino circuits', 'Make a circuit that senses and responds.', [
    ['arduino', 'arduino', 'What is Arduino?', 'Meet the board and what it can do.', 'Arduino', 'https://docs.arduino.cc/learn/starting-guide/whats-arduino/', ['Which part of the board runs your program?', 'The microcontroller', 'The USB port', 'The power LED', 'The microcontroller is a small computer. It reads inputs and switches outputs.']],
    ['setup', 'setup', 'Set up your board', 'Connect it and run your first program.', 'Video', YT + 'cd04o5yqSAU', ['How many times does setup() run after you switch the board on?', 'Once', 'Forever', 'Never', 'setup() runs once. loop() then repeats until the power goes off.']],
    ['ledc', 'led', 'Light an LED', 'Make a light blink with code.', 'Video', YT + 'FKekzzj5844', ['An LED drops 2 V. It is in series with 220 Ω on a 5 V pin. What is the current?', 'About 14 mA', 'About 23 mA', 'About 9 mA', 'The resistor gets 5 V − 2 V = 3 V, and 3 V ÷ 220 Ω ≈ 14 mA.']],
    ['debug', 'debug', 'Fix your circuit', 'Find out why it does not work.', 'Video', YT + '9GLaU-BCEQM', ['The code uploads, but the LED stays off. What should you check first?', 'That the LED’s long leg is on the positive side', 'That the board is the right colour', 'That the wires are all the same length', 'An LED only works one way round. The long leg goes to the positive side.']],
    ['button', 'button', 'Push button', 'Control a circuit with a press.', 'Video', YT + 'yBgMJssXqHY', ['Why does a push button circuit often use a pull-down resistor?', 'To hold the pin at LOW when the button is not pressed', 'To make the button louder', 'To increase the voltage', 'Without it, the pin is not connected to anything and gives random readings.']],
    ['pot', 'pot', 'Potentiometer', 'Control a circuit with a turn.', 'Video', YT + 'Wa8CjGsOFzY', ['On an Arduino Uno, analogRead() gives 0 to 1023 for 0 to 5 V. What do you read at 2.5 V?', 'About 512', 'About 255', 'About 25', '2.5 V is half of 5 V, so the reading is about half of 1023.']],
    ['ldr', 'ldr', 'Light sensor', 'Make a circuit react to light.', 'Video', YT + 'XwJQJnY6iUs', ['What happens to the resistance of a light-dependent resistor in brighter light?', 'It falls', 'It rises', 'It stays the same', 'More light frees more charge carriers, so the resistance falls.']],
    ['more', 'lessons', 'More Arduino lessons', 'Choose your next part to learn.', 'Science Buddies', SB + 'references/how-to-use-an-arduino', ['An ultrasonic sensor times an echo as 0.010 s. Sound travels at 340 m/s. How far away is the object?', '1.7 m', '3.4 m', '34 m', 'Sound goes there and back: 340 × 0.010 = 3.4 m in total, so the object is 1.7 m away.']]]]
];

/* picture, title, sentence, label, link, stars */
const PROJECTS = [
  ['Solar cells', 'Use energy from sunlight.', [
    ['solar4', '4 Solar Experiments', 'Test what changes a panel’s output.', 'TeachEngineering', 'https://www.teachengineering.org/curricular-units/cub_pveff_curricularunit', 1],
    ['@charger', 'Solar Phone Charger', 'Build a charger that runs on sunlight.', 'University of Washington', 'https://www.cei.washington.edu/wp-content/uploads/2023/08/Solar_From_Scratch_v1.pdf', 2],
    ['thrust', 'Solar Thrust Cars', 'Drive a small car with solar power.', 'Tinkercad', TK + 'Solar-Charged-Thrust-Cars', 2],
    ['tracker', 'Arduino Solar Tracker', 'Make a panel follow the light.', 'Science Buddies', SB + 'project-ideas/Energy_p045/energy-power/solar-tracker', 3]]],
  ['Arduino and sensors', 'Build something that measures, moves or decides.', [
    ['sensors', 'Visualize Sensor Data', 'Turn sensor readings into something you can see.', 'TeachEngineering', TE + 'nyu2-2298-sensors-visualization-data-arduino-circuit-challenge', 2],
    ['spacelight', 'Space Light Detector', 'Detect a signal carried by light.', 'TeachEngineering', TE + 'jpl-3055-light-detector-space-communications-activity', 2],
    ['tank', 'Dual Motor Tank', 'Drive two motors with code.', 'Tinkercad', TK + 'Arduino-With-Dual-Motor-Tank-Coded-in-TinkerCad-Co', 2],
    ['launcher', 'Projectile Launcher', 'Predict where your ball will land.', 'TeachEngineering', TE + 'view/bgsu-2915-projectile-motion-arduino-launcher-competition-activity', 3],
    ['hand', 'Prosthetic Hand', 'Make a model hand that controls its grip.', 'TeachEngineering', TE + 'view/uok-3021-smart-prosthetic-hand-grip-arduino-activity', 3],
    ['bot', 'Desktop Assistant Bot', 'Build a small robot for your desk.', 'Tinkercad', TK + 'Cyclops-a-Personal-Desktop-Assistant-Bot', 3],
    ['sorting', 'Object Sorting Robot', 'Make a machine that sorts objects.', 'Tinkercad', TK + 'Sorting-the-Object-Using-Ferb-Detective-Agent', 3],
    ['puzzle', 'Code Puzzle Box', 'Build a box that opens with a code.', 'Tinkercad', TK + 'Crack-the-Code-Game-Arduino-Based-Puzzle-Box', 3]]],
  ['Motors and generators', 'Change electricity into motion, and motion into electricity.', [
    ['generator', 'Build a Generator', 'Make electricity from motion.', 'TeachEngineering', TE + 'view/rice2-2524-energy-innovator-generator-activity', 1],
    ['car', 'Electric Motor Car', 'Design a battery-powered model car.', 'TeachEngineering', TE + 'view/uoh_electrons_activity1', 1],
    ['piezo', 'Piezo Generator', 'Turn pressure into electricity.', 'TeachEngineering', TE + 'uoh_piezo_lesson01_activity1', 2],
    ['brushless', 'DIY Brushless Motor', 'Spin a motor with coils and magnets.', 'Tinkercad', TK + 'DIY-Brushless-DC-Motor-Newman-Motor', 3]]],
  ['No electronics', 'Test structures and materials.', [
    ['quake', 'Earthquake Testing', 'Find out what helps a building survive.', 'TeachEngineering', TE + 'view/nds-2787-earthquake-effects-structural-integrity-building', 1],
    ['truss', 'Truss Bridge Design', 'Design a wooden bridge and test its strength.', 'TeachEngineering', TE + 'view/ind-2472-trust-truss-design-wooden-bridge-activity', 2],
    ['noise', 'Noise Absorption', 'Find the material that blocks sound best.', 'TeachEngineering', TE + 'view/uok-2996-statistical-analysis-noise-detection-soundproofing', 2]]]
];
const LEVELS = [['Starter', 'Simple parts and no coding. You need the key concepts.'], ['Builder', 'One main circuit, some code or careful data. You need the tools and skills too.'], ['Engineer', 'Circuits, code and building together. You need all the basics.']];

/* Teacher courses. try: [question, [choices], number of the right choice (0 is the first), why] */
const D = ['DOK 1', 'DOK 2', 'DOK 3', 'DOK 4'];
const TCOURSES = [
  { id: 'dok', pic: '@steps', title: 'Question levels with DOK', line: 'Sort real physics questions by the thinking they need.',
    learn: ['Depth of Knowledge describes the thinking a question needs. It does not describe how hard the numbers are.', 'DOK 1: recall a fact, or use one familiar formula once.', 'DOK 2: make a decision, such as choosing a method, comparing data or reading a graph.', 'DOK 3: reason with evidence, justify a claim or plan an investigation. More than one good answer is possible.', 'DOK 4: investigate, connect and revise ideas over a longer time.', 'The verb alone does not set the level. “Explain” is DOK 1 if students only repeat your notes.'],
    try: [
      ['State the unit of momentum.', D, 0, 'Students recall one fact.'],
      ['Calculate the weight of a 5 kg object on Earth.', D, 0, 'It is one familiar formula, used once.'],
      ['Use a velocity–time graph to find the displacement in the first 6 s.', D, 1, 'Students decide that the area gives displacement, then read the graph.'],
      ['Compare the accelerations of two carts, using their data tables.', D, 1, 'Students organise data and compare. They do not have to justify a claim.'],
      ['A student says heavier objects always fall faster. Use the data to justify whether the claim is right.', D, 2, 'Students judge a claim and support it with evidence.'],
      ['Design an experiment to test how the ramp angle affects acceleration, and defend your choices.', D, 2, 'Students plan and justify. There is more than one good plan.'],
      ['Calculate the momentum of a 1.67 × 10⁻²⁷ kg proton moving at 2.4 × 10⁶ m/s.', D, 0, 'The numbers look hard, but it is still one formula used once.'],
      ['Investigate bridge strength for three weeks. Revise your design after each test and report what you learned.', D, 3, 'The work continues over time, and students revise their ideas.']],
    teach: 'Take a quiz you already use. Label each question, then rewrite one DOK 1 question as DOK 2 or DOK 3.', share: 'Your labelled quiz, the rewritten question, and two student answers to it.' },
  { id: 'criteria', pic: 'rubric', title: 'Clear success criteria', line: 'Write one measurable verb in each statement.',
    learn: ['A learning intention says what students are learning today. Success criteria say what they can do to show it.', 'Use one strong verb in each statement. With two verbs, you cannot tell which part a student missed.', 'Choose verbs that you can see or mark: calculate, sketch, justify.', 'Avoid verbs that you cannot see: understand, know, learn about.', 'Make the third criterion a DOK 3 task, such as justifying, critiquing or designing.'],
    try: [
      ['Which statement works best?', ['I can calculate the net force on a cart.', 'I can understand net force.', 'I can identify and calculate net force.'], 0, 'It has one verb, and you can mark it.'],
      ['Which verb can you mark in a student’s book?', ['Appreciate', 'Sketch', 'Know'], 1, 'You can see and mark a sketch.'],
      ['Which is the best third criterion for a lesson on free fall?', ['I can state the value of g.', 'I can critique a student’s claim about falling objects, using data.', 'I can use vf = vi − gt.'], 1, 'Students reason with evidence, so it is DOK 3.'],
      ['What is wrong with “I can plot and interpret a graph”?', ['It has two verbs.', 'It is too short.', 'It needs a number.'], 0, 'A student may plot well but interpret poorly. Write two statements.']],
    teach: 'Write one learning intention and three success criteria for your next lesson. Ask students to mark themselves against them at the end.', share: 'Your set of statements, and what the student self-marking showed you.' },
  { id: 'labs', pic: 'ramp', title: 'Teaching with virtual labs', line: 'Predict, test, record and explain with a simulation.',
    learn: ['Ask for a prediction first. Students look more carefully when they want to know if they were right.', 'Change one variable at a time and keep the others the same.', 'Students record their own data. Do not hand them a finished table.', 'End with an explanation, not only an answer: what is the pattern, and why does it happen?'],
    links: [['Open the Virtual Ramp Lab', RAMP]],
    try: [
      ['You test how the ramp angle affects acceleration. What must stay the same?', ['The angle', 'The surface, so friction does not change', 'The acceleration'], 1, 'The angle is what you change, and the acceleration is what you find.'],
      ['Without friction, how does acceleration depend on the angle θ?', ['a = g sin θ', 'a = g cos θ', 'a = g'], 0, 'Only the part of gravity along the ramp speeds up the cart.'],
      ['A student’s result does not match the prediction. What do you ask first?', ['“Can you copy the right answer?”', '“What does your data show, and what could explain it?”', '“Why did you get it wrong?”'], 1, 'The surprise is where the learning happens.']],
    teach: 'Run the Virtual Ramp Lab, or another simulation. Collect a written prediction before students open it.', share: 'One student’s prediction, data and explanation.' },
  { id: 'circuits', pic: 'breadboard', title: 'Circuits for beginners', line: 'Build in Tinkercad first, then on a breadboard.',
    learn: ['Build on screen first. A burned-out LED in Tinkercad costs nothing.', 'Every LED needs a resistor in series to limit the current.', 'The long leg of an LED goes to the positive side.', 'Disconnect the power before you change a circuit.', 'When it fails, check in this order: power, LED direction, breadboard rows, then code.'],
    links: [['Open Tinkercad', 'https://www.tinkercad.com/learn']],
    try: [
      ['An LED drops 2 V on a 5 V supply. You want about 14 mA. Which resistor?', ['22 Ω', '220 Ω', '22 kΩ'], 1, '(5 V − 2 V) ÷ 0.014 A ≈ 214 Ω, so 220 Ω is the nearest standard value.'],
      ['Both legs of an LED are in the same short row of a breadboard. What happens?', ['It lights normally', 'It does not light', 'It gets brighter'], 1, 'The row joins both legs, so there is no voltage across the LED.'],
      ['Where does an ammeter go?', ['In series', 'In parallel', 'Across the battery'], 0, 'The current must pass through it.']],
    teach: 'Help each group light one LED safely, first in Tinkercad, then on a breadboard.', share: 'A photo of one working circuit, and one fault that students found and fixed.' },
  { id: 'pbl', pic: 'hand', title: 'Project-based learning', line: 'Plan a STEM project with checkpoints and a rubric.',
    learn: ['Start with a question that needs physics to answer it, not a topic title.', 'Teach the skills that students need first. The Basics section on the STEM page does this.', 'Set checkpoints, so that problems show early: idea, first test, improvement, final result.', 'Share the rubric on day one, not on the last day.', 'Give marks for improving a design after a test, not only for a perfect product.'],
    links: [['Choose a project', '#stem']],
    try: [
      ['Which is the best project question?', ['What is a bridge?', 'How can we make a bridge hold the most load for its mass?', 'Bridges in the UAE'], 1, 'Students must design, test and use physics to answer it.'],
      ['When should students first see the rubric?', ['At the start', 'After the first test', 'With their marks'], 0, 'They need to know what good work looks like while they can still use it.'],
      ['A group’s first design fails. What do you do?', ['Give them a working design', 'Ask them to change one thing, predict the effect and test again', 'Lower their mark'], 1, 'Failure and improvement are part of the engineering process.']],
    teach: 'Launch one project question. Run the first checkpoint, where each group shares its idea and its first test plan.', share: 'Your project plan with checkpoints, and one group’s first test plan.' },
  { id: 'judging', pic: 'truss', title: 'Evaluation of STEM Projects', line: 'Score a project, a portfolio and a prototype test fairly.',
    learn: ['Evaluate three things: the project, the thinking in the portfolio, and how students tested the prototype.', 'The project rubric has eight criteria and four levels. It covers physics understanding, research, the design process, teamwork and how students handled setbacks.', 'The portfolio rubric scores 14 parts from 0 to 5. That is too many for one lesson, so choose two or three parts that match your project.', 'Write down what you can see before you choose a level: “three trials at each load”, not “good testing”.', 'A design that failed can still score well, if students tested it, explained the result and improved it.', 'Score two samples with a colleague before you mark the class. If you disagree, agree on what the words in the rubric mean.', 'Share the rubric with students on the first day, in short and simple language.'],
    links: [['Project rubric', 'https://discovere.org/wp-content/uploads/2025/09/Project-Rubric.pdf'], ['Portfolio rubric', 'https://par.nsf.gov/servlets/purl/10345718'], ['Test a prototype', 'https://www.teachengineering.org/activities/cub_creative_activity5']],
    try: [
      ['Which note is the best evidence for a score?', ['The bridge looks strong.', 'The bridge held 12 N, 13 N and 12 N in three trials.', 'The group worked hard.'], 1, 'It says what was measured, so another teacher could give the same score.'],
      ['A bridge broke early. The group found the weak joint, changed it and tested again. What do you score highly?', ['Testing and improvement', 'Nothing, because the bridge broke', 'Only the appearance'], 0, 'The group used the result of a test to improve the design.'],
      ['A group shows a neat model, but no test data. What do you ask for?', ['A more colourful model', 'A longer presentation', 'A test with a measured result'], 2, 'Without data, you cannot tell if the design meets its goal.'],
      ['You give a project 4 and your colleague gives it 2. What do you do first?', ['Use 3, the average', 'Compare the evidence that each of you wrote down', 'Keep the higher score'], 1, 'The evidence shows where you read the rubric differently. An average hides the problem.'],
      ['Which is a fair test of two solar car designs?', ['The same light, distance and track for both', 'One car outside and one inside', 'Each group chooses its own distance'], 0, 'Only the design changes, so the design explains the difference.']],
    teach: 'Choose three criteria for one project and share them with your students. Score two projects, then ask a colleague to score the same two without seeing your marks.', share: 'Both sets of scores, the evidence you wrote down, and one criterion that you made clearer.' },
  { id: 'reports', pic: 'portfolio', title: 'Extended lab reports', line: 'Use the Silver, Gold and Platinum versions well.',
    learn: ['All three versions reach the same physics. The support is different, not the topic.', 'Gold gives guided sections with questions.', 'Silver is Gold with hints added.', 'Platinum gives a scenario and a claim. Students design the whole investigation.', 'Students write every section themselves, including the background and the procedure.'],
    try: [
      ['A student can plan a fair test, but stops when a question has no steps. Which version fits first?', ['Silver', 'Gold', 'Platinum'], 1, 'The guiding questions help the student continue, without giving hints.'],
      ['What should change between versions?', ['The amount of support', 'The physics topic', 'The time of day'], 0, 'Every student works on the same physics.'],
      ['A Silver student finishes easily, without using the hints. What next?', ['Keep them on Silver', 'Move them to Gold', 'Give them a longer Silver report'], 1, 'They no longer need the hints.']],
    teach: 'Choose a version for each student in one class. Write one reason for each choice.', share: 'One marked report from each version that you used.' }
];
