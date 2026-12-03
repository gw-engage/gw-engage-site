/* gw | engage site: shared shell, illustrations and contact form.
   Every page loads React 18, the design system's bundle.js, then this file,
   then a short inline script that renders its own content with Site.Shell. */
(function () {
  var G = window.GWEngage, h = React.createElement, useState = React.useState;
  var LOGO = "assets/gw-engage-logo.png";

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
          logoSrc: LOGO, homeHref: "index.html",
          links: NAV.map(function (l) { return { label: l.label, href: l.href, active: l.key === p.active }; }),
          cta: { label: "Start a conversation", href: "contact.html" }
        })),
      h("main", { id: "top" }, p.children),
      h(G.Footer, {
        logoSrc: LOGO,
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
    var cls = p.navy ? "band band-navy" : p.alt ? "band band-alt" : "band";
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
    return h(Band, { label: "Start a conversation", tight: p.tight },
      h(G.CTABanner, {
        title: p.title || "Have an issue that needs the right audience?",
        body: p.body || "Tell us what you're working on. We'll listen first, then come back with questions.",
        action: { label: "Start a conversation", href: p.href || "contact.html" }
      }));
  }

  /* ---- Founder note ------------------------------------------------------
     Signed by a named person once FOUNDER.name is filled in; until then it
     is signed by the team. Keep the title free of any parent-company tie. */
  var FOUNDER = { name: "Mark Langgin", title: "CEO" };

  var NOTE = [
    "Most people who read this page do what we used to do: take an issue someone cares about and work out how to get it heard. It's hard work, usually on a deadline, for a client who wants to know it worked.",
    "We started gw | engage to make the media part of that job easier. We listen before we plan, we buy and watch every campaign ourselves, and we tell you plainly what moved and what didn't.",
    "We work on issues, never candidates. If you're carrying one, we'd like to hear about it."
  ];

  function Signature() {
    return FOUNDER.name
      ? h("p", { className: "note-sig" }, h("strong", null, FOUNDER.name), FOUNDER.title ? h("span", null, FOUNDER.title) : null)
      : h("p", { className: "note-sig" }, h("strong", null, "The ", h("span", { className: "brand-name" }, "gw | engage"), " team"));
  }

  function FounderNote(p) {
    var paras = p && p.short ? [NOTE[1]] : NOTE;
    return h("figure", { className: "note" + (p && p.short ? " note-short" : "") },
      h("span", { className: "note-mark", "aria-hidden": "true" }),
      h("blockquote", null, paras.map(function (t, i) { return h("p", { key: i }, t); })),
      h("figcaption", null, h(Signature)),
      p && p.short ? h(G.TextLink, { href: "about.html" }, "Read the full note") : null);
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
      h("div", { className: "briefing-art", "aria-hidden": "true" }, h(Lattice, { variant: "influence", cols: 7, rows: 6 })),
      h("div", { className: "briefing-copy" },
        h("span", { className: "briefing-k" }, "Free, no strings"),
        h("h2", null, (p && p.title) || "The 2028 early-state briefing"),
        h("p", null, (p && p.body) || "A short, plain-language guide to reaching engaged audiences in the early primary states, and when to start planning. Ask for a copy and we'll send it over."),
        h("div", { className: "gwe-actions" },
          h(G.Button, { href: "contact.html?topic=briefing", variant: "secondary", icon: "arrow-right" }, "Request the briefing"),
          p && p.more ? h(G.TextLink, { href: p.more.href }, p.more.label) : null)));
  }

  /* ---- Diamond lattice illustrations ------------------------------------
     The diamond from the mark, repeated on a staggered grid. Each variant
     is a still picture of one idea. Colors come from the design tokens. */
  var PX = 28, PY = 17, DW = 22, DH = 13;
  var FILL = { navy: "var(--navy)", green: "var(--green)", teal: "var(--teal)", sage: "var(--sage)", lime: "var(--lime)", mist: "var(--mist)" };

  function hash(c, r, s) { return Math.abs(Math.sin(c * 12.9898 + r * 78.233 + (s || 0) * 3.7) * 43758.5453) % 1; }
  function mixed(c, r, s) { var k = hash(c, r, s + 9); return k < 0.45 ? "navy" : k < 0.7 ? "green" : k < 0.88 ? "teal" : "sage"; }

  /* Each variant returns null (outline) or a fill name for a cell */
  var VARIANTS = {
    /* Reach: a wide, nearly solid field */
    reach: function (x, y, c, r, W, H) {
      var dx = (x - W / 2) / (W / 2), dy = (y - H / 2) / (H / 2), d = Math.sqrt(dx * dx * 0.8 + dy * dy);
      return d < 0.95 && hash(c, r, 1) > 0.12 ? mixed(c, r, 1) : null;
    },
    /* Influence: a few points with rings spreading out from them */
    influence: function (x, y, c, r, W, H) {
      var pts = [[0.28, 0.32], [0.7, 0.6], [0.4, 0.8]], best = 9;
      pts.forEach(function (pt) { var dx = (x - pt[0] * W) / PX, dy = (y - pt[1] * H) / PY; best = Math.min(best, Math.sqrt(dx * dx + dy * dy)); });
      return best < 0.6 ? "navy" : best < 1.6 ? "green" : best < 2.6 ? "mist" : null;
    },
    /* Persuasion: fill builds along a diagonal, outline to solid */
    persuasion: function (x, y, c, r, W, H) {
      var t = (x / W) * 0.75 + (1 - y / H) * 0.25;
      var k = hash(c, r, 3);
      if (k > Math.pow(t, 1.6) * 1.1) return null;
      return t > 0.72 ? "navy" : t > 0.5 ? "green" : t > 0.32 ? "teal" : "mist";
    },
    /* Selection: a scattered segment picked out of a crowd */
    select: function (x, y, c, r) {
      var s = Math.sin(c * 0.42 + 1.1) + Math.sin(r * 0.55 + 2.3) + Math.sin((c - r) * 0.23 + 0.4);
      return s > 1.45 ? mixed(c, r, 4) : null;
    },
    /* Columns: steady, structured coverage across screens */
    columns: function (x, y, c, r) {
      var band = c % 4;
      if (band === 3) return null;
      return hash(c, r, 5) < 0.55 + 0.12 * band ? ["navy", "green", "teal"][band] : null;
    },
    /* Cluster: a compact group, settled and sure */
    cluster: function (x, y, c, r, W, H) {
      var dx = (x - W * 0.62) / PX, dy = (y - H * 0.5) / PY, d = Math.abs(dx) + Math.abs(dy) * 1.1;
      return d < 2.2 ? "navy" : d < 3.6 ? (hash(c, r, 6) < 0.6 ? "green" : "teal") : d < 4.6 && hash(c, r, 7) < 0.5 ? "sage" : null;
    }
  };

  function Lattice(p) {
    var cols = p.cols || 10, rows = p.rows || 11, pick = VARIANTS[p.variant] || VARIANTS.select;
    var W = (cols - 1) * PX + PX / 2 + DW + 2, H = (rows - 1) * PY + DH + 2;
    var shapes = [];
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var x = 1 + DW / 2 + c * PX + (r % 2 ? PX / 2 : 0), y = 1 + DH / 2 + r * PY;
      var f = pick(x, y, c, r, W, H);
      if (f && p.onDark && f === "navy") f = "mist";
      var s = f ? 1 : 0.92;
      var d = "M" + (x - DW / 2 * s) + " " + y + "L" + x + " " + (y - DH / 2 * s) + "L" + (x + DW / 2 * s) + " " + y + "L" + x + " " + (y + DH / 2 * s) + "Z";
      shapes.push(h("path", { key: r + "-" + c, d: d, style: f ? { fill: FILL[f] } : { fill: "none", stroke: p.onDark ? "rgba(255,255,255,.28)" : "var(--line)", strokeWidth: 1 } }));
    }
    return h("svg", { className: "lattice", viewBox: "0 0 " + W + " " + H, role: p.label ? "img" : undefined, "aria-label": p.label, "aria-hidden": p.label ? undefined : "true" }, shapes);
  }

  /* ---- Hero visual: finding the audience (animated canvas) --------------
     A lattice of diamonds stands for a crowd. Every few seconds a sweep
     passes left to right and picks out a new segment in brand colors.
     With reduced motion it shows one still frame. */
  function AudienceField(p) {
    var ref = React.useRef(null);
    React.useEffect(function () {
      var canvas = ref.current, ctx = canvas.getContext("2d");
      var css = getComputedStyle(document.documentElement);
      function tok(n) { return css.getPropertyValue("--" + n).trim(); }
      var palette = [tok("navy"), tok("green"), tok("teal"), tok("navy"), tok("sage"), tok("green"), tok("navy")];
      var outline = tok("line");
      var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      var CYCLE = 5600, SWEEP = 1500;
      var W = 0, H = 0, cells = [], seeds = [], sweepStart = 0, raf = 0, visible = true, alive = true;

      function newSeeds() { seeds = [0, 1, 2, 3].map(function () { return Math.random() * Math.PI * 2; }); }
      function score(c) { return Math.sin(c.col * 0.42 + seeds[0]) + Math.sin(c.row * 0.55 + seeds[1]) + Math.sin((c.col - c.row) * 0.23 + seeds[2]); }
      function shade(c) {
        var k = Math.abs(Math.sin(c.col * 7.13 + c.row * 3.71 + seeds[3]) * 9301.7) % 1;
        return k < 0.45 ? 0 : k < 0.7 ? 1 : k < 0.88 ? 2 : 4;
      }
      function retarget(immediate) {
        cells.forEach(function (c) {
          c.next = score(c) > 1.5 ? 1 : 0;
          c.nextColor = shade(c);
          c.delay = (c.x / W) * SWEEP + c.jitter * 320;
          if (immediate) { c.target = c.v = c.next; c.color = c.nextColor; }
        });
      }
      function layout() {
        var r = canvas.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
        W = r.width; H = r.height;
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        var cols = Math.max(1, Math.floor((W - DW - PX / 2) / PX) + 1), rows = Math.max(1, Math.floor((H - DH) / PY) + 1);
        var ox = (W - ((cols - 1) * PX + PX / 2)) / 2, oy = (H - (rows - 1) * PY) / 2;
        cells = [];
        for (var row = 0; row < rows; row++) for (var col = 0; col < cols; col++) {
          cells.push({ col: col, row: row, x: ox + col * PX + (row % 2 ? PX / 2 : 0), y: oy + row * PY,
            jitter: (Math.sin(col * 12.9898 + row * 78.233) * 43758.5453) % 1 * 0.5 + 0.5, v: 0, target: 0, color: 0 });
        }
        retarget(true);
      }
      function diamond(x, y, s) {
        ctx.beginPath();
        ctx.moveTo(x - DW / 2 * s, y); ctx.lineTo(x, y - DH / 2 * s);
        ctx.lineTo(x + DW / 2 * s, y); ctx.lineTo(x, y + DH / 2 * s); ctx.closePath();
      }
      function draw() {
        ctx.clearRect(0, 0, W, H);
        ctx.lineWidth = 1; ctx.strokeStyle = outline;
        cells.forEach(function (c) {
          if (c.v < 0.98) { ctx.globalAlpha = 1 - c.v; diamond(c.x, c.y, 0.92); ctx.stroke(); }
          if (c.v > 0.02) { ctx.globalAlpha = c.v; ctx.fillStyle = palette[c.color]; diamond(c.x, c.y, 0.55 + 0.45 * c.v); ctx.fill(); }
        });
        ctx.globalAlpha = 1;
      }
      function frame(now) {
        if (!alive) return;
        if (!sweepStart) sweepStart = now;
        if (now - sweepStart > CYCLE) { newSeeds(); retarget(false); sweepStart = now; }
        var t = now - sweepStart;
        cells.forEach(function (c) {
          if (t > c.delay && c.target !== c.next) { c.target = c.next; if (c.next) c.color = c.nextColor; }
          c.v += (c.target - c.v) * 0.085;
        });
        draw();
        raf = visible ? requestAnimationFrame(frame) : 0;
      }

      newSeeds(); layout(); draw();
      var ro = new ResizeObserver(function () { layout(); draw(); });
      ro.observe(canvas);
      var io = null;
      if (!reduce) {
        io = new IntersectionObserver(function (entries) {
          visible = entries[0].isIntersecting;
          if (visible && !raf) raf = requestAnimationFrame(frame);
        });
        io.observe(canvas);
      }
      return function () { alive = false; cancelAnimationFrame(raf); ro.disconnect(); if (io) io.disconnect(); };
    }, []);
    return h("figure", { className: "audience" },
      h("canvas", { ref: ref, role: "img", "aria-label": "A field of outlined diamonds. A sweep passes across it and picks out a group of them in brand colors, standing for the right audience found in a crowd." }),
      p && p.caption ? h("figcaption", null, p.caption) : null);
  }

  /* ---- Lead submission -------------------------------------------------
     TEST_MODE: nothing is sent or stored anywhere. submitLead() waits a
     moment and reports success so people can try the full flow.
     To connect the CRM later: set TEST_MODE to false and replace the body
     of sendToCrm() with the CRM's API call or form endpoint. The payload
     shape below is what the CRM will receive. */
  var TEST_MODE = true;

  function sendToCrm(payload) {
    return Promise.reject(new Error("CRM endpoint not configured yet."));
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

  var INQUIRY_TYPES = ["2028 early-state briefing", "Primary Suite (2028 primaries)", "Public affairs campaign", "PR initiative", "Corporate reputation", "Nonprofit or association campaign", "Not sure yet"];
  var EMPTY = { name: "", organization: "", email: "", inquiryType: "", message: "" };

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
    if (!v.name.trim()) e.name = "Enter your name.";
    if (!v.organization.trim()) e.organization = "Enter your organization.";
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
        var first = document.getElementById("c-" + (e.name ? "name" : e.organization ? "org" : "email"));
        if (first) first.focus();
        return;
      }
      var payload = {
        name: values.name.trim(),
        organization: values.organization.trim(),
        email: values.email.trim(),
        inquiryType: values.inquiryType || null,
        message: values.message.trim(),
        source: "gw-engage-website",
        page: "contact",
        submittedAt: new Date().toISOString()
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
        TEST_MODE ? h(G.Callout, { tone: "note", title: "Test mode: nothing was sent or saved", className: "full" },
          h("p", { className: "test-copy" }, "Once the CRM is connected, this is the record it will receive:"),
          h("pre", { className: "payload" }, JSON.stringify(last, null, 2))) : null,
        h("div", { className: "form-actions" },
          h(G.Button, { variant: "secondary", iconLeft: "arrow-left", onClick: reset }, "Send another")));
    }

    return h("form", { className: "form", onSubmit: onSubmit, noValidate: true },
      TEST_MODE ? h(G.Callout, { tone: "note", title: "Test mode", className: "full" },
        "Submissions aren't sent or stored yet. Try it freely. To see the error message, include #fail in your message.") : null,
      h(G.TextField, { id: "c-name", name: "name", label: "Name", required: true, placeholder: "Your name", value: values.name, onChange: field("name"), error: errors.name }),
      h(G.TextField, { id: "c-org", name: "organization", label: "Organization", required: true, placeholder: "Agency, company or nonprofit", value: values.organization, onChange: field("organization"), error: errors.organization }),
      h(G.TextField, { id: "c-email", name: "email", type: "email", label: "Work email", required: true, placeholder: "name@organization.com", className: "full", value: values.email, onChange: field("email"), error: errors.email }),
      h(G.Select, { id: "c-type", name: "inquiryType", label: "What are you working on?", placeholder: "Choose one", className: "full",
        options: INQUIRY_TYPES, value: values.inquiryType, onChange: field("inquiryType") }),
      h(G.TextField, { id: "c-msg", name: "message", label: "Objective and timing", multiline: true, rows: 5, className: "full",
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

  window.Site = { h: h, G: G, Shell: Shell, Band: Band, PageIntro: PageIntro, ClosingCTA: ClosingCTA, Lattice: Lattice, AudienceField: AudienceField, ContactForm: ContactForm, PartnerStrip: PartnerStrip, FounderNote: FounderNote, ProofBand: ProofBand, BriefingPanel: BriefingPanel, render: render };
})();
