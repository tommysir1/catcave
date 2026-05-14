const categories = [
  {
    slug: "tuxedo",
    title: "Tuxedo Cats",
    tone: "tone-tuxedo",
    summary: "Sharp little formalists with big opinions, soft routines, and surprising bursts of silliness.",
    tags: ["appearance", "curious", "routine"],
    aliases: ["black white", "formal", "tunnel", "curious", "white paws", "white chest"],
    toy: "felt tunnel",
    food: "salmon mousse",
    rankings: {
      toys: [
        ["felt tunnel", 91, "Great for cats who like hidden routes and quick peek-out games."],
        ["silvervine stick", 86, "Works well for curious cats who inspect objects before playing."],
        ["soft kicker", 79, "A reliable backup for cats who prefer solo play sessions."]
      ],
      foods: [
        ["salmon mousse", 84, "Smooth texture and a strong scent make it a common win."],
        ["chicken gravy topper", 78, "Useful when routine-driven cats need a little persuasion."],
        ["freeze-dried whitefish", 72, "A tidy treat for cats who like crunchy rewards."]
      ],
      setups: [
        ["covered tunnel bed", 88, "Combines hiding, lounging, and watchful supervision."],
        ["window shelf", 81, "Good for tuxedo cats who monitor household traffic."],
        ["low toy basket", 74, "Keeps favorite objects visible without changing the routine."]
      ]
    }
  },
  {
    slug: "orange",
    title: "Orange Cats",
    tone: "tone-orange",
    summary: "Sunny, social cats who tend to turn every room into a personal stage.",
    tags: ["appearance", "social", "snack-led"],
    aliases: ["ginger", "cream", "buff", "social", "bold", "snack"],
    toy: "crinkle ball",
    food: "chicken bites",
    rankings: {
      toys: [
        ["crinkle ball", 94, "Best for cats who love noisy, chaseable movement."],
        ["wand teaser", 89, "Turns social energy into a shared play ritual."],
        ["spring coil", 83, "Lightweight enough for hallway sprints and dramatic batting."]
      ],
      foods: [
        ["chicken bites", 88, "High acceptance among food-motivated orange cats."],
        ["tuna flakes", 82, "A strong-smelling topper for distracted snackers."],
        ["duck soft treats", 75, "Good for reward-based training and recall games."]
      ],
      setups: [
        ["open play rug", 87, "Gives bold cats a stage for rolling, chasing, and flopping."],
        ["toy rotation bin", 80, "Keeps novelty high for easily bored players."],
        ["tall scratch post", 77, "Supports big stretches after high-energy play."]
      ]
    }
  },
  {
    slug: "playful",
    title: "Playful Cats",
    tone: "tone-playful",
    summary: "High-energy explorers who need novelty, chase games, and satisfying prey-like movement.",
    tags: ["personality", "active", "hunter"],
    aliases: ["active", "hunter", "zoomies", "energetic", "toy", "curious", "bold", "mischievous"],
    toy: "wand teaser",
    food: "freeze-dried minnows",
    rankings: {
      toys: [
        ["wand teaser", 96, "The strongest match for chase, leap, and pounce behavior."],
        ["ripple mat", 90, "Adds texture and surprise for cats who like ambush play."],
        ["spring coil", 85, "Works for independent bursts between human-led sessions."]
      ],
      foods: [
        ["freeze-dried minnows", 87, "High-value reward for ending an intense play session."],
        ["chicken hearts", 80, "Protein-forward treat for active cats with big appetites."],
        ["salmon flakes", 76, "Easy to scatter into puzzle feeders."]
      ],
      setups: [
        ["climbing wall", 91, "Lets active cats move vertically instead of only sprinting."],
        ["puzzle feeder", 84, "Turns food into a focused hunting task."],
        ["clear floor path", 79, "Simple but important for daily zoomies."]
      ]
    }
  },
  {
    slug: "shy",
    title: "Shy Cats",
    tone: "tone-shy",
    summary: "Careful observers who prefer soft hiding spots, patient people, and predictable rituals.",
    tags: ["personality", "quiet", "gentle"],
    aliases: ["quiet", "gentle", "scared", "timid", "nervous", "hide", "cautious", "sensitive", "skittish"],
    toy: "quiet kicker",
    food: "smooth pate",
    rankings: {
      toys: [
        ["quiet kicker", 89, "Soft, low-noise play that does not startle cautious cats."],
        ["felt tunnel", 83, "A toy and hiding route in one, especially useful near safe zones."],
        ["slow wand teaser", 77, "Works when movement stays gentle and predictable."]
      ],
      foods: [
        ["smooth pate", 91, "Consistent texture is reassuring for cats who dislike surprises."],
        ["warm turkey broth", 84, "Gentle scent support for cats who eat better when calm."],
        ["lickable chicken treat", 79, "Useful for trust-building without forcing contact."]
      ],
      setups: [
        ["covered bed", 93, "The strongest habitat signal for shy indoor cats."],
        ["quiet corner perch", 86, "Lets cats watch without being in the middle of the room."],
        ["low-entry litter area", 74, "Reduces stress by keeping movement simple and predictable."]
      ]
    }
  },
  {
    slug: "indoor",
    title: "Indoor Cats",
    tone: "tone-indoor",
    summary: "Window watchers, nap professionals, and habitat critics with strong furniture opinions.",
    tags: ["lifestyle", "window", "cozy"],
    aliases: ["home", "apartment", "window", "cozy", "inside", "lap", "calm"],
    toy: "window perch",
    food: "turkey broth",
    rankings: {
      toys: [
        ["window perch", 90, "A daily favorite for cats who treat outside movement as entertainment."],
        ["snuffle mat", 82, "Adds indoor enrichment without needing a large space."],
        ["track ball", 76, "Reliable for short sessions in apartments and small rooms."]
      ],
      foods: [
        ["turkey broth", 86, "A comforting add-on for indoor cats with steady routines."],
        ["chicken pate", 80, "Common everyday texture with broad acceptance."],
        ["dental treats", 73, "Easy to fold into indoor enrichment rituals."]
      ],
      setups: [
        ["sunny window shelf", 94, "The highest-value indoor upgrade across sample profiles."],
        ["scratching lounge", 85, "Supports stretching, scratching, and lounging in one spot."],
        ["covered cat cave", 78, "Adds privacy without isolating the cat from the household."]
      ]
    }
  },
  {
    slug: "picky-eater",
    title: "Picky Eaters",
    tone: "tone-picky",
    summary: "Selective taste testers who make tiny decisions feel like high-stakes negotiations.",
    tags: ["habit", "texture", "selective"],
    aliases: ["picky", "fussy", "selective", "food", "eater", "texture", "finicky", "particular"],
    toy: "snuffle mat",
    food: "single-protein wet food",
    rankings: {
      toys: [
        ["snuffle mat", 86, "Makes food exploration feel like a game instead of a demand."],
        ["treat puzzle tray", 80, "Good for cats who accept tiny portions at their own pace."],
        ["silvervine stick", 72, "A non-food option when eating interest is low."]
      ],
      foods: [
        ["single-protein wet food", 92, "Best first test because it reduces flavor and texture noise."],
        ["lickable tuna treat", 87, "Strong scent and smooth texture often break the stalemate."],
        ["warm chicken topper", 81, "A small aroma boost without changing the whole meal."]
      ],
      setups: [
        ["shallow ceramic bowl", 88, "Reduces whisker stress and keeps texture easier to inspect."],
        ["separate quiet feeding spot", 82, "Helps selective cats eat without social pressure."],
        ["small sampler tray", 77, "Makes comparison less wasteful and more trackable."]
      ]
    }
  }
];

