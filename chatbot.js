{
  const $ = (i) => document.getElementById(i),
    A = (s) => [...document.querySelectorAll(s)],
    txt = (e, s) => e.querySelector(s)?.textContent.trim() || "";
  // every answer is read from the page at the moment of asking, so edits to the page are picked up
  const items = (id) =>
    A(`#${id}>ul>li`).map((l) => ({
      t: txt(l, "h3"),
      p: txt(l, "p"),
      y: txt(l, "small"),
      u: l.querySelector("a")?.href,
    }));
  const skills = () =>
    A("#skills p .w")
      .map((e) => e.textContent.trim())
      .filter(Boolean);
  const norm = (s) =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9+ ]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  const list = (a) => a.map((x) => "• " + x).join("\n");
  function answer(q) {
    const n = " " + norm(q) + " ",
      has = (r) => r.test(n),
      P = items("projects"),
      C = items("certificates"),
      R = items("research"),
      Q = items("quals");
    const one = [...P, ...R, ...C].find(
      (x) =>
        n.includes(" " + norm(x.t) + " ") ||
        (norm(x.t).split(" ")[0].length > 4 &&
          n.includes(" " + norm(x.t).split(" ")[0] + " ") &&
          !/python|project|machine|computer|digital/.test(norm(x.t).split(" ")[0])),
    );
    if (one) return `${one.t}: ${one.p}${one.u ? "\nIts link is on the page." : "\nIt is coming soon."}`;
    const sk = skills().find((s) => n.includes(" " + norm(s) + " "));
    if (sk) return `Yes, ${sk} is one of Pranav’s listed skills.`;
    if (has(/ (hi|hello|hey|namaste) /))
      return "Hello. Ask me about Pranav’s skills, projects, education, certificates, research, GitHub or how to contact him.";
    if (has(/ (projects?|built|made|work) /))
      return `Pranav has ${P.length} projects:\n${list(P.map((x) => x.t))}\nName one to hear more.`;
    if (has(/ (skills?|technolog\w*|languages?|know|stack) /))
      return `His skills are ${skills().join(", ")}.`;
    if (
      has(
        / (cgpa|marks?|percent\w*|education|qualification\w*|college|school|degree|study|studying|class|ssc|hsc|10th|12th) /,
      )
    )
      return list(Q.map((x) => `${x.t} (${x.y}): ${x.p}`));
    if (has(/ (certificat\w*|courses?|achievements?|hackathon) /))
      return `Certificates:\n${list(C.map((x) => `${x.t}: ${x.p}`))}`;
    if (has(/ (research|papers?|publication\w*) /)) return `Research:\n${list(R.map((x) => x.t))}`;
    if (has(/ (github|commits?|contributions?) /))
      return `${$("ghn")?.textContent || ""} (${$("ghs")?.textContent || ""}).\nProfile: github.com/gaikwadpranav977-dev`;
    if (has(/ (contact|email|mail|linkedin|hire|reach|internship|opportunit\w*) /))
      return "Use the email form in the Contact section, or LinkedIn: linkedin.com/in/pranav-gaikwad-834751332";
    if (has(/ (resume|cv) /)) return "The resume download is in the Contact part of the page.";
    if (has(/ (who|about|pranav|yourself|introduce) /)) return document.querySelector("#about p").textContent;
    return "I only answer from this portfolio. Try asking about skills, projects, education, certificates, research, GitHub or contact.";
  }
  let voice = true;
  const say = (s) => {
    if (!voice || !window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(
      s.replace(/•/g, "").replace(/https?:\S+|\S+\.com\S*/g, "the link on screen"),
    );
    u.lang = "en-IN";
    speechSynthesis.speak(u);
  };
  const add = (s, c) => {
    const d = $("log").appendChild(document.createElement("div"));
    d.textContent = s;
    d.className = c || "";
    $("log").scrollTop = c ? 1e9 : d.offsetTop - $("log").offsetTop;
  };
  const ask = (q) => {
    if (!q.trim()) return;
    add(q, "you");
    const a = answer(q);
    add(a);
    say(a);
  };
  const open = () => {
    $("bot").hidden = false;
    if (!$("log").children.length) {
      const a = "Hello. I answer questions about Pranav’s work. What would you like to know?";
      add(a);
      say(a);
    }
    $("q").focus();
  };
  const close = () => {
    $("bot").hidden = true;
    window.speechSynthesis?.cancel();
    $("ask").focus();
  };
  $("ask").onclick = () => ($("bot").hidden ? open() : close());
  $("shut").onclick = close;
  $("bot").onkeydown = (e) => {
    if (e.key === "Escape") close();
  };
  $("snd").onclick = (e) => {
    voice = !voice;
    e.target.textContent = voice ? "Voice on" : "Voice off";
    e.target.setAttribute("aria-pressed", voice);
    if (!voice) window.speechSynthesis?.cancel();
  };
  $("bf").onsubmit = (e) => {
    e.preventDefault();
    ask($("q").value);
    $("q").value = "";
  };
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  $("mic").onclick = () => {
    if (!SR) return add("Voice input is not supported in this browser. Please type your question.");
    window.speechSynthesis?.cancel();
    const r = new SR();
    r.lang = "en-IN";
    r.onstart = () => ($("mic").textContent = "Listening");
    r.onend = () => ($("mic").textContent = "Speak");
    r.onresult = (e) => ask(e.results[0][0].transcript);
    r.onerror = () => add("I could not hear you. Allow the microphone, or type your question.");
    r.start();
  };
}
