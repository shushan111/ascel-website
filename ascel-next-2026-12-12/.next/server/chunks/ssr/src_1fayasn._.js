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
][0] {${g}}`),a.s(["getCourseBySlug",0,k,"getCourses",0,j],379369)},183091,a=>{"use strict";let b={heroHandsOn:{src:"/images/work/exfix2022-hands-on.webp",course:"exfix2022",source:"data/gos/images/exfix2022/18-L1200258_1980x1321.jpg",sourceUrl:"https://gyumriorthoschool.org/exfix2022",width:1980,height:1321},exfixTeam:{src:"/images/work/exfix2022-team.webp",course:"exfix2022",source:"data/gos/images/exfix2022/21-L1200243_1980x1321.jpg",sourceUrl:"https://gyumriorthoschool.org/exfix2022",width:1980,height:1321},exfixDetail:{src:"/images/work/exfix2022-detail.webp",course:"exfix2022",source:"data/gos/images/exfix2022/23-L1200228_1980x1321.jpg",sourceUrl:"https://gyumriorthoschool.org/exfix2022",width:1980,height:1321},exfixPelvis:{src:"/images/work/exfix2022-pelvis.webp",course:"exfix2022",source:"data/gos/images/exfix2022/42-L1200044_1980x1321.jpg",sourceUrl:"https://gyumriorthoschool.org/exfix2022",width:1680,height:1120},exfixFootModel:{src:"/images/work/exfix2022-foot-model.webp",course:"exfix2022",source:"data/gos/images/exfix2022/26-L1200215_1980x1321.jpg",sourceUrl:"https://gyumriorthoschool.org/exfix2022",width:1680,height:1120},boneHall:{src:"/images/work/bone2022-hall.webp",course:"bone2022",source:"data/gos/images/bone2022/26-L1040867.jpg",sourceUrl:"https://gyumriorthoschool.org/bone2022",width:1680,height:1121},boneLecture:{src:"/images/work/bone2022-lecture.webp",course:"bone2022",source:"data/gos/images/bone2022/13-L1040265.jpg",sourceUrl:"https://gyumriorthoschool.org/bone2022",width:1680,height:1121},hipHall:{src:"/images/work/hip2022-hall.webp",course:"hip2022",source:"data/gos/images/hip2022/12-GAR_2222.JPG",sourceUrl:"https://gyumriorthoschool.org/hip2022",width:1024,height:683},hipHandsOn:{src:"/images/work/hip2022-hands-on.webp",course:"hip2022",source:"data/gos/images/hip2022/25-DSC_7868.JPG",sourceUrl:"https://gyumriorthoschool.org/hip2022",width:1024,height:687},hipGroup:{src:"/images/work/hip2022-group.webp",course:"hip2022",source:"data/gos/images/hip2022/27-DSC_7889.JPG",sourceUrl:"https://gyumriorthoschool.org/hip2022",width:1024,height:687},kneeHandsOn:{src:"/images/work/knee2019-hands-on.webp",course:"knee2019",source:"data/gos/images/knee2019/49-A89A5480.JPG",sourceUrl:"https://gyumriorthoschool.org/knee2019",width:1024,height:683},kneeGroup:{src:"/images/work/knee2019-group.webp",course:"knee2019",source:"data/gos/images/knee2019/56-A89A5750.JPG",sourceUrl:"https://gyumriorthoschool.org/knee2019",width:1024,height:683}},c={"gyumri-orthopedic-school":[b.exfixTeam,b.kneeHandsOn,b.hipHandsOn,b.boneHall]};a.s(["programPhotos",0,c,"workPhotos",0,b])},113066,a=>{"use strict";var b=a.i(800717),c=a.i(379369),d=a.i(139138);let e=["january","february","march","april","may","june","july","august","september","october","november","december"];function f(a){let b=(a.date.en??"").match(/(\d{1,2})?\s*([A-Za-z]+)\s+(\d{4})\s*$/);if(!b)return 0;let c=e.indexOf(b[2].toLowerCase())+1,d=Number(b[1]??1);return 1e4*Number(b[3])+100*Math.max(c,0)+d}let g=(0,b.cache)(async()=>[...await (0,c.getCourses)()].sort((a,b)=>f(b)-f(a)));async function h(a,b){let c=(await g()).find(b=>b.slug===a);return c?[(0,d.loc)(c.title,b),(0,d.loc)(c.date,b)].filter(Boolean).join(" · "):null}a.s(["courseSortKey",0,f,"getCoursesByDate",0,g,"getPhotoCaption",0,h])}];

//# sourceMappingURL=src_1fayasn._.js.map