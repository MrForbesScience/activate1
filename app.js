const subjects = {
  biology: {
    label: "Biology",
    topics: [
      topic("cells", "Cells", "Cells are the basic building blocks of life. Revise animal and plant cells, cell parts and what each part does.", [
        ["Cell", "The smallest unit of life."],
        ["Cell membrane", "Controls what enters and leaves the cell."],
        ["Cytoplasm", "Jelly-like substance where many chemical reactions happen."],
        ["Nucleus", "Contains genetic information and controls the cell."],
        ["Cell wall", "Strong outer layer that supports plant cells."],
        ["Vacuole", "Space filled with cell sap in plant cells."],
        ["Chloroplast", "Contains chlorophyll and absorbs light for photosynthesis."],
        ["Tissue", "A group of similar cells working together."]
      ]),
      topic("body-systems", "Structure and Function of Body Systems", "Body systems are groups of organs that work together. Revise digestion, breathing, circulation, muscles, skeleton and nerves.", [
        ["Organ", "A body part with a specific job."],
        ["System", "A group of organs working together."],
        ["Function", "The job something does."],
        ["Tissue", "A group of similar cells working together."],
        ["Digestive system", "Breaks down food and absorbs nutrients."],
        ["Respiratory system", "Takes in oxygen and removes carbon dioxide."],
        ["Circulatory system", "Transports oxygen, nutrients and waste around the body."],
        ["Nervous system", "Sends messages around the body and responds to changes."]
      ]),
      topic("reproduction", "Reproduction", "Reproduction makes new offspring. Revise the male and female reproductive systems, fertilisation and pregnancy.", [
        ["Reproduction", "The process by which living things make offspring."],
        ["Sperm", "Male sex cell."],
        ["Egg", "Female sex cell."],
        ["Uterus", "The organ where a baby develops."],
        ["Ovary", "Organ that makes egg cells."],
        ["Testis", "Organ that makes sperm cells."],
        ["Fertilisation", "When a sperm cell joins with an egg cell."],
        ["Fallopian tube", "Tube where fertilisation usually happens."]
      ])
    ]
  },
  chemistry: {
    label: "Chemistry",
    topics: [
      topic("particles", "Particles and Their Behaviour", "All substances are made of tiny particles. Revise solids, liquids, gases, diffusion and changes of state.", [
        ["Particle", "A very tiny piece of matter."],
        ["Solid", "State where particles are close together and vibrate in fixed positions."],
        ["Liquid", "State where particles are close together but can move past each other."],
        ["Gas", "State where particles are far apart and move freely."],
        ["Melting", "Changing from solid to liquid."],
        ["Evaporation", "Changing from liquid to gas."],
        ["Condensation", "Changing from gas to liquid."],
        ["Diffusion", "Particles spreading from high concentration to low concentration."]
      ]),
      topic("atoms-elements-compounds", "Elements, Atoms and Compounds", "Atoms are the building blocks of matter. Revise elements, compounds, symbols and formulae.", [
        ["Atom", "The smallest part of an element."],
        ["Element", "A substance made from only one type of atom."],
        ["Compound", "A substance made from two or more elements chemically joined."],
        ["Symbol", "A letter or letters used to represent an element."],
        ["Formula", "Shows which elements are in a compound and how many atoms of each."],
        ["Molecule", "A group of atoms joined together."],
        ["Property", "A feature or quality of a substance."],
        ["Matter", "Anything that has mass and takes up space."]
      ]),
      topic("reactions", "Reactions", "In a chemical reaction, substances change to make new substances. Revise reactants, products and signs of reaction.", [
        ["Reactant", "A substance you start with in a reaction."],
        ["Product", "A new substance made in a reaction."],
        ["Chemical reaction", "A change where new substances are made."],
        ["Conservation of mass", "Mass is not created or destroyed in a chemical reaction."],
        ["Combustion", "A burning reaction with oxygen."],
        ["Precipitate", "A solid formed during a reaction between solutions."],
        ["Word equation", "A way to show reactants and products using words."],
        ["Gas test", "A test used to identify a gas made in a reaction."]
      ]),
      topic("acids-alkalis", "Acids and Alkalis", "Acids and alkalis can be identified with indicators. Revise pH, neutral solutions and everyday examples.", [
        ["Acid", "A substance with a pH less than 7."],
        ["Alkali", "A substance with a pH greater than 7."],
        ["Neutral", "A substance with a pH of 7."],
        ["Indicator", "A substance that changes colour to show pH."],
        ["pH", "A number from 0 to 14 showing how acidic or alkaline a solution is."],
        ["Universal indicator", "Indicator that shows a range of colours for different pH values."],
        ["Litmus", "Indicator paper used to test acids and alkalis."],
        ["Corrosive", "Able to damage materials or living tissue."]
      ])
    ]
  },
  physics: {
    label: "Physics",
    topics: [
      topic("forces", "Forces", "Forces are pushes and pulls. Revise contact forces, non-contact forces, friction, gravity and what forces can do.", [
        ["Force", "A push or a pull."],
        ["Newton", "The unit used to measure force."],
        ["Friction", "A force that slows moving objects down."],
        ["Gravity", "A pulling force between objects with mass."],
        ["Contact force", "A force that needs touching."],
        ["Non-contact force", "A force that acts at a distance."],
        ["Air resistance", "Friction caused by moving through air."],
        ["Balanced forces", "Forces that are equal and opposite so motion does not change."]
      ]),
      topic("sound", "Sound", "Sound is made by vibrations and travels as waves through solids, liquids and gases.", [
        ["Vibration", "A rapid back and forth movement."],
        ["Wave", "A way of transferring energy."],
        ["Pitch", "How high or low a sound is."],
        ["Volume", "How loud or quiet a sound is."],
        ["Amplitude", "The size of a vibration."],
        ["Frequency", "The number of vibrations per second."],
        ["Medium", "A material that a wave travels through."],
        ["Vacuum", "A space with no particles."]
      ]),
      topic("light", "Light", "Light travels in straight lines and can be reflected, absorbed or transmitted.", [
        ["Light", "A form of energy that travels in straight lines."],
        ["Reflect", "When light bounces off a surface."],
        ["Absorb", "When light is taken in by a surface."],
        ["Transparent", "Lets almost all light pass through."],
        ["Translucent", "Lets some light pass through."],
        ["Opaque", "Does not let light pass through."],
        ["Spectrum", "The range of colours in white light."],
        ["Normal", "A line drawn at right angles to a surface."]
      ]),
      topic("space", "Space", "Earth, the Moon and planets move in space. Revise the Solar System, orbits, phases and stars.", [
        ["Planet", "A large object that orbits a star."],
        ["Satellite", "An object that orbits a planet."],
        ["Orbit", "The curved path of one object around another."],
        ["Star", "A huge ball of gas that gives out light and heat."],
        ["Phase", "The shape of the Moon we see from Earth."],
        ["Solar System", "The Sun and the objects that orbit it."],
        ["Axis", "An imaginary line an object spins around."],
        ["Year", "The time taken for Earth to orbit the Sun once."]
      ])
    ]
  }
};