const cats = [
  {
    slug: "panda",
    name: "Panda",
    gender: "Male",
    age: "Adult",
    appearance: ["tuxedo"],
    personality: ["curious", "clingy", "playful"],
    lifestyle: ["indoor", "routine"],
    energy: "Medium",
    color: "tuxedo",
    favorites: ["felt tunnel", "silvervine stick", "salmon mousse"],
    notes: "Checks every new object first, then pretends he never cared.",
    ratings: { toys: 88, treats: 81, cuddles: 74 }
  },
  {
    slug: "miso",
    name: "Miso",
    gender: "Female",
    age: "Young",
    appearance: ["orange", "tabby"],
    personality: ["playful", "bold", "social"],
    lifestyle: ["indoor", "zoomies"],
    energy: "High",
    color: "orange",
    favorites: ["crinkle ball", "wand teaser", "chicken bites"],
    notes: "Believes every hallway is a racetrack and every bag is a cave.",
    ratings: { toys: 96, treats: 89, cuddles: 58 }
  },
  {
    slug: "noir",
    name: "Noir",
    gender: "Female",
    age: "Senior",
    appearance: ["black"],
    personality: ["shy", "gentle", "observant"],
    lifestyle: ["indoor", "quiet"],
    energy: "Low",
    color: "black",
    favorites: ["quiet kicker", "heated mat", "smooth pate"],
    notes: "Needs a calm room and a respectful invitation before she joins.",
    ratings: { toys: 63, treats: 92, cuddles: 86 }
  },
  {
    slug: "biscuit",
    name: "Biscuit",
    gender: "Male",
    age: "Adult",
    appearance: ["tabby"],
    personality: ["lazy", "sweet", "picky eater"],
    lifestyle: ["indoor", "window"],
    energy: "Low",
    color: "tabby",
    favorites: ["window perch", "snuffle mat", "turkey broth"],
    notes: "Rejects most toys unless food or sunlight is somehow involved.",
    ratings: { toys: 52, treats: 94, cuddles: 79 }
  }
];

