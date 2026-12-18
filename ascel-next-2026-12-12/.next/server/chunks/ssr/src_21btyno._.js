module.exports=[405468,118290,a=>{"use strict";var b=a.i(907997),c=a.i(332776),d=a.i(376109),e=a.i(139138),f=a.i(711848);let g="/images/course-fallback/anatomy.webp";a.s(["COURSE_FALLBACK_IMAGE",0,g],118290);var h=a.i(948614),i=a.i(357678),j=a.i(970244),k=a.i(669133);async function l({course:a,locale:m,className:n}){let o=await (0,c.getTranslations)("CoursesPage"),p=await (0,c.getTranslations)("Common"),q=(0,e.loc)(a.title,m),r=(0,e.loc)(a.location,m),s=(0,e.loc)(a.description,m),t=(0,f.courseCover)(a);return(0,b.jsxs)("article",{className:(0,e.cn)("card grid overflow-hidden md:grid-cols-12",n),children:[(0,b.jsx)("div",{className:"relative aspect-[16/9] bg-mist md:col-span-5 md:aspect-auto md:min-h-[17rem]",children:(0,b.jsx)(h.CoverImage,{src:t,alt:"",fallbackSrc:g,fallbackAlt:o("fallbackAlt"),sizes:"(min-width: 768px) 40vw, 100vw"})}),(0,b.jsxs)("div",{className:"flex flex-col p-6 sm:p-8 md:col-span-7",children:[(0,b.jsxs)("div",{className:"flex flex-wrap items-center gap-2",children:[(0,b.jsx)(i.Badge,{tone:"accent",dot:!0,children:o("upcoming")}),(0,e.loc)(a.type,m)?(0,b.jsx)(i.Badge,{children:(0,e.loc)(a.type,m)}):null]}),(0,b.jsx)("h3",{className:"t-h3 mt-4 text-balance text-ink",children:(0,b.jsx)(d.Link,{href:`/courses/${a.slug}`,className:"transition-colors hover:text-accent-ink",children:q})}),s?(0,b.jsx)("p",{className:"t-small mt-3 line-clamp-3 text-muted",children:s}):null,(0,b.jsxs)("ul",{className:"t-meta mt-5 flex flex-col gap-2 text-ink sm:flex-row sm:flex-wrap sm:gap-x-6",children:[(0,b.jsxs)("li",{className:"flex items-center gap-2",children:[(0,b.jsx)(k.CalendarIcon,{className:"text-accent-ink"}),(0,e.loc)(a.date,m)]}),r?(0,b.jsxs)("li",{className:"flex items-center gap-2",children:[(0,b.jsx)(k.MapPinIcon,{className:"text-accent-ink"}),r]}):null]}),(0,b.jsxs)("div",{className:"mt-auto flex flex-wrap gap-3 pt-6",children:[a.registrationUrl?(0,b.jsxs)("a",{href:a.registrationUrl,target:"_blank",rel:"noopener noreferrer",className:(0,j.buttonClassName)("primary"),children:[p("register"),(0,b.jsx)(k.ExternalIcon,{className:"h-3.5 w-3.5"}),(0,b.jsx)("span",{className:"sr-only",children:p("externalLink")})]}):null,(0,b.jsxs)(d.Link,{href:`/courses/${a.slug}`,className:(0,j.buttonClassName)(a.registrationUrl?"secondary":"primary"),children:[p("learnMore"),(0,b.jsx)(k.ArrowRightIcon,{className:"btn-arrow"})]})]})]})]})}a.s(["UpcomingCourseCard",0,l],405468)},839637,a=>{"use strict";var b=a.i(907997),c=a.i(139138),d=a.i(376314);a.s(["SectionHeader",0,function({eyebrow:a,title:e,intro:f,action:g,layout:h="stack",size:i="h2",invert:j=!1,as:k="h2",className:l}){let m=(0,c.cn)("h1"===i?"t-h1":"h3"===i?"t-h3":"t-h2","text-balance",j?"text-on-dark":"text-ink"),n=(0,c.cn)("t-body",j?"text-on-dark/75":"text-muted"),o=a?(0,b.jsx)("p",{className:(0,c.cn)("t-eyebrow mb-4",j?"text-accent-light":"text-muted"),children:a}):null;return"split"===h?(0,b.jsxs)(d.FadeIn,{className:(0,c.cn)("grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10",l),children:[(0,b.jsxs)("div",{className:"lg:col-span-7",children:[o,(0,b.jsx)(k,{className:m,children:e})]}),f||g?(0,b.jsxs)("div",{className:"lg:col-span-4 lg:col-start-9",children:[f?(0,b.jsx)("p",{className:n,children:f}):null,g?(0,b.jsx)("div",{className:(0,c.cn)(f&&"mt-4"),children:g}):null]}):null]}):(0,b.jsxs)(d.FadeIn,{className:(0,c.cn)("flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10",l),children:[(0,b.jsxs)("div",{className:"max-w-2xl",children:[o,(0,b.jsx)(k,{className:m,children:e}),f?(0,b.jsx)("p",{className:(0,c.cn)(n,"mt-4 max-w-xl"),children:f}):null]}),g?(0,b.jsx)("div",{className:"shrink-0 md:pb-1",children:g}):null]})}])},379369,a=>{"use strict";var b=a.i(159146),c=a.i(671999),d=a.i(544280);function e(a){return{id:a._id,slug:a.slug??a._id,status:a.status??"past",title:(0,d.toLocalizedString)(a.title),date:(0,d.toLocalizedString)(a.date),location:(0,d.toLocalizedString)(a.location),type:(0,d.toLocalizedString)(a.type),instructor:(0,d.toLocalizedString)(a.instructor),description:(0,d.toLocalizedString)(a.description),image:(0,d.imageUrl)(a.image??null,""),imageAlt:(0,d.toLocalizedString)(a.image?.alt),gallery:(0,d.mapGallery)(a.gallery),body:(0,d.mapRichBody)(a.body??null),recap:(0,d.mapRichBody)(a.recap??null),highlights:(a.highlights??[]).map(d.toLocalizedString),faculty:(a.faculty??[]).map(a=>({name:(0,d.toLocalizedString)(a.name),credentials:(0,d.toLocalizedString)(a.credentials),bio:(0,d.toLocalizedString)(a.bio),photo:(0,d.imageUrl)(a.photo??null,"",320,320)})),eventPhotos:(a.eventPhotos??[]).flatMap(a=>{let b=a.asset?.url?.startsWith("/")?a.asset.url:"",e=(0,d.hasAsset)(a)?(0,c.urlFor)(a).width(2e3).fit("max").url():b;if(!e)return[];let f=a.asset?.metadata?.dimensions;return[{url:e,width:f?.width??void 0,height:f?.height??void 0,alt:(0,d.toLocalizedString)(a.alt),caption:(0,d.toLocalizedString)(a.caption),credit:a.credit??""}]}),sourceUrl:a.sourceUrl??"",registrationUrl:a.registrationUrl??"",isPlaceholder:!1}}var f=a.i(158833);let g=`
  _id,
  "slug": slug.current,
  status,
  title,
  type,
  date,
  location,
  instructor,
  description,
  registrationUrl,
  sourceUrl,
  body,
  image {
    asset->{ _id, url },
    alt,
    hotspot,
    crop
  },
  gallery[] {
    _key,
    asset->{ _id, url },
    alt,
    hotspot,
    crop
  },
  recap,
  highlights,
  faculty[] {
    name,
    credentials,
    bio,
    photo { asset->{ _id, url }, hotspot, crop }
  },
  eventPhotos[] {
    asset->{ _id, url, metadata { dimensions { width, height } } },
    alt,
    caption,
    credit,
    hotspot,
    crop
  }
`,h=(0,f.defineQuery)(`*[
  _type == "course" &&
  !(_id in path("drafts.**"))
] | order(status asc, _createdAt desc) {${g}}`);function i(a){return a}async function j(){return(await b.client.fetch(h)).map(i).map(e)}async function k(a){return(await j()).find(b=>b.slug===a||b.id===a)}(0,f.defineQuery)(`*[
  _type == "course" &&
  slug.current == $slug &&
  !(_id in path("drafts.**"))
][0] {${g}}`),a.s(["getCourseBySlug",0,k,"getCourses",0,j],379369)},113066,a=>{"use strict";var b=a.i(800717),c=a.i(379369),d=a.i(139138);let e=["january","february","march","april","may","june","july","august","september","october","november","december"];function f(a){let b=(a.date.en??"").match(/(\d{1,2})?\s*([A-Za-z]+)\s+(\d{4})\s*$/);if(!b)return 0;let c=e.indexOf(b[2].toLowerCase())+1,d=Number(b[1]??1);return 1e4*Number(b[3])+100*Math.max(c,0)+d}let g=(0,b.cache)(async()=>[...await (0,c.getCourses)()].sort((a,b)=>f(b)-f(a)));async function h(a,b){let c=(await g()).find(b=>b.slug===a);return c?[(0,d.loc)(c.title,b),(0,d.loc)(c.date,b)].filter(Boolean).join(" · "):null}a.s(["courseSortKey",0,f,"getCoursesByDate",0,g,"getPhotoCaption",0,h])},711848,a=>{"use strict";var b=a.i(183091);function c(a){let b=a.match(/-(\d+)x(\d+)\.[a-z]+(?:\?|$)/i);return b?{width:Number(b[1]),height:Number(b[2])}:null}function d(a){let b=c(a);return!!(b&&b.width/b.height>=1.3)}a.s(["courseCover",0,function(a){let e=Object.values(b.workPhotos).find(b=>b.course===a.slug);if(e)return e.src;if(a.eventPhotos.length)return a.eventPhotos[0].url;let f=a.gallery.find(a=>d(a.url));if(f)return f.url;let g=a.image?c(a.image):null;return g&&Math.min(g.width,g.height)>=750?a.image:""},"imageSize",0,c,"splitGallery",0,function(a){return{events:a.filter(a=>d(a.url)),faculty:a.filter(a=>!d(a.url))}}])}];

//# sourceMappingURL=src_21btyno._.js.map