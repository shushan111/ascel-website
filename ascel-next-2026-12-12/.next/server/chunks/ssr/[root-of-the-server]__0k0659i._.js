module.exports=[254799,(a,b,c)=>{b.exports=a.x("crypto",()=>require("crypto"))},587127,a=>{"use strict";var b={0:8203,1:8204,2:8205,3:8290,4:8291,5:8288,6:65279,7:8289,8:119155,9:119156,a:119157,b:119158,c:119159,d:119160,e:119161,f:119162},c={0:8203,1:8204,2:8205,3:65279},d={0:String.fromCodePoint(c[0]),1:String.fromCodePoint(c[1]),2:String.fromCodePoint(c[2]),3:String.fromCodePoint(c[3])},e=[,,,,].fill(String.fromCodePoint(c[0])).join("");Object.fromEntries(Object.entries(d).map(a=>[a[1],+a[0]])),Object.fromEntries(Object.entries(b).map(a=>a.reverse()));var f=`${Object.values(b).map(a=>`\\u{${a.toString(16)}}`).join("")}`,g=RegExp(`[${f}]{4,}`,"gu");a.s(["isRecord",0,function(a){return"object"==typeof a&&null!==a&&!Array.isArray(a)},"stegaClean",0,function(a){var b,c;return a&&JSON.parse({cleaned:(b=JSON.stringify(a)).replace(g,""),encoded:(null==(c=b.match(g))?void 0:c[0])||""}.cleaned)},"y",0,function(a,b,c="auto"){return!0===c||"auto"===c&&(!(!Number.isNaN(Number(a))||/[a-z]/i.test(a)&&!/\d+(?:[-:\/]\d+){2}(?:T\d+(?:[-:\/]\d+){1,2}(\.\d+)?Z?)?/.test(a))&&Date.parse(a)||function(a){try{new URL(a,a.startsWith("/")?"https://acme.com":void 0)}catch{return!1}return!0}(a))?a:`${a}${function(a){let b=JSON.stringify(a),c=new TextEncoder().encode(b),f="";for(let a=0;a<c.length;a++){let b=c[a];f+=d[b>>6&3]+d[b>>4&3]+d[b>>2&3]+d[3&b]}return e+f}(b)}`}])},897332,a=>{"use strict";var b=a.i(699795);a.s(["setRequestLocale",()=>b.setCachedRequestLocale])},332776,a=>{"use strict";var b=a.i(800717),c=a.i(767228),d=a.i(303109),e=(0,b.cache)(function(a,b){return(0,d.createTranslator)({...a,namespace:b})}),f=(0,b.cache)(async function(a){let b,d;return"string"==typeof a?b=a:a&&(d=a.locale,b=a.namespace),e(await (0,c.default)(d),b)});a.s(["getTranslations",0,f],332776)},25265,139138,a=>{"use strict";var b=a.i(907997),c=a.i(875285);function d(...a){return a.filter(Boolean).join(" ")}a.s(["cn",0,d,"formatNewsDate",0,function(a,b){let c=new Date(`${a}T00:00:00`);return Number.isNaN(c.getTime())?a:new Intl.DateTimeFormat("hy"===b?"hy-AM":"ru"===b?"ru-RU":"en-GB",{day:"numeric",month:"long",year:"numeric"}).format(c)},"getExternalUrl",0,function(a){return c.externalLinks[a]||void 0},"loc",0,function(a,b){for(let c of"hy"===b?["hy","ru","en"]:"ru"===b?["ru","en","hy"]:["en","ru","hy"]){let b=a?.[c];if(b)return b}return""},"telHref",0,function(a){return`tel:${a.replace(/[^\d+]/g,"")}`}],139138);let e={default:"max-w-[72rem]",wide:"max-w-[88rem]",text:"max-w-(--measure)"};a.s(["Container",0,function({children:a,className:c,width:f="default",as:g="div"}){return(0,b.jsx)(g,{className:d("mx-auto w-full px-5 sm:px-6 md:px-8",e[f],c),children:a})}],25265)},39677,a=>{"use strict";var b=a.i(139138),c=a.i(159146),d=a.i(671999);let e=new Set(["gyumriOrthopedicSchool","damageControlCourses","eternalNation"]),f=new Set(["visitWebsite","exploreCourses","learnMore"]);function g(a){return{en:a?.en??"",hy:a?.hy??"",ru:a?.ru??""}}function h(a){return(a??[]).map(g)}function i(a){return{title:g(a?.title),body:h(a?.body)}}function j(a){return(a??[]).map(a=>({title:g(a.title),description:g(a.description)}))}function k(a){var b,c;let k=a.slug??a._id,l=g(a.title),m=(b=a.image,b?.asset?._id?(0,d.urlFor)(b).width(1600).height(1200).fit("crop").url():""),n=a.shortTitle?.en?g(a.shortTitle):l,o=a.relationshipNote?.en?g(a.relationshipNote):void 0,p=function(a){if(a?.tagline?.en)return{tagline:g(a.tagline),seoDescription:g(a.seoDescription),facts:(a.facts??[]).map(a=>({label:g(a.label),value:g(a.value)})),about:i(a.about),mission:{...i(a.mission),points:h(a.mission?.points)},education:{...i(a.education),formats:j(a.education?.formats)},audience:{...i(a.audience),groups:j(a.audience?.groups)},focusAreas:{...i(a.focusAreas),areas:j(a.focusAreas?.areas)},highlights:{...i(a.highlights),milestones:(a.highlights?.milestones??[]).map(a=>({date:g(a.date),title:g(a.title),description:g(a.description)}))},cta:a.cta?.url?{eyebrow:g(a.cta.eyebrow),title:g(a.cta.title),body:g(a.cta.body),label:g(a.cta.label),url:a.cta.url}:void 0,sourceNote:g(a.sourceNote)}}(a.profile),q=!!a.hasOnSiteProfile||!!p;return{id:a._id,slug:k,title:l,shortTitle:n,description:g(a.description),category:g(a.category),image:m,ctaLabel:(c=a.ctaLabel)&&f.has(c)?c:"learnMore",externalUrlKey:function(a){if(a&&e.has(a))return a}(a.externalUrlKey),hasOnSiteProfile:q,overview:g(a.overview),objectives:h(a.objectives),activities:h(a.activities),impact:h(a.impact),relationshipNote:o,detail:p}}var l=a.i(158833);let m=`{
  en,
  hy,
  ru
}`,n=`{
  asset->{
    _id,
    url
  },
  hotspot,
  crop
}`,o=`{
  title ${m},
  body[] ${m}
}`,p=`{
  title ${m},
  description ${m}
}`,q=(0,l.defineQuery)(`*[
  _type == "program" &&
  !(_id in path("drafts.**"))
] | order(_createdAt asc) {
  _id,
  "slug": slug.current,
  title ${m},
  shortTitle ${m},
  category ${m},
  description ${m},
  overview ${m},
  relationshipNote ${m},
  ctaLabel,
  externalUrlKey,
  hasOnSiteProfile,
  objectives[] ${m},
  activities[] ${m},
  impact[] ${m},
  image ${n},
  profile {
    tagline ${m},
    seoDescription ${m},
    facts[] {
      label ${m},
      value ${m}
    },
    about ${o},
    mission {
      title ${m},
      body[] ${m},
      points[] ${m}
    },
    education {
      title ${m},
      body[] ${m},
      formats[] ${p}
    },
    audience {
      title ${m},
      body[] ${m},
      groups[] ${p}
    },
    focusAreas {
      title ${m},
      body[] ${m},
      areas[] ${p}
    },
    highlights {
      title ${m},
      body[] ${m},
      milestones[] {
        date ${m},
        title ${m},
        description ${m}
      }
    },
    cta {
      eyebrow ${m},
      title ${m},
      body ${m},
      label ${m},
      url
    },
    sourceNote ${m}
  }
}`);async function r(){return(await c.client.fetch(q)).map(k)}async function s(a){return(await r()).find(b=>b.slug===a)}a.s(["getProgramBySlug",0,s,"getProgramHref",0,function(a,c=""){let d=c?`${c}`:"",e={href:`${d}/programs/${a.slug}`,external:!1};if(a.detail||a.hasOnSiteProfile)return e;if(a.externalUrlKey){let c=(0,b.getExternalUrl)(a.externalUrlKey);if(c)return{href:c,external:!0}}return e},"getPrograms",0,r],39677)},875285,a=>{"use strict";let b={name:"ASCEL",legalName:"Gyumri Medical Training Center",shortDescription:"A 19th-century monument in Gyumri, restored and rebuilt as a medical training center.",url:"https://ascel.am",localeDefault:"en",contact:{email:"ascelofficial@gmail.com",phone:"+374 97 121097",addressLine:"20-22 Myasnikyan St., Gyumri, Armenia",addressDetail:"[Content to be provided]",mapEmbedUrl:""},social:{facebook:"",instagram:"",linkedin:"",youtube:""},contactFormEndpoint:process.env.CONTACT_FORM_ENDPOINT??""},c={providerUrl:process.env.NEXT_PUBLIC_DONATION_URL??"",providerName:process.env.NEXT_PUBLIC_DONATION_PROVIDER??""};a.s(["donationConfig",0,c,"externalLinks",0,{gyumriOrthopedicSchool:"https://gyumriorthoschool.org/",damageControlCourses:"",eternalNation:"https://eternalnation.com/"},"footerNav",0,[{href:"/about",key:"about"},{href:"/founders",key:"founders"},{href:"/programs",key:"programs"},{href:"/courses",key:"courses"},{href:"/simulation-center",key:"simulation"},{href:"/news",key:"news"},{href:"/donate",key:"donate"},{href:"/contact",key:"contact"}],"siteConfig",0,b])},159146,671999,158833,a=>{"use strict";var b,c=a.i(181134),d=a.i(687276);let e=(0,c.createClient)({projectId:d.projectId,dataset:d.dataset,apiVersion:d.apiVersion,useCdn:!0});a.s(["client",0,e],159146);let f="image-Tb9Ew8CXIwaY6R1kjMvI0uRR-2000x3000-jpg";function g(a){return`image-${a.split("/").slice(-1)[0]}`.replace(/\.([a-z]+)$/,"-$1")}let h=[["width","w"],["height","h"],["format","fm"],["download","dl"],["blur","blur"],["sharpen","sharp"],["invert","invert"],["orientation","or"],["minHeight","min-h"],["maxHeight","max-h"],["minWidth","min-w"],["maxWidth","max-w"],["quality","q"],["fit","fit"],["crop","crop"],["saturation","sat"],["auto","auto"],["dpr","dpr"],["pad","pad"],["frame","frame"]],i=["clip","crop","fill","fillmax","max","scale","min"],j=["top","bottom","left","right","center","focalpoint","entropy"],k=["format"];function l(a){let{apiHost:b,projectId:c,dataset:d}=a,e={baseUrl:(b||"https://api.sanity.io").replace(/^https:\/\/api\./,"https://cdn.")},f=a.resource??a["~experimental_resource"];if(f?.type==="media-library"){if("string"!=typeof f.id||0===f.id.length)throw Error('Media library clients must include an id in "resource"');return{...e,mediaLibraryId:f.id}}if(f?.type==="canvas"){if("string"!=typeof f.id||0===f.id.length)throw Error('Canvas clients must include an id in "resource"');return{...e,canvasId:f.id}}if(f?.type==="dataset"){if("string"!=typeof f.id||0===f.id.length)throw Error('Dataset clients must include an id in "resource"');let[a,b]=f.id.split(".");if(!a||!b)throw Error('Dataset resource id must be in the format "projectId.dataset", got: '+f.id);return{...e,projectId:a,dataset:b}}return{...e,projectId:c,dataset:d}}function m(a){return a&&"config"in a&&"function"==typeof a.config?l(a.config()):a&&"clientConfig"in a&&"object"==typeof a.clientConfig?l(a.clientConfig):a||{}}class n{options;constructor(a,b){this.options=a?{...a.options||{},...b||{}}:{...b||{}}}withOptions(a){return new n(this,function(a,b){let c=b.baseUrl||a.baseUrl,d={baseUrl:c};for(let a in b)b.hasOwnProperty(a)&&(d[function(a){for(let b of h){let[c,d]=b;if(a===c||a===d)return c}return a}(a)]=b[a]);return{baseUrl:c,...d}}(this.options,a))}image(a){return this.withOptions({source:a})}dataset(a){return this.withOptions({dataset:a})}projectId(a){return this.withOptions({projectId:a})}withClient(a){let b=m(a),c={...this.options};return delete c.baseUrl,delete c.projectId,delete c.dataset,delete c.mediaLibraryId,delete c.canvasId,new n(null,{...b,...c})}bg(a){return this.withOptions({bg:a})}dpr(a){return this.withOptions(a&&1!==a?{dpr:a}:{})}width(a){return this.withOptions({width:a})}height(a){return this.withOptions({height:a})}focalPoint(a,b){return this.withOptions({focalPoint:{x:a,y:b}})}maxWidth(a){return this.withOptions({maxWidth:a})}minWidth(a){return this.withOptions({minWidth:a})}maxHeight(a){return this.withOptions({maxHeight:a})}minHeight(a){return this.withOptions({minHeight:a})}size(a,b){return this.withOptions({width:a,height:b})}blur(a){return this.withOptions({blur:a})}sharpen(a){return this.withOptions({sharpen:a})}rect(a,b,c,d){return this.withOptions({rect:{left:a,top:b,width:c,height:d}})}format(a){return this.withOptions({format:a})}invert(a){return this.withOptions({invert:a})}orientation(a){return this.withOptions({orientation:a})}quality(a){return this.withOptions({quality:a})}forceDownload(a){return this.withOptions({download:a})}flipHorizontal(){return this.withOptions({flipHorizontal:!0})}flipVertical(){return this.withOptions({flipVertical:!0})}ignoreImageParams(){return this.withOptions({ignoreImageParams:!0})}fit(a){if(-1===i.indexOf(a))throw Error(`Invalid fit mode "${a}"`);return this.withOptions({fit:a})}crop(a){if(-1===j.indexOf(a))throw Error(`Invalid crop mode "${a}"`);return this.withOptions({crop:a})}saturation(a){return this.withOptions({saturation:a})}auto(a){if(-1===k.indexOf(a))throw Error(`Invalid auto mode "${a}"`);return this.withOptions({auto:a})}pad(a){return this.withOptions({pad:a})}vanityName(a){return this.withOptions({vanityName:a})}frame(a){if(1!==a)throw Error(`Invalid frame value "${a}"`);return this.withOptions({frame:a})}url(){return function(a){let b={...a||{}},c=b.source;delete b.source;let d=function(a){var b;let c;if(!a)return null;if("string"==typeof a&&(b=a,/^https?:\/\//.test(`${b}`)))c={asset:{_ref:g(a)}};else if("string"==typeof a)c={asset:{_ref:a}};else if(a&&"string"==typeof a._ref)c={asset:a};else if(a&&"string"==typeof a._id)c={asset:{_ref:a._id||""}};else if(a&&a.asset&&"string"==typeof a.asset.url)c={asset:{_ref:g(a.asset.url)}};else{if("object"!=typeof a.asset)return null;c={...a}}return a.crop&&(c.crop=a.crop),a.hotspot&&(c.hotspot=a.hotspot),function(a){if(a.crop&&a.hotspot)return a;let b={...a};return b.crop||(b.crop={left:0,top:0,bottom:0,right:0}),b.hotspot||(b.hotspot={x:.5,y:.5,height:1,width:1}),b}(c)}(c);if(!d){if(c&&"object"==typeof c&&null!==c&&c._upload&&(!c.asset||!c.asset._ref))return"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8HwQACfsD/QNViZkAAAAASUVORK5CYII=";throw Error(`Unable to resolve image URL from source (${JSON.stringify(c)})`)}let e=function(a){let[,b,c,d]=a.split("-");if(!b||!c||!d)throw Error(`Malformed asset _ref '${a}'. Expected an id like "${f}".`);let[e,g]=c.split("x"),h=+e,i=+g;if(!(isFinite(h)&&isFinite(i)))throw Error(`Malformed asset _ref '${a}'. Expected an id like "${f}".`);return{id:b,width:h,height:i,format:d}}(d.asset._ref||d.asset._id||""),i=Math.round(d.crop.left*e.width),j=Math.round(d.crop.top*e.height),k={left:i,top:j,width:Math.round(e.width-d.crop.right*e.width-i),height:Math.round(e.height-d.crop.bottom*e.height-j)},l=d.hotspot.height*e.height/2,m=d.hotspot.width*e.width/2,n=d.hotspot.x*e.width,o=d.hotspot.y*e.height;return b.rect||b.focalPoint||b.ignoreImageParams||b.crop||(b={...b,...function(a,b){let c,d=b.width,e=b.height;if(!(d&&e))return{width:d,height:e,rect:a.crop};let f=a.crop,g=a.hotspot,h=d/e;if(f.width/f.height>h){let a=Math.round(f.height),b=Math.round(a*h),d=Math.max(0,Math.round(f.top)),e=Math.max(0,Math.round(Math.round((g.right-g.left)/2+g.left)-b/2));e<f.left?e=f.left:e+b>f.left+f.width&&(e=f.left+f.width-b),c={left:e,top:d,width:b,height:a}}else{let a=f.width,b=Math.round(a/h),d=Math.max(0,Math.round(f.left)),e=Math.max(0,Math.round(Math.round((g.bottom-g.top)/2+g.top)-b/2));e<f.top?e=f.top:e+b>f.top+f.height&&(e=f.top+f.height-b),c={left:d,top:e,width:a,height:b}}return{width:d,height:e,rect:c}}({crop:k,hotspot:{left:n-m,top:o-l,right:n+m,bottom:o+l}},b)}),function(a){let b,c=(a.baseUrl||"https://cdn.sanity.io").replace(/\/+$/,""),d=a.vanityName?`/${a.vanityName}`:"",e=`${a.asset.id}-${a.asset.width}x${a.asset.height}.${a.asset.format}${d}`;b=a.mediaLibraryId?`${c}/media-libraries/${a.mediaLibraryId}/images/${e}`:a.canvasId?`${c}/images/canvases/${a.canvasId}/${e}`:`${c}/images/${a.projectId}/${a.dataset}/${e}`;let f=[];if(a.rect){let{left:b,top:c,width:d,height:e}=a.rect;(0!==b||0!==c||e!==a.asset.height||d!==a.asset.width)&&f.push(`rect=${b},${c},${d},${e}`)}a.bg&&f.push(`bg=${a.bg}`),a.focalPoint&&(f.push(`fp-x=${a.focalPoint.x}`),f.push(`fp-y=${a.focalPoint.y}`));let g=[a.flipHorizontal&&"h",a.flipVertical&&"v"].filter(Boolean).join("");return g&&f.push(`flip=${g}`),h.forEach(b=>{let[c,d]=b;"u">typeof a[c]?f.push(`${d}=${encodeURIComponent(a[c])}`):"u">typeof a[d]&&f.push(`${d}=${encodeURIComponent(a[d])}`)}),0===f.length?b:`${b}?${f.join("&")}`}({...b,asset:e})}(this.options)}toString(){return this.url()}}b=["The default export of @sanity/image-url has been deprecated. Use the named export `createImageUrlBuilder` instead."];let o=new n(null,m({projectId:d.projectId,dataset:d.dataset}));a.s(["urlFor",0,a=>o.image(a)],671999),a.s(["defineQuery",0,function(a){return a}],158833)}];

//# sourceMappingURL=%5Broot-of-the-server%5D__0k0659i._.js.map