const extraFacts = {
  cells: [
    ["Which cell part controls what enters and leaves?", "Cell membrane", ["Cell wall", "Vacuole", "Chloroplast"]],
    ["Which cell part controls the cell and contains genetic information?", "Nucleus", ["Cytoplasm", "Cell wall", "Cell membrane"]],
    ["Where do many cell chemical reactions happen?", "Cytoplasm", ["Vacuole", "Cell wall", "Chloroplast"]],
    ["Which cell part is found in plant cells and strengthens the cell?", "Cell wall", ["Cell membrane", "Nucleus", "Cytoplasm"]],
    ["Which plant cell part contains chlorophyll?", "Chloroplast", ["Vacuole", "Cell wall", "Nucleus"]],
    ["What is the basic building block of life?", "Cell", ["Organ", "System", "Compound"]]
  ],
  "body-systems": [
    ["Which system breaks down food and absorbs nutrients?", "Digestive system", ["Respiratory system", "Skeletal system", "Nervous system"]],
    ["Which system takes in oxygen and removes carbon dioxide?", "Respiratory system", ["Digestive system", "Muscular system", "Circulatory system"]],
    ["Which system transports oxygen and nutrients around the body?", "Circulatory system", ["Skeletal system", "Digestive system", "Respiratory system"]],
    ["Which system sends messages around the body?", "Nervous system", ["Digestive system", "Muscular system", "Skeletal system"]],
    ["What is a group of organs working together called?", "System", ["Tissue", "Cell", "Function"]],
    ["What is the job something does called?", "Function", ["Organ", "Tissue", "Cell"]]
  ],
  reproduction: [
    ["Which cell is provided by the male?", "Sperm", ["Egg", "Uterus", "Ovary"]],
    ["Which cell is provided by the female?", "Egg", ["Sperm", "Testis", "Penis"]],
    ["Where does a baby develop?", "Uterus", ["Ovary", "Testis", "Sperm duct"]],
    ["Where are eggs made?", "Ovary", ["Uterus", "Testis", "Vagina"]],
    ["Where is sperm made?", "Testis", ["Ovary", "Uterus", "Fallopian tube"]],
    ["Where does fertilisation usually happen?", "Fallopian tube", ["Uterus", "Vagina", "Ovary"]]
  ],
  particles: [
    ["In which state are particles fixed in position?", "Solid", ["Liquid", "Gas", "Solution"]],
    ["In which state are particles far apart and moving freely?", "Gas", ["Solid", "Liquid", "Solvent"]],
    ["What change of state is liquid to gas?", "Evaporation", ["Melting", "Freezing", "Condensation"]],
    ["What change of state is gas to liquid?", "Condensation", ["Melting", "Diffusion", "Sublimation"]],
    ["What happens to particles when temperature increases?", "They move faster", ["They stop moving", "They disappear", "They become atoms"]],
    ["What is a solution?", "When a solute dissolves in a solvent", ["A solid only", "A gas only", "A pure element only"]]
  ],
  "atoms-elements-compounds": [
    ["Which is made from only one type of atom?", "Element", ["Compound", "Mixture", "Formula"]],
    ["Which is made from elements chemically joined?", "Compound", ["Element", "Symbol", "Solvent"]],
    ["What does H represent?", "Hydrogen", ["Helium only", "Oxygen", "Copper"]],
    ["What does O represent?", "Oxygen", ["Gold", "Hydrogen", "Carbon"]],
    ["What formula represents water?", "H2O", ["CO2", "NaCl", "O2"]],
    ["What formula represents carbon dioxide?", "CO2", ["H2O", "NaCl", "Cu"]]
  ],
  reactions: [
    ["What are the starting substances in a reaction called?", "Reactants", ["Products", "Indicators", "Elements"]],
    ["What are new substances made in a reaction called?", "Products", ["Reactants", "Atoms", "Solvents"]],
    ["What is a sign that a gas is produced?", "Bubbles or fizzing", ["No change at all", "Only melting", "Only freezing"]],
    ["What does conservation of mass mean?", "Mass is not created or destroyed", ["Mass always disappears", "Atoms vanish", "Products are always lighter"]],
    ["What type of reaction is burning?", "Combustion", ["Diffusion", "Condensation", "Freezing"]],
    ["What can show a chemical reaction has happened?", "A colour change", ["Only a change in shape", "Only measuring length", "Only changing container"]]
  ],
  "acids-alkalis": [
    ["What pH range do acids have?", "Less than 7", ["Exactly 7", "Greater than 7", "Always 14"]],
    ["What pH range do alkalis have?", "Greater than 7", ["Less than 7", "Exactly 7", "Always 0"]],
    ["What pH is neutral?", "7", ["0", "3", "14"]],
    ["What colour is universal indicator in a neutral solution?", "Green", ["Red", "Purple", "Orange"]],
    ["Which everyday substance is acidic?", "Lemon juice", ["Pure water", "Soap", "Bleach"]],
    ["Which everyday substance is alkaline?", "Soap", ["Vinegar", "Lemon juice", "Pure water"]]
  ],
  forces: [
    ["What can a force change?", "Shape, speed or direction", ["Only colour", "Only temperature", "Only mass"]],
    ["Which force pulls objects down towards Earth?", "Gravity", ["Friction", "Air resistance", "Magnetism"]],
    ["Which force slows moving objects down?", "Friction", ["Gravity", "Weightlessness", "Light"]],
    ["Which unit measures force?", "Newton", ["Joule", "Metre", "Second"]],
    ["Which is a non-contact force?", "Gravity", ["Push", "Pull", "Friction"]],
    ["What happens when forces are balanced?", "Motion does not change", ["Objects always speed up", "Objects always melt", "Mass disappears"]]
  ],
  sound: [
    ["What makes sound?", "Vibrating objects", ["Still objects only", "Light only", "Vacuum only"]],
    ["Can sound travel through a vacuum?", "No, it needs particles", ["Yes, fastest of all", "Only at night", "Only if loud"]],
    ["What affects pitch?", "Frequency", ["Colour", "Mass only", "Reflection angle"]],
    ["What affects volume?", "Amplitude", ["pH", "Orbit", "Transparency"]],
    ["Where does sound travel fastest?", "Solids", ["Gases", "A vacuum", "Empty space"]],
    ["What is the speed of sound in air about?", "340 m/s", ["3 m/s", "30,000 m/s", "300,000,000 m/s"]]
  ],
  light: [
    ["How does light travel?", "In straight lines", ["Only in circles", "Only through solids", "Only downwards"]],
    ["What do mirrors do well?", "Reflect light", ["Absorb all light", "Make sound", "Change pH"]],
    ["What is an opaque object?", "An object that does not let light pass through", ["Lets all light through", "A sound wave", "A pH scale"]],
    ["Which colour has the longest wavelength in visible light?", "Red", ["Violet", "Blue", "Green"]],
    ["What is the law of reflection?", "Angle of incidence equals angle of reflection", ["Light stops at mirrors", "Sound equals light", "pH equals 7"]],
    ["What happens when light enters our eyes from an object?", "We see the object", ["It becomes sound", "It becomes acid", "It stops moving"]]
  ],
  space: [
    ["What does Earth orbit?", "The Sun", ["The Moon", "Mars", "Jupiter"]],
    ["What does the Moon orbit?", "Earth", ["The Sun only", "Venus", "Saturn"]],
    ["How long is one day on Earth?", "24 hours", ["28 days", "365.25 days", "12 months"]],
    ["How long is one year on Earth?", "365.25 days", ["24 hours", "28 days", "7 days"]],
    ["What keeps planets in orbit?", "Gravity", ["Friction", "Sound", "pH"]],
    ["What is the Sun?", "A star", ["A planet", "A satellite", "A moon phase"]]
  ]
};

