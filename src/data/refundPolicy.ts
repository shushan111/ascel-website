import type { LocalizedString } from "@/types";

/**
 * The refund policy for donations made on the site (/refund-policy), which
 * the bank requires of every merchant. Refunds themselves are made from the
 * Studio (see src/sanity/actions/donationActions.tsx). The contact details at
 * the end of the page come from `siteConfig.contact`, not from here.
 */
export interface PolicySection {
  id: string;
  title: LocalizedString;
  /** Paragraphs before the list. */
  body?: LocalizedString[];
  list?: LocalizedString[];
  /** Paragraphs after the list. */
  after?: LocalizedString[];
}

export const refundPolicyUpdated: LocalizedString = {
  hy: "Ուժի մեջ է 2026 թ. դեկտեմբերի 12-ից",
  en: "In effect from 12 December 2026",
  ru: "Действует с 12 декабря 2026 г.",
};

export const refundPolicyIntro: LocalizedString = {
  hy: "Այս քաղաքականությունը վերաբերում է ascel.am կայքում քարտով կատարված նվիրատվություններին։ Նվիրատվությունը կամավոր է և ուղղվում է Գյումրու բժշկական ուսումնական կենտրոնի (ASCEL) ստեղծմանը։ Եթե նվիրատվությունը կատարել եք սխալմամբ կամ մտափոխվել եք, կարող եք խնդրել վերադարձնել գումարը՝ ստորև նշված կարգով։",
  en: "This policy applies to donations made by card on ascel.am. Donations are voluntary and go to creating the Gyumri Medical Training Center (ASCEL). If you donated by mistake or have changed your mind, you can ask for your money back as described below.",
  ru: "Эта политика относится к пожертвованиям, сделанным картой на сайте ascel.am. Пожертвования добровольны и направляются на создание Гюмрийского медицинского учебного центра (ASCEL). Если вы сделали пожертвование по ошибке или передумали, вы можете попросить вернуть деньги в порядке, описанном ниже.",
};

