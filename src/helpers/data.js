const planetsData = [
  {
    name: "mercury",
    image: "/src/assets/images/mercury.PNG",
    structure: "Mercury is a terrestrial planet. It is small and rocky.",
    temperature:
      "Mercury’s surface can be as hot as 800 degrees F during the daytime and as cold as -300 degrees F during the nighttime. (But Mercury is not the hottest planet in the solar system. The hottest planet is Venus.)",
    time: "A day on Mercury lasts 59 Earth days. A year on Mercury lasts 88 Earth days.",
    position: "Mercury is the first planet after the sun",
    extras:
      "Mercury is the smallest planet in our solar system. It’s just a little bigger than Earth’s Moon. Mercury itself, though, doesn’t have any moons. It is the closest planet to the Sun, but it’s actually not the hottest. Venus is hotter.",
  },

  {
    name: "venus",
    image: "/src/assets/images/venus.PNG",
    structure:
      "Venus is a terrestrial planet. It is small and rocky and has an active surface, including volcanoes!.",
    temperature: "Venus is the hottest planet in our solar system.",
    time: "A day on Venus lasts 243 Earth days. A year on Venus lasts 225 Earth days.",
    position: "Venus is the second planet from the Sun.",
    extras:
      "Even though Venus isn't the closest planet to the Sun, it is still the hottest. It has a thick atmosphere full of the greenhouse gas carbon dioxide and clouds made of sulfuric acid. The gas traps heat and keeps Venus toasty warm. In fact, it's so hot on Venus, metals like lead would be puddles of melted liquid.",
  },

  {
    name: "earth",
    image: "/src/assets/images/earth.PNG",
    structure:
      "Earth is a terrestrial planet. It is small and rocky. It’s the only planet in our solar system we know of that supports life.",
    temperature:
      "Earth's atmosphere is the right thickness to keep the planet warm so living things like us can be there.",
    time: "A day on Earth lasts 24 hours. A year on Earth lasts 385 days",
    position: "Earth is the third planet from the Sun in our solar system.",
    extras:
      "Earth has just one Moon. It is the only planet to have just one moon.",
  },
  {
    name: "mars",
    image: "/src/assets/images/mars.PNG",
    structure:
      "Mars is a terrestrial planet. It is small and rocky. Mars has an active atmosphere, but the surface of the planet is not active. Its volcanoes are dead.",
    temperature:
      "Mars is a cold desert world. The average temperature on Mars is minus 85 degrees Fahrenheit below freezing.",
    time: "One day on Mars lasts 24.6 hours. It is just a little longer than a day on Earth. One year on Mars is 687 Earth days. It is almost twice as long as one year on Earth.",
    position: "Mars is the fourth planet from the Sun.",
    extras: "Mars has two moons. Their names are Phobos and Deimos.",
  },

  {
    name: "jupiter",
    image: "/src/assets/images/jupiter.PNG",
    structure:
      "Jupiter is the biggest planet in our solar system. Jupiter is a gas giant. It is made mostly of hydrogen and helium. Jupiter has rings, but they’re very hard to see.",
    temperature: "The temperature on Jupiter is -165 ºC",
    time: "One day on Jupiter goes by in just 10 hours. One day on Jupiter goes by in just 10 hours.",
    position: "Jupiter is the fifth planet from the Sun.",
    extras:
      "Jupiter has 95 officially recognized moons. Jupiter has auroras, just like Earth! The giant planet's Great Red Spot is a centuries-old storm bigger than Earth.",
  },
  {
    name: "saturn",
    image: "/src/assets/images/saturn.PNG",
    structure:
      "Saturn is a gas giant like Jupiter. It is made mostly of hydrogen and helium.",
    temperature: "",
    time: "One day on Saturn goes by in just 10.7 hours. One year on Saturn is the same as 29 Earth years.",
    position: "Saturn is the sixth planet from the Sun. ",
    extras:
      "Saturn has a lovely set of seven main rings with spaces between them.",
  },
  {
    name: "uranus",
    image: "/src/assets/images/uranus.PNG",
    structure:
      "Uranus is surrounded by a set of 13 rings. is the only planet that spins on its side.",
    temperature: "",
    time: "One day on Uranus lasts a little over 17 hours (17 hours and 14 minutes, to be exact). One year on Uranus is the same as 84 years on Earth. That’s a long time to wait for a birthday cake.",
    position: "Uranus is the seventh planet from the Sun.",
    extras:
      "Uranus is made of water, methane, and ammonia fluids above a small rocky center. ",
  },
  {
    name: "neptune",
    image: "/src/assets/images/neptune.PNG",
    structure: "Neptune is encircled by six rings. ",
    temperature: "",
    time: "One day on Neptune goes by in 16 hours. Neptune has such a long journey around the Sun it takes 165 Earth years to go around once. That’s a long year! ",
    position: "Neptune is the eighth and most distant planet from the Sun.",
    extras:
      "Neptune is dark, cold, and very windy. It's the last of the planets in our solar system. It's more than 30 times as far from the sun as Earth is. ",
  },
];
export default planetsData;