const topicResources = {
  cells: [
    ["BBC: Animal and plant cells", "https://www.bbc.co.uk/bitesize/topics/znyycdm/articles/zkm7wnb#z8nntrd"],
    ["Cognito: Animal and Plant Cells", "https://cognitoedu.org/coursesubtopic/b1-ks3-default_iTRySzZY"]
  ],
  "body-systems": [
    ["BBC: Gas exchange system", "https://www.bbc.co.uk/bitesize/topics/zvrrd2p/articles/zk9t6g8"],
    ["Cognito: Breathing", "https://cognitoedu.org/coursesubtopic/b1-ks3-default_LwmVHiqz"],
    ["Cognito: Muscular System", "https://cognitoedu.org/coursesubtopic/b1-ks3-default_OKGnlkVT"]
  ],
  reproduction: [
    ["BBC: Human reproduction", "https://www.bbc.co.uk/bitesize/topics/zybbkqt/articles/zwb6xbk"],
    ["BBC: Flowers and pollination", "https://www.bbc.co.uk/bitesize/topics/zybbkqt/articles/zgwb3j6"],
    ["Cognito: Menstrual Cycle", "https://cognitoedu.org/coursesubtopic/b1-ks3-default_MPajbOSL"]
  ],
  particles: [
    ["BBC: Changes of state", "https://www.bbc.co.uk/bitesize/topics/z9r4jxs/articles/zyhntrd"],
    ["Cognito: Physical Changes", "https://cognitoedu.org/coursesubtopic/c1-ks3-default_HrEBCoOH"]
  ],
  "atoms-elements-compounds": [
    ["BBC: Atoms and molecules", "https://www.bbc.co.uk/bitesize/topics/zstp34j/articles/zc86m39"],
    ["Cognito: Atoms and Elements", "https://cognitoedu.org/coursesubtopic/c1-ks3-default_ECwNbDnK"]
  ],
  reactions: [
    ["BBC: Chemical reactions", "https://www.bbc.co.uk/bitesize/topics/zypsgk7/articles/zwxhk2p"],
    ["Cognito: Examples of Chemical Reactions", "https://cognitoedu.org/coursesubtopic/c1-ks3-default_BSwwjwbl"]
  ],
  "acids-alkalis": [
    ["BBC: Acids and bases", "https://www.bbc.co.uk/bitesize/guides/zyn3b9q/revision/1"],
    ["Cognito: Acids and Bases", "https://cognitoedu.org/coursesubtopic/c1-ks3-default_rxKYKOkB"]
  ],
  forces: [
    ["BBC: Introduction to forces", "https://www.bbc.co.uk/bitesize/topics/z4brd2p/articles/zs3896f"],
    ["Cognito: Forces and Movement", "https://cognitoedu.org/coursesubtopic/p1-ks3-default_PIyIDrba"]
  ],
  sound: [
    ["BBC: Sound waves", "https://www.bbc.co.uk/bitesize/topics/zw982hv/articles/zpm3r2p"],
    ["Cognito: Sound", "https://cognitoedu.org/coursesubtopic/p1-ks3-default_kPTvZrbh"]
  ],
  light: [
    ["BBC: Ray diagrams and light", "https://www.bbc.co.uk/bitesize/topics/zw982hv/articles/z7rckty"],
    ["Cognito: Light Waves", "https://cognitoedu.org/coursesubtopic/p1-ks3-default_xGVXGyHu"]
  ],
  space: [
    ["BBC: Solar System", "https://www.bbc.co.uk/bitesize/topics/z8c9q6f/articles/zxyw7yc"],
    ["Cognito: Sun, Stars and Universe", "https://cognitoedu.org/coursesubtopic/p1-ks3-default_PgAHZbmy"]
  ]
};

