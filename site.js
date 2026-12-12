/* gw | engage site: shared shell, illustrations and contact form.
   Every page loads React 18, the design system's bundle.js, then this file,
   then a short inline script that renders its own content with Site.Shell. */
(function () {
  var G = window.GWEngage, h = React.createElement, useState = React.useState;

  var NAV = [
    { key: "services", label: "Services", href: "services.html" },
    { key: "suite", label: "Primary Suite", href: "primary-suite.html" },
    { key: "about", label: "About", href: "about.html" }
  ];

  /* ---- Page frame ------------------------------------------------------ */
  function Shell(p) {
    return h(React.Fragment, null,
      h("div", { className: "site-header" },
        h(G.NavBar, {
          homeHref: "index.html",
          links: NAV.map(function (l) { return { label: l.label, href: l.href, active: l.key === p.active }; }),
          cta: { label: "Start a conversation", href: "contact.html" }
        })),
      h("main", { id: "top" }, p.children),
      h(G.Footer, {
        blurb: "Media planning and buying for public affairs and PR agencies, businesses, trade groups and nonprofits.",
        columns: [
          { title: "Services", links: [{ label: "Audience research", href: "services.html" }, { label: "Planning and buying", href: "services.html" }, { label: "Measurement and lift", href: "services.html" }, { label: "Channels", href: "services.html#channels" }] },
          { title: "Primary Suite", links: [{ label: "How it works", href: "primary-suite.html#how" }, { label: "Primary Impact", href: "primary-suite.html#impact" }, { label: "Primary Influence", href: "primary-suite.html#influence" }, { label: "Primary Persuasion", href: "primary-suite.html#persuasion" }] },
          { title: "Company", links: [{ label: "About", href: "about.html" }, { label: "FAQ", href: "about.html#faq" }, { label: "Start a conversation", href: "contact.html" }] }
        ],
        legal: "© 2026 gw | engage",
        legalLinks: [{ label: "Privacy notice", href: "privacy.html" }, { label: "Your privacy choices", href: "privacy.html#choices" }]
      }));
  }

  function Band(p) {
    var cls = p.navy ? "band band-navy" : p.mist ? "band band-mist" : p.alt ? "band band-alt" : "band";
    return h("section", { id: p.id, className: cls, "aria-label": p.label },
      h("div", { className: p.tight ? "wrap wrap-tight" : "wrap" }, p.children));
  }

  /* Page intro: light/bold title like the wordmark, with an illustration */
  function PageIntro(p) {
    return h("div", { className: "band intro-band" },
      h("div", { className: "intro" },
        h("div", { className: "intro-copy" },
          p.eyebrow ? h(G.Eyebrow, null, p.eyebrow) : null,
          h("h1", { className: "intro-title" }, p.lead ? h("span", { className: "lt" }, p.lead + " ") : null, h("span", { className: "bd" }, p.title)),
          p.body ? h("p", { className: "intro-body" }, p.body) : null,
          p.actions || null),
        p.aside ? h("div", { className: "intro-aside" }, p.aside) : null));
  }

  function ClosingCTA(p) {
    return h(Band, { label: "Start a conversation", mist: true },
      h(G.CTABanner, {
        title: p.title || "Have an issue that needs the right audience?",
        body: p.body || "Tell us what you're working on. We'll listen first, then come back with questions.",
        action: { label: "Start a conversation", href: p.href || "contact.html" }
      }));
  }

  /* ---- Founder note ------------------------------------------------------
     Signed by a named person once FOUNDER.name is filled in; until then it
     is signed by the team. Keep the title free of any parent-company tie. */
  var FOUNDER = { name: "Mark Langgin", title: "CEO", photo: "assets/photos/mark-langgin.jpg" };

  var NOTE = [
    "Most people who read this page do what we used to do: take an issue someone cares about and work out how to get it heard. It's hard work, usually on a deadline, for a client who wants to know it worked.",
    "We started gw | engage to make the media part of that job easier. We listen before we plan, we buy and watch every program ourselves, and we tell you plainly what moved and what didn't.",
    "We work on issues, never candidates. If you're carrying one, we'd like to hear about it."
  ];

  function Signature() {
    return FOUNDER.name
      ? h("p", { className: "note-sig" },
          h("span", { className: "sig-script", "aria-hidden": "true" }, FOUNDER.name),
          h("strong", null, FOUNDER.name), FOUNDER.title ? h("span", null, FOUNDER.title) : null)
      : h("p", { className: "note-sig" }, h("strong", null, "The ", h("span", { className: "gwe-brand-name" }, "gw | engage"), " team"));
  }

  function FounderNote(p) {
    var short = p && p.short;
    var paras = short ? [NOTE[1]] : NOTE;
    var note = h("figure", { className: "note" + (short ? " note-short" : "") },
      h("blockquote", null, paras.map(function (t, i) { return h("p", { key: i }, t); })),
      h("figcaption", null, h(Signature)),
      short ? h(G.TextLink, { href: "about.html" }, "Read the full note") : null);
    if (short || !FOUNDER.photo) return note;
    return h("div", { className: "note-layout" },
      note,
      h("div", { className: "note-photo" },
        h("img", { src: FOUNDER.photo, width: 900, height: 899, loading: "lazy", decoding: "async",
          alt: FOUNDER.name + ", " + FOUNDER.title + " of gw | engage" })));
  }

  /* ---- Proof in numbers ---------------------------------------------------
     Renders nothing until real, cleared figures are added. Each entry:
     { value: "40+", label: "years of combined experience" }. Never invent. */
  var PROOF = [
    { value: "100+", label: "years of combined campaign experience" },
    { value: "50", label: "states we've worked in, plus Canada and the Caribbean" }
  ];
  var PROOF_NOTE = "National, state and regional experts, with staff in South Carolina, Iowa, Nevada, Virginia, Washington, D.C., and points in between.";

  function ProofBand(p) {
    if (!PROOF.length) return null;
    return h(Band, { label: "Who's behind the work", alt: p && p.alt },
      h("div", { className: "proof-wrap" },
        h("h2", { className: "proof-title" }, (p && p.title) || "Who's behind the work"),
        h("ul", { className: "proof" },
          PROOF.map(function (x) {
            return h("li", { key: x.label }, h("strong", null, x.value), h("span", null, x.label));
          }),
          h("li", { className: "proof-note" }, h("span", null, PROOF_NOTE)))));
  }

  /* ---- Free 2028 early-state briefing (give first) ----------------------- */
  function BriefingPanel(p) {
    return h("aside", { className: "briefing", "aria-label": "Free 2028 early-state briefing" },
      h("div", { className: "briefing-copy" },
        h("span", { className: "briefing-k" }, "Free, no strings"),
        h("h2", null, (p && p.title) || "The 2028 early-state briefing"),
        h("p", null, (p && p.body) || "A short, plain-language guide to reaching engaged audiences in the early primary states, and when to start planning. Ask for a copy and we'll send it over."),
        h("div", { className: "gwe-actions" },
          h(G.Button, { href: "contact.html?topic=briefing", variant: "secondary", icon: "arrow-right" }, "Request the briefing"),
          p && p.more ? h(G.TextLink, { href: p.more.href }, p.more.label) : null)));
  }

  /* ---- Photography ---------------------------------------------------
     Real photos of people (design guide: at least one per page). Each slot
     shows a labeled placeholder until a licensed photo is added: set src,
     alt and credit. Natural color, cool grade, no tint over faces. */
  var PHOTOS = {
    "town-hall": { src: "assets/photos/community-meeting-seattle.jpg", w: 1066, h: 1600, pos: "50% 30%",
      alt: "A woman in a patterned head wrap smiles and claps in the audience at a community meeting.",
      credit: "Beniam / Pexels", creditHref: "https://www.pexels.com/photo/engaged-audience-member-clapping-at-event-30989509/" },
    "microphone": { src: "assets/photos/question-at-the-mic.jpg", w: 1600, h: 1065, pos: "74% 40%",
      alt: "A woman stands in a seated audience and asks a question into a microphone.",
      credit: "Wonderlane / Unsplash", creditHref: "https://unsplash.com/photos/AwhZjiqNt1U" },
    "hearing": { src: "assets/photos/notes-at-the-table-seattle.jpg", w: 1280, h: 1600, pos: "50% 40%",
      alt: "A woman in a blazer takes notes at a long table during a meeting.",
      credit: "Beniam / Pexels", creditHref: "https://www.pexels.com/photo/businesswoman-taking-notes-at-a-conference-37679772/" },
    "team": { src: "assets/photos/team-meeting.jpg", w: 1600, h: 1067, pos: "50% 50%",
      alt: "A small team works through a plan around a sunlit wooden table.",
      credit: "Dylan Gillis / Unsplash", creditHref: "https://unsplash.com/photos/people-sitting-on-chair-in-front-of-table-while-holding-pens-during-daytime-KdeqA3aTnBY" },
    "neighbors": { src: "assets/photos/block-party-brooklyn.jpg", w: 1600, h: 936, pos: "50% 50%",
      alt: "Neighbors watch a girl jump double-dutch at a summer block party.",
      credit: "Shabazz Stuart / Pexels", creditHref: "https://www.pexels.com/photo/vibrant-brooklyn-block-party-on-summer-day-32788612/" },
    "street": { src: "assets/photos/neighbors-chicago.jpg", w: 1600, h: 1067, pos: "50% 50%",
      alt: "A group of women walk together down a sunny, tree-lined neighborhood street.",
      credit: "Quang Vuong / Pexels", creditHref: "https://www.pexels.com/photo/women-walking-on-a-street-25853884/" }
  };


  function Photo(p) {
    var x = PHOTOS[p.id] || {};
    var cls = "photo" + (p.className ? " " + p.className : "");
    if (!x.src) {
      return h("figure", { className: cls + " photo-pending", style: p.ratio ? { aspectRatio: p.ratio } : null },
        h("div", { className: "photo-ph", role: "img", "aria-label": "Photo to come: " + x.brief },
          h(G.Icon, { name: "users", size: 28 }),
          h("span", null, "Photo to come"),
          h("small", null, x.brief)));
    }
    return h("figure", { className: cls },
      h("img", { src: x.src, alt: x.alt || "", loading: p.eager ? "eager" : "lazy", decoding: "async", style: Object.assign({ objectPosition: x.pos || "50% 50%" }, p.ratio ? { aspectRatio: p.ratio } : null), width: x.w, height: x.h }),
      x.credit ? h("figcaption", { className: "photo-credit" }, "Photo: ", x.creditHref ? h("a", { href: x.creditHref, rel: "noopener" }, x.credit) : x.credit) : null);
  }

  /* Photo beside a solid navy panel (the guide's rule for text near photos) */
  function PhotoFeature(p) {
    return h("section", { className: "photo-feature", "aria-label": p.label || p.title },
      h(Photo, { id: p.photo, className: "photo-feature-img", ratio: "4 / 3" }),
      h("div", { className: "photo-feature-panel" },
        p.eyebrow ? h(G.Eyebrow, { inverse: true }, p.eyebrow) : null,
        h("h2", null, p.title),
        p.body ? h("p", null, p.body) : null,
        p.action ? h(G.TextLink, { href: p.action.href, inverse: true }, p.action.label) : null));
  }

  /* ---- Senate seat chart (hero) ----------------------------------------
     The U.S. Senate before and after the November 2026 midterms, by caucus.
     Deliberately neutral: no party names or party colors. Figures verified
     against NBC News and Wikipedia results as of Dec. 11, 2026 (two
     independents counted with the caucus they join). Recheck before launch. */
  var SENATE = { seats: 100, majority: 51, gainedBefore: 47, flipped: 9, source: "Source: NBC News and Wikipedia results as of Dec. 11, 2026. Caucus totals; two independents counted with the caucus they join." };

  function seatLayout(n) {
    var rows = 6, r0 = 70, r1 = 180, radii = [], total = 0, i, j;
    for (i = 0; i < rows; i++) { radii.push(r0 + (r1 - r0) * i / (rows - 1)); total += radii[i]; }
    var counts = radii.map(function (r) { return Math.round(n * r / total); });
    var diff = n - counts.reduce(function (a, b) { return a + b; }, 0);
    counts[rows - 1] += diff;
    var seats = [];
    for (i = 0; i < rows; i++) for (j = 0; j < counts[i]; j++) {
      var a = Math.PI - Math.PI * (j + 0.5) / counts[i];
      seats.push({ a: a, x: 200 + radii[i] * Math.cos(a), y: 196 - radii[i] * Math.sin(a) });
    }
    seats.sort(function (s1, s2) { return s2.a - s1.a; });
    return seats;
  }

  function SeatChart() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var st = useState(reduce ? "after" : "before"), view = st[0], setView = st[1];
    var seats = React.useMemo(function () { return seatLayout(SENATE.seats); }, []);
    React.useEffect(function () {
      if (reduce) return;
      var t = setTimeout(function () { setView("after"); }, 1200);
      return function () { clearTimeout(t); };
    }, []);
    var g = SENATE.gainedBefore, f = SENATE.flipped;
    var after = view === "after";
    function kind(i) { return i < g ? "gain" : i < g + f ? (after ? "flip" : "lost") : "lost"; }
    var left = after ? g + f : g, right = SENATE.seats - left;
    var label = after
      ? "Seat chart of the U.S. Senate after the November 2026 midterms: " + left + " seats for the caucus that gained the majority, including " + f + " seats that changed hands, and " + right + " for the other caucus."
      : "Seat chart of the U.S. Senate before the November 2026 midterms: " + right + " seats for the majority caucus and " + left + " for the other caucus.";
    return h("figure", { className: "seats" },
      h("div", { className: "seats-head" },
        h("p", { className: "seats-title" }, "U.S. Senate, before and after November 2026"),
        h("div", { className: "seats-toggle", role: "group", "aria-label": "Show the Senate" },
          h("button", { type: "button", "aria-pressed": !after, onClick: function () { setView("before"); } }, "Before"),
          h("button", { type: "button", "aria-pressed": after, onClick: function () { setView("after"); } }, "After"))),
      h("svg", { viewBox: "0 0 400 210", role: "img", "aria-label": label, className: "seats-svg" },
        seats.map(function (s, i) {
          var k = kind(i);
          return h("circle", { key: i, cx: s.x.toFixed(1), cy: s.y.toFixed(1), r: 7.4, className: "seat seat-" + k, style: k === "flip" ? { transitionDelay: ((i - g) * 70) + "ms" } : null });
        }),
        h("line", { x1: 200, y1: 6, x2: 200, y2: 118, className: "seats-mid" }),
        h("text", { x: 200, y: 190, textAnchor: "middle", className: "seats-count" }, after ? left + " – " + right : right + " – " + left)),
      h("ul", { className: "seats-key" },
        h("li", null, h("span", { className: "sw sw-gain" }), "Caucus that gained the majority"),
        h("li", null, h("span", { className: "sw sw-flip" }), f + " seats that changed hands"),
        h("li", null, h("span", { className: "sw sw-lost" }), "Caucus that lost the majority")),
      h("figcaption", null,
        h("p", null, "Control of both chambers changed in November. New majorities bring new committee chairs, new priorities and new members to brief."),
        h("p", { className: "seats-source" }, SENATE.source, " The dashed line marks the ", SENATE.majority, "-seat majority.")));
  }

  /* ---- Lead submission -------------------------------------------------
     Submissions go to a Zapier catch hook ("gw | engage website leads"),
     which posts them to the #gwe-leads Slack channel.
     LEAD_WEBHOOK_URL is a public catch URL by design: anyone can see it in
     this file. Spam defenses: a hidden honeypot field (bots fill it, people
     don't), a minimum fill time, and the Zap's own filter, which drops any
     submission that fails the same checks.
     While LEAD_WEBHOOK_URL is empty the form runs in TEST_MODE: nothing is
     sent, and success is simulated (include #fail to see the error state). */
  var LEAD_WEBHOOK_URL = "https://hooks.zapier.com/hooks/catch/9820153/71EDtPWnNV2AIK6u/";
  var TEST_MODE = !LEAD_WEBHOOK_URL;
  var MIN_FILL_MS = 3000;

  function sendToCrm(payload) {
    /* Form-encoded, so the browser sends it without a CORS preflight. */
    var body = new URLSearchParams();
    Object.keys(payload).forEach(function (k) { if (payload[k] != null) body.append(k, String(payload[k])); });
    return fetch(LEAD_WEBHOOK_URL, { method: "POST", body: body, mode: "cors", credentials: "omit" })
      .then(function (r) {
        if (!r.ok) throw new Error("The server said " + r.status + ".");
        return { ok: true };
      }, function () {
        throw new Error("We couldn't reach our server. Check your connection.");
      });
  }

  function submitLead(payload) {
    if (!TEST_MODE) return sendToCrm(payload);
    return new Promise(function (resolve, reject) {
      setTimeout(function () {
        if (/#fail/i.test(payload.message)) reject(new Error("Simulated failure (the message contained #fail)."));
        else resolve({ ok: true, test: true });
      }, 700);
    });
  }

  var INQUIRY_TYPES = ["2028 early-state briefing", "Primary Suite (2028 primaries)", "Public affairs program", "PR initiative", "Corporate reputation", "Nonprofit or association initiative", "Not sure yet"];
  var STATES = ["Alabama","Alaska","Arizona","Arkansas","California","Colorado","Connecticut","Delaware","District of Columbia","Florida","Georgia","Hawaii","Idaho","Illinois","Indiana","Iowa","Kansas","Kentucky","Louisiana","Maine","Maryland","Massachusetts","Michigan","Minnesota","Mississippi","Missouri","Montana","Nebraska","Nevada","New Hampshire","New Jersey","New Mexico","New York","North Carolina","North Dakota","Ohio","Oklahoma","Oregon","Pennsylvania","Rhode Island","South Carolina","South Dakota","Tennessee","Texas","Utah","Vermont","Virginia","Washington","West Virginia","Wisconsin","Wyoming","Outside the U.S."];
  /* Field names follow the Salesforce Lead object (standard API names, plus
     proposed custom fields ending in __c), so a later Salesforce connection
     can map them one to one. Lengths match Salesforce's field limits.
     See salesforce-lead-mapping.md in the project folder. */
  var EMPTY = { firstName: "", lastName: "", company: "", title: "", email: "", state: "", inquiryType: "", message: "" };
  var MAX = { firstName: 40, lastName: 80, company: 255, title: 128, email: 80, message: 5000 };

  function attribution() {
    var a = {};
    try {
      var q = new URLSearchParams(window.location.search);
      ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach(function (k) { var v = q.get(k); if (v) a[k] = v.slice(0, 255); });
      if (document.referrer && document.referrer.indexOf(window.location.host) === -1) a.referrer = document.referrer.slice(0, 255);
    } catch (e) {}
    return a;
  }

  function initialValues() {
    var v = Object.assign({}, EMPTY);
    try {
      var q = window.location.search;
      if (/[?&]topic=briefing\b/.test(q)) v.inquiryType = INQUIRY_TYPES[0];
      else if (/[?&]topic=suite\b/.test(q)) v.inquiryType = INQUIRY_TYPES[1];
    } catch (e) {}
    return v;
  }

  function validate(v) {
    var e = {};
    if (!v.firstName.trim()) e.firstName = "Enter your first name.";
    if (!v.lastName.trim()) e.lastName = "Enter your last name.";
    if (!v.company.trim()) e.company = "Enter your organization.";
    if (!v.email.trim()) e.email = "Enter your work email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Enter an email address like name@agency.com.";
    return e;
  }

  function ContactForm() {
    var sv = useState(initialValues), values = sv[0], setValues = sv[1];
    var se = useState({}), errors = se[0], setErrors = se[1];
    var ss = useState("idle"), status = ss[0], setStatus = ss[1]; /* idle | sending | sent | failed */
    var sp = useState(null), last = sp[0], setLast = sp[1];
    var sf = useState(""), failure = sf[0], setFailure = sf[1];
    var openedAt = React.useRef(Date.now());
    var trap = React.useRef(null);

    function field(key) {
      return function (ev) {
        var next = Object.assign({}, values); next[key] = ev.target.value; setValues(next);
        if (errors[key]) { var ne = Object.assign({}, errors); delete ne[key]; setErrors(ne); }
      };
    }

    function onSubmit(ev) {
      ev.preventDefault();
      var e = validate(values);
      setErrors(e);
      if (Object.keys(e).length) {
        var order = [["firstName", "first"], ["lastName", "last"], ["company", "org"], ["email", "email"]];
        var hit = order.filter(function (o) { return e[o[0]]; })[0];
        var first = hit ? document.getElementById("c-" + hit[1]) : null;
        if (first) first.focus();
        return;
      }
      var elapsed = Date.now() - openedAt.current;
      var honeypot = trap.current ? trap.current.value : "";
      if (honeypot || elapsed < MIN_FILL_MS) {
        /* Probably a bot: act as if it worked, send nothing. */
        setLast(null); setStatus("sent");
        return;
      }
      var att = attribution();
      var payload = {
        FirstName: values.firstName.trim().slice(0, MAX.firstName),
        LastName: values.lastName.trim().slice(0, MAX.lastName),
        Company: values.company.trim().slice(0, MAX.company),
        Title: values.title.trim().slice(0, MAX.title) || null,
        Email: values.email.trim().slice(0, MAX.email),
        State: values.state || null,
        Inquiry_Type__c: values.inquiryType || null,
        Description: values.message.trim().slice(0, MAX.message) || null,
        LeadSource: "Website",
        Lead_Source_Detail__c: "gw | engage contact form",
        UTM_Source__c: att.utm_source || null,
        UTM_Medium__c: att.utm_medium || null,
        UTM_Campaign__c: att.utm_campaign || null,
        UTM_Content__c: att.utm_content || null,
        UTM_Term__c: att.utm_term || null,
        Referrer__c: att.referrer || null,
        Form_Submitted_At__c: new Date().toISOString(),
        fill_seconds: Math.round(elapsed / 1000),
        website: ""
      };
      setStatus("sending");
      submitLead(payload).then(function () {
        setLast(payload); setStatus("sent");
      }, function (err) {
        setFailure(err && err.message ? err.message : "Something went wrong."); setStatus("failed");
      });
    }

    function reset() { setValues(EMPTY); setErrors({}); setLast(null); setStatus("idle"); }

    if (status === "sent") {
      return h("div", { className: "form form-done", "aria-live": "polite" },
        h(G.Callout, { tone: "success", title: "Thanks, we've got it", className: "full" },
          "Someone from our planning team will follow up with questions, then a recommendation."),
        TEST_MODE && last ? h(G.Callout, { tone: "note", title: "Test mode: nothing was sent or saved", className: "full" },
          h("p", { className: "test-copy" }, "Once the form is connected, this is the record it will send:"),
          h("pre", { className: "payload" }, JSON.stringify(last, null, 2))) : null,
        h("div", { className: "form-actions" },
          h(G.Button, { variant: "secondary", iconLeft: "arrow-left", onClick: reset }, "Send another")));
    }

    return h("form", { className: "form", onSubmit: onSubmit, noValidate: true },
      TEST_MODE ? h(G.Callout, { tone: "note", title: "Test mode", className: "full" },
        "Submissions aren't sent or stored yet. Try it freely. To see the error message, include #fail in your message.") : null,
      h("div", { className: "hp", "aria-hidden": "true" },
        h("label", { htmlFor: "c-website" }, "Leave this empty"),
        h("input", { id: "c-website", name: "website", type: "text", tabIndex: -1, autoComplete: "off", ref: trap })),
      h(G.TextField, { id: "c-first", name: "firstName", label: "First name", required: true, autoComplete: "given-name", maxLength: MAX.firstName, value: values.firstName, onChange: field("firstName"), error: errors.firstName }),
      h(G.TextField, { id: "c-last", name: "lastName", label: "Last name", required: true, autoComplete: "family-name", maxLength: MAX.lastName, value: values.lastName, onChange: field("lastName"), error: errors.lastName }),
      h(G.TextField, { id: "c-org", name: "company", label: "Organization", required: true, autoComplete: "organization", maxLength: MAX.company, placeholder: "Agency, company or nonprofit", value: values.company, onChange: field("company"), error: errors.company }),
      h(G.TextField, { id: "c-title", name: "title", label: "Job title", autoComplete: "organization-title", maxLength: MAX.title, value: values.title, onChange: field("title") }),
      h(G.TextField, { id: "c-email", name: "email", type: "email", label: "Work email", required: true, autoComplete: "email", maxLength: MAX.email, placeholder: "name@organization.com", value: values.email, onChange: field("email"), error: errors.email }),
      h(G.Select, { id: "c-state", name: "state", label: "State", placeholder: "Choose one", options: STATES, value: values.state, onChange: field("state") }),
      h(G.Select, { id: "c-type", name: "inquiryType", label: "What are you working on?", placeholder: "Choose one", className: "full",
        options: INQUIRY_TYPES, value: values.inquiryType, onChange: field("inquiryType") }),
      h(G.TextField, { id: "c-msg", name: "message", label: "Objective and timing", multiline: true, rows: 5, className: "full", maxLength: MAX.message,
        hint: "A few lines is plenty. What's the issue, who do you need to reach, and by when?", value: values.message, onChange: field("message") }),
      status === "failed" ? h(G.Callout, { tone: "warning", title: "Your message didn't go through", className: "full" },
        failure + " Your entries are still here, so you can try again.") : null,
      h("p", { className: "form-note full" }, "We'll use what you send to reply to you, and to send the briefing if you ask for it. See our ", h("a", { href: "privacy.html" }, "privacy notice"), "."),
      h("div", { className: "form-actions" },
        h(G.Button, { type: "submit", icon: status === "sending" ? null : "arrow-right", disabled: status === "sending" },
          status === "sending" ? "Sending…" : "Send")));
  }

  /* ---- Platform partners ------------------------------------------------
     Logo tiles for the platforms our buyers are certified on. Until the
     official logo files are in assets/partners/, each tile shows the name.
     To add one, save the partner's approved logo (SVG or PNG) and set its
     `logo` path below. */
  var PARTNERS = [
    { name: "Google Ads", logo: null },
    { name: "Meta", logo: null },
    { name: "The Trade Desk", logo: null },
    { name: "IQM", logo: null },
    { name: "StackAdapt", logo: null }
  ];

  function PartnerStrip(p) {
    return h("div", { className: "partners" + (p && p.compact ? " partners-compact" : "") },
      h("p", { className: "partners-label" }, (p && p.label) || "Every buyer is certified on"),
      h("ul", { className: "partner-logos" }, PARTNERS.map(function (x) {
        return h("li", { key: x.name, className: "partner" },
          x.logo ? h("img", { src: x.logo, alt: x.name, loading: "lazy" }) : h("span", { className: "partner-name" }, x.name));
      })));
  }

  function render(el) { ReactDOM.createRoot(document.getElementById("root")).render(el); }

  window.Site = { h: h, G: G, Shell: Shell, Band: Band, PageIntro: PageIntro, ClosingCTA: ClosingCTA, Photo: Photo, PhotoFeature: PhotoFeature, SeatChart: SeatChart, ContactForm: ContactForm, PartnerStrip: PartnerStrip, FounderNote: FounderNote, ProofBand: ProofBand, BriefingPanel: BriefingPanel, render: render };
})();
