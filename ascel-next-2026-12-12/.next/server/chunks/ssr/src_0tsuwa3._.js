module.exports=[839637,a=>{"use strict";var b=a.i(907997),c=a.i(139138),d=a.i(376314);a.s(["SectionHeader",0,function({eyebrow:a,title:e,intro:f,action:g,layout:h="stack",size:i="h2",invert:j=!1,as:k="h2",className:l}){let m=(0,c.cn)("h1"===i?"t-h1":"h3"===i?"t-h3":"t-h2","text-balance",j?"text-on-dark":"text-ink"),n=(0,c.cn)("t-body",j?"text-on-dark/75":"text-muted"),o=a?(0,b.jsx)("p",{className:(0,c.cn)("t-eyebrow mb-4",j?"text-accent-light":"text-muted"),children:a}):null;return"split"===h?(0,b.jsxs)(d.FadeIn,{className:(0,c.cn)("grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10",l),children:[(0,b.jsxs)("div",{className:"lg:col-span-7",children:[o,(0,b.jsx)(k,{className:m,children:e})]}),f||g?(0,b.jsxs)("div",{className:"lg:col-span-4 lg:col-start-9",children:[f?(0,b.jsx)("p",{className:n,children:f}):null,g?(0,b.jsx)("div",{className:(0,c.cn)(f&&"mt-4"),children:g}):null]}):null]}):(0,b.jsxs)(d.FadeIn,{className:(0,c.cn)("flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10",l),children:[(0,b.jsxs)("div",{className:"max-w-2xl",children:[o,(0,b.jsx)(k,{className:m,children:e}),f?(0,b.jsx)("p",{className:(0,c.cn)(n,"mt-4 max-w-xl"),children:f}):null]}),g?(0,b.jsx)("div",{className:"shrink-0 md:pb-1",children:g}):null]})}])},379369,a=>{"use strict";var b=a.i(159146),c=a.i(671999),d=a.i(544280);function e(a){return{id:a._id,slug:a.slug??a._id,status:a.status??"past",title:(0,d.toLocalizedString)(a.title),date:(0,d.toLocalizedString)(a.date),location:(0,d.toLocalizedString)(a.location),type:(0,d.toLocalizedString)(a.type),instructor:(0,d.toLocalizedString)(a.instructor),description:(0,d.toLocalizedString)(a.description),image:(0,d.imageUrl)(a.image??null,""),imageAlt:(0,d.toLocalizedString)(a.image?.alt),gallery:(0,d.mapGallery)(a.gallery),body:(0,d.mapRichBody)(a.body??null),recap:(0,d.mapRichBody)(a.recap??null),highlights:(a.highlights??[]).map(d.toLocalizedString),faculty:(a.faculty??[]).map(a=>({name:(0,d.toLocalizedString)(a.name),credentials:(0,d.toLocalizedString)(a.credentials),bio:(0,d.toLocalizedString)(a.bio),photo:(0,d.imageUrl)(a.photo??null,"",320,320)})),eventPhotos:(a.eventPhotos??[]).flatMap(a=>{let b=a.asset?.url?.startsWith("/")?a.asset.url:"",e=(0,d.hasAsset)(a)?(0,c.urlFor)(a).width(2e3).fit("max").url():b;if(!e)return[];let f=a.asset?.metadata?.dimensions;return[{url:e,width:f?.width??void 0,height:f?.height??void 0,alt:(0,d.toLocalizedString)(a.alt),caption:(0,d.toLocalizedString)(a.caption),credit:a.credit??""}]}),sourceUrl:a.sourceUrl??"",registrationUrl:a.registrationUrl??"",isPlaceholder:!1}}var f=a.i(158833);let g=`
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
][0] {${g}}`),a.s(["getCourseBySlug",0,k,"getCourses",0,j],379369)},835234,a=>{"use strict";let b=[{id:"professionals",label:{en:"Professionals Trained",hy:"Վերապատրաստված մասնագետներ",ru:"Подготовленные специалисты"},display:"370+",numericValue:370},{id:"programs",label:{en:"Educational Programs",hy:"Կրթական ծրագրեր",ru:"Образовательные программы"},display:"13",numericValue:13},{id:"faculty",label:{en:"International Faculty",hy:"Միջազգային դասախոսներ",ru:"Международные преподаватели"},display:"25+",numericValue:25},{id:"sessions",label:{en:"Courses Held",hy:"Անցկացված դասընթացներ",ru:"Проведённые курсы"},display:"35",numericValue:35}];a.s(["getIntroMetrics",0,function(){return b}])},113066,a=>{"use strict";var b=a.i(800717),c=a.i(379369),d=a.i(139138);let e=["january","february","march","april","may","june","july","august","september","october","november","december"];function f(a){let b=(a.date.en??"").match(/(\d{1,2})?\s*([A-Za-z]+)\s+(\d{4})\s*$/);if(!b)return 0;let c=e.indexOf(b[2].toLowerCase())+1,d=Number(b[1]??1);return 1e4*Number(b[3])+100*Math.max(c,0)+d}let g=(0,b.cache)(async()=>[...await (0,c.getCourses)()].sort((a,b)=>f(b)-f(a)));async function h(a,b){let c=(await g()).find(b=>b.slug===a);return c?[(0,d.loc)(c.title,b),(0,d.loc)(c.date,b)].filter(Boolean).join(" · "):null}a.s(["courseSortKey",0,f,"getCoursesByDate",0,g,"getPhotoCaption",0,h])}];

//# sourceMappingURL=src_0tsuwa3._.js.map