function topic(id, title, summary, keywords) {
  return { id, title, summary, keywords };
}

function renderResourceLinks(topicId) {
  return topicResources[topicId].map(([label, href]) =>
    `<a class="resource-link secondary" href="${href}" target="_blank" rel="noreferrer">${label}</a>`
  ).join("");
}

function buildDefinitionQuestions(topicData) {
  const allDefinitions = topicData.keywords.map(([, definition]) => definition);
  return topicData.keywords.map(([term, definition], index) => ({
    question: `What does "${term}" mean?`,
    answer: definition,
    options: mix([definition, ...allDefinitions.filter((_, i) => i !== index).slice(0, 3)])
  }));
}

function buildBank(topicData) {
  const applied = extraFacts[topicData.id].map(item => ({
    question: item[0],
    answer: item[1],
    options: mix([item[1], ...item[2]])
  }));
  const definitions = buildDefinitionQuestions(topicData);
  const reverseDefinitions = topicData.keywords.map(([term, definition], index) => ({
    question: `Which key word matches this definition: ${definition}`,
    answer: term,
    options: mix([term, ...topicData.keywords.map(([t]) => t).filter((_, i) => i !== index).slice(0, 3)])
  }));
  const bank = [...applied, ...definitions, ...reverseDefinitions];
  while (bank.length < 30) {
    const [term, definition] = topicData.keywords[bank.length % topicData.keywords.length];
    bank.push({
      question: `Complete the revision fact: ${term}`,
      answer: definition,
      options: mix([definition, ...topicData.keywords.map(([, d]) => d).filter(d => d !== definition).slice(-3)])
    });
  }
  return bank.slice(0, 30);
}