const appearanceOptions = [
  "tuxedo",
  "orange",
  "black",
  "white",
  "gray",
  "tabby",
  "calico",
  "tortoiseshell",
  "siamese point",
  "bicolor",
  "solid color",
  "long hair",
  "short hair",
  "fluffy",
  "sleek",
  "small",
  "large",
  "white paws",
  "green eyes",
  "blue eyes"
];

const personalityOptions = [
  "playful",
  "shy",
  "clingy",
  "independent",
  "lazy",
  "gentle",
  "curious",
  "bold",
  "social",
  "quiet",
  "talkative",
  "cautious",
  "mischievous",
  "lap cat",
  "food motivated",
  "picky eater",
  "sensitive",
  "bossy",
  "sweet",
  "observant"
];

const app = document.querySelector("#app");
const themeToggle = document.querySelector("#themeToggle");

const icon = {
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m16 16 4 4"/></svg>'
};

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

function navigate(path) {
  history.pushState({}, "", path);
  render();
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-link]");
  if (!link) return;
  const url = new URL(link.href);
  if (url.origin !== location.origin) return;
  event.preventDefault();
  navigate(url.pathname);
});

window.addEventListener("popstate", render);

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("evening");
});

function tags(list) {
  return `<div class="tag-row">${list.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>`;
}

function normalize(value) {
  return value.trim().toLowerCase().replace(/\s+/g, " ");
}

function findCategoryForQuery(query) {
  const needle = normalize(query);
  if (!needle) return null;

  return categories.find((category) => {
    const searchable = [
      category.slug,
      category.title,
      category.summary,
      category.toy,
      category.food,
      ...category.tags,
      ...category.aliases
    ]
      .join(" ")
      .toLowerCase()
      .replace(/-/g, " ");

    return searchable.includes(needle) || needle.includes(category.slug.replace("-", " "));
  });
}

