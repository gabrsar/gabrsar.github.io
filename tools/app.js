const $ = (s) => document.querySelector(s),
  body = document.body,
  page = body.className,
  main = $("main"),
  head = $("header");
if ("serviceWorker" in navigator)
  navigator.serviceWorker.register("/tools/sw.js").catch(() => {});
const memory = new Map();
function read(key, def) {
  try {
    return (
      JSON.parse(memory.get(key) ?? localStorage.getItem("gs.tools." + key)) ??
      def
    );
  } catch {
    return def;
  }
}
function save(key, value) {
  const raw = JSON.stringify(value);
  try {
    localStorage.setItem("gs.tools." + key, raw);
    memory.delete(key);
  } catch {
    memory.set(key, raw);
    $("aside").textContent = "Storage unavailable. Changes are temporary.";
  }
}
const paths = {
  back: "M20 12H4m7-7-7 7 7 7",
  wrench:
    "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.6 7.6l-7.7 7.7a2.12 2.12 0 0 1-3-3l7.7-7.7a6 6 0 0 1 7.6-7.6Z",
  target:
    "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0",
  coffee:
    "M3 8h14v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Z M17 9h2a3 3 0 0 1 0 6h-2 M6 2v3m4-3v3m4-3v3",
  theme: "M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M12 3a9 9 0 0 0 0 18Z",
  play: "M6 4L20 12 6 20Z",
  pause: "M6 4h4v16H6zM14 4h4v16h-4z",
  reset: "M4 4v6h6M4 10a8.4 8.4 0 1 1 .8 6",
  audio: "M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14",
  mute: "M3 9h4l5-4v14l-5-4H3z M16 10l5 5m0-5-5 5",
  full: "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5",
  plus: "M4 12h16M12 4v16",
  check: "M4 12l5 5L20 6",
  close: "M6 6l12 12M18 6 6 18",
  edit: "M4 16L16 4l4 4L8 20l-5 1zM13 7l4 4",
  drop: "M15 4l5 5M12 7l5 5M13 9L4 18v3h3l9-9M14 6l3-3a3 3 0 0 1 4 4l-3 3",
};
const icon = (k) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${paths[k]}" fill="${["play", "pause"].includes(k) ? "currentColor" : "none"}"/>${k === "theme" ? '<path fill="currentColor" d="M12 3a9 9 0 0 0 0 18Z"/>' : ""}</svg>`;
const button = (id, name, k) =>
  `<button id="${id}" aria-label="${name}" title="${name}">${paths[k] ? icon(k) : k}</button>`;
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const ticks = (n, r, len) =>
  repeat(
    n,
    (i) =>
      `<path transform="rotate(${(360 * i) / n} 60 60)" d="M60 ${60 - r}v${len(i)}"/>`,
  );
head.innerHTML =
  (page === "home"
    ? `<h1 aria-label="Tools">${icon("wrench")}</h1>`
    : `<a href="../" aria-label="Back to Tools">${icon("back")}</a>`) +
  (page === "light" ? "" : button("theme", "Switch theme", "theme"));
if ($("#theme")) {
  body.classList.toggle("dark", read("dark", false));
  $("#theme").onclick = () => save("dark", body.classList.toggle("dark"));
}
let lock,
  needed = false,
  pending = false;