function mix(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function pickTen(bank) {
  return mix(bank).slice(0, 10).map(q => ({ ...q, options: mix(q.options) }));
}

const scoreStorageKey = "year7ScienceRevisionScores";
const quizState = { topic: null, questions: [] };

function getScores() {
  try {
    return JSON.parse(localStorage.getItem(scoreStorageKey)) || {};
  } catch {
    return {};
  }
}

function saveScore(topicId, score, total) {
  const scores = getScores();
  scores[topicId] = {
    score,
    total,
    date: new Date().toISOString()
  };
  localStorage.setItem(scoreStorageKey, JSON.stringify(scores));
}

function savedScoreText(topicId) {
  const saved = getScores()[topicId];
  return saved ? `Last score: ${saved.score} / ${saved.total}` : "No score yet";
}

function resetAllScores() {
  const password = prompt("Teacher password required to reset all saved scores:");
  if (password !== "Act1vate!") {
    alert("Scores were not reset.");
    return;
  }
  if (!confirm("Reset all saved quiz scores on this device?")) return;
  localStorage.removeItem(scoreStorageKey);
  renderTopics();
}

function renderTopics() {
  Object.entries(subjects).forEach(([subjectKey, subject]) => {
    const grid = document.querySelector(`[data-subject="${subjectKey}"]`);
    grid.innerHTML = subject.topics.map(t => `
      <article class="topic-card ${subjectKey}">
        <h3>${t.title}</h3>
        <div class="topic-body">
          <p class="summary">${t.summary}</p>
          <p class="saved-score">${savedScoreText(t.id)}</p>
          <div class="keyword-list" aria-label="${t.title} key words">
            ${t.keywords.map(([term, definition]) => `<span class="keyword" tabindex="0" data-definition="${definition}">${term}</span>`).join("")}
          </div>
          <div class="resource-row">
            ${renderResourceLinks(t.id)}
          </div>
          <div class="card-actions">
            <button type="button" data-topic="${t.id}" data-subject="${subjectKey}">Start quiz</button>
          </div>
        </div>
      </article>
    `).join("");
  });
}

function findTopic(topicId) {
  for (const [subjectKey, subject] of Object.entries(subjects)) {
    const topicData = subject.topics.find(t => t.id === topicId);
    if (topicData) return { subjectKey, subject, topicData };
  }
  return null;
}

function startQuiz(topicId) {
  const found = findTopic(topicId);
  quizState.topic = found;
  quizState.questions = pickTen(buildBank(found.topicData));
  document.getElementById("quizSubject").textContent = found.subject.label;
  document.getElementById("quizTitle").textContent = found.topicData.title;
  document.getElementById("quizScore").textContent = "";
  renderQuiz();
  document.getElementById("quizDialog").showModal();
}

function renderQuiz() {
  const body = document.getElementById("quizBody");
  body.innerHTML = quizState.questions.map((q, i) => `
    <fieldset class="quiz-question" data-answer="${q.answer}">
      <p>${i + 1}. ${q.question}</p>
      <div class="answers">
        ${q.options.map((option, optionIndex) => `
          <label>
            <input type="radio" name="q${i}" value="${option}">
            <span>${option}</span>
          </label>
        `).join("")}
      </div>
    </fieldset>
  `).join("");
}

function markQuiz() {
  let score = 0;
  document.querySelectorAll(".quiz-question").forEach((field, i) => {
    const answer = quizState.questions[i].answer;
    field.querySelectorAll("label").forEach(label => {
      const input = label.querySelector("input");
      label.classList.remove("correct", "incorrect");
      if (input.value === answer) label.classList.add("correct");
      if (input.checked && input.value !== answer) label.classList.add("incorrect");
    });
    const selected = field.querySelector("input:checked");
    if (selected && selected.value === answer) score += 1;
  });
  document.getElementById("quizScore").textContent = `Score: ${score} / ${quizState.questions.length}`;
  saveScore(quizState.topic.topicData.id, score, quizState.questions.length);
  renderTopics();
}

let zoom = 1;

function openImage(src, title) {
  zoom = 1;
  const img = document.getElementById("expandedImage");
  img.src = src;
  img.alt = title;
  document.getElementById("imageTitle").textContent = title;
  updateZoom();
  document.getElementById("imageDialog").showModal();
}

function updateZoom() {
  document.getElementById("expandedImage").style.width = `${zoom * 100}%`;
  document.getElementById("zoomLabel").textContent = `${Math.round(zoom * 100)}%`;
}

renderTopics();

document.addEventListener("click", event => {
  const quizButton = event.target.closest("[data-topic]");
  if (quizButton) startQuiz(quizButton.dataset.topic);

  const imageButton = event.target.closest(".image-button");
  if (imageButton) openImage(imageButton.dataset.image, imageButton.dataset.title);
});

document.getElementById("markQuizButton").addEventListener("click", markQuiz);
document.getElementById("newQuizButton").addEventListener("click", () => startQuiz(quizState.topic.topicData.id));
document.getElementById("resetScoresButton").addEventListener("click", resetAllScores);
document.getElementById("closeImageButton").addEventListener("click", () => document.getElementById("imageDialog").close());
document.getElementById("zoomInButton").addEventListener("click", () => { zoom = Math.min(3, zoom + 0.25); updateZoom(); });
document.getElementById("zoomOutButton").addEventListener("click", () => { zoom = Math.max(0.5, zoom - 0.25); updateZoom(); });
document.getElementById("zoomResetButton").addEventListener("click", () => { zoom = 1; updateZoom(); });