export const sunData = {
  title: "What is the Sun?",
  nameOrigin:
    "The Sun has been called by many names. The Latin word for Sun is “sol,” which is the main adjective for all things Sun-related: solar. Helios, the Sun god in ancient Greek mythology.",
  concept:
    "The sun is one of the infinite stars in the sky. A star is a hot, glowing ball of gas. When you look up in the night sky, you can see countless twinkling stars.",
  size: "It measures a diameter of about 1.4 million kilometers (865,000 miles).",
  distance: "It’s approximately 93 million miles away from Earth.",
  lyfecycle:
    "The Sun is in the middle of its lifecycle (called yellow dwarf). It is about 4.5 billion years old. In another 5 billion years the Sun will become a big, cool star called a red giant. A few billion years after that, it will become a small white dwarf star. It will shrink to around the same size as Earth, but it will weigh 20,000 times more.",
  gravity:
    "Its gravity holds the solar system together and keeps everything, from the largest planets to the smallest fragments of debris, in orbit around it.",
  solarCycle:
    "Our Sun is a huge ball of electrically-charged hot gas. This charged gas moves, generating a powerful magnetic field. The Sun's magnetic field goes through a cycle, called the solar cycle. Every 11 years or so, the Sun's magnetic field completely flips.",
  composition:
    "The Sun is composed primarily of hydrogen (about 74% of its mass) and helium (approximately 24%), with 2% of other heavier elements such as oxygen, carbon, iron, and nickel.",
  born: "The Sun formed about 4.6 billion years ago inside a giant, rotating cloud of gas and dust called the solar nebula. As the nebula collapsed under its own gravity, it spun faster and faster and flattened into a disk. Most of the nebula's material was drawn toward the center to form our Sun.",
};

export const moonData = {
  name: "What about the Moon",
  concept: "The moon is the only natural satellite that the Earth has. ",
  size: "The diameter of the Moon is approximately one-quarter that of the Earth. The average distance is about 384,400 kilometers, but it is moving away from our planet at approximately 3.8 centimeters per year.",
  quick:
    "Earth has just one moon – a rocky, cratered place, roughly a quarter the size of Earth and an average of 238,855 miles away. The Moon can be seen with the naked eye most nights as it traces its 27-day orbit around our planet.",
  born: "Scientists believe that the Moon formed early in the solar system’s history after Earth and an object about the size of Mars smashed into each other. The impact sent chunks of Earth and the impactor into space that were pulled together by gravity, creating the Moon.",
  rotation:
    "The Moon takes approximately 27.3 days to complete one orbit around the Earth and to rotate on its own axis. This synchronous rotation means that we always see the same face of the Moon from Earth.",
};

export const earthData = {
  name: "All about the Earth...",
  structure:
    "Our home planet Earth is a rocky, terrestrial planet. It has a solid and active surface with mountains, valleys, canyons, plains and so much more. Earth is special because it is an ocean planet. Water covers 70% of Earth's surface.",
  atmosphere:
    "Earth’s atmosphere is similar to a jacket for our planet. It surrounds our planet, keeps us warm, gives us oxygen to breathe, and it is where our weather happens. Earth’s atmosphere has six layers: the troposphere, the stratosphere, the mesosphere, the thermosphere, the ionosphere, and the exosphere.",
};

export const curiositiesData = [
  {
    about: "Auroras",
    title: "what is an Aurora?",
    text: "The Sun sends us more than heat and light; it sends lots of other energy and small particles our way. The protective magnetic field around Earth shields us from most of the energy and particles, and we don't even notice them. But the Sun doesn't send the same amount of energy all the time. There is a constant streaming solar wind and there are also solar storms. During one kind of solar storm called a coronal mass ejection, the Sun burps out a huge bubble of electrified gas that can travel through space at high speeds.",
    extras:
      "If you're near the North Pole, it is called an aurora borealis or northern lights. If you're near the South Pole, it is called an aurora australis or the southern lights.",
  },

  {
    about: "Eclipses",
    title: "Lunar Eclipses and Solar Eclipses",
    text: "An eclipse happens when a planet or a moon gets in the way of the Sun’s light. Here on Earth, we can experience two kinds of eclipses: solar eclipses and lunar eclipses.",
    images: "",
  },

  {
    about: "Pluto",
    title: "Pluto",
    text: "Pluto is a dwarf planet that lies in the Kuiper [KI-per] Belt. It's an area full of icy bodies and other dwarf planets at the edge of our solar system. Pluto is known as the 'King of the Kuiper Belt'",
    images: "",
  },

  {
    about: "Pluto",
    title: "why is Pluto not a planet?",
    text: "A while back, Pluto was the ninth planet from the Sun. It was also the smallest planet.But not anymore. Poor Pluto. Astronomers have put these objects into a new family called dwarf planets.",
    images: "",
  },

  {
    about: "Comet",
    title: "What Is a Comet?",
    text: "Comets are large objects made of dust and ice that orbit the Sun. Best known for their long, streaming tails, these ancient objects are leftovers from the formation of the solar system 4.6 billion years ago.",
    images: "",
  },

  {
    about: "Comets",
    title: "Parts of a comet",
    text: "At the heart of every comet is a solid, frozen core called the nucleus. But when a comet gets close to the Sun, it starts heating up. Eventually, the ice begins to turn to gas. This can also cause jets of gas to burst out of the comet, bringing dust with it. The gas and dust create a huge, fuzzy cloud around the nucleus called the coma.",
    images: "",
  },

  {
    about: "",
    title: "",
    text: "",
    images: "",
  },

  {
    about: "",
    title: "",
    text: "",
    images: "",
  },

  {
    about: "",
    title: "",
    text: "",
    images: "",
  },

  {
    about: "",
    title: "",
    text: "",
    images: "",
  },
];