async function awake(on) {
  needed = on;
  if (!on || document.hidden) {
    lock?.release().catch(() => {});
    lock = null;
    return;
  }
  if (lock || pending || !navigator.wakeLock) return;
  pending = true;
  try {
    const token = await navigator.wakeLock.request("screen");
    lock = token;
    token.onrelease = () => {
      if (lock === token) lock = null;
    };
    if (!needed || document.hidden) awake(needed);
  } catch {
  } finally {
    pending = false;
  }
}
document.addEventListener("visibilitychange", () => awake(needed));
addEventListener("pageshow", () => awake(needed));
if (page === "home") {
  const tools = [
    [
      "pomodoro",
      "Timer",
      `<circle cx="60" cy="60" r="47"/><g stroke-width="1.8">${ticks(40, 40, (i) => (i % 5 ? 4 : 9))}</g><path stroke="var(--accent)" stroke-width="4" d="M60 60l17-20"/><circle cx="60" cy="60" r="5" fill="currentColor"/>`,
    ],
    [
      "light",
      "Light",
      `<circle cx="60" cy="60" r="27"/>${ticks(12, 48, () => 11)}`,
    ],
    [
      "pills",
      "Pills",
      `<g transform="rotate(42 60 60)"><rect x="36" y="10" width="48" height="100" rx="24"/><path d="M36 60h48"/><path stroke-width="2" d="M44 39v-4q0-10 9-14"/></g>`,
    ],
  ];
  main.innerHTML = tools
    .map(
      ([url, name, art]) =>
        `<a href="${url}/" aria-label="${name}"><svg aria-hidden="true" viewBox="0 0 120 120">${art}</svg></a>`,
    )
    .join("");
}
if (page === "pomodoro") {
  const state = read("timer", {
    mode: "Focus",
    Focus: 30,
    Break: 5,
    left: 1800000,
    end: 0,
    muted: false,
  });
  const presets = [3, 5, 10, 30, 60];
  const persist = () => save("timer", state),
    minute = 60000;
  const remaining = () =>
    state.end ? Math.max(0, state.end - Date.now()) : state.left;
  head.insertAdjacentHTML("beforeend", button("sound", "Mute", "audio"));
  main.innerHTML = `<nav><button data-mode="Focus" aria-label="Focus">${icon("target")}</button><button data-mode="Break" aria-label="Break">${icon("coffee")}</button></nav>
 <textarea rows="1" id="goal" aria-label="Objective" autocomplete="off" spellcheck="false" maxlength="80" placeholder="Add objective"></textarea>
 <div id="dial" role="slider" tabindex="0" aria-label="Duration in minutes" aria-valuemin="1" aria-valuemax="180">
 <svg viewBox="0 0 120 120" aria-hidden="true"><g stroke-width=".48">${ticks(60, 54, (i) => (i % 5 ? 3 : 6))}</g>
 <circle class="track" r="58" cx="60" cy="60"/><circle id="progress" r="58" cx="60" cy="60" pathLength="1" transform="rotate(-90 60 60)"/>
 ${presets
   .map(
     (n) => `<g class="preset" transform="rotate(${n * 6} 60 60)">
 <circle cx="60" cy="2" r="1.3"/>
 <text x="60" y="17" transform="rotate(${-n * 6} 60 17)">${n}</text>
 </g>`,
   )
   .join("")}
 <circle id="hand" cx="60" cy="2" r="4"/></svg><output aria-live="off"></output></div>
 <section>${presets.map((n) => `<button aria-label="${n} minutes">${n}m</button>`).join("")}</section>
 <footer>${button("reset", "Reset", "reset")}${button("start", "Start", "play")}${button("more", "Add one minute", "+1m")}</footer>`;
  const goal = $("#goal"),
    dial = $("#dial"),
    start = $("#start"),
    sound = $("#sound");
  const field = () => (state.mode === "Break" ? "reward" : "objective");
  function showField() {
    const label = state.mode === "Break" ? "Reward" : "Objective";
    goal.placeholder = label;
    goal.setAttribute("aria-label", label);
    goal.value = read(field(), "");
    sizeGoal();
  }
  function sizeGoal() {
    goal.style.height = "auto";
    goal.style.height = goal.scrollHeight + "px";
    const styles = getComputedStyle(body);
    const room =
      innerHeight -
      parseFloat(styles.paddingTop) -
      parseFloat(styles.paddingBottom) -
      4 * parseFloat(getComputedStyle(main).rowGap) -
      ["nav", "#goal", "section", "footer"].reduce(
        (sum, selector) => sum + $(selector).offsetHeight,
        0,
      );
    dial.style.setProperty("--room", Math.max(184, Math.floor(room)) + "px");
  }
  showField();
  window.addEventListener("resize", sizeGoal);
  goal.oninput = () => {
    sizeGoal();
    save(field(), goal.value);
  };
  goal.onkeydown = (e) => {
    if (e.key === "Enter") goal.blur();
  };
  let audio;
  function enableAudio() {
    try {
      audio ??= new AudioContext();
      audio.resume().catch(() => {});
    } catch {}
  }
  document.addEventListener("pointerdown", enableAudio, { once: true });
  function ring() {
    if (state.muted || !audio) return;
    for (const [delay, hz] of [
      [0, 659],
      [0.23, 988],
    ]) {
      const o = audio.createOscillator(),
        g = audio.createGain(),
        t = audio.currentTime + delay;
      o.frequency.value = hz;
      o.connect(g).connect(audio.destination);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(0.09, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.6);
      o.start(t);
      o.stop(t + 1.65);
    }
  }
  function draw() {
    const ms = remaining(),
      s = Math.ceil(ms / 1000);
    if (!ms && state.end) {
      state.end = state.left = 0;
      persist();
      ring();
      controls();
    }
    const time = [Math.floor(s / 60), s % 60]
      .map((x) => String(x).padStart(2, "0"))
      .join(":");
    if ($("output").textContent !== time) {
      $("output").textContent = time;
      document.title = time + " · " + state.mode;
    }
    $("#progress").style.strokeDasharray =
      ms / ((state.total || state[state.mode]) * minute) + " 1";
    $("#hand").setAttribute("transform", `rotate(${(ms / minute) * 6} 60 60)`);
  }
  function controls() {
    const running = !!state.end;
    awake(running);
    start.innerHTML = icon(running ? "pause" : "play");
    start.title = running
      ? "Pause"
      : state.left && state.left < state[state.mode] * minute
        ? "Resume"
        : "Start";
    start.setAttribute("aria-label", start.title);
    sound.innerHTML = icon(state.muted ? "mute" : "audio");
    sound.title = state.muted ? "Unmute" : "Mute";
    sound.setAttribute("aria-label", sound.title);
    for (const b of main.querySelectorAll("nav button,section button"))
      b.setAttribute(
        "aria-pressed",
        b.dataset.mode === state.mode ||
          parseInt(b.textContent) === state[state.mode],
      );
    dial.setAttribute("aria-valuenow", state.total || state[state.mode]);
  }
  function update() {
    persist();
    controls();
    draw();
  }
  function reset(n = state[state.mode]) {
    state.total = state[state.mode] = n;
    state.left = n * minute;
    state.end = 0;
    update();
  }
  function change(delta, extra = false) {
    const old = state.total || state[state.mode],
      left = remaining();
    if (!left) {
      if (!extra) return reset(Math.min(180, Math.max(1, old + delta)));
      state.left = minute;
      state.total = 1;
      return update();
    }
    const step = Math.max(1 - old, Math.min(180 - old, delta));
    if (!step) return;
    state.total = old + step;
    if (!extra) state[state.mode] = state.total;
    if (state.end) state.end += Math.max(1000 - left, step * minute);
    else state.left = Math.max(1000, left + step * minute);
    update();
  }
  function mode(name) {
    if (name !== state.mode) {
      state.mode = name;
      showField();
      reset();
    }
  }
  for (const b of main.querySelectorAll("nav button"))
    b.onclick = () => mode(b.dataset.mode);
  for (const b of main.querySelectorAll("section button"))
    b.onclick = () => reset(parseInt(b.textContent));
  start.onclick = () => {
    enableAudio();
    if (state.end) {
      state.left = remaining();
      state.end = 0;
    } else {
      if (!state.left) state.total = state[state.mode];
      state.end = Date.now() + (state.left || state[state.mode] * minute);
    }
    update();
  };
  sound.onclick = () => {
    state.muted = !state.muted;
    update();
  };
  $("#reset").onclick = () => reset();
  $("#more").onclick = () => change(1, true);
  let last,
    carry = 0,
    wheel = 0,
    timeout;
  function angle(e) {
    const r = dial.getBoundingClientRect();
    return Math.atan2(
      e.clientY - r.top - r.height / 2,
      e.clientX - r.left - r.width / 2,
    );
  }
  dial.onpointerdown = (e) => {
    if (!e.isPrimary || e.button) return;
    dial.setPointerCapture(e.pointerId);
    last = angle(e);
    carry = 0;
  };
  dial.onpointermove = (e) => {
    if (!dial.hasPointerCapture(e.pointerId)) return;
    const a = angle(e),
      d = a - last;
    last = a;
    carry += (Math.atan2(Math.sin(d), Math.cos(d)) * 30) / Math.PI;
    const n = Math.round(carry);
    if (n) {
      carry -= n;
      change(n);
    }
  };
  dial.onwheel = (e) => {
    if (e.ctrlKey) return;
    e.preventDefault();
    wheel -= e.deltaY * (e.deltaMode ? 16 : 1);
    const n = Math.trunc(wheel / 45);
    if (n) {
      change(n);
      wheel -= n * 45;
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => (wheel = 0), 160);
  };
  dial.onkeydown = (e) => {
    if (e.key.startsWith("Arrow")) {
      e.preventDefault();
      change(["ArrowRight", "ArrowUp"].includes(e.key) ? 1 : -1);
    }
  };
  document.addEventListener("keydown", (e) => {
    if (e.target === goal || e.ctrlKey || e.altKey || e.metaKey || e.repeat)
      return;
    const action = {
      " ": () => start.click(),
      r: () => reset(),
      "+": () => change(1, true),
      f: () => mode("Focus"),
      b: () => mode("Break"),
    }[e.key.toLowerCase()];
    if (action) {
      e.preventDefault();
      action();
    }
  });
  controls();
  draw();
  setInterval(() => {
    if (state.end) draw();
  }, 150);
  document.addEventListener("visibilitychange", draw);
  addEventListener("storage", (e) => {
    if (e.key === "gs.tools." + field()) showField();
    if (e.key === "gs.tools.timer") {
      const previousMode = state.mode;
      Object.assign(state, read("timer", {}));
      if (state.mode !== previousMode) showField();
      controls();
      draw();
    }
  });
}
if (page === "light") {
  const light = read("light", { color: "#ffffff", intensity: 100 });
  const root = document.documentElement;
  if (root.requestFullscreen || root.webkitRequestFullscreen) {
    head.insertAdjacentHTML("beforeend", button("full", "Fullscreen", "full"));
    $("#full").onclick = async () => {
      try {
        if (document.fullscreenElement || document.webkitFullscreenElement)
          await (document.exitFullscreen || document.webkitExitFullscreen).call(
            document,
          );
        else
          await (root.requestFullscreen || root.webkitRequestFullscreen).call(
            root,
          );
      } catch {}
    };
  }
  main.innerHTML = `<section>${["#ffffff", "#ffe4bd", "#dcebff"].map((c, i) => `<button aria-label="${["White", "Warm", "Cool"][i]}" data-color="${c}" style="--swatch:${c}"></button>`).join("")}
 <label>${icon("drop")}<input type="color" aria-label="Custom color"></label></section>
 <input type="range" aria-label="Intensity" min="0" max="100">`;
  const color = $("[type=color]"),
    range = $("[type=range]");
  function paint() {
    const rgb = light.color
      .slice(1)
      .match(/../g)
      .map((h) => Math.round((parseInt(h, 16) * light.intensity) / 100));
    body.style.background = "rgb(" + rgb + ")";
    const y = rgb.reduce(
      (v, x, i) =>
        v +
        [0.2126, 0.7152, 0.0722][i] * Math.pow((x / 255 + 0.055) / 1.055, 2.4),
      0,
    );
    body.classList.toggle("dark", y < 0.18);
    color.value = light.color;
    range.value = light.intensity;
    for (const b of main.querySelectorAll("button"))
      b.setAttribute("aria-pressed", b.dataset.color === light.color);
  }
  function set(c, v) {
    light.color = c;
    light.intensity = v;
    paint();
    save("light", light);
  }
  color.oninput = () => set(color.value, light.intensity);
  range.oninput = () => set(light.color, Number(range.value));
  for (const b of main.querySelectorAll("button"))
    b.onclick = () => set(b.dataset.color, light.intensity);
  let timeout, lastX, lastY;
  function show() {
    root.classList.remove("light-idle");
    clearTimeout(timeout);
    timeout = setTimeout(() => root.classList.add("light-idle"), 2000);
  }
  // Hiding a control can move the pointer target without moving the mouse.
  document.addEventListener("pointermove", (event) => {
    if (event.clientX === lastX && event.clientY === lastY) return;
    lastX = event.clientX;
    lastY = event.clientY;
    show();
  });
  document.addEventListener(
    "keydown",
    (event) => {
      if (
        root.classList.contains("light-idle") &&
        [
          "Enter",
          " ",
          "ArrowUp",
          "ArrowDown",
          "ArrowLeft",
          "ArrowRight",
          "Home",
          "End",
        ].includes(event.key)
      ) {
        event.preventDefault();
      }
      show();
    },
    true,
  );
  for (const event of [
    "pointerdown",
    "pointerup",
    "wheel",
    "focusin",
    "fullscreenchange",
    "webkitfullscreenchange",
    "input",
  ])
    document.addEventListener(event, show, { capture: true, passive: true });
  window.addEventListener("pageshow", show);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) show();
  });
  // Keep native tooltips from lingering above the solid color.
  for (const control of head.querySelectorAll("[title]"))
    control.removeAttribute("title");
  paint();
  show();
  awake(true);
}
if (page === "pills") {
  main.innerHTML = `<div id="rows"></div><form><input placeholder="Pill name" aria-label="Pill name" autocomplete="off" spellcheck="false" maxlength="100" required>${button("add", "Add pill", "plus")}</form><div id="history" role="group" aria-label="Daily records"></div>
<dialog aria-labelledby="pillTitle pillDate"><button id="cancel" aria-label="Close">${icon("close")}</button><h2 id="pillTitle"></h2><p id="pillDate"></p><button data-choice="Taken">Taken</button><button data-choice="Not taken">Not taken</button><button data-choice="No entry">Clear</button></dialog>`;
  const form = $("form"),
    input = $("form input"),
    rows = $("#rows");
  const day = () => new Date().toDateString();
  let today = day(),
    active = null;
  const items = () => read("pills", []);
  const store = (list) => {
    save("pills", list);
    active = null;
    render();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!input.value.trim()) return;
    store([
      ...items(),
      {
        id: crypto.randomUUID?.() || Date.now() + Math.random(),
        name: input.value.trim(),
        log: {},
      },
    ]);
    input.value = "";
  };
  const historyGrid = $("#history"),
    picker = $("dialog");
  function historyFor(list) {
    historyGrid.replaceChildren();
    if (!list.length) return;
    const now = new Date();
    const dates = Array.from(
      { length: 7 },
      (_, i) =>
        new Date(now.getFullYear(), now.getMonth(), now.getDate() + i - 3),
    );
    function cell(tag, cls) {
      const el = document.createElement(tag);
      el.className = cls;
      historyGrid.append(el);
      return el;
    }
    dates.forEach((date, i) => {
      const el = cell("div", "date");
      el.innerHTML =
        (i === 3
          ? "Today"
          : date.toLocaleDateString("en", { weekday: "short" })) +
        "<strong>" +
        date.getDate() +
        "</strong>";
      if (i === 3) el.setAttribute("aria-current", "date");
    });
    for (const item of list) {
      cell("div", "name").textContent = item.name;
      dates.forEach((date, i) => {
        const key = date.toDateString(),
          value = item.log[key];
        const status =
          i > 3
            ? "Upcoming"
            : value === "no"
              ? "Not taken"
              : value
                ? "Taken"
                : "No entry";
        const block = cell("button", "block");
        block.dataset.status = status;
        block.disabled = i > 3;
        block.innerHTML =
          status === "Taken"
            ? icon("check")
            : status === "Not taken"
              ? icon("close")
              : "";
        block.title = item.name + " · " + key + " · " + status;
        block.setAttribute("aria-label", block.title);
        block.onclick = () => {
          const opened = today;
          picker.querySelector("h2").textContent = item.name;
          picker.querySelector("p").textContent = key;
          for (const option of picker.querySelectorAll("[data-choice]")) {
            option.setAttribute(
              "aria-pressed",
              option.dataset.choice === status,
            );
            option.onclick = () => {
              picker.close();
              const records = items(),
                record = records.find((x) => x.id === item.id);
              if (!record || opened !== day() || record.log[key] !== value)
                return render();
              if (option.dataset.choice === "Taken")
                record.log[key] =
                  value && value !== "no"
                    ? value
                    : i === 3
                      ? Date.now()
                      : "yes";
              else if (option.dataset.choice === "Not taken")
                record.log[key] = "no";
              else delete record.log[key];
              store(records);
              historyGrid
                .querySelectorAll("button")
                [list.indexOf(item) * 7 + i]?.focus();
            };
          }
          picker.showModal();
        };
      });
    }
  }
  picker.querySelector("#cancel").onclick = () => picker.close();
  function render() {
    picker.close();
    today = day();
    rows.replaceChildren();
    const list = items();
    historyFor(list);
    for (const item of list) {
      const value = item.log[today],
        time = value === "no" ? null : value,
        row = document.createElement("div");
      rows.append(row);
      row.className = "row";
      function act(label, html, fn) {
        const b = document.createElement("button");
        b.setAttribute("aria-label", label + " " + item.name);
        b.innerHTML = html;
        b.onclick = fn;
        row.append(b);
        return b;
      }
      function modify(fn) {
        const list = items(),
          current = list.find((x) => x.id === item.id);
        if (!current || today !== day() || current.log[today] !== value) {
          active = null;
          return render();
        }
        fn(current);
        store(list);
      }
      if (active === item.id) {
        const edit = document.createElement("input");
        edit.value = item.name;
        edit.maxLength = 100;
        edit.autocomplete = "off";
        edit.spellcheck = false;
        edit.setAttribute("aria-label", "Rename pill");
        row.append(edit);
        function done() {
          modify((x) => (x.name = edit.value.trim() || item.name));
        }
        edit.onkeydown = (e) => {
          if (e.key === "Enter") done();
          if (e.key === "Escape") {
            active = null;
            render();
          }
        };
        if (time)
          act("Undo check-in for", "Undo", () =>
            modify((x) => delete x.log[today]),
          );
        act("Remove", "Remove", () => {
          if (confirm("Remove " + item.name + "?"))
            store(items().filter((x) => x.id !== item.id));
        });
        act("Save", icon("check"), done);
        edit.focus();
      } else {
        const mark = act(
          time ? "Recorded" : value === "no" ? "Not taken. Record" : "Record",
          `<i>${time ? icon("check") : value === "no" ? icon("close") : ""}</i><span></span><time></time>`,
          () => {
            if (time) {
              active = item.id;
              render();
            } else modify((x) => (x.log[today] = Date.now()));
          },
        );
        mark.className = "mark";
        mark.setAttribute("aria-pressed", !!time);
        mark.querySelector("span").textContent = item.name;
        if (typeof time === "number")
          mark.querySelector("time").textContent = new Date(time)
            .toTimeString()
            .slice(0, 5);
        act("Edit", icon("edit"), () => {
          active = item.id;
          render();
        });
      }
    }
  }
  function rollover() {
    if (today !== day()) {
      active = null;
      render();
    }
  }
  setInterval(rollover, 1000);
  document.addEventListener("visibilitychange", rollover);
  addEventListener("pageshow", render);
  addEventListener("storage", (e) => {
    if (e.key === "gs.tools.pills" || !e.key) {
      active = null;
      render();
    }
  });
  render();
}
