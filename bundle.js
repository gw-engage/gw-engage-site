/* @ds-bundle: {"format": 4, "namespace": "GWEngage", "components": [{"name": "NavBar"}, {"name": "Hero"}, {"name": "SectionHeader"}, {"name": "Button"}, {"name": "TextLink"}, {"name": "Tag"}, {"name": "Eyebrow"}, {"name": "Card"}, {"name": "StatBlock"}, {"name": "CaseStudyCard"}, {"name": "Steps"}, {"name": "Quote"}, {"name": "Callout"}, {"name": "Accordion"}, {"name": "CTABanner"}, {"name": "TextField"}, {"name": "Select"}, {"name": "Checkbox"}, {"name": "DiamondDivider"}, {"name": "Icon"}, {"name": "Footer"}]} */
(function(){
var React=window.React,h=React.createElement,useState=React.useState,useId=React.useId||function(){return 'gwe-'+Math.random().toString(36).slice(2,8)};
function cx(){return Array.prototype.filter.call(arguments,Boolean).join(' ')}
var ICONS={"arrow-right": [["path", {"d": "M4 12h15M13 6l6 6-6 6"}]], "arrow-left": [["path", {"d": "M20 12H5M11 6l-6 6 6 6"}]], "arrow-up-right": [["path", {"d": "M7 17L17 7M8 7h9v9"}]], "chevron-down": [["path", {"d": "M6 9l6 6 6-6"}]], "chevron-right": [["path", {"d": "M9 6l6 6-6 6"}]], "menu": [["path", {"d": "M4 7h16M4 12h16M4 17h16"}]], "close": [["path", {"d": "M6 6l12 12M18 6L6 18"}]], "search": [["circle", {"cx": 11, "cy": 11, "r": 6}], ["path", {"d": "M15.5 15.5L20 20"}]], "mail": [["rect", {"x": 3, "y": 6, "width": 18, "height": 12}], ["path", {"d": "M3 7l9 6 9-6"}]], "phone": [["rect", {"x": 7, "y": 3, "width": 10, "height": 18}], ["path", {"d": "M11 17.5h2"}]], "download": [["path", {"d": "M12 4v11M7 10l5 5 5-5M5 20h14"}]], "check": [["path", {"d": "M5 12.5l4.5 4.5L19 7.5"}]], "plus": [["path", {"d": "M12 5v14M5 12h14"}]], "minus": [["path", {"d": "M5 12h14"}]], "info": [["circle", {"cx": 12, "cy": 12, "r": 8.5}], ["path", {"d": "M12 11v6M12 7.5v.5"}]], "alert": [["path", {"d": "M12 4l9 16H3z"}], ["path", {"d": "M12 10v4.5M12 17v.5"}]], "calendar": [["rect", {"x": 4, "y": 5.5, "width": 16, "height": 14.5}], ["path", {"d": "M4 10h16M8.5 3v4M15.5 3v4"}]], "clock": [["circle", {"cx": 12, "cy": 12, "r": 8.5}], ["path", {"d": "M12 7.5V12l3 2"}]], "map-pin": [["path", {"d": "M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"}], ["circle", {"cx": 12, "cy": 10, "r": 2.25}]], "document": [["path", {"d": "M6 3h8l4 4v14H6z"}], ["path", {"d": "M14 3v4h4M9 12h6M9 16h6"}]], "chart-bar": [["path", {"d": "M4 20h16"}], ["rect", {"x": 6, "y": 12, "width": 3, "height": 6}], ["rect", {"x": 10.5, "y": 7, "width": 3, "height": 11}], ["rect", {"x": 15, "y": 10, "width": 3, "height": 8}]], "chart-line": [["path", {"d": "M4 20h16M4 4v16"}], ["path", {"d": "M7 15l4-4 3 3 5-6"}]], "target": [["circle", {"cx": 12, "cy": 12, "r": 8.5}], ["circle", {"cx": 12, "cy": 12, "r": 4.5}], ["circle", {"cx": 12, "cy": 12, "r": 0.75}]], "users": [["circle", {"cx": 9, "cy": 9, "r": 3}], ["path", {"d": "M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5"}], ["path", {"d": "M15 6.2a3 3 0 0 1 0 5.6M17 14.8c1.8.6 3 2 3.5 4.2"}]], "building": [["rect", {"x": 5, "y": 3.5, "width": 14, "height": 17}], ["path", {"d": "M9 8h2M13 8h2M9 12h2M13 12h2M10.5 20.5v-4h3v4"}]], "tv": [["rect", {"x": 3, "y": 5, "width": 18, "height": 12}], ["path", {"d": "M8 20h8"}]], "audio": [["path", {"d": "M4 9.5h3.5L12 6v12l-4.5-3.5H4z"}], ["path", {"d": "M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"}]], "billboard": [["rect", {"x": 3, "y": 4, "width": 18, "height": 10}], ["path", {"d": "M8 14v7M16 14v7M6 21h12"}]], "smartphone": [["rect", {"x": 7, "y": 3, "width": 10, "height": 18}], ["path", {"d": "M7 6.5h10M7 17.5h10"}]], "article": [["rect", {"x": 4, "y": 4, "width": 16, "height": 16}], ["path", {"d": "M7.5 8h9M7.5 12h4M7.5 16h4"}], ["rect", {"x": 13.5, "y": 11.5, "width": 3, "height": 4.5}]], "globe": [["circle", {"cx": 12, "cy": 12, "r": 8.5}], ["path", {"d": "M3.5 12h17M12 3.5c2.4 2.4 3.5 5.2 3.5 8.5s-1.1 6.1-3.5 8.5c-2.4-2.4-3.5-5.2-3.5-8.5S9.6 5.9 12 3.5z"}]], "shield-check": [["path", {"d": "M12 3l7.5 3v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z"}], ["path", {"d": "M8.5 12l2.5 2.5 4.5-4.5"}]], "layers": [["path", {"d": "M12 4l9 5-9 5-9-5z"}], ["path", {"d": "M3 14l9 5 9-5"}]], "quote": [["path", {"d": "M5 11h4v6H5zM5 11c0-3 1.5-4.5 4-5M14 11h4v6h-4zM14 11c0-3 1.5-4.5 4-5"}]], "message": [["path", {"d": "M4 5h16v11H9l-5 4z"}], ["path", {"d": "M8 9.5h8M8 12.5h5"}]], "diamond": [["path", {"d": "M2.5 12L12 6l9.5 6-9.5 6z"}]]};

function Icon(p){
  var d=ICONS[p.name]||ICONS.diamond,size=p.size||24;
  return h('svg',{className:cx('gwe-icon',p.className),width:size,height:size,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor',strokeWidth:p.strokeWidth||1.75,strokeLinecap:'square',strokeLinejoin:'miter',role:p.title?'img':undefined,'aria-hidden':p.title?undefined:'true',focusable:'false'},
    p.title?h('title',null,p.title):null,
    d.map(function(el,i){return h(el[0],Object.assign({key:i},el[1]))}));
}

function Button(p){
  var variant=p.variant||'primary',size=p.size||'md';
  var cls=cx('gwe-btn','gwe-btn-'+variant,'gwe-btn-'+size,p.block&&'gwe-btn-block',p.className);
  var kids=[p.iconLeft?h(Icon,{key:'l',name:p.iconLeft,size:18}):null,h('span',{key:'t'},p.children),p.icon?h(Icon,{key:'r',name:p.icon,size:18}):null];
  var rest={};for(var k in p){if(['variant','size','block','icon','iconLeft','className','children','href'].indexOf(k)<0)rest[k]=p[k]}
  if(p.href)return h('a',Object.assign(rest,{className:cls,href:p.href}),kids);
  return h('button',Object.assign({type:'button'},rest,{className:cls}),kids);
}

function TextLink(p){
  return h('a',{className:cx('gwe-link',p.inverse&&'gwe-link-inverse',p.className),href:p.href||'#',target:p.external?'_blank':undefined,rel:p.external?'noopener':undefined},
    h('span',null,p.children),
    p.arrow===false?null:h(Icon,{name:p.external?'arrow-up-right':'arrow-right',size:16}));
}

function Tag(p){return h('span',{className:cx('gwe-tag','gwe-tag-'+(p.tone||'neutral'),p.className)},p.children)}

function Eyebrow(p){
  return h('div',{className:cx('gwe-eyebrow',p.inverse&&'gwe-eyebrow-inverse',p.className)},
    h('span',{className:'gwe-eyebrow-mark','aria-hidden':'true'}),h('span',null,p.children));
}

function DiamondDivider(p){
  var n=p.count===1?1:3,tones=['sage','green','teal'];
  return h('div',{className:cx('gwe-divider','gwe-divider-'+(p.align||'center'),p.className),role:'separator'},
    h('span',{className:'gwe-divider-rule'}),
    h('span',{className:'gwe-divider-marks','aria-hidden':'true'},
      Array.from({length:n}).map(function(_,i){return h('span',{key:i,className:'gwe-diamond gwe-diamond-'+(n===1?'navy':tones[i])})})),
    h('span',{className:'gwe-divider-rule'}));
}

function Card(p){
  var Tagname=p.href?'a':'div';
  return h(Tagname,{className:cx('gwe-card',p.href&&'gwe-card-link',p.tone&&('gwe-card-'+p.tone),p.className),href:p.href},
    p.icon?h('span',{className:'gwe-card-icon'},h(Icon,{name:p.icon,size:28})):null,
    p.eyebrow?h('div',{className:'gwe-card-eyebrow'},p.eyebrow):null,
    p.title?h('h3',{className:'gwe-card-title'},p.title):null,
    p.children?h('div',{className:'gwe-card-body'},p.children):null,
    p.footer||p.href?h('div',{className:'gwe-card-footer'},p.footer||h('span',{className:'gwe-link'},h('span',null,p.linkLabel||'Learn more'),h(Icon,{name:'arrow-right',size:16}))):null);
}

function StatBlock(p){
  return h('div',{className:cx('gwe-stat',p.inverse&&'gwe-stat-inverse',p.className)},
    h('div',{className:'gwe-stat-value'},p.value),
    h('div',{className:'gwe-stat-label'},p.label),
    p.detail?h('div',{className:'gwe-stat-detail'},p.detail):null);
}

function CaseStudyCard(p){
  var rows=[['Objective',p.objective],['Audience',p.audience],['Approach',p.approach]].filter(function(r){return r[1]});
  return h('article',{className:cx('gwe-case',p.className)},
    h('div',{className:'gwe-case-main'},
      h('div',{className:'gwe-case-meta'},p.sector?h(Tag,{tone:'teal'},p.sector):null,p.client?h('span',{className:'gwe-case-client'},p.client):null),
      h('h3',{className:'gwe-case-title'},p.title),
      h('dl',{className:'gwe-case-rows'},rows.map(function(r){return h('div',{key:r[0],className:'gwe-case-row'},h('dt',null,r[0]),h('dd',null,r[1]))})),
      p.href?h(TextLink,{href:p.href},p.linkLabel||'Read the case study'):null),
    p.metric?h('div',{className:'gwe-case-result'},
      h(StatBlock,{inverse:true,value:p.metric.value,label:p.metric.label,detail:p.result})):null);
}

function Quote(p){
  return h('figure',{className:cx('gwe-quote',p.className)},
    h('span',{className:'gwe-quote-mark','aria-hidden':'true'},h(Icon,{name:'quote',size:32})),
    h('blockquote',null,p.children||p.quote),
    p.name?h('figcaption',null,h('span',{className:'gwe-quote-name'},p.name),p.role?h('span',{className:'gwe-quote-role'},p.role):null):null);
}

function Callout(p){
  var tone=p.tone||'note',icon=p.icon||(tone==='warning'?'alert':tone==='success'?'check':'info');
  return h('div',{className:cx('gwe-callout','gwe-callout-'+tone,p.className),role:tone==='warning'?'alert':'note'},
    h(Icon,{name:icon,size:20,className:'gwe-callout-icon'}),
    h('div',null,p.title?h('div',{className:'gwe-callout-title'},p.title):null,h('div',{className:'gwe-callout-body'},p.children)));
}

function Field(p,control,id){
  return h('div',{className:cx('gwe-field',p.error&&'gwe-field-error',p.className)},
    p.label?h('label',{className:'gwe-label',htmlFor:id},p.label,p.required?h('span',{className:'gwe-req','aria-hidden':'true'},' *'):null):null,
    control,
    p.error?h('div',{className:'gwe-hint gwe-hint-error',id:id+'-msg'},p.error):p.hint?h('div',{className:'gwe-hint',id:id+'-msg'},p.hint):null);
}
function TextField(p){
  var auto=useId(),id=p.id||auto;
  var common={id:id,name:p.name,placeholder:p.placeholder,required:p.required,disabled:p.disabled,defaultValue:p.defaultValue,value:p.value,onChange:p.onChange,'aria-invalid':p.error?'true':undefined,'aria-describedby':(p.error||p.hint)?id+'-msg':undefined,className:'gwe-input'};
  var control=p.multiline?h('textarea',Object.assign(common,{rows:p.rows||4})):h('input',Object.assign(common,{type:p.type||'text'}));
  return Field(p,control,id);
}
function Select(p){
  var auto=useId(),id=p.id||auto;
  var control=h('div',{className:'gwe-select-wrap'},
    h('select',{id:id,name:p.name,className:'gwe-input gwe-select',defaultValue:p.defaultValue===undefined&&p.value===undefined?'':p.defaultValue,value:p.value,onChange:p.onChange,disabled:p.disabled,required:p.required,'aria-invalid':p.error?'true':undefined,'aria-describedby':(p.error||p.hint)?id+'-msg':undefined},
      p.placeholder?h('option',{value:'',disabled:true},p.placeholder):null,
      (p.options||[]).map(function(o){var v=typeof o==='string'?o:o.value,l=typeof o==='string'?o:o.label;return h('option',{key:v,value:v},l)})),
    h(Icon,{name:'chevron-down',size:18,className:'gwe-select-icon'}));
  return Field(p,control,id);
}
function Checkbox(p){
  var auto=useId(),id=p.id||auto;
  return h('div',{className:cx('gwe-check',p.className)},
    h('input',{type:'checkbox',id:id,name:p.name,defaultChecked:p.defaultChecked,checked:p.checked,onChange:p.onChange,disabled:p.disabled,className:'gwe-check-input'}),
    h('label',{htmlFor:id,className:'gwe-check-label'},h('span',{className:'gwe-check-box','aria-hidden':'true'},h(Icon,{name:'check',size:14,strokeWidth:2.5})),h('span',null,p.label,p.hint?h('span',{className:'gwe-check-hint'},p.hint):null)));
}

function Brand(p){
  return h('a',{className:'gwe-brand',href:p.href||'/'},
    p.logoSrc?h('img',{src:p.logoSrc,alt:'gw | engage',className:'gwe-brand-img',style:p.logoHeight?{height:p.logoHeight}:null}):h('span',{className:'gwe-brand-text'},'gw | engage'));
}
function NavBar(p){
  var s=useState(false),open=s[0],setOpen=s[1];
  return h('header',{className:cx('gwe-nav',open&&'gwe-nav-open',p.className)},
    h('div',{className:'gwe-nav-inner'},
      h(Brand,{logoSrc:p.logoSrc,href:p.homeHref}),
      h('nav',{className:'gwe-nav-links','aria-label':'Primary'},
        (p.links||[]).map(function(l){return h('a',{key:l.label,href:l.href||'#',className:cx('gwe-nav-link',l.active&&'is-active'),'aria-current':l.active?'page':undefined},l.label)})),
      p.cta?h(Button,{href:p.cta.href,size:'sm',className:'gwe-nav-cta'},p.cta.label):null,
      h('button',{type:'button',className:'gwe-nav-toggle','aria-expanded':open?'true':'false','aria-label':open?'Close menu':'Open menu',onClick:function(){setOpen(!open)}},h(Icon,{name:open?'close':'menu'}))),
    open?h('nav',{className:'gwe-nav-mobile','aria-label':'Mobile'},(p.links||[]).map(function(l){return h('a',{key:l.label,href:l.href||'#',className:'gwe-nav-mobile-link'},l.label)}),p.cta?h(Button,{href:p.cta.href,block:true},p.cta.label):null):null);
}

function Footer(p){
  return h('footer',{className:cx('gwe-footer',p.className)},
    h('div',{className:'gwe-footer-inner'},
      h('div',{className:'gwe-footer-brand'},h(Brand,{logoSrc:p.logoSrc}),p.blurb?h('p',null,p.blurb):null),
      (p.columns||[]).map(function(c){return h('div',{key:c.title,className:'gwe-footer-col'},h('div',{className:'gwe-footer-title'},c.title),h('ul',null,c.links.map(function(l){return h('li',{key:l.label},h('a',{href:l.href||'#'},l.label))})))})),
    h('div',{className:'gwe-footer-legal'},h('span',null,p.legal||'© gw | engage'),p.legalLinks?h('span',{className:'gwe-footer-legal-links'},p.legalLinks.map(function(l){return h('a',{key:l.label,href:l.href||'#'},l.label)})):null));
}

function Hero(p){
  return h('section',{className:cx('gwe-hero',p.className)},
    h('div',{className:'gwe-hero-copy'},
      p.eyebrow?h(Eyebrow,null,p.eyebrow):null,
      h('h1',{className:'gwe-hero-title'},p.lead?h('span',{className:'gwe-hero-lead'},p.lead+' '):null,h('span',{className:'gwe-hero-strong'},p.title)),
      p.body?h('p',{className:'gwe-hero-body'},p.body):null,
      (p.primary||p.secondary)?h('div',{className:'gwe-actions'},
        p.primary?h(Button,{href:p.primary.href,size:'lg',icon:'arrow-right'},p.primary.label):null,
        p.secondary?h(Button,{href:p.secondary.href,size:'lg',variant:'secondary'},p.secondary.label):null):null),
    p.aside?h('div',{className:'gwe-hero-aside'},p.aside):null);
}

function SectionHeader(p){
  return h('div',{className:cx('gwe-sh','gwe-sh-'+(p.align||'left'),p.className)},
    p.eyebrow?h(Eyebrow,null,p.eyebrow):null,
    h('h2',{className:'gwe-sh-title'},p.title),
    p.body?h('p',{className:'gwe-sh-body'},p.body):null);
}

function Steps(p){
  return h('ol',{className:cx('gwe-steps',p.className)},(p.items||[]).map(function(it,i){
    return h('li',{key:i,className:'gwe-step'},
      h('div',{className:'gwe-step-num'},h('span',null,String(i+1).padStart(2,'0'))),
      h('div',{className:'gwe-step-title'},it.title),
      it.body?h('div',{className:'gwe-step-body'},it.body):null);
  }));
}

function Accordion(p){
  var s=useState(p.defaultOpen==null?-1:p.defaultOpen),open=s[0],setOpen=s[1];
  return h('div',{className:cx('gwe-acc',p.className)},(p.items||[]).map(function(it,i){
    var on=open===i;
    return h('div',{key:i,className:cx('gwe-acc-item',on&&'is-open')},
      h('button',{type:'button',className:'gwe-acc-q','aria-expanded':on?'true':'false',onClick:function(){setOpen(on?-1:i)}},h('span',null,it.q),h(Icon,{name:on?'minus':'plus',size:20})),
      on?h('div',{className:'gwe-acc-a'},it.a):null);
  }));
}

function CTABanner(p){
  return h('section',{className:cx('gwe-cta',p.className)},
    h('div',{className:'gwe-cta-copy'},h('h2',{className:'gwe-cta-title'},p.title),p.body?h('p',{className:'gwe-cta-body'},p.body):null),
    h('div',{className:'gwe-actions'},
      p.action?h(Button,{variant:'inverse',size:'lg',href:p.action.href,icon:'arrow-right'},p.action.label):null,
      p.secondary?h(TextLink,{inverse:true,href:p.secondary.href},p.secondary.label):null));
}

var api={Icon:Icon,Button:Button,TextLink:TextLink,Tag:Tag,Eyebrow:Eyebrow,DiamondDivider:DiamondDivider,Card:Card,StatBlock:StatBlock,CaseStudyCard:CaseStudyCard,Quote:Quote,Callout:Callout,TextField:TextField,Select:Select,Checkbox:Checkbox,NavBar:NavBar,Footer:Footer,Hero:Hero,SectionHeader:SectionHeader,Steps:Steps,Accordion:Accordion,CTABanner:CTABanner,iconNames:Object.keys(ICONS)};
window.GWEngage=Object.assign(window.GWEngage||{},api);
})();