export const refundPolicySections: PolicySection[] = [
  {
    id: "when",
    title: {
      hy: "Երբ կարող եք ստանալ գումարը հետ",
      en: "When you can get a refund",
      ru: "Когда можно вернуть деньги",
    },
    list: [
      {
        hy: "Նվիրատվությունը կատարել եք սխալմամբ, սխալ գումար եք նշել կամ մտափոխվել եք։ Դիմեք մեզ վճարման օրվանից 14 օրացուցային օրվա ընթացքում։",
        en: "You donated by mistake, entered the wrong amount or changed your mind. Contact us within 14 calendar days of the payment.",
        ru: "Вы сделали пожертвование по ошибке, указали неверную сумму или передумали. Обратитесь к нам в течение 14 календарных дней со дня платежа.",
      },
      {
        hy: "Նույն նվիրատվության գումարը գանձվել է մեկից ավելի անգամ, կամ վճարումը կատարվել է առանց ձեր համաձայնության։ Այս դեպքում 14-օրյա սահմանափակումը չի գործում. դիմեք մեզ, հենց որ նկատեք։",
        en: "The same donation was charged more than once, or the payment was made without your consent. The 14-day limit does not apply here: contact us as soon as you notice.",
        ru: "За одно и то же пожертвование деньги списаны больше одного раза, или платёж сделан без вашего согласия. Ограничение в 14 дней здесь не действует: обратитесь к нам, как только заметите это.",
      },
    ],
    after: [
      {
        hy: "14 օրից հետո ստացված մյուս դիմումները քննարկում ենք առանձին։ Այդ դեպքում կարող ենք մերժել վերադարձը, եթե գումարն արդեն ծախսվել է կենտրոնի ստեղծման վրա։",
        en: "We consider other requests received after 14 days case by case. We may decline them if the money has already been spent on creating the center.",
        ru: "Остальные обращения, полученные после 14 дней, мы рассматриваем отдельно. В этом случае мы можем отказать в возврате, если деньги уже потрачены на создание центра.",
      },
    ],
  },
  {
    id: "how",
    title: {
      hy: "Ինչպես դիմել",
      en: "How to ask for a refund",
      ru: "Как обратиться",
    },
    body: [
      {
        hy: "Գրեք կամ զանգահարեք մեզ էջի վերջում նշված տվյալներով և հայտնեք.",
        en: "Write to us or call us using the details at the end of this page, and tell us:",
        ru: "Напишите или позвоните нам по контактам в конце страницы и сообщите:",
      },
    ],
    list: [
      {
        hy: "անունը, ազգանունը և էլ. հասցեն, որոնք նշել եք նվիրատվության ժամանակ,",
        en: "the name and email address you gave when donating;",
        ru: "имя, фамилию и электронную почту, которые вы указали при пожертвовании;",
      },
      {
        hy: "վճարման օրն ու գումարը,",
        en: "the date and amount of the payment;",
        ru: "дату и сумму платежа;",
      },
      {
        hy: "ամբողջ գումա՞րն եք ուզում հետ ստանալ, թե՞ դրա մի մասը։",
        en: "whether you want all of the amount back or part of it.",
        ru: "хотите ли вы вернуть всю сумму или её часть.",
      },
    ],
    after: [
      {
        hy: "Երբեք մի՛ ուղարկեք մեզ քարտի ամբողջական համարը, CVV կոդը կամ բանկից ստացված գաղտնաբառերը։ Վերադարձի համար դրանք պետք չեն։",
        en: "Never send us your full card number, CVV code or any passcodes from your bank. We do not need them to make a refund.",
        ru: "Никогда не присылайте нам полный номер карты, CVV-код или пароли от банка. Для возврата они не нужны.",
      },
    ],
  },
  {
    id: "timing",
    title: {
      hy: "Ժամկետներ",
      en: "How long it takes",
      ru: "Сроки",
    },
    body: [
      {
        hy: "Դիմումը ստանալուց հետո 5 աշխատանքային օրվա ընթացքում կքննարկենք այն և կհայտնենք որոշումը։ Եթե այն դրական է, նույն ժամկետում վերադարձը կուղարկենք բանկ։",
        en: "Within 5 business days of receiving your request we will review it and tell you our decision. If it is approved, we will send the refund to the bank within the same period.",
        ru: "В течение 5 рабочих дней после получения обращения мы рассмотрим его и сообщим решение. Если оно положительное, в тот же срок мы отправим возврат в банк.",
      },
      {
        hy: "Թե երբ գումարը կերևա ձեր հաշվին, կախված է քարտը թողարկած բանկից։ Դա կարող է տևել մի քանի աշխատանքային օր։",
        en: "When the money appears in your account depends on the bank that issued your card. It can take several business days.",
        ru: "Когда деньги появятся на вашем счёте, зависит от банка, выпустившего карту. Это может занять несколько рабочих дней.",
      },
    ],
  },
  {
    id: "method",
    title: {
      hy: "Ինչպես է վերադարձվում գումարը",
      en: "How the money is returned",
      ru: "Как возвращаются деньги",
    },
    body: [
      {
        hy: "Գումարը վերադարձվում է միայն այն քարտին, որով կատարվել է վճարումը, և Հայաստանի դրամով։ Վերադարձի համար մենք վճար չենք գանձում։",
        en: "The money is returned only to the card used for the payment, in Armenian drams. We do not charge a fee for refunds.",
        ru: "Деньги возвращаются только на карту, с которой был сделан платёж, в армянских драмах. Мы не берём комиссию за возврат.",
      },
      {
        hy: "Եթե ձեր քարտն այլ արժույթով է, վերադարձված գումարը կարող է փոքր-ինչ տարբերվել՝ ձեր բանկի փոխարժեքի պատճառով։ Եթե քարտն այլևս չի գործում, նշեք դա դիմումում։",
        en: "If your card is in another currency, the amount you receive may differ slightly because of your bank's exchange rate. If the card is no longer active, mention that in your request.",
        ru: "Если ваша карта в другой валюте, полученная сумма может немного отличаться из-за курса вашего банка. Если карта больше не действует, укажите это в обращении.",
      },
    ],
  },
];