function findMatches(query) {
  const needle = normalize(query);
  if (!needle) return cats;
  return cats.filter((cat) => {
    const haystack = [cat.name, cat.energy, cat.notes, ...cat.appearance, ...cat.personality, ...cat.lifestyle, ...cat.favorites]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}

function categoryCard(category) {
  return `
    <a class="category-card" href="/type/${category.slug}" data-link>
      <div class="category-visual">
        <span class="tone-block ${category.tone}"></span>
        <span class="score">${category.toy}</span>
      </div>
      <h3>${category.title}</h3>
      <p>${category.summary}</p>
      ${tags(category.tags)}
    </a>
  `;
}

function catCard(cat) {
  return `
    <a class="cat-card" href="/cat/${cat.slug}" data-link>
      <div class="cat-card-top">
        <span class="avatar ${cat.color}">${cat.name.slice(0, 1)}</span>
        <span class="energy">${cat.energy}</span>
      </div>
      <h3>${cat.name}</h3>
      <p>${cat.notes}</p>
      ${tags([...cat.appearance, ...cat.personality].slice(0, 4))}
    </a>
  `;
}

function itemCard(label, name, score, note) {
  return `
    <article class="item-card">
      <span class="tag">${label}</span>
      <strong>${name}</strong>
      <p>${note}</p>
      <div class="rating-line">
        <div class="bar" aria-hidden="true"><span style="--value:${score}%"></span></div>
        <span class="score">${score}%</span>
      </div>
    </article>
  `;
}

function rankingGroup(title, items, label) {
  return `
    <section class="ranking-group">
      <div class="ranking-heading">
        <h3>${title}</h3>
        <span class="tag">${label}</span>
      </div>
      <div class="item-grid">
        ${items.map((item, index) => itemCard(`#${index + 1}`, item[0], item[1], item[2])).join("")}
      </div>
    </section>
  `;
}

function home() {
  app.innerHTML = `
    <div class="page">
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Cat discovery, softly sorted</p>
          <h1>CatCave</h1>
          <p class="lead">A warm place to explore cats by appearance, personality, habits, favorite toys, favorite foods, and the tiny preferences that make each cat unmistakably itself.</p>
          <div class="hero-actions">
            <a class="solid-button" href="/type/tuxedo" data-link>Explore cats ${icon.arrow}</a>
            <a class="ghost-button" href="/cat/panda" data-link>Meet Panda ${icon.arrow}</a>
            <a class="ghost-button" href="/submit" data-link>Add my cat ${icon.arrow}</a>
          </div>
          <div class="stats" aria-label="CatCave overview">
            <div class="stat"><strong>${cats.length}</strong><span>sample profiles</span></div>
            <div class="stat"><strong>${categories.length}</strong><span>warm categories</span></div>
            <div class="stat"><strong>18</strong><span>favorite signals</span></div>
          </div>
        </div>
        <div class="hero-art">
          <img src="/assets/catcave-hero.png" alt="Cozy illustrated room with several cats exploring toys, food, and a cat cave" />
          <aside class="floating-panel" aria-label="Featured match">
            <div class="mini-title"><span>Similar-cat match</span><strong>Today</strong></div>
            <div class="mini-match">
              <span class="avatar tuxedo">P</span>
              <div>
                <h3>Panda</h3>
                <p>Tuxedo, clingy, tunnel loyalist</p>
              </div>
              <span class="score">92%</span>
            </div>
          </aside>
        </div>
      </section>

      <section class="section" id="categories">
        <div class="section-header">
          <div>
            <h2>Browse by the way cats actually are.</h2>
            <p>Appearance, personality, lifestyle, and habits sit together, because real cats never fit into one tidy box.</p>
          </div>
          <form class="search-shell" id="searchForm">
            <input id="searchInput" type="search" placeholder="Search shy, tunnel, picky..." aria-label="Search cat category rankings" />
            <button class="icon-button" type="submit" aria-label="Search">${icon.search}</button>
          </form>
        </div>
        <div class="category-grid">
          ${categories.map(categoryCard).join("")}
        </div>
      </section>

      <section class="band">
        <div class="section-header">
          <div>
            <h2>Profiles with taste, habits, and tiny drama.</h2>
            <p>Every profile connects behavior with real-life favorites so people can find cats that feel familiar.</p>
          </div>
          <a class="solid-button" href="/submit" data-link>Add my cat ${icon.arrow}</a>
        </div>
        <div class="cat-grid" id="catResults">
          ${cats.map(catCard).join("")}
        </div>
      </section>
    </div>
  `;

  const form = document.querySelector("#searchForm");
  const input = document.querySelector("#searchInput");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const category = findCategoryForQuery(input.value);
    if (category) {
      navigate(`/type/${category.slug}`);
      return;
    }

    const matches = findMatches(input.value);
    const results = document.querySelector("#catResults");
    results.innerHTML = matches.length ? matches.map(catCard).join("") : `<div class="empty">No category ranking yet. Try shy, playful, tuxedo, indoor, picky, or orange.</div>`;
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function categoryPage(slug) {
  const category = categories.find((item) => item.slug === slug) || categories[0];
  const matchedCats = cats.filter((cat) => {
    const allTags = [...cat.appearance, ...cat.personality, ...cat.lifestyle];
    return allTags.includes(category.slug) || allTags.includes(category.slug.replace("-", " "));
  });
  const visibleCats = matchedCats.length ? matchedCats : cats.slice(0, 3);

  app.innerHTML = `
    <div class="page">
      <section class="category-hero">
        <a class="crumb" href="/" data-link>Back to discovery</a>
        <div class="category-layout">
          <div>
            <p class="eyebrow">${category.tags.join(" / ")}</p>
            <h1>${category.title}</h1>
            <p class="lead">${category.summary} CatCave groups favorites and notes from similar profiles so discovery feels personal.</p>
          </div>
          <aside class="profile-panel">
            <h2>Category Signals</h2>
            ${tags(category.tags)}
            <div class="detail-list">
              <div class="detail-row"><span>Top toy</span><strong>${category.toy}</strong></div>
              <div class="detail-row"><span>Popular food</span><strong>${category.food}</strong></div>
              <div class="detail-row"><span>Example cats</span><strong>${visibleCats.length}</strong></div>
            </div>
          </aside>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <h2>Rankings for ${category.title.toLowerCase()}.</h2>
            <p>Search results land here first: category-level toy, food, and setup rankings based on similar cat profiles.</p>
          </div>
        </div>
        ${rankingGroup("Favorite toys", category.rankings.toys, "Toy ranking")}
        ${rankingGroup("Favorite foods", category.rankings.foods, "Food ranking")}
        ${rankingGroup("Popular setups", category.rankings.setups, "Lifestyle ranking")}
      </section>

      <section class="band">
        <div class="section-header">
          <div>
            <h2>Example cats</h2>
            <p>Profiles that help turn broad categories into real-life discovery.</p>
          </div>
        </div>
        <div class="cat-grid">
          ${visibleCats.map(catCard).join("")}
        </div>
      </section>
    </div>
  `;
}

function optionPills(name, values) {
  return values
    .map(
      (value) => `
        <label class="choice-pill">
          <input type="checkbox" name="${name}" value="${value}" />
          <span>${value}</span>
        </label>
      `
    )
    .join("");
}

function getChecked(form, name) {
  return [...form.querySelectorAll(`input[name="${name}"]:checked`)].map((input) => input.value);
}

function bestCategoryForCat(profile) {
  const profileWords = [...profile.appearance, ...profile.personality, ...profile.lifestyle, profile.notes, profile.favoriteToys, profile.favoriteFoods]
    .join(" ")
    .toLowerCase();

  return categories
    .map((category) => {
      const words = [category.slug, category.title, ...category.tags, ...category.aliases].join(" ").replace(/-/g, " ").toLowerCase();
      const score = words.split(" ").filter((word) => word && profileWords.includes(word)).length;
      return { category, score };
    })
    .sort((a, b) => b.score - a.score)[0].category;
}

function submitPage() {
  app.innerHTML = `
    <div class="page">
      <section class="cat-hero">
        <a class="crumb" href="/" data-link>Back to discovery</a>
        <div class="category-layout">
          <div>
            <p class="eyebrow">Share a real cat profile</p>
            <h1>Add My Cat</h1>
            <p class="lead">Fill in your cat's personality, habits, favorite toys, and favorite foods. CatCave will turn it into a profile preview and suggest the closest discovery category.</p>
          </div>
          <aside class="profile-panel">
            <h2>What this helps with</h2>
            <div class="detail-list">
              <div class="detail-row"><span>Discover</span><strong>similar cats</strong></div>
              <div class="detail-row"><span>Compare</span><strong>toys and foods</strong></div>
              <div class="detail-row"><span>Build</span><strong>a warmer database</strong></div>
            </div>
          </aside>
        </div>
      </section>

      <section class="section">
        <div class="submit-layout">
          <form class="cat-form" id="catForm">
            <div class="form-grid">
              <label class="field">
                <span>Cat name</span>
                <input name="name" required placeholder="Mochi" />
              </label>
              <label class="field">
                <span>Gender</span>
                <select name="gender">
                  <option>Female</option>
                  <option>Male</option>
                  <option>Unknown</option>
                </select>
              </label>
              <label class="field">
                <span>Age group</span>
                <select name="age">
                  <option>Kitten</option>
                  <option>Young</option>
                  <option selected>Adult</option>
                  <option>Senior</option>
                </select>
              </label>
              <label class="field">
                <span>Energy level</span>
                <select name="energy">
                  <option>Low</option>
                  <option selected>Medium</option>
                  <option>High</option>
                </select>
              </label>
            </div>

            <fieldset>
              <legend>Appearance</legend>
              <div class="choice-row">${optionPills("appearance", appearanceOptions)}</div>
            </fieldset>

            <fieldset>
              <legend>Personality</legend>
              <div class="choice-row">${optionPills("personality", personalityOptions)}</div>
            </fieldset>

            <fieldset>
              <legend>Lifestyle and habits</legend>
              <div class="choice-row">${optionPills("lifestyle", ["indoor", "window", "quiet", "routine", "zoomies"])}</div>
            </fieldset>

            <div class="form-grid">
              <label class="field">
                <span>Favorite toys</span>
                <input name="favoriteToys" placeholder="felt tunnel, crinkle ball" />
              </label>
              <label class="field">
                <span>Favorite foods</span>
                <input name="favoriteFoods" placeholder="smooth pate, chicken bites" />
              </label>
            </div>

            <label class="field">
              <span>Notes</span>
              <textarea name="notes" rows="4" placeholder="What does your cat always do? What do they refuse?"></textarea>
            </label>

            <button class="solid-button" type="submit">Preview profile ${icon.arrow}</button>
          </form>

          <aside class="profile-panel preview-panel" id="catPreview">
            <h2>Profile preview</h2>
            <p class="muted-copy">Your cat preview and suggested category will appear here after you submit the form.</p>
          </aside>
        </div>
      </section>
    </div>
  `;

  const form = document.querySelector("#catForm");
  const preview = document.querySelector("#catPreview");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const profile = {
      name: data.get("name") || "My Cat",
      gender: data.get("gender"),
      age: data.get("age"),
      energy: data.get("energy"),
      appearance: getChecked(form, "appearance"),
      personality: getChecked(form, "personality"),
      lifestyle: getChecked(form, "lifestyle"),
      favoriteToys: data.get("favoriteToys") || "not sure yet",
      favoriteFoods: data.get("favoriteFoods") || "not sure yet",
      notes: data.get("notes") || "Still getting to know this cat's preferences."
    };
    const category = bestCategoryForCat(profile);

    preview.innerHTML = `
      <h2>${profile.name}</h2>
      <p>${profile.notes}</p>
      ${tags([...profile.appearance, ...profile.personality, ...profile.lifestyle])}
      <div class="detail-list">
        <div class="detail-row"><span>Gender</span><strong>${profile.gender}</strong></div>
        <div class="detail-row"><span>Age group</span><strong>${profile.age}</strong></div>
        <div class="detail-row"><span>Energy</span><strong>${profile.energy}</strong></div>
        <div class="detail-row"><span>Toys</span><strong>${profile.favoriteToys}</strong></div>
        <div class="detail-row"><span>Foods</span><strong>${profile.favoriteFoods}</strong></div>
        <div class="detail-row"><span>Suggested path</span><strong>${category.title}</strong></div>
      </div>
      <a class="solid-button preview-link" href="/type/${category.slug}" data-link>View similar cats ${icon.arrow}</a>
    `;
  });
}

function catPage(slug) {
  const cat = cats.find((item) => item.slug === slug) || cats[0];
  const relatedCategories = categories.filter((category) => {
    const allTags = [...cat.appearance, ...cat.personality, ...cat.lifestyle];
    return allTags.includes(category.slug) || allTags.includes(category.slug.replace("-", " "));
  });

  app.innerHTML = `
    <div class="page">
      <section class="cat-hero">
        <a class="crumb" href="/" data-link>Back to discovery</a>
        <div class="cat-layout">
          <div>
            <p class="eyebrow">${cat.energy} energy / ${cat.age}</p>
            <h1>${cat.name}</h1>
            <p class="lead">${cat.notes}</p>
            ${tags([...cat.appearance, ...cat.personality, ...cat.lifestyle])}
          </div>
          <aside class="profile-panel">
            <div class="cat-portrait">
              <span class="avatar ${cat.color}">${cat.name.slice(0, 1)}</span>
            </div>
            <div class="detail-list">
              <div class="detail-row"><span>Gender</span><strong>${cat.gender}</strong></div>
              <div class="detail-row"><span>Age group</span><strong>${cat.age}</strong></div>
              <div class="detail-row"><span>Energy</span><strong>${cat.energy}</strong></div>
            </div>
          </aside>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <h2>Favorite things</h2>
            <p>Items and foods this profile would make visible inside CatCave.</p>
          </div>
        </div>
        <div class="item-grid">
          ${cat.favorites.map((favorite, index) => itemCard(index === 2 ? "Food" : "Toy", favorite, [92, 86, 80][index], "Personal favorite with profile-specific notes and preference strength.")).join("")}
        </div>
      </section>

      <section class="band">
        <div class="section-header">
          <div>
            <h2>Preference ratings</h2>
            <p>Simple signals make it easy to compare cats without turning the site into a spreadsheet.</p>
          </div>
        </div>
        <div class="item-grid">
          ${itemCard("Toys", "Play response", cat.ratings.toys, "How reliably this cat engages with toys and novelty.")}
          ${itemCard("Treats", "Food response", cat.ratings.treats, "How strongly this cat responds to foods and treats.")}
          ${itemCard("Social", "Cuddle comfort", cat.ratings.cuddles, "How often this cat seeks soft social contact.")}
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <div>
            <h2>Related discovery paths</h2>
            <p>Follow tags back into broader groups of similar cats.</p>
          </div>
        </div>
        <div class="category-grid">
          ${(relatedCategories.length ? relatedCategories : categories.slice(0, 3)).map(categoryCard).join("")}
        </div>
      </section>
    </div>
  `;
}

function render() {
  const path = location.pathname;
  document.querySelectorAll(".top-nav a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === path);
  });

  if (path.startsWith("/type/")) {
    categoryPage(path.split("/").filter(Boolean)[1]);
    return;
  }

  if (path.startsWith("/cat/")) {
    catPage(path.split("/").filter(Boolean)[1]);
    return;
  }

  if (path === "/submit") {
    submitPage();
    return;
  }

  home();
}

render();
