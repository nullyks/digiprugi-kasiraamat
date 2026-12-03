function revealLinkedTerm() {
  const term = document.getElementById(location.hash.slice(1));
  if (term instanceof HTMLDetailsElement && term.closest(".glossary")) {
    term.closest(".glossary-list").open = true;
    term.open = true;
    requestAnimationFrame(() => term.scrollIntoView({ block: "start" }));
  }
}

revealLinkedTerm();
window.addEventListener("hashchange", revealLinkedTerm);

for (const diagram of document.querySelectorAll(".diagram-points")) {
  for (const button of diagram.querySelectorAll("button")) {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const summary = panel.querySelector("summary");
    const sync = () => button.setAttribute("aria-expanded", String(panel.open));
    panel.addEventListener("toggle", sync);
    button.addEventListener("click", () => {
      panel.open = true;
      sync();
      summary.focus();
    });
    sync();
  }
  diagram.hidden = false;
}

for (const switcher of document.querySelectorAll("[data-switcher]")) {
  const options = switcher.querySelector(".switcher-options");
  const buttons = [...options.querySelectorAll("button")];
  const select = (selected) => {
    for (const button of buttons) {
      const active = selected === button;
      document.getElementById(button.getAttribute("aria-controls")).hidden = !active;
      button.setAttribute("aria-pressed", String(active));
    }
  };
  for (const button of buttons) {
    button.addEventListener("click", () => select(button));
  }
  select(buttons[0]);
  options.hidden = false;
}

for (const scenario of document.querySelectorAll("[data-scenario]")) {
  const steps = [...scenario.querySelectorAll(".scenario-step")];
  const controls = scenario.querySelector(".scenario-controls");
  const previous = controls.querySelector("[data-previous]");
  const next = controls.querySelector("[data-next]");
  const progress = controls.querySelector("[role=status]");
  let step = 0;

  function show(index, moveFocus = false) {
    step = index;
    for (const [position, panel] of steps.entries()) {
      panel.hidden = position !== index;
    }
    previous.disabled = index === 0;
    next.textContent = index === steps.length - 1 ? "Alusta uuesti" : "Järgmine olukord";
    progress.textContent = `Olukord ${index + 1} / ${steps.length}`;
    if (moveFocus) steps[index].querySelector("h3").focus();
  }

  previous.addEventListener("click", () => show(step - 1, true));
  next.addEventListener("click", () => {
    const last = step === steps.length - 1;
    if (last) {
      for (const answer of scenario.querySelectorAll("details[open]")) answer.open = false;
    }
    show(last ? 0 : step + 1, true);
  });
  show(0);
  controls.hidden = false;
}
