const APP = {
  "title": "המכונה האחת",
  "storageKey": "nand2tetris-lomda-v12"
};

const PARTS = [
  {
    "id": "part-1",
    "title": "חלק 1: מבוא"
  },
  {
    "id": "part-2",
    "title": "חלק 2: מכונות חישוב"
  },
  {
    "id": "part-3",
    "title": "חלק 3: זיכרון"
  },
  {
    "id": "part-4",
    "title": "חלק 4: מכונת חישוב אחת שתחליף את כולן"
  },
  {
    "id": "part-5",
    "title": "חלק 5: תכנות"
  }
];

const CHAPTERS = [
  {
    "id": "chapter-1",
    "story": true,
    "partId": "part-1",
    "title": "1.1 המכתב",
    "sceneId": "einstein-letter"
  },
  {
    "id": "chapter-2",
    "story": true,
    "partId": "part-1",
    "title": "1.2 הפרויקט",
    "sceneId": "berkeley-1942"
  },
  {
    "id": "chapter-3",
    "story": true,
    "partId": "part-1",
    "title": "1.3 המחשב האלקטרוני",
    "sceneId": "oppenheimer-von-neumann-1943"
  },
  {
    "id": "chapter-4",
    "partId": "part-2",
    "title": "2.1 Nand",
    "sceneId": "nand-workshop-1943"
  },
  {
    "id": "chapter-5",
    "partId": "part-2",
    "title": "2.2 שערים פשוטים",
    "sceneId": "simple-gates"
  },
  {
    "id": "chapter-6",
    "partId": "part-2",
    "title": "2.3 ניתוב",
    "sceneId": "complex-gates"
  },
  {
    "id": "chapter-7",
    "partId": "part-2",
    "title": "2.4 בסים",
    "sceneId": "buses"
  },
  {
    "id": "chapter-8",
    "partId": "part-2",
    "title": "2.5 אריתמטיקה",
    "sceneId": "arithmetic"
  },
  {
    "id": "chapter-9",
    "partId": "part-2",
    "title": "2.6 ALU",
    "sceneId": "alu"
  },
  {
    "id": "chapter-10",
    "partId": "part-3",
    "title": "3.1 פליפ-פלופ",
    "sceneId": "flipflop"
  },
  {
    "id": "chapter-11",
    "partId": "part-3",
    "title": "3.2 רגיסטרים",
    "sceneId": "registers"
  },
  {
    "id": "chapter-12",
    "partId": "part-3",
    "title": "3.3 RAM",
    "sceneId": "ram"
  },
  {
    "id": "chapter-13",
    "partId": "part-3",
    "title": "3.4 פורטים",
    "sceneId": "ports"
  },
  {
    "id": "chapter-17",
    "partId": "part-3",
    "title": "3.5 זיכרון תוכנה",
    "sceneId": "program-memory"
  },
  {
    "id": "chapter-14",
    "partId": "part-3",
    "title": "3.6 יצור",
    "sceneId": "production",
    "story": true
  },
  {
    "id": "chapter-15",
    "partId": "part-4",
    "title": "4.1 מבנה המחשב",
    "sceneId": "simple-computer"
  },
  {
    "id": "chapter-16",
    "partId": "part-4",
    "title": "4.2 בניית מחשב פשוט",
    "sceneId": "build-simple-computer"
  },
  {
    "id": "chapter-18",
    "partId": "part-4",
    "title": "4.3 תכנות פשוט",
    "sceneId": "simple-programming"
  },
  {
    "id": "chapter-19",
    "partId": "part-4",
    "title": "4.4 המכונה האחת",
    "sceneId": "conditional-jump"
  },
  {
    "id": "chapter-20",
    "partId": "part-5",
    "title": "5.1 לולאות",
    "sceneId": "demonstrations"
  },
  {
    "id": "chapter-21",
    "partId": "part-5",
    "title": "5.2 תנאים",
    "sceneId": "conditions"
  },
  {
    "id": "chapter-22",
    "partId": "part-5",
    "title": "5.3 סוף",
    "sceneId": "ending",
    "story": true
  }
];

const SCENES = {
  "einstein-letter": {
    "id": "einstein-letter",
    "type": "story",
    "chapterId": "chapter-1",
    "year": "1939",
    "panels": [
      {
        "image": "assets/panels/001_1.1_einstein-letter.svg",
        "read": "איינשטיין: ליאו, טוב לראות אותך.",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/002_1.1_einstein-letter.svg",
        "read": "סילארד: אלברט, אנחנו צריכים לדבר...",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/003_1.1_einstein-letter.svg",
        "read": "איינשטיין: אנחנו מדברים...",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/004_1.1_einstein-letter.svg",
        "read": "סילארד: אתה זוכר שאמרת לי לא לכתוב, לא לדבר ואפילו לא לחשוב, על העניין ההוא?",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/005_1.1_einstein-letter.svg",
        "read": "איינשטיין: זוכר...",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/006_1.1_einstein-letter.svg",
        "read": "סילארד: אז אנחנו צריכים לדבר על זה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/007_1.1_einstein-letter.svg",
        "read": "איינשטיין: השתגעת, עכשיו?! עם כל המתיחות באירופה, להעלות את הנושא של חשמל מביקוע גרעיני, זה סכנת נפשות. הרי דיברנו על זה, אפשר לעשות עם זה ממש לא רק חשמל. רק כשתהיה ממשלה עולמית חזקה, מונהגת על ידי מדענים, יהיה אפשר לדבר על זה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/008_1.1_einstein-letter.svg",
        "read": "סילארד: אז זהו, שלא באתי לדבר על ייצור חשמל.",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/009_1.1_einstein-letter.svg",
        "read": "איינשטיין: אז על מה!?",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/010_1.1_einstein-letter.svg",
        "read": "סילארד: אתה יודע על מה! אנשים קוראים את המאמר שכתבתי לפני 5 שנים. האן ושטרסמן עשו ניסויים עם אורניום, שהוכיחו שהוא מתבקע. הייזנברג חושב על זה. נילס בור כתב לי שהייזנברג נפגש איתו ושאל שאלות. נילס כמובן נפנף אותו, אבל אתה יודע שהייזנברג לא טיפש.",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 22.9, "top": 8.3, "width": 25.4, "height": 44.5 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/011_1.1_einstein-letter.svg",
        "read": "איינשטיין: כן. נאצי - כן, טיפש - ממש לא.",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/012_1.1_einstein-letter.svg",
        "read": "סילארד: הם עובדים על זה. אנחנו צריכים לעשות את זה לפניהם.",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 5.5, "width": 30.2, "height": 47.2 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 50.0, "top": 16.7, "width": 49.0, "height": 72.2 }
        ]
      },
      {
        "image": "assets/panels/013_1.1_einstein-letter.svg",
        "read": "איינשטיין: אנחנו?! אתה מתכוון לממשלה? הדבר שאתה מדבר עליו יכול ליצור פצצה יותר חזקה מכל הפצצות בעולם ביחד. אי אפשר לסמוך על אף ממשלה להחזיק כוח כזה. אני אסיר תודה למדינה הזאת על הרבה דברים, אבל אני לא סומך עליה, או על אף מדינה אחרת. עם אנרגיה גרעינית, אני אסמוך רק על ממשלה עולמית, וגם אז, היא לעולם לא תפתח פצצות גרעיניות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 6.2, "top": 6.9, "width": 36.5, "height": 45.9 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 47.9, "top": 16.7, "width": 51.0, "height": 72.2 }
        ]
      },
      {
        "image": "assets/panels/014_1.1_einstein-letter.svg",
        "read": "סילארד: אתה יודע שאני שותף לחזון שלך של ממשלה עולמית, אבל אני מדבר איתך על המציאות, לא על החזון. אתה לימדת אותנו שהכול יחסי. השאלה היא לא האם אתה סומך על ארצות הברית, אלא על מי אתה סומך יותר: על רוזוולט וממשלת ארצות הברית או על היטלר והממשלה של גרמניה הנאצית. אני לא חושב שזאת שאלה קשה...",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/015_1.1_einstein-letter.svg",
        "read": "איינשטיין: אתה צודק... אז מה אתה מציע?",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/016_1.1_einstein-letter.svg",
        "read": "סילארד: אנחנו צריכים לכתוב מכתב לנשיא. להסביר לו את העניין. הוא צריך להקצות משאבים לפיתוח פצצה המבוססת על ביקוע גרעיני. הוא חייב לעשות את זה לפני היטלר. חשוב שאתה תחתום על המכתב, את השם אלברט איינשטיין כולם מכירים. את השם ליאו סילארד לא ממש.",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      },
      {
        "image": "assets/panels/017_1.1_einstein-letter.svg",
        "read": "איינשטיין: תכתוב. אני אחתום.",
        "hotspots": [
          { "action": "panel-object", "objectId": "szilard", "ariaLabel": "לאו סילארד", "left": 12.5, "top": 8.3, "width": 32.3, "height": 43.1 },
          { "action": "panel-object", "objectId": "einstein", "ariaLabel": "אלברט איינשטיין", "left": 52.1, "top": 22.2, "width": 46.9, "height": 66.7 }
        ]
      }
    ]
  },
  "berkeley-1942": {
    "id": "berkeley-1942",
    "type": "story",
    "chapterId": "chapter-2",
    "year": "1942",
    "panels": [
      {
        "image": "assets/panels/018_1.2_berkeley-1942.svg",
        "read": "לאחר 3 שנים",
        "year": ""
      },
      {
        "image": "assets/panels/019_1.2_berkeley-1942.svg",
        "read": "גלינג גלינג.",
        "hotspots": [
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 6.2, "top": 5.5, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/020_1.2_berkeley-1942.svg",
        "read": "מזכירה: המחלקה לפיזיקה, אוניברסיטת ברקלי.",
        "hotspots": [
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 6.5, "top": 4.4, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/021_1.2_berkeley-1942.svg",
        "read": "מהצד השני: שלום, מדברים מלשכת הנשיא.",
        "hotspots": [
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 5.1, "top": 5.9, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/022_1.2_berkeley-1942.svg",
        "read": "מזכירה: במה אני יכולה לעזור לפרופסור ספרול?",
        "hotspots": [
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 6.2, "top": 5.5, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/023_1.2_berkeley-1942.svg",
        "read": "מהצד השני: למי?",
        "hotspots": [
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 6.2, "top": 5.5, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/024_1.2_berkeley-1942.svg",
        "read": "מזכירה: לפרופסור ספרול, נשיא האוניברסיטה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 5.9, "top": 6.3, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/025_1.2_berkeley-1942.svg",
        "read": "מהצד השני: מדברים מלשכת נשיא ארצות הברית.",
        "hotspots": [
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 5.7, "top": 5.5, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/026_1.2_berkeley-1942.svg",
        "read": "מזכירה: אהה- אה – סליחה. במה אני יכולה לעזור?",
        "hotspots": [
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 6.2, "top": 5.5, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/027_1.2_berkeley-1942.svg",
        "read": "מהצד השני: הנשיא רוצה לדבר עם פרופסור אופנהיימר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 6.2, "top": 5.5, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/028_1.2_berkeley-1942.svg",
        "read": "מזכירה: כבר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 5.9, "top": 5.9, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/029_1.2_berkeley-1942.svg",
        "read": "מזכירה: פרופסור אופנהיימר, נשיא ארצות הברית רוצה לדבר איתך.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 25.0, "width": 34.4, "height": 49.9 }
        ]
      },
      {
        "image": "assets/panels/030_1.2_berkeley-1942.svg",
        "read": "אופנהיימר: מה?!",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 25.0, "width": 34.4, "height": 49.9 }
        ]
      },
      {
        "image": "assets/panels/031_1.2_berkeley-1942.svg",
        "read": "מזכירה: אתה יכול לדבר איתו?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 25.0, "width": 34.4, "height": 49.9 }
        ]
      },
      {
        "image": "assets/panels/032_1.2_berkeley-1942.svg",
        "read": "אופנהיימר: כן...",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 25.0, "width": 34.4, "height": 49.9 }
        ]
      },
      {
        "image": "assets/panels/033_1.2_berkeley-1942.svg",
        "read": "אופנהיימר: הלו?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 39.6, "top": 19.4, "width": 35.4, "height": 63.9 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 5.7, "top": 4.4, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/034_1.2_berkeley-1942.svg",
        "read": "מהצד השני: מדברים מהבית הלבן. האם אתה יכול לדבר עם הנשיא?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 39.6, "top": 19.4, "width": 35.4, "height": 63.9 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 5.7, "top": 4.4, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/035_1.2_berkeley-1942.svg",
        "read": "אופנהיימר: כן.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 39.6, "top": 19.4, "width": 35.4, "height": 63.9 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 5.7, "top": 4.4, "width": 24.2, "height": 64.5 }
        ]
      },
      {
        "image": "assets/panels/036_1.2_berkeley-1942.svg",
        "read": "רוזוולט: שלום פרופסור אופנהיימר, מדבר הנשיא רוזוולט.",
        "hotspots": [
          { "action": "panel-object", "objectId": "roosevelt", "ariaLabel": "פרנקלין דלאנו רוזוולט", "left": 2.1, "top": 11.1, "width": 35.4, "height": 56.9 },
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 55.2, "top": 23.6, "width": 36.5, "height": 59.8 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 52.3, "top": 10.1, "width": 7.1, "height": 53.1 },
          { "action": "panel-object", "objectId": "resoluteDesk", "ariaLabel": "השולחן של רוזוולט", "left": 0.9, "top": 68.1, "width": 49.3, "height": 30.4 }
        ]
      },
      {
        "image": "assets/panels/037_1.2_berkeley-1942.svg",
        "read": "אופנהיימר: כן, אדוני הנשיא.",
        "hotspots": [
          { "action": "panel-object", "objectId": "roosevelt", "ariaLabel": "פרנקלין דלאנו רוזוולט", "left": 2.1, "top": 11.1, "width": 35.4, "height": 56.9 },
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 55.2, "top": 23.6, "width": 36.5, "height": 59.8 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 52.3, "top": 10.1, "width": 7.1, "height": 53.1 },
          { "action": "panel-object", "objectId": "resoluteDesk", "ariaLabel": "השולחן של רוזוולט", "left": 0.9, "top": 68.1, "width": 49.3, "height": 30.4 }
        ]
      },
      {
        "image": "assets/panels/038_1.2_berkeley-1942.svg",
        "read": "רוזוולט: המולדת צריכה שתנהל עבורה פרויקט לאומי בעל חשיבות עליונה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "roosevelt", "ariaLabel": "פרנקלין דלאנו רוזוולט", "left": 2.1, "top": 11.1, "width": 35.4, "height": 56.9 },
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 55.2, "top": 23.6, "width": 36.5, "height": 59.8 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 52.3, "top": 10.1, "width": 7.1, "height": 53.1 },
          { "action": "panel-object", "objectId": "resoluteDesk", "ariaLabel": "השולחן של רוזוולט", "left": 0.9, "top": 68.1, "width": 49.3, "height": 30.4 }
        ]
      },
      {
        "image": "assets/panels/039_1.2_berkeley-1942.svg",
        "read": "אופנהיימר: במה מדובר, אדוני הנשיא?",
        "hotspots": [
          { "action": "panel-object", "objectId": "roosevelt", "ariaLabel": "פרנקלין דלאנו רוזוולט", "left": 2.1, "top": 11.1, "width": 35.4, "height": 56.9 },
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 55.2, "top": 23.6, "width": 36.5, "height": 59.8 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 52.3, "top": 10.1, "width": 7.1, "height": 53.1 },
          { "action": "panel-object", "objectId": "resoluteDesk", "ariaLabel": "השולחן של רוזוולט", "left": 0.9, "top": 68.1, "width": 49.3, "height": 30.4 }
        ]
      },
      {
        "image": "assets/panels/040_1.2_berkeley-1942.svg",
        "read": "רוזוולט: אני לא יכול להגיד את זה בטלפון, אתה תקבל את כל הפרטים עם שליח, אבל אתה צריך להתחייב לשמור על סודיות מוחלטת.",
        "hotspots": [
          { "action": "panel-object", "objectId": "roosevelt", "ariaLabel": "פרנקלין דלאנו רוזוולט", "left": 2.1, "top": 11.1, "width": 35.4, "height": 56.9 },
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 55.2, "top": 23.6, "width": 36.5, "height": 59.8 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 52.3, "top": 10.1, "width": 7.1, "height": 53.1 },
          { "action": "panel-object", "objectId": "resoluteDesk", "ariaLabel": "השולחן של רוזוולט", "left": 0.9, "top": 68.1, "width": 49.3, "height": 30.4 }
        ]
      },
      {
        "image": "assets/panels/041_1.2_berkeley-1942.svg",
        "read": "אופנהיימר: אמ..",
        "hotspots": [
          { "action": "panel-object", "objectId": "roosevelt", "ariaLabel": "פרנקלין דלאנו רוזוולט", "left": 2.1, "top": 11.1, "width": 35.4, "height": 56.9 },
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 55.2, "top": 23.6, "width": 36.5, "height": 59.8 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 52.3, "top": 10.1, "width": 7.1, "height": 53.1 },
          { "action": "panel-object", "objectId": "resoluteDesk", "ariaLabel": "השולחן של רוזוולט", "left": 0.9, "top": 68.1, "width": 49.3, "height": 30.4 }
        ]
      },
      {
        "image": "assets/panels/042_1.2_berkeley-1942.svg",
        "read": "רוזוולט: אתה תוכל כמובן לסרב, אבל לא תוכל לדבר על זה עם איש.",
        "hotspots": [
          { "action": "panel-object", "objectId": "roosevelt", "ariaLabel": "פרנקלין דלאנו רוזוולט", "left": 2.1, "top": 11.1, "width": 35.4, "height": 56.9 },
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 55.2, "top": 23.6, "width": 36.5, "height": 59.8 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 52.3, "top": 10.1, "width": 7.1, "height": 53.1 },
          { "action": "panel-object", "objectId": "resoluteDesk", "ariaLabel": "השולחן של רוזוולט", "left": 0.9, "top": 68.1, "width": 49.3, "height": 30.4 }
        ]
      },
      {
        "image": "assets/panels/043_1.2_berkeley-1942.svg",
        "read": "אופנהיימר: בסדר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "roosevelt", "ariaLabel": "פרנקלין דלאנו רוזוולט", "left": 2.1, "top": 11.1, "width": 35.4, "height": 56.9 },
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 55.2, "top": 23.6, "width": 36.5, "height": 59.8 },
          { "action": "panel-object", "objectId": "berkeley", "ariaLabel": "אוניברסיטת קליפורניה בברקלי", "left": 52.3, "top": 10.1, "width": 7.1, "height": 53.1 },
          { "action": "panel-object", "objectId": "resoluteDesk", "ariaLabel": "השולחן של רוזוולט", "left": 0.9, "top": 68.1, "width": 49.3, "height": 30.4 }
        ]
      },
      {
        "image": "assets/panels/044_1.2_berkeley-1942.svg",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 26.4, "width": 38.5, "height": 50.0 }
        ]
      },
      {
        "image": "assets/panels/045_1.2_berkeley-1942.svg",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 26.4, "width": 38.5, "height": 50.0 }
        ]
      },
      {
        "image": "assets/panels/046_1.2_berkeley-1942.svg",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 26.4, "width": 38.5, "height": 50.0 }
        ]
      },
      {
        "image": "assets/panels/047_1.2_berkeley-1942.svg",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 26.4, "width": 38.5, "height": 50.0 }
        ]
      },
      {
        "image": "assets/panels/048_1.2_berkeley-1942.svg",
        "read": "אופנהיימר: מה לעזאזל?!",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 26.4, "width": 38.5, "height": 50.0 }
        ]
      },
      {
        "image": "assets/panels/049_1.2_berkeley-1942.svg",
        "read": "מזכירה: פרופסור אופנהיימר, הכול בסדר?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 10.4, "top": 20.8, "width": 37.5, "height": 55.6 }
        ]
      },
      {
        "image": "assets/panels/050_1.2_berkeley-1942.svg",
        "read": "אופנהיימר: אה... כן.. הם.. הם פשוט רוצים שאני אנתח תוצאות של ניסוי מוזר במזג האוויר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 8.4, "top": 18.0, "width": 38.5, "height": 56.9 }
        ]
      },
      {
        "image": "assets/panels/051_1.2_berkeley-1942.svg",
        "youngImage": "assets/panels/051_1.2_berkeley-1942_young.svg",
        "read": "אופנהיימר: לעזאזל עם רוזוולט, לעזאזל עם איינשטיין, לעזאזל עם סילארד, ולעזאזל איתי. כולנו בני כלבות.",
        "youngRead": "אופנהיימר: לעזאזל עם רוזוולט, לעזאזל עם איינשטיין, לעזאזל עם סילארד, ולעזאזל איתי.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 12.5, "top": 27.8, "width": 37.5, "height": 55.5 }
        ]
      }
    ]
  },
  "oppenheimer-von-neumann-1943": {
    "id": "oppenheimer-von-neumann-1943",
    "type": "story",
    "chapterId": "chapter-3",
    "year": "1943",
    "panels": [
      {
        "image": "assets/panels/052_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "לאחר מספר חודשים."
      },
      {
        "image": "assets/panels/053_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "אופנהיימר: שלום ג'ון, מדבר רוברט, רוברט אופנהיימר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.5, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "image": "assets/panels/054_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: שלום רוברט, שנים שלא דיברנו. מה שלומך?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.5, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "image": "assets/panels/055_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "אופנהיימר: יכול היה להיות יותר טוב. אני קורס בעבודה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.0, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "image": "assets/panels/056_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: על מה אתה עובד?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.5, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "image": "assets/panels/057_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "אופנהיימר: אז זהו, על זה רציתי לדבר איתך. אני צריך את עזרתך בפרויקט לאומי בעל חשיבות עליונה. אני לא יכול להגיד לך בשלב זה במה מדובר, אבל...",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.5, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "comment": "\"לברוך הזה\" is Yiddish slang (a brokh — a calamity), not a typo for בוץ. Leave it.",
        "image": "assets/panels/058_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: תפסיק עם הפורמליות. אני יודע בדיוק על מה מדובר. מי אתה חושב שכנע את סילארד לדבר עם איינשטיין? אתה יודע כמה הייתי צריך לחפור לו? אתם והגישה הפציפיסטית שלכם הביאו אותנו לברוך הזה. אני שמח שסוף סוף התעשתם. בטח שאשמח לעזור. זה או אנחנו או היטלר או סטלין. אני מעדיף שזה יהיה אנחנו. זה לא ממש התחום שלי, אבל אני יכול לנסות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.5, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "image": "assets/panels/059_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "אופנהיימר: מתי אתה יכול להגיע ללוס אלמוס, ניו-מקסיקו?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.5, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "image": "assets/panels/060_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: ניו-מקסיקו!? מכל המקומות בעולם בחרת דווקא את ניו-מקסיקו? טוב, שיהיה. לכמה זמן?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.5, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "image": "assets/panels/061_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "אופנהיימר: עד סוף המלחמה, או עד סוף הפרויקט, המוקדם מביניהם.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.5, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "image": "assets/panels/062_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: אממ... תן לי שבועיים, אני צריך לסגור את זה עם המכון. קלרה והילדה יבואו תוך חודש, אני צריך שתסדר לנו דירה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.5, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "image": "assets/panels/063_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "אופנהיימר: מה שתבקש.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 3.1, "top": 27.8, "width": 42.7, "height": 55.5 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 55.2, "top": 23.6, "width": 41.7, "height": 59.8 },
          { "action": "panel-object", "objectId": "ias", "ariaLabel": "המכון למחקר מתקדם", "left": 74.5, "top": 5.7, "width": 16.9, "height": 19.0 }
        ]
      },
      {
        "image": "assets/panels/064_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "לאחר מספר חודשים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "losAlamos", "ariaLabel": "לוס אלמוס", "left": 41.4, "top": 64.5, "width": 48.3, "height": 12.0 }
        ]
      },
      {
        "image": "assets/panels/065_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: מה עם החישוב שביקשתי?",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 2.1, "top": 4.1, "width": 66.7, "height": 90.3 }
        ]
      },
      {
        "image": "assets/panels/066_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: כמה זמן אתם צריכים?",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 2.1, "top": 4.1, "width": 66.7, "height": 90.3 }
        ]
      },
      {
        "image": "assets/panels/067_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: שלושה ימים זה הרבה מדי. זה תוקע אותי. תשתדלו לגמור עד מחר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 2.1, "top": 4.1, "width": 66.7, "height": 90.3 }
        ]
      },
      {
        "image": "assets/panels/068_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: אי אפשר לעבוד כך. החישובים לוקחים יותר מדי זמן. עד שנגמור את הפצצה הנאצים יהרסו את כל אירופה. יש לי עדיין קרובים בהונגריה, כרגע הם יחסית בטוחים, אבל זה יכול להשתנות בכל רגע, אומרים שהנאצים רוצחים את כל היהודים שהם יכולים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 2.1, "top": 4.1, "width": 66.7, "height": 90.3 }
        ]
      },
      {
        "image": "assets/panels/069_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: כל חישוב לוקח ימים כי הם צריכים לבנות את המכונה מחדש, לכל חישוב בנפרד. זה לא צריך להיות כך. לא באמצע המאה ה-20. בַּבִּג׳ הבין את זה עוד במאה הקודמת. אפשר לבנות מכונה אחת שתוכל לבצע כל חישוב. גם טיורינג כתב על זה לפני כמה שנים. לבבג' היו רק גלגלי שיניים, אז הוא לא הצליח לבנות את המכונה הזאת. אבל לנו יש טריודות שמבוססות על שפופרות ריק. אנחנו יכולים לעשות את זה. אנחנו חייבים לעשות את זה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 2.1, "top": 4.1, "width": 66.7, "height": 90.3 }
        ]
      },
      {
        "image": "assets/panels/070_1.3_oppenheimer-von-neumann-1943.svg",
        "read": "פון נוימן: רוברט לא יאשר לקחת לזה אנשים. הוא לא אוהב לקחת סיכונים. אני צריך לבוא אליו עם משהו שעובד לפני שאני מבקש משהו. אבל אני לא יכול להתעסק בזה בעצמי. רוברט הפיל עליי יותר מדי פרויקטים. אני צריך למצוא מישהו חכם אחד שיוכל לעשות את זה, בלי שרוברט ידע. רק איפה אני אמצא מישהו כזה?",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 2.1, "top": 4.1, "width": 66.7, "height": 90.3 }
        ]
      },
      {
        "image": "assets/panels/071_1.3_oppenheimer-von-neumann-1943.svg",
        "femaleImage": "assets/panels/071_1.3_oppenheimer-von-neumann-1943_female.svg",
        "read": "פון נוימן: אתה! אתה נראה לי ברנש לעניין. יש לי משימה סודית עבורך. אתה מכיר את המקצוע ״מֶחַשֵּׁב״? אתה יודע, בן אדם שהתפקיד שלו הוא לחשב.",
        "femaleRead": "פון נוימן: את! את נראית לי בחורה לעניין. יש לי משימה סודית עבורך. את מכירה את המקצוע ״מֶחַשֵּׁב״? את יודעת, בן אדם שהתפקיד שלו הוא לחשב.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 2.1, "top": 4.1, "width": 66.7, "height": 90.3 }
        ]
      },
      {
        "image": "assets/panels/072_1.3_oppenheimer-von-neumann-1943.svg",
        "femaleImage": "assets/panels/072_1.3_oppenheimer-von-neumann-1943_female.svg",
        "read": "פון נוימן: אתה תצטרך לבנות מכונה שעושה את זה במקום הבן-אדם. זאת תהיה מכונת חישוב שתוכל לעשות כל חישוב. נקרא לה מחשב אלקטרוני. אולי פעם היא תחליף את הַמֶחַשְּׁבִים, ואז יקראו לה מחשב.",
        "femaleRead": "פון נוימן: את תצטרכי לבנות מכונה שעושה את זה במקום הבן-אדם. זאת תהיה מכונת חישוב שתוכל לעשות כל חישוב. נקרא לה מחשב אלקטרוני. אולי פעם היא תחליף את הַמֶחַשְּׁבִים, ואז יקראו לה מחשב.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 2.1, "top": 4.1, "width": 66.7, "height": 90.3 }
        ]
      },
      {
        "image": "assets/panels/073_1.3_oppenheimer-von-neumann-1943.svg",
        "femaleImage": "assets/panels/073_1.3_oppenheimer-von-neumann-1943_female.svg",
        "read": "פון נוימן: אל תדאג, זה בטח יהיה עוד המון שנים, אז לא יפטרו אותם כל כך מהר.",
        "femaleRead": "פון נוימן: אל תדאגי, זה בטח יהיה עוד המון שנים, אז לא יפטרו אותם כל כך מהר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 2.1, "top": 4.1, "width": 66.7, "height": 90.3 }
        ]
      },
      {
        "image": "assets/panels/074_1.3_oppenheimer-von-neumann-1943.svg",
        "femaleImage": "assets/panels/074_1.3_oppenheimer-von-neumann-1943_female.svg",
        "read": "פון נוימן: אני לא יכול לספר לך כרגע למה צריך את המכונה, אבל תאמין לי, זה חשוב לכל האנושות. אני אתן לך את מה שאתה צריך, אבל אתה תצטרך לעשות הכול לבד. אסור לך לדבר על זה עם אף אחד. אפילו לא עם רוברט.",
        "femaleRead": "פון נוימן: אני לא יכול לספר לך כרגע למה צריך את המכונה, אבל תאמיני לי, זה חשוב לכל האנושות. אני אתן לך את מה שאת צריכה, אבל את תצטרכי לעשות הכול לבד. אסור לך לדבר על זה עם אף אחד. אפילו לא עם רוברט.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 2.1, "top": 4.1, "width": 66.7, "height": 90.3 }
        ]
      }
    ]
  },
  "nand-workshop-1943": {
    "id": "nand-workshop-1943",
    "type": "story",
    "chapterId": "chapter-4",
    "year": "1943",
    "panels": [
      {
        "image": "assets/panels/075_2.1_ch4-intro.svg",
        "femaleImage": "assets/panels/075_2.1_ch4-intro_female.svg",
        "read": "פון נוימן: מצוין. זה המחסן שלנו. תתחיל להכיר את הציוד. אני צריך לרוץ לפגישה עם רוברט.",
        "femaleRead": "פון נוימן: מצוין. זה המחסן שלנו. תתחילי להכיר את הציוד. אני צריך לרוץ לפגישה עם רוברט.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 15.0, "top": 4.1, "width": 20.4, "height": 55.6 }
        ]
      },
      {
        "image": "assets/panels/076_2.1_nand-workshop-1943.svg",
        "read": ""
      },
      {
        "image": "assets/panels/077_2.1_nand-workshop-1943.svg",
        "read": "",
        "hotspot": {
          "action": "next",
          "ariaLabel": "לחץ על נאנד",
          "left": 39,
          "top": 62,
          "width": 20,
          "height": 26
        }
      },
      {
        "image": "assets/panels/078_2.1_nand-workshop-1943.svg",
        "femaleImage": "assets/panels/078_2.1_nand-workshop-1943_female.svg",
        "read": "נאנד: שלום, אני NAND. אני אחד המעגלים הכי פשוטים שיש. אני בנוי רק משתי טריודות ונגד. אבל אפשר לבנות ממני כל מכונת חישוב, אפילו את המחשב שאתה וג'ון מנסים לבנות.",
        "femaleRead": "נאנד: שלום, אני NAND. אני אחד המעגלים הכי פשוטים שיש. אני בנוי רק משתי טריודות ונגד. אבל אפשר לבנות ממני כל מכונת חישוב, אפילו את המחשב שאת וג'ון מנסים לבנות."
      },
      {
        "image": "assets/panels/079_2.1_nand-workshop-1943.svg",
        "read": "נאנד: יש לי שתי כניסות."
      },
      {
        "image": "assets/panels/080_2.1_nand-workshop-1943.svg",
        "read": "נאנד: ויציאה אחת."
      },
      {
        "image": "assets/panels/081_2.1_nand-workshop-1943.svg",
        "read": "נאנד: טוב, האמת היא שאני גם צריך חיבור קבוע למקור מתח."
      },
      {
        "image": "assets/panels/082_2.1_nand-workshop-1943.svg",
        "femaleImage": "assets/panels/082_2.1_nand-workshop-1943_female.svg",
        "read": "נאנד: אבל אתה לא צריך לדאוג לזה, לג'ון יש אנשים שמטפלים בזה.",
        "femaleRead": "נאנד: אבל את לא צריכה לדאוג לזה, לג'ון יש אנשים שמטפלים בזה."
      },
      {
        "image": "assets/panels/083_2.1_nand-workshop-1943.svg",
        "femaleImage": "assets/panels/083_2.1_nand-workshop-1943_female.svg",
        "read": "נאנד: רוצה לדעת מה אני עושה? תנסה לחבר חלק מהכניסות שלי למקור מתח ואת היציאה למנורה. רק אל תתבלבל ביניהם. זה יכול לשרוף אותי.",
        "femaleRead": "נאנד: רוצה לדעת מה אני עושה? תנסי לחבר חלק מהכניסות שלי למקור מתח ואת היציאה למנורה. רק אל תתבלבלי ביניהם. זה יכול לשרוף אותי.",
        "workspaceLaunch": true
      },
      {
        "image": "assets/panels/084_2.1_nand-workshop-1943.svg",
        "read": "נאנד: היום, כדי להרכיב מספר רכיבים אלקטרוניים, צריך לסדר אותנו על גבי כרטיס ולהלחים. עוד מספר עשורים יהיה אפשר לייצר, בעצם להדפיס, אלפים או אפילו מיליונים ממני בבת אחת, מחוברים יחד לפי תכנון מראש וארוזים בקופסה קטנה שנקראת צ'יפ. את הצ'יפים האלה ירכיבו על כרטיסים, ומהם יבנו מחשבים."
      },
      {
        "image": "assets/panels/085_2.1_nand-workshop-1943.svg",
        "read": "נאנד: עכשיו, בשנת 1943, אני די גדול, אבל בעוד מספר שנים יופיעו טריודות חדשות, שמבוססות על מוליכים למחצה ולא על שפופרות ריק. הן נקראות טרנזיסטורים. הן הרבה יותר קטנות, כך שגם אני אקטן בהרבה, ואהפוך גם למהיר בהרבה. עם השנים אני אהפוך לקטן ומהיר עוד יותר, כך שעד סוף המאה ה-20 אני אהיה כל כך קטן שאפשר יהיה לראות אותי רק במיקרוסקופ. זה חשוב, כי צריך אלפים ממני כדי לבנות מחשב פשוט, ומיליונים בשביל מחשב של המאה ה-21."
      }
    ]
  },
  "simple-gates": {
    "id": "simple-gates",
    "type": "story",
    "chapterId": "chapter-5",
    "year": "1943",
    "panels": [
      {
        "image": "assets/panels/086_2.2_simple-gates-01.svg",
        "read": "אני רואה שאתם נהנים, אבל אין לנו זמן לשטויות האלה. אנחנו צריכים להכין כרטיסים. הרבה כרטיסים. הכרטיסים מורכבים מכמה Nand-ים שמחוברים יחד כדי לבצע פעולה מסוימת. אתה יכול לחבר יציאה של Nand אחד לכניסה של Nand אחר, אבל אל תחבר יציאה ליציאה או כניסה לכניסה, שלא תשרוף לי אותם. אתה יכול לחבר אותה יציאה ליותר מכבל אחד, אבל אל תכניס 2 כבלים לאותה הכניסה. לכל כרטיס יש כניסות ויציאות משלו שמתחברות ל-Nand-ים בפנים. אתה יכול להשתמש בכמה Nand-ים שאתה צריך. יש לנו מספיק במחסן. רק אף מילה לאף אחד. כשאתה גומר כרטיס אתה יכול להשתמש בו בכרטיסים אחרים שאתה מכין, כמו שאתה משתמש ב-Nand. אתה לא צריך להכין אותו כל פעם מחדש, פשוט תסמן באיזה כרטיס אתה משתמש. יש לי אנשים שידאגו לזה, רק הם לא צריכים לדעת שזה בא ממך.",
        "femaleImage": "assets/panels/086_2.2_simple-gates-01_female.svg",
        "femaleRead": "אני רואה שאתם נהנים, אבל אין לנו זמן לשטויות האלה. אנחנו צריכים להכין כרטיסים. הרבה כרטיסים. הכרטיסים מורכבים מכמה Nand-ים שמחוברים יחד כדי לבצע פעולה מסוימת. את יכולה לחבר יציאה של Nand אחד לכניסה של Nand אחר, אבל אל תחברי יציאה ליציאה או כניסה לכניסה, שלא תשרפי לי אותם. את יכולה לחבר אותה יציאה ליותר מכבל אחד, אבל אל תכניסי 2 כבלים לאותה הכניסה. לכל כרטיס יש כניסות ויציאות משלו שמתחברות ל-Nand-ים בפנים. את יכולה להשתמש בכמה Nand-ים שאת צריכה. יש לנו מספיק במחסן. רק אף מילה לאף אחד. כשאת גומרת כרטיס את יכולה להשתמש בו בכרטיסים אחרים שאת מכינה, כמו שאת משתמשת ב-Nand. את לא צריכה להכין אותו כל פעם מחדש, פשוט תסמני באיזה כרטיס את משתמשת. יש לי אנשים שידאגו לזה, רק הם לא צריכים לדעת שזה בא ממך.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 15.0, "top": 5.5, "width": 20.0, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/087_2.2_simple-gates-02.svg",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 12.5, "top": 5.5, "width": 32.3, "height": 63.9 }
        ]
      },
      {
        "image": "assets/panels/088_2.2_simple-gates-03.svg",
        "read": "תתחיל מהרשימה הזאת.",
        "femaleImage": "assets/panels/088_2.2_simple-gates-03_female.svg",
        "femaleRead": "תתחילי מהרשימה הזאת.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 12.5, "top": 4.1, "width": 32.3, "height": 65.3 }
        ]
      },
      {
        "image": "assets/panels/089_2.2_simple-gates-04.svg",
        "read": "אני רץ לפגישה עם אד טלר, הפסיכי הזה חושב שהפצצה שאנחנו בונים לא מספיק חזקה, ורוצה לפתח פצצה חזקה יותר. אופס... תשכח מהמשפט האחרון שאמרתי. אתה לא אמור לשמוע את זה.",
        "femaleImage": "assets/panels/089_2.2_simple-gates-04_female.svg",
        "femaleRead": "אני רץ לפגישה עם אד טלר, הפסיכי הזה חושב שהפצצה שאנחנו בונים לא מספיק חזקה, ורוצה לפתח פצצה חזקה יותר. אופס... תשכחי מהמשפט האחרון שאמרתי. את לא אמורה לשמוע את זה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 11.5, "top": 5.5, "width": 34.4, "height": 72.3 }
        ]
      },
      {
        "image": "assets/panels/090_2.2_simple-gates-worktable.svg",
        "read": "",
        "hotspots": [
          {
            "action": "open-note-tasks",
            "ariaLabel": "לחץ על הפתק",
            "left": 14,
            "top": 58,
            "width": 17,
            "height": 15
          },
          {
            "action": "return-to-nand-dialog",
            "ariaLabel": "הקש על Nand",
            "left": 39,
            "top": 59,
            "width": 18,
            "height": 24
          }
        ],
        "returnToNand": true
      }
    ]
  },
  "complex-gates": {
    "id": "complex-gates",
    "type": "story",
    "chapterId": "chapter-6",
    "year": "1943",
    "panels": [
      {
        "image": "assets/panels/091_2.3_intro.svg",
        "read": "פון נוימן: מצוין. עבודה טובה",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 12.5, "top": 6.9, "width": 19.2, "height": 48.6 }
        ]
      },
      {
        "image": "assets/panels/092_2.3_routing-concept.svg",
        "read": "פון נוימן: אנחנו רוצים שהמחשב שלנו יוכל לעשות פעולות שונות. לכן אנחנו רוצים להיות מסוגלים להגיד לו לבחור בין אפשרויות. בשביל זה נבנה שני כרטיסים מיוחדים. בסופו של דבר מדובר בכרטיסים שעושים חישוב רגיל, כמו אלה שכבר בנית. אפשר אפילו לכתוב להם טבלת אמת, אבל הם יאפשרו לנו לבחור בין תוצאות חישוב שונות, או להפעיל כרטיסים שונים, כאילו יש שם איש קטן שמחבר כבלים שונים לפי מה שאומרים לו.",
        "unlocksExplanation": "why-route",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 12.1, "top": 6.9, "width": 19.6, "height": 50.0 }
        ]
      },
      {
        "image": "assets/panels/093_2.3_note-placed.svg",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.6, "top": 6.9, "width": 30.2, "height": 72.3 }
        ]
      },
      {
        "image": "assets/panels/094_2.3_tasks-intro.svg",
        "femaleImage": "assets/panels/094_2.3_tasks-intro_female.svg",
        "read": "פון נוימן: יש פה 2 כרטיסים שאתה צריך לבנות.",
        "femaleRead": "פון נוימן: יש פה 2 כרטיסים שאת צריכה לבנות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 32.1, "height": 72.3 }
        ]
      },
      {
        "image": "assets/panels/095_2.3_feynman-meeting.svg",
        "babyImage": "assets/panels/095_2.3_feynman-meeting_baby.svg",
        "olderImage": "assets/panels/095_2.3_feynman-meeting_older.svg",
        "read": "פון נוימן: אני צריך ללכת לפגישה עם בחור צעיר אחד, קוראים לו דיק פיינמן. הוא טיפוס בלתי נסבל, מתנהג כמו ילד בן 5 ומשוכנע שהוא האיש הכי חכם בעולם, הבעיה היא שהוא כנראה צודק... אולי אני צריך לערוך לכם היכרות בהזדמנות. עכשיו נכנס לו הרעיון שכדאי לספר לסטודנטים שעוזרים כאן עם החישובים מה אנחנו עושים כאן באמת, כדי שיפסיקו להתבטל ויתחילו לעבוד כמו בני אדם. גם כאן הוא כנראה צודק...",
        "babyRead": "פון נוימן: אני צריך ללכת לפגישה עם בחור צעיר אחד, קוראים לו דיק פיינמן. הוא טיפוס בלתי נסבל, מתנהג כמו תינוק ומשוכנע שהוא האיש הכי חכם בעולם, הבעיה היא שהוא כנראה צודק... אולי אני צריך לערוך לכם היכרות בהזדמנות. עכשיו נכנס לו הרעיון שכדאי לספר לסטודנטים שעוזרים כאן עם החישובים מה אנחנו עושים כאן באמת, כדי שיפסיקו להתבטל ויתחילו לעבוד כמו בני אדם. גם כאן הוא כנראה צודק...",
        "olderRead": "פון נוימן: אני צריך ללכת לפגישה עם בחור צעיר אחד, קוראים לו דיק פיינמן. הוא טיפוס בלתי נסבל, מתנהג כמו ילד בן 15 ומשוכנע שהוא האיש הכי חכם בעולם, הבעיה היא שהוא כנראה צודק... אולי אני צריך לערוך לכם היכרות בהזדמנות. עכשיו נכנס לו הרעיון שכדאי לספר לסטודנטים שעוזרים כאן עם החישובים מה אנחנו עושים כאן באמת, כדי שיפסיקו להתבטל ויתחילו לעבוד כמו בני אדם. גם כאן הוא כנראה צודק...",
        "year": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 12.5, "top": 6.9, "width": 20.9, "height": 57.6 }
        ]
      },
      {
        "image": "assets/panels/096_2.3_worktable.svg",
        "read": "",
        "hotspots": [
          {
            "action": "open-routing-note-tasks",
            "ariaLabel": "לחץ על הפתק",
            "left": 14,
            "top": 58,
            "width": 17,
            "height": 15
          },
          {
            "action": "return-to-nand-dialog",
            "ariaLabel": "הקש על Nand",
            "left": 39,
            "top": 59,
            "width": 18,
            "height": 24
          }
        ],
        "returnToNand": true
      }
    ]
  },
  "buses": {
    "id": "buses",
    "type": "story",
    "chapterId": "chapter-7",
    "year": "1943",
    "panels": [
      {
        "image": "assets/panels/097_2.4_intro.svg",
        "read": "פון נוימן: עבודה מצוינת. כל הכרטיסים שבנית טובים מאוד, אבל הם עובדים עם ביטים בודדים. אנחנו צריכים להיות מסוגלים לעבוד עם הרבה ביטים בו זמנית.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.6, "top": 5.5, "width": 20.4, "height": 52.9 }
        ]
      },
      {
        "image": "assets/panels/098_2.4_equipment.svg",
        "read": "פון נוימן: יש לך כאן ציוד שיעזור לך עם זה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.6, "top": 5.5, "width": 20.4, "height": 52.9 }
        ]
      },
      {
        "image": "assets/panels/099_2.4_placing.svg",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 13.5, "top": 5.5, "width": 27.1, "height": 57.0 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 13.5, "top": 5.5, "width": 27.1, "height": 57.0 }
        ]
      },
      {
        "image": "assets/panels/100_2.4_tasks.svg",
        "read": "פון נוימן: והנה עוד כמה משימות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 15.0, "top": 5.5, "width": 20.9, "height": 52.9 }
        ]
      },
      {
        "image": "assets/panels/101_2.4_break.svg",
        "read": "פון נוימן: טוב אני צריך הפסקה. השיחה עם דיק גמרה אותי. הוא באמת טיפוס בלתי נסבל. ממש מוכשר אבל בלתי נסבל. אתה תמשיך לעבוד.",
        "femaleImage": "assets/panels/101_2.4_break_female.svg",
        "femaleRead": "פון נוימן: טוב אני צריך הפסקה. השיחה עם דיק גמרה אותי. הוא באמת טיפוס בלתי נסבל. ממש מוכשר אבל בלתי נסבל. את תמשיכי לעבוד.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 15.0, "top": 6.9, "width": 20.0, "height": 50.0 }
        ]
      },
      {
        "image": "assets/panels/102_2.4_worktable.svg",
        "read": "",
        "hotspots": [
          {
            "action": "buses-note",
            "ariaLabel": "לחץ על הפתק",
            "left": 14,
            "top": 58,
            "width": 17,
            "height": 15
          },
          {
            "action": "return-to-nand-dialog",
            "ariaLabel": "הקש על Nand",
            "left": 39,
            "top": 59,
            "width": 18,
            "height": 24
          },
          {
            "action": "buses-crate-right",
            "ariaLabel": "האגף הימני של הארגז החדש",
            "left": 47,
            "top": 40,
            "width": 8,
            "height": 12
          },
          {
            "action": "buses-crate-left",
            "ariaLabel": "האגף השמאלי של הארגז החדש",
            "left": 55,
            "top": 40,
            "width": 8,
            "height": 12
          }
        ]
      },
      {
        "image": "assets/panels/103_2.4_von-neumann.svg",
        "read": "פון נוימן: שוב אתה משחק במקום לעבוד?",
        "femaleImage": "assets/panels/103_2.4_von-neumann_female.svg",
        "femaleRead": "פון נוימן: שוב את משחקת במקום לעבוד?",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 19.6, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/104_2.4_vn-done.svg",
        "read": "פון נוימן: אהה, גמרת הכול. טוב, עבודה טובה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 21.7, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/105_2.4_vn-multibit.svg",
        "read": "פון נוימן: עכשיו אנחנו צריכים לבנות כרטיסים שיודעים לבחור בין יותר מ-2 אפשרויות. בשביל זה הם יצטרכו יותר מביט בקרה אחד. למשל, כדי לבחור בין 4 אפשרויות אנחנו צריכים 2 ביטים. הראשון בוחר אם אנחנו רוצים אחת משתי האפשרויות הראשונות או אחת משתי האחרונות, והשני בוחר אחת מבין השתיים שבחר הביט הראשון.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 15.0, "top": 6.9, "width": 20.0, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/106_2.4_vn-eight.svg",
        "read": "פון נוימן: תנסה לחשוב כמה ביטים צריך כדי לבחור בין 8 אפשרויות...",
        "femaleImage": "assets/panels/106_2.4_vn-eight_female.svg",
        "femaleRead": "פון נוימן: תנסי לחשוב כמה ביטים צריך כדי לבחור בין 8 אפשרויות...",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 19.6, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/099_2.4_placing.svg",
        "read": ""
      },
      {
        "image": "assets/panels/108_2.4_fermi.svg",
        "read": "פון נוימן: הנה המשימות שלך. אני צריך לפגוש את אנריקו פרמי, הוא בדיוק הגיע משיקגו. עכשיו הם צריכים להעתיק את הכור שהוא בנה שם לכאן, ובקנה מידה גדול יותר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 15.0, "top": 6.9, "width": 20.0, "height": 55.6 }
        ]
      },
      {
        "image": "assets/panels/109_2.4_worktable-next.svg",
        "read": "",
        "hotspots": [
          {
            "action": "buses-note",
            "ariaLabel": "לחץ על הפתק",
            "left": 14,
            "top": 58,
            "width": 17,
            "height": 15
          },
          {
            "action": "return-to-nand-dialog",
            "ariaLabel": "הקש על Nand",
            "left": 39,
            "top": 59,
            "width": 18,
            "height": 24
          },
          {
            "action": "buses-crate-right",
            "ariaLabel": "האגף הימני של הארגז החדש",
            "left": 47,
            "top": 40,
            "width": 8,
            "height": 12
          },
          {
            "action": "buses-crate-left",
            "ariaLabel": "האגף השמאלי של הארגז החדש",
            "left": 55,
            "top": 40,
            "width": 8,
            "height": 12
          }
        ]
      },
      {
        "image": "assets/panels/110_2.4_vn-midnight.svg",
        "read": "פון נוימן: עבודה מצוינת. עכשיו כבר חצות. אתה יכול ללכת לישון. נמשיך לעבוד מחר ב-8 בבוקר. אנחנו צריכים ללמד את המחשב שלנו לעבוד עם מספרים, ולא סתם עם ביטים. אני צריך שתיזכר איך עושים פעולות חשבון עם מספרים גדולים.",
        "femaleImage": "assets/panels/110_2.4_vn-midnight_female.svg",
        "femaleRead": "פון נוימן: עבודה מצוינת. עכשיו כבר חצות. את יכולה ללכת לישון. נמשיך לעבוד מחר ב-8 בבוקר. אנחנו צריכים ללמד את המחשב שלנו לעבוד עם מספרים, ולא סתם עם ביטים. אני צריך שתיזכרי איך עושים פעולות חשבון עם מספרים גדולים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 21.7, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/111_2.4_vn-library.svg",
        "read": "פון נוימן: מחר ב-7 בבוקר גש לספרייה ועבור על הספר באריתמטיקה של סטון-מיילס כדי שתהיה מוכן.",
        "femaleImage": "assets/panels/111_2.4_vn-library_female.svg",
        "femaleRead": "פון נוימן: מחר ב-7 בבוקר גשי לספרייה ועברי על הספר באריתמטיקה של סטון-מיילס כדי שתהיי מוכנה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/112_2.4_night.svg",
        "read": ""
      }
    ]
  },
  "arithmetic": {
    "id": "arithmetic",
    "type": "story",
    "chapterId": "chapter-8",
    "year": "07:15",
    "panels": [
      {
        "image": "assets/panels/113_2.5_library.svg",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "losAlamos", "ariaLabel": "לוס אלמוס", "left": 39.2, "top": 22.7, "width": 21.1, "height": 10.4 }
        ]
      },
      {
        "image": "assets/panels/114_2.5_library-inside-v2.svg",
        "read": "",
        "comment": "Click-zones live in 114_2.5_library-inside-v2.svg (editable in Inkscape). The 6 reference links are 'object' rects; the Stone-Millis book is an 'action' rect whose geometry is synced onto this button. The position below is only a fallback for when the SVG script has not posted yet.",
        "hotspots": [
          { "ariaLabel": "מחברת האריתמטיקה", "action": "stone-millis-book", "left": 66.6, "top": 42.7, "width": 12.2, "height": 35.1 }
        ]
      },
      {
        "image": "assets/panels/115_2.5_library-vn.svg",
        "year": "07:55",
        "read": "פון נוימן: אני מקווה שעברת על החומר כמו שצריך. בוא, יש לנו הרבה עבודה.",
        "femaleImage": "assets/panels/115_2.5_library-vn_female.svg",
        "femaleRead": "פון נוימן: אני מקווה שעברת על החומר כמו שצריך. בואי, יש לנו הרבה עבודה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 17.7, "top": 26.4, "width": 19.8, "height": 54.1 }
        ]
      },
      {
        "image": "assets/panels/116_2.5_binary-1.svg",
        "year": "1943",
        "read": "פון נוימן: אני צריך לספר לך איך מכונות חישוב עובדות עם מספרים. זה לא נוח לעבוד עם ספרות. אנחנו מעדיפים לעבוד עם ביטים. לביט יש רק שתי אפשרויות: 0 ו-1. כך שעם ביט אחד אפשר לכתוב רק את המספרים האלה. אם אנחנו רוצים לכתוב את 2 אנחנו נצטרך ביט נוסף. בדיוק כמו שכשמשתמשים בספרות אנחנו צריכים ספרה נוספת למספרים שגדולים מ-9.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.6, "top": 5.5, "width": 20.4, "height": 52.9 }
        ]
      },
      {
        "image": "assets/panels/117_2.5_binary-2.svg",
        "year": "1943",
        "read": "פון נוימן: השיטה לכתוב מספרים עם ביטים נקראת השיטה הבינרית, כתיבה בבסיס ספירה 2. היא דומה לשיטה העשרונית שאתה מכיר אבל הבסיס הוא 2 במקום 10. כשכותבים בשיטה הבינרית הספרה הימנית ביותר היא ספרת האחדות (כמו בשיטה העשרונית). הספרה הבאה מימין היא ספרת ה-2, אחריה ספרת ה-4 אז ספרת ה-8 וכך הלאה (כל פעם מכפילים פי-2). כל ספרה היא בעצם ביט (היא יכולה להיות רק 0 או 1). למשל המספר 101 בשיטה הבינרית הוא 5: ה-1 הימני מייצג 1, ה-0 שאחריו מייצג 0 פעמים 2 (שהם 0) וה-1 שאחריו מייצג 4. דוגמה נוספת היא המספר 111 שהוא המספר התלת-ספרתי הגדול ביותר בשיטה הבינרית. הוא למעשה המספר 1+2+4=7. בשביל לכתוב 8 יש צורך בספרה נוספת: 1000. באופן כללי התפקיד של כל ספרה הוא פי 2 יותר מאשר של הספרה הקודמת, בדיוק כמו שבשיטה העשרונית התפקיד של כל ספרה הוא פי-10 יותר משל הספרה הקודמת.",
        "femaleImage": "assets/panels/117_2.5_binary-2_female.svg",
        "femaleRead": "פון נוימן: השיטה לכתוב מספרים עם ביטים נקראת השיטה הבינרית, כתיבה בבסיס ספירה 2. היא דומה לשיטה העשרונית שאת מכירה אבל הבסיס הוא 2 במקום 10. כשכותבים בשיטה הבינרית הספרה הימנית ביותר היא ספרת האחדות (כמו בשיטה העשרונית). הספרה הבאה מימין היא ספרת ה-2, אחריה ספרת ה-4 אז ספרת ה-8 וכך הלאה (כל פעם מכפילים פי-2). כל ספרה היא בעצם ביט (היא יכולה להיות רק 0 או 1). למשל המספר 101 בשיטה הבינרית הוא 5: ה-1 הימני מייצג 1, ה-0 שאחריו מייצג 0 פעמים 2 (שהם 0) וה-1 שאחריו מייצג 4. דוגמה נוספת היא המספר 111 שהוא המספר התלת-ספרתי הגדול ביותר בשיטה הבינרית. הוא למעשה המספר 1+2+4=7. בשביל לכתוב 8 יש צורך בספרה נוספת: 1000. באופן כללי התפקיד של כל ספרה הוא פי 2 יותר מאשר של הספרה הקודמת, בדיוק כמו שבשיטה העשרונית התפקיד של כל ספרה הוא פי-10 יותר משל הספרה הקודמת.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.6, "top": 5.5, "width": 20.4, "height": 52.9 }
        ]
      },
      {
        "image": "assets/panels/118_2.5_binary-3.svg",
        "year": "1943",
        "read": "פון נוימן: כדי לציין שאנחנו כותבים מספר בשיטה הבינרית אנחנו מוסיפים 2 קטן בתחתית המספר. למשל 110₂=6.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.6, "top": 5.5, "width": 20.4, "height": 52.9 }
        ]
      },
      {
        "image": "assets/panels/119_2.5_workshop-vn.svg",
        "year": "1943",
        "read": "פון נוימן: יש כאן כמה תרגילים על השיטה הבינרית. לפני שאתה מלמד את המחשב לעבוד עם השיטה הבינרית, כדאי שתכיר אותה טוב בעצמך. אני הולך עכשיו לפגוש את נילס בוהר. הוא הגיע מאנגליה. מזל שהוא הצליח לצאת מדנמרק ברגע האחרון.",
        "femaleImage": "assets/panels/119_2.5_workshop-vn_female.svg",
        "femaleRead": "פון נוימן: יש כאן כמה תרגילים על השיטה הבינרית. לפני שאת מלמדת את המחשב לעבוד עם השיטה הבינרית, כדאי שתכירי אותה טוב בעצמך. אני הולך עכשיו לפגוש את נילס בוהר. הוא הגיע מאנגליה. מזל שהוא הצליח לצאת מדנמרק ברגע האחרון.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "comment": "Before the booklet, von Neumann points the learner to Naomi Livesay next door (same art and bubble as 119_2.5_workshop-vn).",
        "image": "assets/panels/120_2.5_naomi-help.svg",
        "year": "1943",
        "read": "אם אתה מסתבך, אתה יכול לגשת לנעמי לייבסיי בחדר השכן. היא אחראית על הכשרת הַמֶחַשְּׁבִים שלנו. היא תוכל לעזור לך.",
        "femaleImage": "assets/panels/120_2.5_naomi-help_female.svg",
        "femaleRead": "אם את מסתבכת, את יכולה לגשת לנעמי לייבסיי בחדר השכן. היא אחראית על הכשרת הַמֶחַשְּׁבִים שלנו. היא תוכל לעזור לך.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/121_2.5_trust-her.svg",
        "year": "1943",
        "read": "אפשר לסמוך עליה. היא לא תשאל אותך מה אתה עושה כאן, ואתה אל תספר.",
        "femaleImage": "assets/panels/121_2.5_trust-her_female.svg",
        "femaleRead": "אפשר לסמוך עליה. היא לא תשאל אותך מה את עושה כאן, ואת אל תספרי.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/122_2.5_manage-alone.svg",
        "year": "1943",
        "read": "תנסה להסתדר בלי עזרה, שכמה שפחות אנשים יראו אותך",
        "femaleImage": "assets/panels/122_2.5_manage-alone_female.svg",
        "femaleRead": "תנסי להסתדר בלי עזרה, שכמה שפחות אנשים יראו אותך",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/123_2.5_workshop.svg",
        "year": "1943",
        "read": "",
        "comment": "Click-zones live in 123_2.5_workshop.svg (editable in Inkscape). Object rects link to reference articles; the action rects (binary-booklet, the bus/splitter crates and the NAND) get their precise geometry from the SVG — the percentages below are fallbacks before the SVG posts. The bus/splitter/NAND zones are reused from the 2.4 worktable (same image); the table zone is injected by warehouse-hotspots.js.",
        "hotspots": [
          { "ariaLabel": "חוברת התרגילים", "action": "binary-booklet", "left": 58.4, "top": 73.7, "width": 11.4, "height": 11.5 },
          { "ariaLabel": "הקש על Nand", "action": "return-to-nand-dialog", "left": 39, "top": 59, "width": 18, "height": 24 },
          { "ariaLabel": "האגף הימני של הארגז החדש", "action": "buses-crate-right", "left": 47, "top": 40, "width": 8, "height": 12 },
          { "ariaLabel": "האגף השמאלי של הארגז החדש", "action": "buses-crate-left", "left": 55, "top": 40, "width": 8, "height": 12 }
        ]
      },
      {
        "comment": "The bits-range dialogue, shown once right after all binary-booklet tasks are completed (see binWalkthroughFinish). Each slide is its own SVG whose speech text is baked into the art (read is the TTS narration); two of them gate advancement behind a numeric answer.",
        "image": "assets/panels/124_2.5_bits-1.svg",
        "year": "1943",
        "read": "מצוין, אני רואה שהבנת את הפרינציפ. עכשיו צריך ללמד את זה את המחשב שלנו. אנחנו יכולים לייצג מספרים באמצעות רצף של ביטים. אם אנחנו רוצים לבנות כרטיס שיבצע פעולה עם מספרים, אנחנו נכניס לתוכו בסים שייצגו מספרים. בס ברוחב 4 יכול לייצג מספר 4 ספרתי בשיטה הבינרית. אני לא בטוח שזה מספיק לנו. מה המספר הכי גדול שאפשר לייצג כך?",
        "question": { "answer": 15, "wrong": "אני לא חושב" },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/125_2.5_bits-2.svg",
        "year": "1943",
        "read": "נכון. המספר החמש ספרתי הכי קטן הוא 10000 בבינרית שזה בעצם 16. לכן המספר הארבע ספרתי הכי גדול, הוא אחד פחות מזה 1111 בבינרית שזה בעצם 15.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/126_2.5_bits-3.svg",
        "year": "1943",
        "read": "זה ממש לא מספיק לנו. אנחנו צריכים לפעמים מספרים בגודל של עשרות אלפים. אני מניח שמספרים עד 50,000 יספיקו לנו. כמה ביטים נצטרך בשביל זה?",
        "question": { "answer": 16, "wrong": "אני לא חושב" },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/127_2.5_bits-4.svg",
        "year": "1943",
        "read": "נכון. עם 10 ביטים אפשר לייצג 1024 מספרים שזה בערך 1000. לאחר מכן כל ביט מכפיל פי-2, לכן עם 15 ביטים אפשר לייצג בערך 32,000 מספרים, שזה עוד לא מספיק לנו. אבל עם 16 ביטים אפשר לייצג 64,000 מספרים שזה כבר סבבה בינתיים.",
        "unlocksExplanation": "words-bytes",
        "cornerLink": { "text": "ג'ון לא אמר לך את כל האמת. רוצה לדעת את האמת? לחץ כאן", "action": "open-words-bytes" },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/128_2.5_bits-5.svg",
        "year": "1943",
        "read": "כשאני מדבר על מספרים 16 ספרתיים אני כמובן כולל גם מספרים עם פחות ספרות, פשוט אפשר לכתוב 0 בספרות שלא מופיעות. אפשר לעשות את זה גם בשיטה העשרונית. למשל, לכתוב 032 במקום 32. ביום יום זה לא מקובל, כי ה-0 סתם נראה מיותר, אבל בעולם של מכונות חישוב, זה מאוד נוח, כי המכונות שלנו עובדות עם מספר קבוע של ספרות, אנחנו הרי לא רוצים לחבר כל פעם את החוטים מחדש. לכן, אנחנו קובעים מראש את מספר הספרות וכותבים 0 בספרות שלא צריך. אנחנו גם מקפידים שלא לחרוג ממספר הספרות שקבענו.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/129_2.5_add-1.svg",
        "year": "1943",
        "read": "פעולת החשבון הכי בסיסית היא חיבור. אנחנו רוצים לבנות כרטיס שמחבר 2 מספרים. הוא יקבל 2 בסים של 16 ביטים (שמייצגים 2 מספרים) ויוציא בס של 16 ביטים (שמייצג את הסכום שלהם). אנחנו נעשה את זה בדיוק כמו שאתה עשית כשחישבת סכום של 2 מספרים בטור. השלב הבסיסי הוא לחבר 2 ספרות. שים לב שהתוצאה יכולה להיות דו ספרתית. יש לה ספרת אחדות וספרת 2. בספרת האחדות נשתמש כמו שהיא, ואת ספרת ה-2 נעביר הלאה לספרה הבאה. קוראים לספרה שמעבירים הלאה נשיאה ובאנגלית carry.",
        "femaleImage": "assets/panels/129_2.5_add-1_female.svg",
        "femaleRead": "פעולת החשבון הכי בסיסית היא חיבור. אנחנו רוצים לבנות כרטיס שמחבר 2 מספרים. הוא יקבל 2 בסים של 16 ביטים (שמייצגים 2 מספרים) ויוציא בס של 16 ביטים (שמייצג את הסכום שלהם). אנחנו נעשה את זה בדיוק כמו שאת עשית כשחישבת סכום של 2 מספרים בטור. השלב הבסיסי הוא לחבר 2 ספרות. שימי לב שהתוצאה יכולה להיות דו ספרתית. יש לה ספרת אחדות וספרת 2. בספרת האחדות נשתמש כמו שהיא, ואת ספרת ה-2 נעביר הלאה לספרה הבאה. קוראים לספרה שמעבירים הלאה נשיאה ובאנגלית carry.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/130_2.5_add-2.svg",
        "year": "1943",
        "read": "הבעיה היא שכרטיס שמחבר 2 ספרות לא מספיק לנו. כי לאחר שנחבר את ספרת האחדות, נצטרך גם להתמודד עם ה-carry הקודם. לכן אנו צריכים לבנות גם כרטיס שמחבר 3 ספרות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/131_2.5_add-3.svg",
        "year": "1943",
        "read": "אחרי שהוא יהיה מוכן יהיה אפשר לבנות כרטיס שמחבר מספרים רב ספרתיים (במקרה שלנו 16 ספרתיים בכתיבה בינרית).",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "image": "assets/panels/132_2.5_add-4.svg",
        "year": "1943",
        "read": "יש רק בעיה קטנה אחת: סכום של שני מספרים 16 ספרתיים הוא לעיתים 17 ספרתי. אנחנו נתעלם מהספרה המובילה, כי במחשב כל החיבורים קבועים, ואנחנו לא יכולים להרחיב אותם עד אינסוף. כל עוד כל המספרים המעורבים (כולל התוצאה) לא יעלו על 64,000, זה יהיה בסדר. אם נעבור את הגודל המותר זה יוביל לתקלה שנקראת גלישה נומרית (Integer overflow). ננסה להימנע מזה...",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 6.9, "width": 20.9, "height": 54.2 }
        ]
      },
      {
        "comment": "Wordless beat: von Neumann picks up the note to hand over the tasks.",
        "image": "assets/panels/133_2.5_handover.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 17.1, "top": 6.9, "width": 27.1, "height": 66.7 }
        ]
      },
      {
        "comment": "Von Neumann in the doorway, handing over the tasks.",
        "image": "assets/panels/134_2.5_doorway.svg",
        "year": "1943",
        "read": "טוב, הנה המשימות שלך.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 15.0, "top": 6.9, "width": 20.0, "height": 52.9 }
        ]
      },
      {
        "comment": "Von Neumann leaves the binary→decimal converter devices for checking work.",
        "image": "assets/panels/135_2.5_converters.svg",
        "year": "1943",
        "read": "אני משאיר לך כאן מכשירים שממירים בסים עם מספרים בינריים למספרים עשרוניים. תוכל להשתמש בהם בשביל לבדוק את מה שאתה עושה.",
        "femaleImage": "assets/panels/135_2.5_converters_female.svg",
        "femaleRead": "אני משאיר לך כאן מכשירים שממירים בסים עם מספרים בינריים למספרים עשרוניים. תוכלי להשתמש בהם בשביל לבדוק את מה שאת עושה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Von Neumann's farewell before leaving for Bohr (moved out of the doorway slide).",
        "image": "assets/panels/136_2.5_farewell.svg",
        "year": "1943",
        "read": "אני צריך לחזור לנילס. יש לו רעיון הזוי לחלוק עם הקומוניסטים את הפרויקט שלנו. אני צריך להוריד אותו מזה, ומהר. אומנם עכשיו יש לנו אויב משותף, אבל סטלין לא הרבה פחות גרוע מהיטלר, וזה יהיה אסון לתת לו נשק כזה, גם אם זה יקדם אותנו קצת בפרויקט. מצד שני קשה לשפוט את נילס, הוא היה בדנמרק כשהנאצים נכנסו ושמע מקרוב על הזוועות של הנאצים שעליהם אנחנו שומעים מרחוק.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "comment": "The empty arithmetic worktable. Click-zones mirror panel107, plus a (not-yet-implemented) tasks-note zone. These are fallback percentages until a hotspot-carrying SVG is authored.",
        "image": "assets/panels/137_2.5_worktable.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "ariaLabel": "פתק המשימות", "action": "arith-tasks-note", "left": 18, "top": 65, "width": 15, "height": 15 },
          { "ariaLabel": "הממיר העליון (בינרי לעשרוני)", "action": "arith-converter-in", "left": 1.5, "top": 45, "width": 10, "height": 7 },
          { "ariaLabel": "הממיר התחתון (עשרוני לבינרי)", "action": "arith-converter-out", "left": 0, "top": 52.5, "width": 15, "height": 11 },
          { "ariaLabel": "חוברת התרגילים", "action": "binary-booklet", "left": 58.4, "top": 73.7, "width": 11.4, "height": 11.5 },
          { "ariaLabel": "הקש על Nand", "action": "return-to-nand-dialog", "left": 39, "top": 59, "width": 18, "height": 24 },
          { "ariaLabel": "האגף הימני של הארגז החדש", "action": "buses-crate-right", "left": 47, "top": 40, "width": 8, "height": 12 },
          { "ariaLabel": "האגף השמאלי של הארגז החדש", "action": "buses-crate-left", "left": 55, "top": 40, "width": 8, "height": 12 }
        ]
      }
    ]
  },
  "alu": {
    "id": "alu",
    "type": "story",
    "chapterId": "chapter-9",
    "year": "1943",
    "panels": [
      {
        "comment": "Chapter 2.6 (ALU) opening: von Neumann speech over the reused 2.5 farewell room. Speech is baked into each SVG; read is the TTS narration.",
        "image": "assets/panels/138_2.6_alu-1.svg",
        "year": "1943",
        "read": "מצוין. עבודה טובה. עכשיו יש לנו מכונה שמחברת מספרים. אנחנו נצטרך עוד מכונות שעושות עוד חישובים. אנחנו רוצים לבנות מכונה אחת שתעשה את כל החישובים שנצטרך. היא תקבל את המספרים שעליהם אנחנו רוצים לעשות את החישוב ובס נוסף שיגיד לה איזה חישוב לעשות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "image": "assets/panels/139_2.6_alu-2.svg",
        "year": "1943",
        "read": "תזכור, בפועל המכונה לא באמת בוחרת שום דבר. היא עושה את כל החישובים ובסוף רק אחד מהם יוצא. כמו שאתה זוכר יש לנו כרטיס שיכול \"לבחור\" בין אפשרויות. זה עדיין לא המחשב שאנחנו רוצים לעשות, כי המכונה הזאת תוכל לבצע רק חישובים פשוטים - של צעד אחד. וצריך \"להגיד\" לה לעשות כל חישוב בנפרד. היא יותר דומה למחשבון. אבל זה צעד חשוב בבניית המחשב. בסופו של דבר כל חישוב מורכב בנוי מהרבה צעדים פשוטים.",
        "femaleImage": "assets/panels/139_2.6_alu-2_female.svg",
        "femaleRead": "תזכרי, בפועל המכונה לא באמת בוחרת שום דבר. היא עושה את כל החישובים ובסוף רק אחד מהם יוצא. כמו שאת זוכרת יש לנו כרטיס שיכול \"לבחור\" בין אפשרויות. זה עדיין לא המחשב שאנחנו רוצים לעשות, כי המכונה הזאת תוכל לבצע רק חישובים פשוטים - של צעד אחד. וצריך \"להגיד\" לה לעשות כל חישוב בנפרד. היא יותר דומה למחשבון. אבל זה צעד חשוב בבניית המחשב. בסופו של דבר כל חישוב מורכב בנוי מהרבה צעדים פשוטים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "image": "assets/panels/140_2.6_alu-3.svg",
        "year": "1943",
        "read": "נקרא לה ALU ראשי תיבות באנגלית של \"יחידה לוגית אריתמטית\". היא תוכל לעשות פעולות אריתמטיות כמו חיבור ופעולות לוגיות כמו AND.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "comment": "Von Neumann leans over the worktable placing the ALU tasks note. No speech bubble.",
        "image": "assets/panels/141_2.6_alu-handover.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 17.7, "top": 8.3, "width": 27.1, "height": 61.1 }
        ]
      },
      {
        "comment": "Von Neumann's farewell (reused 2.5 farewell room) as he hands over the ALU tasks and leaves.",
        "image": "assets/panels/142_2.6_alu-farewell.svg",
        "year": "1943",
        "read": "הנה המשימות שלך. אני צריך לחזור לעבודה. סוף-סוף חזרו התוצאות של החישוב שביקשתי, ואני יכול להמשיך לעבוד על ניתוח של תנועת הגזים בפיצוץ. זה פיצוץ רגיל, אבל אנחנו צריכים לדעת לכוון אותו במדויק כדי לגרום ל.... טוב לא משנה....",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "comment": "The ALU worktable. Same room and click-zones as panel119, but the tasks note opens the 2.6 ALU list (alu-tasks-note).",
        "image": "assets/panels/143_2.6_alu-worktable.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "ariaLabel": "פתק המשימות", "action": "alu-tasks-note", "left": 18, "top": 65, "width": 15, "height": 15 },
          { "ariaLabel": "הממיר העליון (בינרי לעשרוני)", "action": "arith-converter-in", "left": 1.5, "top": 45, "width": 10, "height": 7 },
          { "ariaLabel": "הממיר התחתון (עשרוני לבינרי)", "action": "arith-converter-out", "left": 0, "top": 52.5, "width": 15, "height": 11 },
          { "ariaLabel": "חוברת התרגילים", "action": "binary-booklet", "left": 58.4, "top": 73.7, "width": 11.4, "height": 11.5 },
          { "ariaLabel": "הקש על Nand", "action": "return-to-nand-dialog", "left": 39, "top": 59, "width": 18, "height": 24 },
          { "ariaLabel": "האגף הימני של הארגז החדש", "action": "buses-crate-right", "left": 47, "top": 40, "width": 8, "height": 12 },
          { "ariaLabel": "האגף השמאלי של הארגז החדש", "action": "buses-crate-left", "left": 55, "top": 40, "width": 8, "height": 12 }
        ]
      },
      {
        "comment": "Reached after ALL the 2.6 ALU cards are built: von Neumann back in the doorway, the room as it was before the tasks. His 'you built an ALU' monologue runs over four slides (126, 126b, 126c, 126d) — same art and same balloon, only the text changes. Speech is baked into each SVG.",
        "image": "assets/panels/144_2.6_alu-done-1.svg",
        "year": "1943",
        "read": "מצוין, בנית ALU, זאת לא סתם מכונה שעושה חישוב אחד, אלא ממש מכונה שאפשר להגיד לה איזה חישוב היא תעשה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "comment": "The monologue continues: what the ALU's control bus IS — the 12-bit \"instructions\".",
        "image": "assets/panels/145_2.6_alu-instructions.svg",
        "year": "1943",
        "read": "בס הבקרה של ה-ALU נקרא \"הוראות\", כי הוא מורה לו איזה חישוב לעשות. ההוראות של ה-ALU שלנו מורכבות מ-12 ביטים. הן יכולות לבחור על איזה 2 מתוך שלוש הכניסות של ה-ALU תתבצע הפעולה. הן גם יכולות לבחור שלא תתבצע פעולה כלל ובמקום זה ה-ALU יוציא את ההוראות עצמן, אבל הכי חשוב, הן מאפשרות לבחור בין 64 פעולות ולבצע אותן על שני בסים של 16 ביט כל אחד.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "comment": "And what those 64 operations are worth: some duplicates, some odd ones, still plenty that matter.",
        "image": "assets/panels/146_2.6_alu-operations.svg",
        "year": "1943",
        "read": "חלק מ-64 הפעולות האלה זהות זו לזו, חלקן מוזרות וכנראה לא שימושיות, אבל אחרי כל זה אנחנו עדיין נשארים עם לא מעט פעולות שימושיות שיאפשרו לנו לבצע חישובים מסובכים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "comment": "The closing beat of the monologue: not a computer yet, but progress.",
        "image": "assets/panels/147_2.6_alu-progress.svg",
        "year": "1943",
        "read": "ה-ALU הוא עדיין לא מחשב שיכול לעשות חישובים רב שלביים, אבל זאת התקדמות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "comment": "Second half of the monologue: the teaser about subtraction, leading into the (still to be scripted) inactive workbench with side bubbles.",
        "image": "assets/panels/148_2.6_alu-done-2.svg",
        "year": "1943",
        "read": "אתה אולי שאלת את עצמך איך עושים חיסור, זו הרי פעולה לא פחות חשובה מחיבור. הנה תראה משהו מגניב:",
        "femaleImage": "assets/panels/148_2.6_alu-done-2_female.svg",
        "femaleRead": "את אולי שאלת את עצמך איך עושים חיסור, זו הרי פעולה לא פחות חשובה מחיבור. הנה תראי משהו מגניב:",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      }
    ]
  },
  "flipflop": {
    "id": "flipflop",
    "type": "story",
    "chapterId": "chapter-10",
    "year": "1943",
    "panels": [
      {
        "comment": "Chapter 3.1 (part 3, memory) opening: von Neumann back in the warehouse, introducing the need for memory (speech baked into the SVG). Reached after the subtraction demo.",
        "image": "assets/panels/149_3.1_memory.svg",
        "year": "1943",
        "read": "טוב, נפסיק לברבר ונמשיך לעבוד. כדי שהמחשב שלנו יוכל לבצע חישובים מסובכים הוא צריך אפשרות לזכור את מה שהוא עושה. בשביל זה הוא צריך זיכרון. עד עכשיו כל הכרטיסים שבנינו ידעו לבצע חישוב אבל לא ידעו לשמור שום דבר. אנחנו צריכים לבנות כרטיסים שיכולים לשמור משהו. זאת אומרת שחוץ מכניסות ויציאות הם יוכלו להימצא גם במצבים שונים ונוכל להעביר אותם ממצב למצב על ידי שינוי הכניסות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "comment": "Chapter 3.1: how to build memory - feedback (connect outputs back to inputs) and the idea that NANDs have propagation delay. Same raster as panel128 (reuses panel118c), fresh baked bubble.",
        "image": "assets/panels/150_3.1_feedback.svg",
        "year": "1943",
        "read": "הדרך לעשות את זה היא לחבר יציאות חזרה לכניסות, כך שנוצר מעין מעגל. שים לב, ה-NANDים ברכיבים השונים לא מגיבים מיד. אם אתה משנה את הכניסה לוקח זמן מה עד שהיציאה משתנה בהתאם.",
        "femaleImage": "assets/panels/150_3.1_feedback_female.svg",
        "femaleRead": "הדרך לעשות את זה היא לחבר יציאות חזרה לכניסות, כך שנוצר מעין מעגל. שימי לב, ה-NANDים ברכיבים השונים לא מגיבים מיד. אם את משנה את הכניסה לוקח זמן מה עד שהיציאה משתנה בהתאם.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
      {
        "comment": "Chapter 3.1: hand-off to the workbench - try connecting a NOT in a loop. Leads into the clocked (sequential) scenario workbench. Same raster as panel128.",
        "image": "assets/panels/151_3.1_try-not-loop.svg",
        "year": "1943",
        "read": "הנה, תנסה לחבר את ה-NOT במעגל.",
        "femaleImage": "assets/panels/151_3.1_try-not-loop_female.svg",
        "femaleRead": "הנה, תנסי לחבר את ה-NOT במעגל.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 16.2, "top": 6.9, "width": 18.8, "height": 52.9 }
        ]
      },
    ]
  },
  "registers": {
    "id": "registers",
    "type": "story",
    "chapterId": "chapter-11",
    "year": "1943",
    "panels": [
      {
        "comment": "Chapter 3.1 warehouse epilogue (reached AFTER the clocked table collapses the MUX-latch into a single FF card, via finishMuxDemo → exitFlipflopToWarehouse). Von Neumann in the doorway looking at the FF on the worktable: one bit of memory is not enough.",
        "image": "assets/panels/152_3.2_more-memory.svg",
        "year": "1943",
        "read": "טוב, יש לנו המון עבודה. לא יספיק לנו ליצור זיכרון של ביט אחד. צריך הרבה יותר זיכרון.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Wordless beat: von Neumann leans over the worktable and lays down a card (a 16-bit register) next to the flip-flop.",
        "image": "assets/panels/153_3.2_place-card.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 17.7, "top": 8.3, "width": 26.5, "height": 54.2 }
        ]
      },
      {
        "comment": "Back to the doorway pose (reuses panel131's raster): the card he laid down is a 16-bit memory — and it has a name, רגיסטר / אוגר. The basic unit of information the machine works with.",
        "image": "assets/panels/154_3.2_sixteen-bits.svg",
        "year": "1943",
        "read": "תתחיל מזה. זה כרטיס שיודע לשמור 16 ביטים. קוראים לכרטיס כזה \"רגיסטר\" (בעברית \"אוגר\"). כמו שאמרנו קודם, אנחנו נשתמש ב-16 ביטים בשביל לשמור מספרים. ובכלל, זאת תהיה היחידה הבסיסית של מידע שהמחשב שלנו עובד איתה.",
        "femaleImage": "assets/panels/154_3.2_sixteen-bits_female.svg",
        "femaleRead": "תתחילי מזה. זה כרטיס שיודע לשמור 16 ביטים. קוראים לכרטיס כזה \"רגיסטר\" (בעברית \"אוגר\"). כמו שאמרנו קודם, אנחנו נשתמש ב-16 ביטים בשביל לשמור מספרים. ובכלל, זאת תהיה היחידה הבסיסית של מידע שהמחשב שלנו עובד איתה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Von Neumann's parting line before going back to work (reuses panel131's raster).",
        "image": "assets/panels/155_3.2_back-to-work.svg",
        "year": "1943",
        "read": "אני חוזר לעבודה. סוף סוף לא צריך לחכות המון זמן לחישובים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Chapter 3.2 memory worktable: the tasks note opens the memory-card list (Register4 → Register), and the נעץ (nail) box has its own optional monologue. The REAL geometry lives in the panel SVG (hotspot-action-* rects, editable in Inkscape) and is posted to the app; the percentages below are only the fallback used until that message arrives.",
        "image": "assets/panels/156_3.2_memory-worktable.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "ariaLabel": "פתק המשימות", "action": "memory-tasks-note", "left": 23, "top": 66, "width": 10, "height": 9 },
          { "ariaLabel": "קופסת הנעצים", "action": "nail-box", "left": 58, "top": 56, "width": 12, "height": 10 },
          { "ariaLabel": "הממיר העליון (בינרי לעשרוני)", "action": "arith-converter-in", "left": 1.5, "top": 45, "width": 10, "height": 7 },
          { "ariaLabel": "הממיר התחתון (עשרוני לבינרי)", "action": "arith-converter-out", "left": 0, "top": 52.5, "width": 15, "height": 11 },
          { "ariaLabel": "חוברת התרגילים", "action": "binary-booklet", "left": 58.4, "top": 73.7, "width": 11.4, "height": 11.5 },
          { "ariaLabel": "הקש על Nand", "action": "return-to-nand-dialog", "left": 39, "top": 59, "width": 18, "height": 24 },
          { "ariaLabel": "האגף הימני של הארגז החדש", "action": "buses-crate-right", "left": 47, "top": 40, "width": 8, "height": 12 },
          { "ariaLabel": "האגף השמאלי של הארגז החדש", "action": "buses-crate-left", "left": 55, "top": 40, "width": 8, "height": 12 }
        ]
      },
      {
        "comment": "Reached AFTER both memory cards (Register4, Register) are built (completion-gating wired with the task build). Von Neumann standing in the doorway (reuses panel131's raster): good work, it's past midnight, get some sleep.",
        "image": "assets/panels/157_3.2_good-work.svg",
        "year": "1943",
        "read": "אני רואה שהסתדרת עם הרגיסטרים. עבודה טובה. הספקנו היום הרבה. שוב אחרי חצות. לך לישון. מחר מתחילים לעבוד ב-7:30.",
        "femaleImage": "assets/panels/157_3.2_good-work_female.svg",
        "femaleRead": "אני רואה שהסתדרת עם הרגיסטרים. עבודה טובה. הספקנו היום הרבה. שוב אחרי חצות. לכי לישון. מחר מתחילים לעבוד ב-7:30.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "The night that passes between the register cards and the RAM briefing: a Los Alamos night exterior (reuses the 2.4 night raster).",
        "image": "assets/panels/158_3.2_night.svg",
        "year": "1943",
        "read": ""
      }
    ]
  },
  "ram": {
    "id": "ram",
    "title": "3.3 RAM",
    "panels": [
      {
        "comment": "Chapter 3.3 RAM beat, next morning. Von Neumann back in the doorway (reuses panel131's raster).",
        "image": "assets/panels/159_3.3_ram-intro.svg",
        "year": "1943",
        "read": "אני מקווה שישנת טוב. יש לנו המון עבודה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "The RAM briefing itself — a wide bubble on the same doorway raster: 1000 registers, one written at a time, the two inputs plus control, and the MUX that picks which register is active.",
        "image": "assets/panels/160_3.3_ram-brief.svg",
        "year": "1943",
        "read": "אנחנו נרצה שלמחשב שלנו יהיה זיכרון הרבה יותר גדול מרגיסטר אחד. 1000 רגיסטרים אמורים להספיק בינתיים. זה לא מעשי לכתוב בו זמנית ל-1000 רגיסטרים. לכן בכל רגע נכתוב רק לרגיסטר אחד. לזיכרון שלנו יהיו 2 כניסות. אחת אומרת מה אנחנו רוצים לכתוב לתוכו והשנייה אומרת לאיזה רגיסטר אנחנו רוצים לכתוב. כמובן יש גם את כניסת הבקרה שאומרת האם אנחנו רוצים לכתוב. כמו שאתה יודע, אי אפשר לשנות את החיבורים בזמן פעולת המחשב, כך שהכניסות צריכות להיות מחוברות לכל הרגיסטרים, אבל אנחנו יכולים להשתמש ב-MUX כדי לגרום רק לרגיסטר אחד להיות פעיל. תתחיל עם זיכרונות קטנים, ותעבור בהדרגתיות ליותר גדולים.",
        "femaleImage": "assets/panels/160_3.3_ram-brief_female.svg",
        "femaleRead": "אנחנו נרצה שלמחשב שלנו יהיה זיכרון הרבה יותר גדול מרגיסטר אחד. 1000 רגיסטרים אמורים להספיק בינתיים. זה לא מעשי לכתוב בו זמנית ל-1000 רגיסטרים. לכן בכל רגע נכתוב רק לרגיסטר אחד. לזיכרון שלנו יהיו 2 כניסות. אחת אומרת מה אנחנו רוצים לכתוב לתוכו והשנייה אומרת לאיזה רגיסטר אנחנו רוצים לכתוב. כמובן יש גם את כניסת הבקרה שאומרת האם אנחנו רוצים לכתוב. כמו שאת יודעת, אי אפשר לשנות את החיבורים בזמן פעולת המחשב, כך שהכניסות צריכות להיות מחוברות לכל הרגיסטרים, אבל אנחנו יכולים להשתמש ב-MUX כדי לגרום רק לרגיסטר אחד להיות פעיל. תתחילי עם זיכרונות קטנים, ותעברי בהדרגתיות ליותר גדולים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Wordless beat: von Neumann lays the new tasks note on the worktable (reuses the 2.6 handover raster).",
        "image": "assets/panels/161_3.3_ram-handover.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 17.1, "top": 8.3, "width": 27.1, "height": 54.2 }
        ]
      },
      {
        "comment": "Chapter 3.3 RAM worktable: the same click-zones as panel135, but the tasks note opens the RAM list (RAM4 → RAM1024). None of those is implemented yet, so a tapped card answers 'המשך יבוא...'. The REAL geometry lives in the panel SVG (hotspot-action-* rects, editable in Inkscape); the percentages below are only the fallback used until that message arrives.",
        "image": "assets/panels/162_3.3_ram-worktable.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "ariaLabel": "פתק המשימות", "action": "ram-tasks-note", "left": 23, "top": 66, "width": 10, "height": 9 },
          { "ariaLabel": "קופסת הנעצים", "action": "nail-box", "left": 58, "top": 56, "width": 12, "height": 10 },
          { "ariaLabel": "הממיר העליון (בינרי לעשרוני)", "action": "arith-converter-in", "left": 1.5, "top": 45, "width": 10, "height": 7 },
          { "ariaLabel": "הממיר התחתון (עשרוני לבינרי)", "action": "arith-converter-out", "left": 0, "top": 52.5, "width": 15, "height": 11 },
          { "ariaLabel": "חוברת התרגילים", "action": "binary-booklet", "left": 58.4, "top": 73.7, "width": 11.4, "height": 11.5 },
          { "ariaLabel": "הקש על Nand", "action": "return-to-nand-dialog", "left": 39, "top": 59, "width": 18, "height": 24 },
          { "ariaLabel": "האגף הימני של הארגז החדש", "action": "buses-crate-right", "left": 47, "top": 40, "width": 8, "height": 12 },
          { "ariaLabel": "האגף השמאלי של הארגז החדש", "action": "buses-crate-left", "left": 55, "top": 40, "width": 8, "height": 12 }
        ]
      },
      {
        "comment": "Reached once all five RAM cards are built: von Neumann back in the doorway (panel131's art, as in panel138/139). What 1000 registers are worth.",
        "image": "assets/panels/163_3.3_ram-thousand.svg",
        "year": "1943",
        "read": "מצוין. בנית זיכרון גדול למדי שיכול לשמור 1000 רגיסטרים. זה אולי לא מספיק בשביל לשמור את כל המידע שצריך לשמור, אך בהחלט מספיק כדי לבצע חישובים רב שלביים מורכבים למדי.",
        "unlocksExplanation": "ram-story",
        "announceExplanationLater": true,
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "What the name RAM means, and why it is a silly one.",
        "image": "assets/panels/164_3.3_ram-name.svg",
        "year": "1943",
        "read": "לזיכרון הזה יש תכונה מיוחדת, אפשר לגשת במהירות לכל רגיסטר בזיכרון ולשנות אותו או לקרוא ממנו. קוראים לזיכרון כזה RAM אלו הן ראשי תיבות של Random Access Memory או בעברית זיכרון גישה אקראית. זהו שם די מטופש, אין כאן שום דבר אקראי, שם מתאים יותר היה יכול להיות \"זיכרון גישה ישירה\", אבל נתקענו עם השם הזה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "The alternative: paper tape — cheap and big, but you cannot jump about in it.",
        "image": "assets/panels/165_3.3_ram-paper-tape.svg",
        "year": "1943",
        "read": "יש לנו זיכרונות אחרים גדולים וזולים יותר, אבל אין להם את התכונה של גישה ישירה. למשל יש לנו סרטי נייר עליהם יש שורות שורות של נקבים. 16 מקומות לנקב בכל שורה, אך לא כל 16 המקומות מנוקבים. יש לנו מכשיר שאפשר להעביר דרכו את הסרט ובכל שורה הוא בודק איפה יש את הנקבים (לפי איפה שעובר החשמל; הנייר לא נותן לחשמל לעבור) ומוציא את המידע הזה לבס של 16 כבלים. אפשר להזין את המידע הזה למכונות חישוב כמו ה-ALU למשל. אם רוצים לעבור על כל השורות מהתחלה ועד הסוף, זה אפילו די מהיר (יותר איטי מהזיכרון שלנו, בגלל שזה מכני ולא חשמלי אבל עדיין סביר). אולם אם רוצים לגשת למקום ספציפי זה נהיה בעייתי, צריך לגלגל חלק ניכר מהסרט כדי להגיע למקום הרצוי. אם כל פעם רוצים לקפוץ לאזור אחר בסרט נייר זה נהיה לא מעשי בכלל. ב-RAM שלנו לעומת זאת, זה פשוט מאוד.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "The rest of the trade: easy to write to, expensive to make, and volatile.",
        "image": "assets/panels/166_3.3_ram-volatile.svg",
        "year": "1943",
        "read": "ל-RAM יש עוד יתרון, אפשר לכתוב לתוכו בקלות ולא רק לקרוא ממנו. החיסרון המרכזי של ה-RAM הוא שהוא יקר וקשה ליצור, לכן אנחנו נאלצים להסתפק ב-1000 רגיסטרים. ל-RAM יש עוד חיסרון - אם מנתקים אותו מהחשמל הכל הופך ל-0 כי אין מתח בשום מקום. לכן אומרים שזה זיכרון נדיף - המידע מתנדף ממנו. זה לא מאוד מפריע לנו כי גם כך ה-RAM שלנו קטן מדי כדי לשמור בו דברים חשובים לאורך זמן. אנחנו נשתמש בו רק בשביל שהמחשב יוכל לעשות חישובים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      }
    ]
  },
  "ports": {
    "id": "ports",
    "title": "3.4 פורטים",
    "panels": [
      {
        "comment": "Chapter 3.4 Ports: von Neumann back in the doorway (panel131 art). Why the machine has to be able to talk to devices at all.",
        "image": "assets/panels/167_3.4_ports-intro.svg",
        "year": "1943",
        "read": "יש עוד עניין שאנחנו צריכים לטפל בו. אנחנו רוצים להיות מסוגלים לחבר מכשירים למחשב שלנו כדי לקבל ממנו מידע ולהעביר לו מידע. אחרת, לא באמת נוכל להשתמש בו.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "The route chosen: do it through the memory.",
        "image": "assets/panels/168_3.4_ports-memory.svg",
        "year": "1943",
        "read": "יש כל מיני דרכים לעשות זאת, אנחנו נשתמש בזיכרון שלו למטרה הזאת.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Eight more registers, each with its own bus straight out to a device — no address needed.",
        "image": "assets/panels/169_3.4_ports-eight-registers.svg",
        "year": "1943",
        "read": "נוסיף לזיכרון עוד 8 רגיסטרים שאליהם נוכל לחבר מכשירים מחוץ למחשב שיוכלו לכתוב ולקרוא מידע מהם. הם יהיו דומים לכרטיסי זיכרון רגילים, רק שבנוסף לכניסות והיציאות הרגילות יהיו להם עוד כניסות ויציאות שמאפשרות גישה ישירה לרגיסטרים, בלי כתובות - לכל רגיסטר בס משלו.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "To the computer they are ordinary memory addresses; to the world they are a way in.",
        "image": "assets/panels/170_3.4_ports-part-of-memory.svg",
        "year": "1943",
        "read": "מבחינת המחשב שלנו הם יהיו חלק בלתי נפרד מהזיכרון, והוא יוכל לפנות אליהם עם כתובות כמו שהוא פונה לרגיסטרים האחרים, אבל הם יאפשרו לו לתקשר עם העולם החיצוני, בגלל שגם מכשירים אחרים יכולים לקרוא ולכתוב לשם.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "The one difference the computer can feel: some of those registers are read-only, so two writers never collide.",
        "image": "assets/panels/171_3.4_ports-read-only.svg",
        "year": "1943",
        "read": "למעשה גם מבחינת המחשב שלנו יהיה הבדל קטן. לחלק מהרגיסטרים האלה לא נוכל לכתוב, אלא רק לקרוא, זאת מכיוון שאנחנו לא רוצים לאפשר לשני גורמים לכתוב בו זמנית לאותו רגיסטר. זה ייצר בלגן. אבל זה לא אמור להדאיג אותך, אם המחשב ינסה לכתוב לכתובת שאסור לו, אז פשוט לא יקרה כלום.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Wordless beat: von Neumann lays the 3.4 tasks note on the worktable (3.3's handover art).",
        "image": "assets/panels/172_3.4_ports-handover.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 17.1, "top": 8.3, "width": 27.1, "height": 54.2 }
        ]
      },
      {
        "comment": "Chapter 3.4 ports worktable: the same click-zones as panel141, but the tasks note opens the ports list (OPorts / IPorts / Ports / RAM). The REAL geometry lives in the panel SVG (hotspot-action-* rects, editable in Inkscape); the percentages below are only the fallback.",
        "image": "assets/panels/173_3.4_ports-worktable.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "ariaLabel": "פתק המשימות", "action": "ports-tasks-note", "left": 23, "top": 66, "width": 10, "height": 9 },
          { "ariaLabel": "קופסת הנעצים", "action": "nail-box", "left": 58, "top": 56, "width": 12, "height": 10 },
          { "ariaLabel": "הממיר העליון (בינרי לעשרוני)", "action": "arith-converter-in", "left": 1.5, "top": 45, "width": 10, "height": 7 },
          { "ariaLabel": "הממיר התחתון (עשרוני לבינרי)", "action": "arith-converter-out", "left": 0, "top": 52.5, "width": 15, "height": 11 },
          { "ariaLabel": "חוברת התרגילים", "action": "binary-booklet", "left": 58.4, "top": 73.7, "width": 11.4, "height": 11.5 },
          { "ariaLabel": "הקש על Nand", "action": "return-to-nand-dialog", "left": 39, "top": 59, "width": 18, "height": 24 },
          { "ariaLabel": "האגף הימני של הארגז החדש", "action": "buses-crate-right", "left": 47, "top": 40, "width": 8, "height": 12 },
          { "ariaLabel": "האגף השמאלי של הארגז החדש", "action": "buses-crate-left", "left": 55, "top": 40, "width": 8, "height": 12 }
        ]
      }
    ]
  },
  "program-memory": {
    "id": "program-memory",
    "title": "3.5 זיכרון תוכנה",
    "panels": [
      {
        "comment": "Chapter 3.5 program memory: von Neumann in the doorway again (the 3.4 opening art). The data memory is done; now the machine needs somewhere to keep its instructions.",
        "image": "assets/panels/174_3.5_program-memory-intro.svg",
        "year": "1943",
        "read": "מצוין, עכשיו יש לנו זיכרון שבו נוכל לשמור את כל המידע שהמחשב שלנו יצטרך בשביל החישובים (קוראים לזה זיכרון מידע או זיכרון דאטה). אנחנו עוד צריכים זיכרון שישמור את הפקודות שאנחנו נותנים למחשב. בסופו של דבר, כדי שהמחשב יבצע את החישובים שאנחנו רוצים הוא צריך לבצע רצף של הוראות (שנקראות פקודות) ואנחנו צריכים מקום נוח בשביל לשמור אותן כדי שהוא יוכל לקרוא אותן. אולי פעם נלמד להשתמש ב-RAM גם למטרה הזאת. כרגע, יותר פשוט לנו להפריד בין זיכרון התוכנה לזיכרון הדאטה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "The whole design of the program memory in one breath: like the RAM but no ports, read-only to the computer, and a SECOND address just for writing — which the control input switches to.",
        "image": "assets/panels/175_3.5_program-memory-design.svg",
        "year": "1943",
        "read": "הזיכרון הזה נקרא זיכרון תוכנה. הוא יהיה כמעט זהה ל-RAM. אבל עם כמה הבדלים קטנים. לא נצטרך שום פורטים ולא נצטרך לאפשר למחשב שלנו לכתוב לתוכו, רק לקרוא ממנו. אולם אנחנו כן רוצים לכתוב לתוכו ממקום אחר. כך שלא נוותר על כניסת הדאטה של הזיכרון. אנחנו לא רוצים לנתק אותו בכל פעם שאנחנו רוצים לכתוב לתוכו, לכן ניתן לו עוד כניסת כתובת ונשתמש בה בשביל לכתוב. מכיוון שהזיכרונות שלנו לא מאפשרים כתיבה וקריאה לכתובות שונות בפועל, כאשר כניסת הבקרה של הזיכרון תפתח אותו לכתיבה נצטרך לגרום לזיכרון להתעלם מכתובת הקריאה הרגילה שלו ולהשתמש רק בכתובת הכתיבה. בדרך כלל הוא יהיה נעול לכתיבה, ואז נתעלם מכתובת הכתיבה. גם כאן נסתפק בזיכרון בגודל 1024 רגיסטרים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Wordless beat: von Neumann lays the tasks note on the worktable (the same handover art 3.3 and 3.4 use).",
        "image": "assets/panels/176_3.5_program-memory-handover.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 17.1, "top": 8.3, "width": 27.1, "height": 54.2 }
        ]
      },
      {
        "comment": "The send-off, on the STANDING art (the one two beats back) — not the handover picture beside it.",
        "image": "assets/panels/177_3.5_program-memory-good-luck.svg",
        "year": "1943",
        "read": "בהצלחה",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Chapter 3.5 worktable: the very click-zones of 3.4's, except that the tasks note opens the program-memory list (one card, Prg). The REAL geometry lives in the panel SVG (hotspot-action-* rects, editable in Inkscape); the percentages below are only the fallback.",
        "image": "assets/panels/178_3.5_program-memory-worktable.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "ariaLabel": "פתק המשימות", "action": "prg-tasks-note", "left": 23, "top": 66, "width": 10, "height": 9 },
          { "ariaLabel": "קופסת הנעצים", "action": "nail-box", "left": 58, "top": 56, "width": 12, "height": 10 },
          { "ariaLabel": "הממיר העליון (בינרי לעשרוני)", "action": "arith-converter-in", "left": 1.5, "top": 45, "width": 10, "height": 7 },
          { "ariaLabel": "הממיר התחתון (עשרוני לבינרי)", "action": "arith-converter-out", "left": 0, "top": 52.5, "width": 15, "height": 11 },
          { "ariaLabel": "חוברת התרגילים", "action": "binary-booklet", "left": 58.4, "top": 73.7, "width": 11.4, "height": 11.5 },
          { "ariaLabel": "הקש על Nand", "action": "return-to-nand-dialog", "left": 39, "top": 59, "width": 18, "height": 24 },
          { "ariaLabel": "האגף הימני של הארגז החדש", "action": "buses-crate-right", "left": 47, "top": 40, "width": 8, "height": 12 },
          { "ariaLabel": "האגף השמאלי של הארגז החדש", "action": "buses-crate-left", "left": 55, "top": 40, "width": 8, "height": 12 }
        ]
      }
    ]
  },
  "production": {
    "id": "production",
    "title": "3.5 יצור",
    "type": "story",
    "chapterId": "chapter-14",
    "year": "1943",
    "panels": [
      {
        "comment": "3.5 opens where 3.4 did: von Neumann in the doorway (panel131 art). The design is finished; the machine does not exist.",
        "image": "assets/panels/179_3.6_production-intro.svg",
        "year": "1943",
        "read": "מצוין, עכשיו יש לנו את כל הזיכרון שאנחנו צריכים ביחד עם הפורטים. יש רק בעיה אחת, אין לנו אותו. יש לנו רק תכנון. כל פעם שאתה משתמש בכרטיס שכבר בנית, אתה רק מסמן, ומישהו צריך להרכיב. קודם הייתי יכול לדחוף את זה לאנשים שבונים מכונות חישוב בלי שהם ישימו לב. אבל פה מדובר בכרטיס עצום. הם ישימו לב...",
        "femaleImage": "assets/panels/179_3.6_production-intro_female.svg",
        "femaleRead": "מצוין, עכשיו יש לנו את כל הזיכרון שאנחנו צריכים ביחד עם הפורטים. יש רק בעיה אחת, אין לנו אותו. יש לנו רק תכנון. כל פעם שאת משתמשת בכרטיס שכבר בנית, את רק מסמנת, ומישהו צריך להרכיב. קודם הייתי יכול לדחוף את זה לאנשים שבונים מכונות חישוב בלי שהם ישימו לב. אבל פה מדובר בכרטיס עצום. הם ישימו לב...",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "The move: a big roomy place, barely reachable — and there is a good reason for that.",
        "image": "assets/panels/180_3.6_production-move.svg",
        "year": "1943",
        "read": "אין ברירה, תצטרך לעשות את זה בעצמך. אתה לא תוכל להמשיך לעבוד כאן. אין כאן מספיק מקום. מצאתי מקום גדול ומרווח בשבילך. בקושי מגיעים לשם, כך שתוכל לעבוד בשקט בלי שישאלו אותך שאלות מיותרות. יש רק בעיה אחת. יש סיבה טובה למה בקושי מגיעים לשם, כך שנצטרך להיזהר.",
        "femaleImage": "assets/panels/180_3.6_production-move_female.svg",
        "femaleRead": "אין ברירה, תצטרכי לעשות את זה בעצמך. את לא תוכלי להמשיך לעבוד כאן. אין כאן מספיק מקום. מצאתי מקום גדול ומרווח בשבילך. בקושי מגיעים לשם, כך שתוכלי לעבוד בשקט בלי שישאלו אותך שאלות מיותרות. יש רק בעיה אחת. יש סיבה טובה למה בקושי מגיעים לשם, כך שנצטרך להיזהר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Wordless: he leans in and lays the pen dosimeter on the table.",
        "image": "assets/panels/181_3.6_dosimeter-placed.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 14.2, "top": 8.3, "width": 22.9, "height": 55.6 }
        ]
      },
      {
        "comment": "The briefing: check the meter every few minutes, and what to do at 100 and at 200.",
        "image": "assets/panels/182_3.6_dosimeter-brief.svg",
        "year": "1943",
        "read": "קח את זה. כל כמה דקות תצטרך להציץ בעינית ולבדוק את המד. אם המספר שם מעל ל-100, תפסיק מיד הכול ולך הביתה עד למחרת. אם מאיזושהי סיבה הוא הגיע למקסימום (200), עזוב הכול ורוץ מיד אליי. אם אני לא במשרד, תבוא למגורים שלי. לא חשוב מה השעה. תעיר אותי אם צריך. בוא נקווה שזה לא יקרה.",
        "femaleImage": "assets/panels/182_3.6_dosimeter-brief_female.svg",
        "femaleRead": "קחי את זה. כל כמה דקות תצטרכי להציץ בעינית ולבדוק את המד. אם המספר שם מעל ל-100, תפסיקי מיד הכול ולכי הביתה עד למחרת. אם מאיזושהי סיבה הוא הגיע למקסימום (200), עזבי הכול ורוצי מיד אליי. אם אני לא במשרד, תבואי למגורים שלי. לא חשוב מה השעה. תעירי אותי אם צריך. בואי נקווה שזה לא יקרה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 15.5, "height": 51.5 }
        ]
      },
      {
        "comment": "The same picture without the speech: a click-zone over the dosimeter opens its reference window, whose 'לקחת' button walks on to the next slide. The zone's percentages were measured off the art: the pen lies at x 485-538, y 745-812 of 1448x1086, and the zone pads that.",
        "image": "assets/panels/183_3.6_dosimeter-pick.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          {
            "action": "panel-object",
            "objectId": "dosimeter",
            "ariaLabel": "תא עיפרון",
            "left": 32,
            "top": 65.5,
            "width": 9,
            "height": 11
          },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 15.5, "height": 51.5 }
        ]
      },
      {
        "comment": "The dosimeter is taken, so the table is bare again (panel131 art).",
        "image": "assets/panels/184_3.6_lets-go.svg",
        "year": "1943",
        "read": "בוא נלך.",
        "femaleImage": "assets/panels/184_3.6_lets-go_female.svg",
        "femaleRead": "בואי נלך.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 18.3, "top": 8.3, "width": 17.5, "height": 52.9 }
        ]
      },
      {
        "comment": "Wordless: where they were going — Project Y, Bldg. 1, behind the radiation-hazard signs.",
        "image": "assets/panels/185_3.6_project-y.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "losAlamos", "ariaLabel": "לוס אלמוס", "left": 32.5, "top": 18.0, "width": 19.3, "height": 11.5 }
        ]
      },
      {
        "comment": "Inside the hangar: room to build in, and the order of work — ports and frame first, then registers from address 0 up.",
        "image": "assets/panels/186_3.6_hangar-space.svg",
        "year": "1943",
        "read": "כמו שאתה רואה, יש כאן הרבה מקום. תוכל לבנות כאן את הזיכרון בנחת. אנסה להביא לך רגיסטרים מוכנים מדי פעם. אני אביא לך גם כונניות שתוכל לסדר עליהן את מה שאתה בונה. תתחיל מלבנות את הפורטים ואת המסגרת הכללית, ואז למלא אותה ברגיסטרים. תתחיל מכתובת 0 ותתקדם משם, כך שאם נראה שאנחנו לא יכולים לבנות הכול בזמן סביר, יהיה לנו זיכרון מתפקד קטן יותר, שנוכל להשתמש בו להדגמות, ובהמשך, כשנקבל עוד אנשים, נוכל להשלים אותו.",
        "femaleImage": "assets/panels/186_3.6_hangar-space_female.svg",
        "femaleRead": "כמו שאת רואה, יש כאן הרבה מקום. תוכלי לבנות כאן את הזיכרון בנחת. אנסה להביא לך רגיסטרים מוכנים מדי פעם. אני אביא לך גם כונניות שתוכלי לסדר עליהן את מה שאת בונה. תתחילי מלבנות את הפורטים ואת המסגרת הכללית, ואז למלא אותה ברגיסטרים. תתחילי מכתובת 0 ותתקדמי משם, כך שאם נראה שאנחנו לא יכולים לבנות הכול בזמן סביר, יהיה לנו זיכרון מתפקד קטן יותר, שנוכל להשתמש בו להדגמות, ובהמשך, כשנקבל עוד אנשים, נוכל להשלים אותו.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 26.7, "top": 12.5, "width": 13.3, "height": 50.0 }
        ]
      },
      {
        "comment": "The last warning: loud noises from the popy mean stop everything and come.",
        "image": "assets/panels/187_3.6_popy-warning.svg",
        "year": "1943",
        "read": "דבר אחרון. אם אתה שומע קולות חזקים מהפופי, תפסיק את מה שאתה עושה ותגיע אליי מיד.",
        "femaleImage": "assets/panels/187_3.6_popy-warning_female.svg",
        "femaleRead": "דבר אחרון. אם את שומעת קולות חזקים מהפופי, תפסיקי את מה שאת עושה ותגיעי אליי מיד.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 26.7, "top": 12.5, "width": 13.3, "height": 50.0 }
        ]
      },
      {
        "comment": "Von Neumann has gone; the hangar is the learner's. Two reference click-zones: the radioactive-waste drums along the right wall, and the popy (a proportional counter) on the table. המשך from here ends the chapter on \"המשך יבוא...\".",
        "image": "assets/panels/188_3.6_hangar-objects.svg",
        "year": "1943",
        "read": "",
        "hotspots": [
          {
            "action": "panel-object",
            "objectId": "nuclearWaste",
            "ariaLabel": "פסולת גרעינית",
            "left": 55,
            "top": 31,
            "width": 35,
            "height": 22
          },
          {
            "action": "panel-object",
            "objectId": "nuclearWasteLeft",
            "ariaLabel": "פסולת גרעינית",
            "left": 5.4,
            "top": 38.4,
            "width": 10,
            "height": 11
          },
          {
            "action": "panel-object",
            "objectId": "popy",
            "ariaLabel": "פופי",
            "left": 5.3,
            "top": 57.1,
            "width": 25.6,
            "height": 30.3
          }
        ]
      }
    ]
  },
  "simple-computer": {
    "id": "simple-computer",
    "title": "4.1 מחשב פשוט",
    "type": "story",
    "chapterId": "chapter-15",
    "year": "1944",
    "panels": [
      {
        "comment": "4.1 opens on the desert title card: a few months have passed and the machine now stands.",
        "image": "assets/panels/064_1.3_oppenheimer-von-neumann-1943.svg",
        "year": "1944",
        "read": ""
      },
      {
        "comment": "4.1 opens in the finished computer room: the RAM shelves are wired and working.",
        "image": "assets/panels/190_4.1_memory-works.svg",
        "year": "1944",
        "read": "נהדר! יש לנו זיכרון מתפקד. זה בסדר שלא בנית את כל הרגיסטרים, זה יספיק לנו כדי להדגים יכולת. אחר כך יהיה לנו הרבה יותר קל להשלים את העבודה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "What is left: turning the ALU into a processor.",
        "image": "assets/panels/191_4.1_alu-to-cpu.svg",
        "year": "1944",
        "read": "יש לנו גם ALU שיכול לעשות חישובים רבים. מה שנשאר עכשיו זה להפוך את ה-ALU למעבד. המעבד יוכל לא רק לעשות חישובים אלא גם לכתוב בזיכרון את התוצאה וגם לקרוא ממנו את הפקודה הבאה שהוא צריך לעשות.",
        "unlocksExplanation": "computer-structure",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "The fetch-execute cycle: processor and memory feed each other, forever.",
        "image": "assets/panels/192_4.1_fetch-execute.svg",
        "year": "1944",
        "read": "המעבד והזיכרון יהיו מחוברים באופן קבוע ויזינו אחד את השני. יחד הם יהוו את המחשב שלנו. הם יפעלו במחזור פעולה: המעבד קורא מהזיכרון פקודה המעבד מבצע את הפקודה וחוזר חלילה. זה יאפשר לנו לבצע תוכנות ארוכות ומסובכות שיהיו בזיכרון המחשב.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "An instruction is nothing but a 16-bit word — the machine understands nothing else.",
        "image": "assets/panels/193_4.1_instructions-are-bits.svg",
        "year": "1944",
        "read": "שים לב. הפקודות שאנחנו מדברים עליהן הן למעשה רצפי ביטים. המכונות שלנו לא מבינות שום דבר אחר. מכיוון שקבענו שהיחידה הבסיסית של המחשב שלנו תהיה 16 ביטים, גם הפקודות שלנו יהיו 16 ביטים.",
        "femaleImage": "assets/panels/193_4.1_instructions-are-bits_female.svg",
        "femaleRead": "שימי לב. הפקודות שאנחנו מדברים עליהן הן למעשה רצפי ביטים. המכונות שלנו לא מבינות שום דבר אחר. מכיוון שקבענו שהיחידה הבסיסית של המחשב שלנו תהיה 16 ביטים, גם הפקודות שלנו יהיו 16 ביטים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "The memory splits in two: data memory (the RAM he built) and program memory.",
        "image": "assets/panels/194_4.1_two-memories.svg",
        "year": "1944",
        "read": "הפקודות יהיו רשומות בזיכרון. כדי להקל על העבודה, הזיכרון שלנו יהיה מחולק ל-2 חלקים: זיכרון דאטה (בקיצור \"הזיכרון\") — זה כרטיס ה-RAM שבנית — הוא יכיל את המידע שעליו אנחנו רוצים לבצע את החישובים זיכרון תוכנה — זה כרטיס ה-Prg שבנית — עליו תישמר רשימת הפקודות",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Program memory is read-only to the computer; we write it from the outside.",
        "image": "assets/panels/195_4.1_program-memory-readonly.svg",
        "year": "1944",
        "read": "המחשב שלנו לא יוכל לכתוב לזיכרון התוכנה, אלא רק לקרוא ממנו. אנחנו נוכל לכתוב לזיכרון התוכנה מבחוץ וכך נוכל לתכנת את המחשב שלנו לעשות מה שנרצה. אולי בעתיד נאפשר למחשב לכתוב לזיכרון התוכנה וכך נוכל לתכנת אותו מתוך המחשב עצמו.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "The word 'processor', and why CPU is a slightly silly name here.",
        "image": "assets/panels/196_4.1_cpu-name.svg",
        "year": "1944",
        "read": "למעבד קוראים באנגלית processor. לפעמים גם קוראים לו CPU שהם ראשי תיבות של central processing unit — יחידת עיבוד מרכזית. זה שם לא ממש רלוונטי בשבילנו, כי זה לא שיש לנו עוד יחידות עיבוד, אבל נשתמש בו מדי פעם כי הוא קצר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "The processor's three parts.",
        "image": "assets/panels/197_4.1_cpu-parts.svg",
        "year": "1944",
        "read": "המעבד יהיה מורכב מ-3 חלקים: ה-ALU רגיסטרים יחידת בקרה",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Its three registers, by name.",
        "image": "assets/panels/198_4.1_cpu-registers.svg",
        "year": "1944",
        "read": "המעבד יכיל 3 רגיסטרים: A D PC",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Why more registers when the memory already holds a thousand: an address is a detour.",
        "image": "assets/panels/199_4.1_why-registers.svg",
        "year": "1944",
        "read": "אתה בטח רוצה לשאול למה אנחנו צריכים עוד רגיסטרים כשיש לנו כבר יותר מ-1000 רגיסטרים בזיכרון. העניין הוא שכדי לפנות לרגיסטר בזיכרון אנחנו צריכים כתובת, מה שמסבך את הפנייה. הרגיסטרים של המעבד מחוברים באופן ישיר לאן שהם צריכים להיות מחוברים ולכן קל בהרבה לטפל בהם.",
        "femaleImage": "assets/panels/199_4.1_why-registers_female.svg",
        "femaleRead": "את בטח רוצה לשאול למה אנחנו צריכים עוד רגיסטרים כשיש לנו כבר יותר מ-1000 רגיסטרים בזיכרון. העניין הוא שכדי לפנות לרגיסטר בזיכרון אנחנו צריכים כתובת, מה שמסבך את הפנייה. הרגיסטרים של המעבד מחוברים באופן ישיר לאן שהם צריכים להיות מחוברים ולכן קל בהרבה לטפל בהם.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "\"Where is the data?\" is itself data — and it has to stop somewhere.",
        "image": "assets/panels/200_4.1_where-is-the-data.svg",
        "year": "1944",
        "read": "הם מאפשרים לנו לשמור מידע בלי לשמור גם איפה הוא נמצא. במידה מסוימת זה הכרחי, כי \"איפה המידע נמצא?\" זה גם מידע שגם אותו צריך לשמור איפשהו, ואם נצטרך לשמור איפה המידע הזה נמצא אז לא יהיה לדבר סוף.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "What each of A, D and PC is for.",
        "image": "assets/panels/201_4.1_register-roles.svg",
        "year": "1944",
        "read": "לכל רגיסטר של המעבד יהיה תפקיד מוגדר למדי: רגיסטר A יכיל כתובת בזיכרון הדאטה שאליה נרצה לכתוב וממנה נרצה לקרוא. אנחנו גם נשתמש בו לעוד דברים רגיסטר D יכיל מידע שהמעבד יוכל לעבוד עליו באופן ישיר הרגיסטר PC (קיצור של Program counter; בעברית: מונה תוכנה) יכיל את הכתובת בזיכרון התוכנה של הפקודה אותה המעבד צריך לבצע",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "The control unit is the one that 'knows'.",
        "image": "assets/panels/202_4.1_control-unit.svg",
        "year": "1944",
        "read": "יחידת הבקרה היא זאת שתפקח על פעולת המעבד. היא \"תדע\" לאן לרשום את תוצאת הפעולה של ה-ALU ומה הפקודה הבאה שצריך לבצע.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "First a simpler computer — a base for changes, not a component.",
        "image": "assets/panels/203_4.1_simple-first.svg",
        "year": "1944",
        "read": "לבנות את המחשב זו משימה מורכבת. לכן בשלב הראשון נתחיל מגרסה פשוטה יותר של המחשב. היא לא תוכל לבצע כל חישוב אבל היא תהיה טובה בתור התחלה. אנחנו לא נשתמש בה בתור רכיב של המחשב שלנו אלא בתור בסיס לשינויים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "The instruction layout: 16 cells, cut 12 + 2 + 2.",
        "image": "assets/panels/204_4.1_instruction-layout.svg",
        "year": "1944",
        "read": "הנה מבנה הפקודה של המחשב הפשוט:",
        "instruction": {
          "bits": ""
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "The first 12 bits are the ALU's own instruction; its three inputs are wired for good.",
        "image": "assets/panels/205_4.1_alu-field.svg",
        "year": "1944",
        "read": "12 הביטים הראשונים הם ההוראה ל-ALU. אתה זוכר של-ALU שלנו יש 3 כניסות (לא כולל את ההוראות). אנחנו נחבר את הכניסות האלה באופן קבוע לשלושת הבסים שמכילים את הדברים הבאים: התוכן של רגיסטר D (נסמן אותו ב-D) התוכן של רגיסטר A (נסמן אותו ב-A) התוכן של הרגיסטר בזיכרון שכתובתו היא התוכן של A (נסמן אותו ב-*A)",
        "femaleImage": "assets/panels/205_4.1_alu-field_female.svg",
        "femaleRead": "12 הביטים הראשונים הם ההוראה ל-ALU. את זוכרת של-ALU שלנו יש 3 כניסות (לא כולל את ההוראות). אנחנו נחבר את הכניסות האלה באופן קבוע לשלושת הבסים שמכילים את הדברים הבאים: התוכן של רגיסטר D (נסמן אותו ב-D) התוכן של רגיסטר A (נסמן אותו ב-A) התוכן של הרגיסטר בזיכרון שכתובתו היא התוכן של A (נסמן אותו ב-*A)",
        "instruction": {
          "bits": "",
          "lit": [
            1,
            12
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "The next 2 bits: where the result is written (0-3).",
        "image": "assets/panels/206_4.1_dest-field.svg",
        "year": "1944",
        "read": "2 הביטים הבאים אומרים לאן אנחנו רושמים את התוצאה של חישוב ה-ALU. הם מייצגים מספר בינרי בין 0 ל-3 שלפיו מחליטים: 0. לא רושמים כלל. סתם מחשבים ומתעלמים מהתוצאה. פקודה מיותרת אבל אפשרית 1. D 2. A 3. *A",
        "instruction": {
          "bits": "",
          "lit": [
            13,
            14
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "The last 2 bits are ignored in the simple computer.",
        "image": "assets/panels/207_4.1_unused-field.svg",
        "year": "1944",
        "read": "משני הביטים האחרונים נתעלם. אנחנו לא צריכים אותם במחשב הפשוט.",
        "instruction": {
          "bits": "",
          "lit": [
            15,
            16
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Example 1: add D and A, write the result into A.",
        "image": "assets/panels/208_4.1_example-add.svg",
        "year": "1944",
        "read": "אתן לך כמה דוגמאות: הפקודה הזאת אומרת: חבר את D עם A וכתוב את התוצאה ל-A",
        "instruction": {
          "bits": "1000000100001000"
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bit 1: the ALU computes.",
        "image": "assets/panels/209_4.1_example-add-compute-bit.svg",
        "year": "1944",
        "read": "הביט הזה אומר שה-ALU צריך לבצע חישוב.",
        "instruction": {
          "bits": "1000000100001000",
          "lit": [
            1,
            1
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bits 7-12: addition.",
        "image": "assets/panels/210_4.1_example-add-op-bits.svg",
        "year": "1944",
        "read": "ששת הביטים האלה מסמנים חיבור.",
        "instruction": {
          "bits": "1000000100001000",
          "lit": [
            7,
            12
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bit 6: operate on the ALU's first two inputs — D and A.",
        "image": "assets/panels/211_4.1_example-add-input-bit.svg",
        "year": "1944",
        "read": "הביט הזה אומר שאנחנו פועלים על שתי הכניסות הראשונות של ה-ALU, הלא הן D ו-A.",
        "instruction": {
          "bits": "1000000100001000",
          "lit": [
            6,
            6
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "All 12 together: \"add D and A\".",
        "image": "assets/panels/212_4.1_example-add-alu.svg",
        "year": "1944",
        "read": "יחד 12 הביטים האלה הם ההוראה של ה-ALU: \"חבר את D ו-A\".",
        "instruction": {
          "bits": "1000000100001000",
          "lit": [
            1,
            12
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bits 13-14: write the answer into A.",
        "image": "assets/panels/213_4.1_example-add-dest.svg",
        "year": "1944",
        "read": "2 הביטים האלה אומרים שאנחנו רושמים את התשובה ל-A.",
        "instruction": {
          "bits": "1000000100001000",
          "lit": [
            13,
            14
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Example 2: put the number 1025 into D.",
        "image": "assets/panels/214_4.1_example-num.svg",
        "year": "1944",
        "read": "עוד דוגמה: הפקודה הזאת אומרת: שים את המספר 1025 ב-D",
        "instruction": {
          "bits": "0100000000010100"
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bit 1 = 0: the ALU computes nothing, it just emits its instruction.",
        "image": "assets/panels/215_4.1_example-num-literal-bit.svg",
        "year": "1944",
        "read": "הביט הזה אומר שה-ALU לא מחשב כלום אלא מוציא את ההוראות שלו כפלט.",
        "instruction": {
          "bits": "0100000000010100",
          "lit": [
            1,
            1
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bits 2-12 spell 1025.",
        "image": "assets/panels/216_4.1_example-num-value-bits.svg",
        "year": "1944",
        "read": "הביטים האלה הם המספר 1025.",
        "instruction": {
          "bits": "0100000000010100",
          "lit": [
            2,
            12
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "All 12 together: \"emit the number 1025\".",
        "image": "assets/panels/217_4.1_example-num-alu.svg",
        "year": "1944",
        "read": "יחד 12 הביטים האלה הם ההוראה של ה-ALU: \"הוצא את המספר 1025\".",
        "instruction": {
          "bits": "0100000000010100",
          "lit": [
            1,
            12
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bits 13-14: write the answer into D.",
        "image": "assets/panels/218_4.1_example-num-dest.svg",
        "year": "1944",
        "read": "2 הביטים האלה אומרים שאנחנו רושמים את התשובה ל-D.",
        "instruction": {
          "bits": "0100000000010100",
          "lit": [
            13,
            14
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Example 3: add D to the memory register addressed by A, back into it.",
        "image": "assets/panels/219_4.1_example-mem.svg",
        "year": "1944",
        "read": "עוד דוגמה: הפקודה הזאת אומרת: חבר את D עם *A וכתוב את התוצאה ל-*A",
        "instruction": {
          "bits": "1000010100001100"
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bit 6 = 1: the first and the third input.",
        "image": "assets/panels/220_4.1_example-mem-input-bit.svg",
        "year": "1944",
        "read": "הביט הזה אומר שאנחנו פועלים על הכניסה הראשונה והשלישית של ה-ALU, הלא הן D ו-*A.",
        "instruction": {
          "bits": "1000010100001100",
          "lit": [
            6,
            6
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bits 7-12: addition, the same six as in the first example.",
        "image": "assets/panels/221_4.1_example-mem-op-bits.svg",
        "year": "1944",
        "read": "ששת הביטים האלה מסמנים חיבור, בדיוק כמו בדוגמה הראשונה.",
        "instruction": {
          "bits": "1000010100001100",
          "lit": [
            7,
            12
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "All 12 together.",
        "image": "assets/panels/222_4.1_example-mem-alu.svg",
        "year": "1944",
        "read": "יחד 12 הביטים האלה הם ההוראה של ה-ALU: \"חבר את D ו-*A\".",
        "instruction": {
          "bits": "1000010100001100",
          "lit": [
            1,
            12
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bits 13-14 = 3: back into that same memory register.",
        "image": "assets/panels/223_4.1_example-mem-dest.svg",
        "year": "1944",
        "read": "שני הביטים האלה הם המספר 3, ולכן התשובה נרשמת ל-*A. שים לב ש-*A הוא גם אחת מהכניסות של החישוב וגם המקום שאליו נכתבת התוצאה.",
        "femaleImage": "assets/panels/223_4.1_example-mem-dest_female.svg",
        "femaleRead": "שני הביטים האלה הם המספר 3, ולכן התשובה נרשמת ל-*A. שימי לב ש-*A הוא גם אחת מהכניסות של החישוב וגם המקום שאליו נכתבת התוצאה.",
        "instruction": {
          "bits": "1000010100001100",
          "lit": [
            13,
            14
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Example 4: subtract A from D into D.",
        "image": "assets/panels/224_4.1_example-sub.svg",
        "year": "1944",
        "read": "דוגמה אחרונה: הפקודה הזאת אומרת: חסר את A מ-D וכתוב את התוצאה ל-D",
        "instruction": {
          "bits": "1000001100100100"
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bit 6 = 0: the first two inputs again, D and A.",
        "image": "assets/panels/225_4.1_example-sub-input-bit.svg",
        "year": "1944",
        "read": "הביט הזה אומר שאנחנו פועלים שוב על שתי הכניסות הראשונות, D ו-A.",
        "instruction": {
          "bits": "1000001100100100",
          "lit": [
            6,
            6
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bits 7-12 = 110010: subtraction, the code from the 2.6 demo.",
        "image": "assets/panels/226_4.1_example-sub-op-bits.svg",
        "year": "1944",
        "read": "ששת הביטים האלה מסמנים חיסור. אלה בדיוק הביטים 110010 שהכנסנו לכניסת הבקרה של ה-ALU כשהראיתי לך איך מחסרים. הסדר חשוב: הם מחסרים את הכניסה השנייה מהראשונה, כלומר את A מ-D.",
        "instruction": {
          "bits": "1000001100100100",
          "lit": [
            7,
            12
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "All 12 together.",
        "image": "assets/panels/227_4.1_example-sub-alu.svg",
        "year": "1944",
        "read": "יחד 12 הביטים האלה הם ההוראה של ה-ALU: \"חסר את A מ-D\".",
        "instruction": {
          "bits": "1000001100100100",
          "lit": [
            1,
            12
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Bits 13-14: write the answer into D.",
        "image": "assets/panels/228_4.1_example-sub-dest.svg",
        "year": "1944",
        "read": "שני הביטים האלה אומרים שאנחנו רושמים את התשובה ל-D.",
        "instruction": {
          "bits": "1000001100100100",
          "lit": [
            13,
            14
          ]
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Enough theory — he does not expect it to click straight away.",
        "image": "assets/panels/229_4.1_dont-worry.svg",
        "year": "1944",
        "read": "טוב, נפסיק לחפור. אני לא מצפה שתבין את זה מיד. זה מסובך, אבל אם תשבור את הראש על זה מספיק אז תבין.",
        "femaleImage": "assets/panels/229_4.1_dont-worry_female.svg",
        "femaleRead": "טוב, נפסיק לחפור. אני לא מצפה שתביני את זה מיד. זה מסובך, אבל אם תשברי את הראש על זה מספיק אז תביני.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Before building it: we must be able to test it, which means knowing the answer first.",
        "image": "assets/panels/230_4.1_need-a-test.svg",
        "year": "1944",
        "read": "לפני שאנחנו מתחילים לבנות את המחשב הפשוט אנחנו צריכים להיות מסוגלים לבדוק אותו. הדרך לעשות את זה תהיה להכניס לו כמה פקודות ולוודא שהתוצאה היא מה שהיא צריכה להיות. בשביל זה אנחנו צריכים לדעת מה היא צריכה להיות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 5.5, "width": 22.9, "height": 68.0 }
        ]
      },
      {
        "comment": "Wordless: he leans in and lays a sheet of paper on the worktable.",
        "image": "assets/panels/231_4.1_paper-placed.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 22.2, "width": 22.9, "height": 58.4 }
        ]
      },
      {
        "comment": "The exercise: fill in the registers and the first three memory cells after each instruction.",
        "image": "assets/panels/232_4.1_the-exercise.svg",
        "year": "1944",
        "read": "יש לך כאן מספר פקודות, אתה צריך לכתוב לי ליד כל אחת מה היה רשום ברגיסטרים של המעבד וב-3 הרגיסטרים הראשונים של הזיכרון לאחר הפעלתה. זכור שהמצב ההתחלתי של כל הרגיסטרים הוא 0, ושהפקודות מבוצעות בזו אחר זו, כך שהן משפיעות אחת על השנייה. אל תטרח לכתוב מספרים בכתיב בינרי. אנחנו חושבים על כל רגיסטר כעל מספר, מספיק שתכתוב לי את הצורה העשרונית שלו.",
        "femaleImage": "assets/panels/232_4.1_the-exercise_female.svg",
        "femaleRead": "יש לך כאן מספר פקודות, את צריכה לכתוב לי ליד כל אחת מה היה רשום ברגיסטרים של המעבד וב-3 הרגיסטרים הראשונים של הזיכרון לאחר הפעלתה. זכרי שהמצב ההתחלתי של כל הרגיסטרים הוא 0, ושהפקודות מבוצעות בזו אחר זו, כך שהן משפיעות אחת על השנייה. אל תטרחי לכתוב מספרים בכתיב בינרי. אנחנו חושבים על כל רגיסטר כעל מספר, מספיק שתכתבי לי את הצורה העשרונית שלו.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 20.8, "width": 22.9, "height": 58.4 }
        ]
      },
      {
        "comment": "He goes back to work, and lets slip what the other team is building.",
        "image": "assets/panels/233_4.1_back-to-work.svg",
        "year": "1944",
        "read": "טוב. אני חוזר לעבודה. החבר'ה שעובדים על המנגנון השני עוקפים אותנו. אם יהיה לנו מחשב אלקטרוני, אנחנו נעקוף אותם. הם לא צריכים חישובים, רק המון צנטריפוגות. טוב, לא משנה, אני לא אמור לדבר איתך על זה...",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 20.8, "width": 22.9, "height": 58.4 }
        ]
      },
      {
        "comment": "Wordless: von Neumann is gone; the room, the racks and the note are left behind.",
        "image": "assets/panels/234_4.1_empty-room.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          {
            "action": "panel-object",
            "objectId": "workArea",
            "ariaLabel": "אזור העבודה",
            "left": 0.0,
            "top": 48.08,
            "width": 100.0,
            "height": 53.02
          },
          {
            "action": "panel-object",
            "objectId": "aluRack",
            "ariaLabel": "ארון ה-ALU",
            "left": 40.4,
            "top": 18.42,
            "width": 14.64,
            "height": 37.29
          },
          {
            "action": "panel-object",
            "objectId": "ramRack",
            "ariaLabel": "ארונות ה-RAM",
            "left": 59.05,
            "top": 15.84,
            "width": 40.95,
            "height": 46.04
          },
          {
            "action": "panel-object",
            "objectId": "aluIn1",
            "ariaLabel": "IN1 של ה-ALU",
            "left": 37.5,
            "top": 59.02,
            "width": 2.9,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "aluIn2",
            "ariaLabel": "IN2 של ה-ALU",
            "left": 40.4,
            "top": 59.67,
            "width": 2.9,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "aluIn3",
            "ariaLabel": "IN3 של ה-ALU",
            "left": 43.23,
            "top": 60.13,
            "width": 2.9,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "aluOut",
            "ariaLabel": "OUT של ה-ALU",
            "left": 45.99,
            "top": 60.5,
            "width": 2.9,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "aluInst",
            "ariaLabel": "INST של ה-ALU",
            "left": 48.62,
            "top": 60.68,
            "width": 2.9,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "aluFlags",
            "ariaLabel": "ng ו-zr של ה-ALU",
            "left": 50.69,
            "top": 62.62,
            "width": 3.31,
            "height": 4.42
          },
          {
            "action": "panel-object",
            "objectId": "ramIn",
            "ariaLabel": "IN של הזיכרון",
            "left": 53.31,
            "top": 77.44,
            "width": 3.87,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramAdr",
            "ariaLabel": "ADR של הזיכרון",
            "left": 56.63,
            "top": 77.99,
            "width": 4.14,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramOut",
            "ariaLabel": "OUT של הזיכרון",
            "left": 60.91,
            "top": 78.73,
            "width": 3.87,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramWrite",
            "ariaLabel": "כבל הבקרה של הזיכרון",
            "left": 64.78,
            "top": 77.44,
            "width": 2.76,
            "height": 9.21
          },
          {
            "action": "panel-object",
            "objectId": "ramIn0",
            "ariaLabel": "פורט כניסה IN0",
            "left": 68.99,
            "top": 78.82,
            "width": 3.59,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramIn1",
            "ariaLabel": "פורט כניסה IN1",
            "left": 72.03,
            "top": 79.56,
            "width": 3.59,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramIn2",
            "ariaLabel": "פורט כניסה IN2",
            "left": 76.31,
            "top": 80.66,
            "width": 3.73,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramIn3",
            "ariaLabel": "פורט כניסה IN3",
            "left": 79.9,
            "top": 81.22,
            "width": 3.45,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramOut0",
            "ariaLabel": "פורט יציאה OUT0",
            "left": 83.01,
            "top": 81.68,
            "width": 3.59,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramOut1",
            "ariaLabel": "פורט יציאה OUT1",
            "left": 87.09,
            "top": 82.14,
            "width": 3.73,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramOut2",
            "ariaLabel": "פורט יציאה OUT2",
            "left": 92.13,
            "top": 82.69,
            "width": 3.73,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramOut3",
            "ariaLabel": "פורט יציאה OUT3",
            "left": 95.99,
            "top": 83.43,
            "width": 3.73,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "nuclearWaste",
            "ariaLabel": "פסולת גרעינית",
            "left": 4.14,
            "top": 37.57,
            "width": 11.88,
            "height": 11.05
          },
          {
            "action": "panel-object",
            "objectId": "popy",
            "ariaLabel": "פופי",
            "left": 2.76,
            "top": 56.35,
            "width": 27.28,
            "height": 23.02
          },
          {
            "action": "panel-object",
            "objectId": "tasksNote",
            "ariaLabel": "הפתק",
            "left": 37.85,
            "top": 78.45,
            "width": 6.63,
            "height": 5.89
          }
        ]
      }
    ]
  },
  "build-simple-computer": {
    "id": "build-simple-computer",
    "type": "story",
    "chapterId": "chapter-16",
    "year": "1944",
    "panels": [
      {
        "comment": "He will check the exercise himself too — an error there would hide an error in the machine.",
        "image": "assets/panels/235_4.2_checked-it.svg",
        "year": "1944",
        "read": "טוב מאוד. אנחנו נשתמש בזה כדי לבדוק את המחשב. אני מקווה מאוד שבדקת בשבע עיניים. אם יש לנו טעות לא נוכל לדעת מה קורה עם המחשב. אבדוק גם בעצמי ליתר ביטחון.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 20.8, "width": 22.9, "height": 58.4 }
        ]
      },
      {
        "comment": "Wordless: he lays the second note — the build tasks — on the worktable.",
        "image": "assets/panels/236_4.2_tasks-placed.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 22.2, "width": 22.9, "height": 58.4 }
        ]
      },
      {
        "comment": "The tasks for building the simple computer, and back to his own work.",
        "image": "assets/panels/237_4.2_here-are-the-tasks.svg",
        "year": "1944",
        "read": "הנה המשימות לבניית המחשב הפשוט. אני חוזר לעבודה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 27.5, "top": 20.8, "width": 22.9, "height": 58.4 }
        ]
      },
      {
        "comment": "Wordless: the room again, with the note of build tasks on the table.",
        "image": "assets/panels/238_4.2_build-room.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          {
            "action": "panel-object",
            "objectId": "workArea",
            "ariaLabel": "אזור העבודה",
            "left": 0.0,
            "top": 48.08,
            "width": 100.0,
            "height": 53.02
          },
          {
            "action": "panel-object",
            "objectId": "aluRack",
            "ariaLabel": "ארון ה-ALU",
            "left": 40.4,
            "top": 18.42,
            "width": 14.64,
            "height": 37.29
          },
          {
            "action": "panel-object",
            "objectId": "ramRack",
            "ariaLabel": "ארונות ה-RAM",
            "left": 59.05,
            "top": 15.84,
            "width": 40.95,
            "height": 46.04
          },
          {
            "action": "panel-object",
            "objectId": "aluIn1",
            "ariaLabel": "IN1 של ה-ALU",
            "left": 37.5,
            "top": 59.02,
            "width": 2.9,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "aluIn2",
            "ariaLabel": "IN2 של ה-ALU",
            "left": 40.4,
            "top": 59.67,
            "width": 2.9,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "aluIn3",
            "ariaLabel": "IN3 של ה-ALU",
            "left": 43.23,
            "top": 60.13,
            "width": 2.9,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "aluOut",
            "ariaLabel": "OUT של ה-ALU",
            "left": 45.99,
            "top": 60.5,
            "width": 2.9,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "aluInst",
            "ariaLabel": "INST של ה-ALU",
            "left": 48.62,
            "top": 60.68,
            "width": 2.9,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "aluFlags",
            "ariaLabel": "ng ו-zr של ה-ALU",
            "left": 50.69,
            "top": 62.62,
            "width": 3.31,
            "height": 4.42
          },
          {
            "action": "panel-object",
            "objectId": "ramIn",
            "ariaLabel": "IN של הזיכרון",
            "left": 53.31,
            "top": 77.44,
            "width": 3.87,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramAdr",
            "ariaLabel": "ADR של הזיכרון",
            "left": 56.63,
            "top": 77.99,
            "width": 4.14,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramOut",
            "ariaLabel": "OUT של הזיכרון",
            "left": 60.91,
            "top": 78.73,
            "width": 3.87,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramWrite",
            "ariaLabel": "כבל הבקרה של הזיכרון",
            "left": 64.78,
            "top": 77.44,
            "width": 2.76,
            "height": 9.21
          },
          {
            "action": "panel-object",
            "objectId": "ramIn0",
            "ariaLabel": "פורט כניסה IN0",
            "left": 68.99,
            "top": 78.82,
            "width": 3.59,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramIn1",
            "ariaLabel": "פורט כניסה IN1",
            "left": 72.03,
            "top": 79.56,
            "width": 3.59,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramIn2",
            "ariaLabel": "פורט כניסה IN2",
            "left": 76.31,
            "top": 80.66,
            "width": 3.73,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramIn3",
            "ariaLabel": "פורט כניסה IN3",
            "left": 79.9,
            "top": 81.22,
            "width": 3.45,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramOut0",
            "ariaLabel": "פורט יציאה OUT0",
            "left": 83.01,
            "top": 81.68,
            "width": 3.59,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramOut1",
            "ariaLabel": "פורט יציאה OUT1",
            "left": 87.09,
            "top": 82.14,
            "width": 3.73,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramOut2",
            "ariaLabel": "פורט יציאה OUT2",
            "left": 92.13,
            "top": 82.69,
            "width": 3.73,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "ramOut3",
            "ariaLabel": "פורט יציאה OUT3",
            "left": 95.99,
            "top": 83.43,
            "width": 3.73,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "nuclearWaste",
            "ariaLabel": "פסולת גרעינית",
            "left": 4.14,
            "top": 37.57,
            "width": 11.88,
            "height": 11.05
          },
          {
            "action": "panel-object",
            "objectId": "popy",
            "ariaLabel": "פופי",
            "left": 2.76,
            "top": 56.35,
            "width": 27.28,
            "height": 23.02
          },
          {
            "action": "panel-object",
            "objectId": "buildNote",
            "ariaLabel": "הפתק",
            "left": 37.85,
            "top": 78.45,
            "width": 6.63,
            "height": 5.89
          }
        ]
      }
    ]
  },
  "simple-programming": {
    "id": "simple-programming",
    "type": "story",
    "chapterId": "chapter-18",
    "year": "1944",
    "panels": [
      {
        "comment": "The simple computer stands — but it is not yet THE one machine.",
        "image": "assets/panels/239_4.3_fantastic.svg",
        "year": "1944",
        "read": "פנטסטי! יש לנו מחשב פשוט. זו עדיין לא המכונה האחת שתחליף את כולן, אבל אנחנו כבר קרובים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 32.7, "top": 19.4, "width": 13.5, "height": 52.8 }
        ]
      },
      {
        "comment": "The tests written on the exercise page are not enough — the whole process needs checking.",
        "image": "assets/panels/240_4.3_not-enough-tests.svg",
        "year": "1944",
        "read": "אנחנו צריכים לבדוק אותו טוב טוב לפני שאנחנו מתקדמים. הבדיקות שכתבת קודם הן טובות אבל לא מספיקות. אנחנו רוצים לכתוב תוכנה שתבדוק גם את הקלט והפלט ובכלל את כל התהליך מהתחלה ועד הסוף.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 32.7, "top": 19.4, "width": 13.5, "height": 52.8 }
        ]
      },
      {
        "comment": "The learner writes the program: a sequence of instructions, on paper.",
        "image": "assets/panels/241_4.3_you-will-write.svg",
        "year": "1944",
        "read": "אתה תכתוב את התוכנה הזאת. זאת אומרת שאתה תכתוב על דף את רצף הפקודות של התוכנה.",
        "femaleImage": "assets/panels/241_4.3_you-will-write_female.svg",
        "femaleRead": "את תכתבי את התוכנה הזאת. זאת אומרת שאת תכתבי על דף את רצף הפקודות של התוכנה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 32.7, "top": 19.4, "width": 13.5, "height": 52.8 }
        ]
      },
      {
        "comment": "The two devices: a puncher for 16-hole rows, and a reader that puts a coil out on two buses.",
        "image": "assets/panels/242_4.3_punch-and-reader.svg",
        "year": "1944",
        "read": "אני אתן לך מכשיר שמנקב סרטי נייר בשורות נקבים באורך 16 כל אחת. אני גם אתן לך מכשיר שקורא כאלה סרטים ומוציא את התוכן שלהם לשני בסים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 32.7, "top": 19.4, "width": 13.5, "height": 52.8 }
        ]
      },
      {
        "comment": "The reader's buses go to Prg-Adr / Prg — and the reset must be held while loading.",
        "image": "assets/panels/243_4.3_connect-the-buses.svg",
        "year": "1944",
        "read": "אתה תחבר את הבסים האלה לבסים שכותבים בזיכרון התוכנה. אל תשכח לוודא שה-reset לחוץ בזמן שאתה מזין את המחשב בתוכנה.",
        "femaleImage": "assets/panels/243_4.3_connect-the-buses_female.svg",
        "femaleRead": "את תחברי את הבסים האלה לבסים שכותבים בזיכרון התוכנה. אל תשכחי לוודא שה-reset לחוץ בזמן שאת מזינה את המחשב בתוכנה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 32.7, "top": 19.4, "width": 13.5, "height": 52.8 }
        ]
      },
      {
        "comment": "Release the reset and the machine starts computing by the instructions.",
        "image": "assets/panels/244_4.3_release-the-reset.svg",
        "year": "1944",
        "read": "לבסוף תשחרר את ה-reset ונראה שהמכונה מחשבת לפי ההוראות.",
        "femaleImage": "assets/panels/244_4.3_release-the-reset_female.svg",
        "femaleRead": "לבסוף תשחררי את ה-reset ונראה שהמכונה מחשבת לפי ההוראות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 32.7, "top": 19.4, "width": 13.5, "height": 52.8 }
        ]
      },
      {
        "comment": "Wordless: he lays the description of the program to be written on the worktable.",
        "image": "assets/panels/245_4.3_paper-placed.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 26.7, "top": 26.4, "width": 18.8, "height": 50.0 }
        ]
      },
      {
        "comment": "The description is on the table, with a table of common ALU calculations beside it.",
        "image": "assets/panels/246_4.3_here-is-the-description.svg",
        "year": "1944",
        "read": "כאן יש את התיאור של התוכנה שתצטרך לכתוב. אני שמתי לך גם טבלה שאומרת לך איך לעשות כמה חישובים נפוצים ב-ALU. בהצלחה!",
        "femaleImage": "assets/panels/246_4.3_here-is-the-description_female.svg",
        "femaleRead": "כאן יש את התיאור של התוכנה שתצטרכי לכתוב. אני שמתי לך גם טבלה שאומרת לך איך לעשות כמה חישובים נפוצים ב-ALU. בהצלחה!",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 32.7, "top": 19.4, "width": 13.5, "height": 52.8 }
        ]
      },
      {
        "comment": "Wordless: the room, with the computer built and the description on the table.",
        "image": "assets/panels/247_4.3_program-room.svg",
        "year": "1944",
        "read": "",
        "hotspots":
        [
          {
            "action": "panel-object",
            "objectId": "workArea",
            "ariaLabel": "אזור העבודה",
            "left": 0.0,
            "top": 48.08,
            "width": 100.0,
            "height": 53.02
          },
          {
            "action": "panel-object",
            "objectId": "cpuRack",
            "ariaLabel": "ארון ה-CPU",
            "left": 34.88,
            "top": 18.88,
            "width": 20.03,
            "height": 38.67
          },
          {
            "action": "panel-object",
            "objectId": "ramRack",
            "ariaLabel": "ארונות ה-RAM",
            "left": 59.53,
            "top": 15.84,
            "width": 40.47,
            "height": 47.42
          },
          {
            "action": "panel-object",
            "objectId": "prgPort",
            "ariaLabel": "כניסת PRG",
            "left": 61.88,
            "top": 82.32,
            "width": 3.11,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "prgAdrPort",
            "ariaLabel": "כניסת ADR PRG",
            "left": 64.92,
            "top": 81.77,
            "width": 3.18,
            "height": 4.79
          },
          {
            "action": "panel-object",
            "objectId": "ramIn0",
            "ariaLabel": "פורט כניסה IN0",
            "left": 69.06,
            "top": 82.23,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn1",
            "ariaLabel": "פורט כניסה IN1",
            "left": 72.44,
            "top": 81.31,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn2",
            "ariaLabel": "פורט כניסה IN2",
            "left": 76.52,
            "top": 81.49,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn3",
            "ariaLabel": "פורט כניסה IN3",
            "left": 80.18,
            "top": 81.68,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut0",
            "ariaLabel": "פורט יציאה OUT0",
            "left": 83.01,
            "top": 81.77,
            "width": 3.11,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut1",
            "ariaLabel": "פורט יציאה OUT1",
            "left": 87.09,
            "top": 82.04,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut2",
            "ariaLabel": "פורט יציאה OUT2",
            "left": 91.78,
            "top": 82.5,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut3",
            "ariaLabel": "פורט יציאה OUT3",
            "left": 96.62,
            "top": 82.69,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "resetSwitch",
            "ariaLabel": "המפסק של הריסט",
            "left": 54.01,
            "top": 77.62,
            "width": 3.18,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "nuclearWaste",
            "ariaLabel": "פסולת גרעינית",
            "left": 4.04,
            "top": 38.49,
            "width": 11.46,
            "height": 11.05
          },
          {
            "action": "panel-object",
            "objectId": "popy",
            "ariaLabel": "פופי",
            "left": 2.76,
            "top": 56.35,
            "width": 27.28,
            "height": 31.26
          },
          {
            "action": "panel-object",
            "objectId": "programNote",
            "ariaLabel": "הפתק",
            "left": 38.4,
            "top": 79.01,
            "width": 5.52,
            "height": 4.42
          }
        ]
      },
      {
        "comment": "The program ran. Von Neumann is called away by General Groves.",
        "image": "assets/panels/248_4.3_groves-message.svg",
        "year": "1944",
        "read": "נהדר! הכל עבד. נמשיך מחר. עכשיו רק 11 בערב, אבל הגנרל גרובס רוצה לספר לנו משהו דחוף. למזלך אתה פטור מביזבוזי הזמן האלה, אני לא. טוב, אין לי מה להתלונן, הוא כמעט ולא מפריע לעבוד ובזכותו כל הבסיס הזה מתקתק כמו שעון.",
        "femaleImage": "assets/panels/248_4.3_groves-message_female.svg",
        "femaleRead": "נהדר! הכל עבד. נמשיך מחר. עכשיו רק 11 בערב, אבל הגנרל גרובס רוצה לספר לנו משהו דחוף. למזלך את פטורה מביזבוזי הזמן האלה, אני לא. טוב, אין לי מה להתלונן, הוא כמעט ולא מפריע לעבוד ובזכותו כל הבסיס הזה מתקתק כמו שעון.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "He says goodnight before leaving.",
        "image": "assets/panels/249_4.3_see-you-tomorrow.svg",
        "year": "1944",
        "read": "נתראה מחר ב-07:00",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "Night over Los Alamos — the day is over; 4.4 opens the next morning.",
        "image": "assets/panels/250_4.3_night.svg",
        "year": "1944",
        "read": ""
      }
    ]
  },
  "conditional-jump": {
    "id": "conditional-jump",
    "type": "story",
    "chapterId": "chapter-19",
    "year": "1944",
    "panels": [
      {
        "comment": "The next morning: Normandy. The war is won — the question is when.",
        "image": "assets/panels/251_4.4_normandy.svg",
        "year": "1944",
        "read": "בוקר טוב, שמעת את החדשות? הכוחות שלנו נחתו בנורמנדי. אלה חדשות נהדרות, זו כבר לא שאלה של האם ננצח אלא מתי ננצח. אבל זה לא הופך את הפרויקט שלנו למיותר. להפך, רק לדחוף יותר. בפלישה עצמה נהרגו לנו אלפי חיילים, אנחנו עוד לא יודעים בדיוק כמה. בכל יום נהרגים הרבה אלפים של אנשים. ככל שנגמור מוקדם יותר, נציל יותר אנשים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "Why it is personal: his family is in occupied Hungary.",
        "image": "assets/panels/252_4.4_hungary.svg",
        "year": "1944",
        "read": "לפני כמה חודשים הנאצים כבשו את הונגריה. אבד לי הקשר עם המשפחה שלי שם. לא יודע כמה מהם שרדו, אבל אני יודע שאם לא נמהר הנאצים ירצחו את כולם. זה שנדבר על זה לא יעזור. הדבר היחיד שאנחנו יכולים לעשות בשבילם עכשיו זה להמשיך לעבוד בכל הכוח.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "Turing's analysis: the machine as built cannot do every computation.",
        "image": "assets/panels/253_4.4_turing-limits.svg",
        "year": "1944",
        "read": "כשטיורינג ניתח מה יכולה לעשות מכונת חישוב, הוא הבין שכדי שמכונה אחת תוכל לבצע את כל החישובים צריכות להיות לה מספר יכולות בסיסיות. למחשב שבנינו אין את כל היכולות האלה. הפעולות הבסיסיות של ה-ALU מספיקות כדי לבצע כל חישוב, אבל העובדה שההוראות שהוא מקבל קבועות מראש ולא יכולות להיות תלויות בתוצאות ביניים של החישוב מגבילה אותנו יותר מדי",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "What is missing: a conditional jump.",
        "image": "assets/panels/254_4.4_conditional-jump.svg",
        "year": "1944",
        "read": "מתברר שכל מה שצריך להוסיף למכונה שלנו כדי שתוכל לבצע כל חישוב, זה מה שנקרא יכולת קפיצה מותנית. זה אומר שצריך להוסיף פקודה שאומרת שבמקום לבצע את הפקודה הבאה המכונה תקפוץ למקום אחר בתוכנה ותמשיך משם. יתר על כן, צריך לאפשר למכונה להחליט האם היא עושה את זה, לפי תוצאת החישוב.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "Register A holds the jump address — the same A that addresses the RAM.",
        "image": "assets/panels/255_4.4_a-as-address.svg",
        "year": "1944",
        "read": "מכיוון שאין לנו מקום בפקודה גם להגיד לאן אנחנו קופצים וגם לבצע חישוב, אנחנו נשתמש בתוכן של רגיסטר A בתור הכתובת של הקפיצה. שים לב שרגיסטר A בדרך כלל משמש אותנו ככתובת ב-RAM אבל אנחנו גם יכולים להשתמש בו ככתובת בזיכרון התוכנה. זה מה שנעשה כאן.",
        "femaleImage": "assets/panels/255_4.4_a-as-address_female.svg",
        "femaleRead": "מכיוון שאין לנו מקום בפקודה גם להגיד לאן אנחנו קופצים וגם לבצע חישוב, אנחנו נשתמש בתוכן של רגיסטר A בתור הכתובת של הקפיצה. שימי לב שרגיסטר A בדרך כלל משמש אותנו ככתובת ב-RAM אבל אנחנו גם יכולים להשתמש בו ככתובת בזיכרון התוכנה. זה מה שנעשה כאן.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "The two spare bits of the instruction become the jump conditions.",
        "image": "assets/panels/256_4.4_jump-bits.svg",
        "year": "1944",
        "read": "אנחנו נשתמש בשני הביטים של הפקודה כדי להגיד למחשב האם לקפוץ: הביט הראשון מביניהם יגיד האם לקפוץ כשהחישוב יצא 0. הביט השני יגיד האם לקפוץ כשהחישוב יצא מספר שלילי.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "And the ALU4 already hands out exactly those two wires: ng and zr.",
        "image": "assets/panels/257_4.4_ng-and-zr.svg",
        "year": "1944",
        "read": "אתה זוכר, שמבחינתנו, מספר הוא שלילי אם הביט הראשון שלו הוא 1. אתה גם בטח זוכר שה-ALU4 בדיוק מוציא 2 כבלים שאומרים לנו האם החישוב יצא 0 והאם הוא יצא שלילי, כך שאתה יכול להשתמש בו.",
        "femaleImage": "assets/panels/257_4.4_ng-and-zr_female.svg",
        "femaleRead": "את זוכרת, שמבחינתנו, מספר הוא שלילי אם הביט הראשון שלו הוא 1. את גם בטח זוכרת שה-ALU4 בדיוק מוציא 2 כבלים שאומרים לנו האם החישוב יצא 0 והאם הוא יצא שלילי, כך שאת יכולה להשתמש בו.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "What actually has to change in the machine: the PC and the control unit.",
        "image": "assets/panels/258_4.4_pc-and-control.svg",
        "year": "1944",
        "read": "האפשרות של קפיצה מותנית תהפוך את המכונה שלנו להרבה יותר חזקה, אבל לא קשה להוסיף אותה: עיקר ההבדל הוא ב-PC וביחידת הבקרה. צריך להוסיף כניסה ל-PC שתאפשר לכתוב לתוכו, במקום שהוא יגדל סתם ב-1. זה יאפשר לנו לקפוץ. צריך גם להרחיב את יחידת הבקרה כדי שהיא תוכל לפתוח את ה-PC לכתיבה מתי שצריך.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "Why the jump is so cheap to add: the program memory was built with direct access, reached through a register — and that was done for the conditional jump in the first place.",
        "image": "assets/panels/259_4.4_why-direct-access.svg",
        "year": "1944",
        "read": "הסיבה שזה כל-כך פשוט היא זה שמראש דאגנו שזיכרון התוכנה יהיה בעל גישה ישירה ושנגש אליו באמצעות רגיסטר. למעשה, הסיבה המרכזית שעשינו את זה הייתה לאפשר קפיצה מותנית. אחרת היה אפשר להשתמש בסרט מנוקב עם הפקודות ולבצע אותם אחת-אחת.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "Wordless: he lays the note of tasks on the worktable.",
        "image": "assets/panels/260_4.4_note-placed.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 30.8, "top": 29.2, "width": 21.7, "height": 52.8 }
        ]
      },
      {
        "comment": "The tasks are on the table, and the end is in sight.",
        "image": "assets/panels/261_4.4_here-are-the-tasks.svg",
        "year": "1944",
        "read": "זהו. אלה המשימות שלך. נראה שאנחנו קרובים לסיום.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.8, "top": 12.5, "width": 11.7, "height": 59.7 }
        ]
      },
      {
        "comment": "Wordless: the 4.4 room, the note of jump tasks on the worktable. Same camera and zones as 4.3's room.",
        "image": "assets/panels/262_4.4_build-room.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          {
            "action": "panel-object",
            "objectId": "workArea",
            "ariaLabel": "אזור העבודה",
            "left": 0.0,
            "top": 48.08,
            "width": 100.0,
            "height": 53.02
          },
          {
            "action": "panel-object",
            "objectId": "cpuRack",
            "ariaLabel": "ארון ה-CPU",
            "left": 34.88,
            "top": 18.88,
            "width": 20.03,
            "height": 38.67
          },
          {
            "action": "panel-object",
            "objectId": "ramRack",
            "ariaLabel": "ארונות ה-RAM",
            "left": 59.53,
            "top": 15.84,
            "width": 40.47,
            "height": 47.42
          },
          {
            "action": "panel-object",
            "objectId": "decToBinConverter",
            "ariaLabel": "ממיר מעשרוני לבינרי",
            "left": 61.88,
            "top": 82.32,
            "width": 3.11,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "binToDecConverter",
            "ariaLabel": "ממיר מבינרי לעשרוני",
            "left": 64.92,
            "top": 81.77,
            "width": 3.18,
            "height": 4.79
          },
          {
            "action": "panel-object",
            "objectId": "ramIn0",
            "ariaLabel": "פורט כניסה IN0",
            "left": 69.06,
            "top": 82.23,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn1",
            "ariaLabel": "פורט כניסה IN1",
            "left": 72.44,
            "top": 81.31,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn2",
            "ariaLabel": "פורט כניסה IN2",
            "left": 76.52,
            "top": 81.49,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn3",
            "ariaLabel": "פורט כניסה IN3",
            "left": 80.18,
            "top": 81.68,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut0",
            "ariaLabel": "פורט יציאה OUT0",
            "left": 83.01,
            "top": 81.77,
            "width": 3.11,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut1",
            "ariaLabel": "פורט יציאה OUT1",
            "left": 87.09,
            "top": 82.04,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut2",
            "ariaLabel": "פורט יציאה OUT2",
            "left": 91.78,
            "top": 82.5,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut3",
            "ariaLabel": "פורט יציאה OUT3",
            "left": 96.62,
            "top": 82.69,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "resetSwitch",
            "ariaLabel": "המפסק של הריסט",
            "left": 54.01,
            "top": 77.62,
            "width": 3.18,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "nuclearWaste",
            "ariaLabel": "פסולת גרעינית",
            "left": 4.04,
            "top": 38.49,
            "width": 11.46,
            "height": 11.05
          },
          {
            "action": "panel-object",
            "objectId": "popy",
            "ariaLabel": "פופי",
            "left": 2.76,
            "top": 56.35,
            "width": 27.28,
            "height": 31.26
          },
          {
            "action": "panel-object",
            "objectId": "jumpNote",
            "ariaLabel": "הפתק",
            "left": 38.4,
            "top": 79.01,
            "width": 5.52,
            "height": 4.42
          },
          {
            "action": "panel-object",
            "objectId": "tapeReader",
            "ariaLabel": "קורא סרטים מנוקבים",
            "left": 55.25,
            "top": 54.14,
            "width": 10.5,
            "height": 17.13
          }
        ]
      },
      {
        "comment": "The machine runs. Von Neumann stands in the finished hangar — one machine for every calculation.",
        "image": "assets/panels/263_4.4_we-did-it.svg",
        "year": "1944",
        "read": "עשינו זאת! יש לנו מכונה שיכולה לעשות כל חישוב. למעשה היא יכולה לבצע כל רצף של הוראות ובלבד שהוא יהיה מדויק ושהוא יעסוק רק במידע.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "What they built matters beyond the bomb they were called here for.",
        "image": "assets/panels/264_4.4_world-changing.svg",
        "year": "1944",
        "read": "המכונה הזאת תשנה את העולם. אולי היא אפילו יותר חשובה מהפרויקט שאנחנו עובדים עליו עכשיו.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "The ask: convince Oppenheimer, then more memory, cooling, and above all people to program it.",
        "image": "assets/panels/265_4.4_more-resources.svg",
        "year": "1944",
        "read": "אני ואתה מבינים את זה. אבל אנחנו צריכים לשכנע את שאר העולם. או לפחות את רוברט. אנחנו צריכים עוד משאבים. עוד ידיים עובדות כדי להרחיב את הזיכרון, מערכת קירור כדי שיהיה אפשר להעלות את המהירות של המכונה בלי שהיא תהרוס את עצמה מחום, והדבר הכי חשוב, עוד אנשים כדי שיתכנתו אותה. לכתוב הוראות עם אפסים ואחדים זה הרבה יותר קל מלבנות מכונות כל פעם מחדש, אבל זה עדיין לא קל, בטח אם אנחנו רוצים שהמכונה תוכל לעשות חישובים מסובכים.",
        "femaleImage": "assets/panels/265_4.4_more-resources_female.svg",
        "femaleRead": "אני ואת מבינים את זה. אבל אנחנו צריכים לשכנע את שאר העולם. או לפחות את רוברט. אנחנו צריכים עוד משאבים. עוד ידיים עובדות כדי להרחיב את הזיכרון, מערכת קירור כדי שיהיה אפשר להעלות את המהירות של המכונה בלי שהיא תהרוס את עצמה מחום, והדבר הכי חשוב, עוד אנשים כדי שיתכנתו אותה. לכתוב הוראות עם אפסים ואחדים זה הרבה יותר קל מלבנות מכונות כל פעם מחדש, אבל זה עדיין לא קל, בטח אם אנחנו רוצים שהמכונה תוכל לעשות חישובים מסובכים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      }
    ]
  },
  "demonstrations": {
    "id": "demonstrations",
    "title": "לולאות",
    "panels": [
      {
        "comment": "Part 5 opens: the machine works, and now it has to be shown what it can do.",
        "image": "assets/panels/266_5.1_we-will-demonstrate.svg",
        "year": "1944",
        "read": "אנחנו נצטרך להדגים את היכולת של המכונה שלנו. אתה תתכנת אותה. זאת אומרת שאתה תכתוב רצף של פקודות שיאפשר למכונה הזאת לעשות כל מיני דברים.",
        "femaleImage": "assets/panels/266_5.1_we-will-demonstrate_female.svg",
        "femaleRead": "אנחנו נצטרך להדגים את היכולת של המכונה שלנו. את תתכנתי אותה. זאת אומרת שאת תכתבי רצף של פקודות שיאפשר למכונה הזאת לעשות כל מיני דברים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "The bar to clear: the IBM calculating machines already on the base.",
        "image": "assets/panels/267_5.1_ibm-machines.svg",
        "year": "1944",
        "read": "לפני כמה חודשים הגיעו לכאן מכונות חישוב של IBM. אנחנו נראה שהמכונה שלנו יכולה לעשות את אותם הדברים, ועוד.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "A hundred years before them, Babbage and Lovelace had already seen the point of a machine that never tires.",
        "image": "assets/panels/268_5.1_babbage-lovelace.svg",
        "year": "1944",
        "read": "לפני יותר ממאה שנה צ'ארלס בבג' ועדה לאבלייס דמיינו מכונה כמו שלנו. הם לא יכלו לבנות אותה אז, אבל הם יכלו לכתוב עבורה תוכנות ולדמיין איך הן יעבדו. הם הבינו שאחד היתרונות הגדולים של מכונה על אדם היא שהמכונה יכולה לעשות שוב ושוב את אותה פעולה בלי להתעייף ובלי לטעות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "What a loop IS on this machine: a jump at the end of the sequence back to its start.",
        "image": "assets/panels/269_5.1_jump-back-loop.svg",
        "year": "1944",
        "read": "אצלנו הדרך לגרום למכונה לעשות את אותו הרצף של פקודות שוב ושוב היא לבצע קפיצה בסוף הרצף לתחילת הרצף. אז המכונה תחזור שוב ושוב על אותם הפקודות עד אינסוף. עדה לאבלייס קראה לזה מחזור. אנחנו נקרא לזה לולאה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "The instructions cannot change while it runs — but what they act on can.",
        "image": "assets/panels/270_5.1_memory-changes.svg",
        "year": "1944",
        "read": "הרבה פעמים אנחנו לא באמת רוצים שהלולאה תעשה בדיוק אותו הדבר כל פעם, אלא פעולה דומה. זה קצת בעיה, כי אנחנו לא יכולים לשנות את הפקודות שנתנו למחשב אחרי שהרצנו אותו. אבל הפעולות של המחשב משנות את מה שיש בזיכרון שלו, ולכן, בכל פעם הפקודות פועלות על דברים אחרים ויכולות להביא לתוצאות שונות, כך שבפועל נוכל לקבל משהו חדש בכל פעם שהלולאה תעבור.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "The conditional jump: what makes a loop end.",
        "image": "assets/panels/271_5.1_conditional-jump.svg",
        "year": "1944",
        "read": "הרבה פעמים אנחנו לא באמת רוצים שהלולאה תימשך עד אינסוף. לכן במקום לבצע קפיצה בסוף לולאה לתחילתה, אנחנו נוכל לבצע קפיצה מותנית. נבדוק תנאי מסוים ונקפוץ לתחילת הלולאה רק אם הוא מתקיים. אם לא נמשיך הלאה ובכך נסיים את הלולאה. זה אומר שהלולאה בפועל תתקיים מספר מסוים של פעמים, ואז התוכנה תמשיך.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "Why it is worth the trouble: multiply by 8 was eight lines; multiply by 1017 had better not be 1017.",
        "image": "assets/panels/272_5.1_why-loops.svg",
        "year": "1944",
        "read": "אתה תראה שעם לולאות אפשר לעשות לא מעט חישובים שאחרת היה הרבה יותר קשה לעשות. למשל, אתה כבר כתבת תוכנה שמכפילה מספר פי 8. בשביל זה היית צריך לחזור על אותה הפקודה 8 פעמים. אבל מה אם היית צריך להכפיל במספר גדול יותר, למשל 1017? היית צריך לכתוב תוכנה עם 1017 שורות זהות? מה אם לא היית יודע מראש במה אתה נדרש להכפיל, אלא זה היה עוד נתון שמישהו מכניס למחשב? אתה הרי לא רוצה לשנות את התוכנה כל פעם שמשנים את הנתונים. כאן בדיוק הלולאות יכולות לעזור לך.",
        "femaleImage": "assets/panels/272_5.1_why-loops_female.svg",
        "femaleRead": "את תראי שעם לולאות אפשר לעשות לא מעט חישובים שאחרת היה הרבה יותר קשה לעשות. למשל, את כבר כתבת תוכנה שמכפילה מספר פי 8. בשביל זה היית צריכה לחזור על אותה הפקודה 8 פעמים. אבל מה אם היית צריכה להכפיל במספר גדול יותר, למשל 1017? היית צריכה לכתוב תוכנה עם 1017 שורות זהות? מה אם לא היית יודעת מראש במה את נדרשת להכפיל, אלא זה היה עוד נתון שמישהו מכניס למחשב? את הרי לא רוצה לשנות את התוכנה כל פעם שמשנים את הנתונים. כאן בדיוק הלולאות יכולות לעזור לך.",
        "unlocksExplanation": "loops",
        "cornerLink": { "text": "ג'ון לא יודע את כל האמת. רוצה לדעת איך עובדות לולאות בעולם המודרני, לחץ כאן", "action": "open-modern-loops", "side": "left" },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "The last warning before the tasks: reset does not wipe the machine, so nothing may be assumed to start at 0.",
        "image": "assets/panels/273_5.1_reset-keeps-memory.svg",
        "year": "1944",
        "read": "דבר אחרון. שים לב שכשאנחנו מחברים את הריסט אז הזיכרון והרגיסטרים לא נמחקים. מכיוון שאנחנו מפעילים על המחשב כל מיני תוכנות, אנחנו לא יכולים לדעת מה עשו הקודמות, ולכן אנחנו כבר לא יכולים להניח שהכל היה במצב 0 לפני שהתוכנה התחילה לרוץ.",
        "femaleImage": "assets/panels/273_5.1_reset-keeps-memory_female.svg",
        "femaleRead": "דבר אחרון. שימי לב שכשאנחנו מחברים את הריסט אז הזיכרון והרגיסטרים לא נמחקים. מכיוון שאנחנו מפעילים על המחשב כל מיני תוכנות, אנחנו לא יכולים לדעת מה עשו הקודמות, ולכן אנחנו כבר לא יכולים להניח שהכל היה במצב 0 לפני שהתוכנה התחילה לרוץ.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "Wordless: he lays the demonstration tasks on the worktable.",
        "image": "assets/panels/274_5.1_note-placed.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 31.7, "top": 37.5, "width": 20.0, "height": 44.5 }
        ]
      },
      {
        "comment": "The note is on the table — the tasks are the learner's now.",
        "image": "assets/panels/275_5.1_here-are-the-tasks.svg",
        "year": "1944",
        "read": "הנה המשימות שלך.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 34.8, "top": 20.8, "width": 11.5, "height": 51.4 }
        ]
      },
      {
        "comment": "Wordless: 4.4's room again with the demonstration note on the worktable. Same camera and the same click-zones, the note being the one thing that differs — it opens the 5.1 tasks.",
        "image": "assets/panels/276_5.1_demo-room.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          {
            "action": "panel-object",
            "objectId": "workArea",
            "ariaLabel": "אזור העבודה",
            "left": 0.0,
            "top": 48.08,
            "width": 100.0,
            "height": 53.02
          },
          {
            "action": "panel-object",
            "objectId": "cpuRack",
            "ariaLabel": "ארון ה-CPU",
            "left": 34.88,
            "top": 18.88,
            "width": 20.03,
            "height": 38.67
          },
          {
            "action": "panel-object",
            "objectId": "ramRack",
            "ariaLabel": "ארונות ה-RAM",
            "left": 59.53,
            "top": 15.84,
            "width": 40.47,
            "height": 47.42
          },
          {
            "action": "panel-object",
            "objectId": "decToBinConverter",
            "ariaLabel": "ממיר מעשרוני לבינרי",
            "left": 61.88,
            "top": 82.32,
            "width": 3.11,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "binToDecConverter",
            "ariaLabel": "ממיר מבינרי לעשרוני",
            "left": 64.92,
            "top": 81.77,
            "width": 3.18,
            "height": 4.79
          },
          {
            "action": "panel-object",
            "objectId": "ramIn0",
            "ariaLabel": "פורט כניסה IN0",
            "left": 69.06,
            "top": 82.23,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn1",
            "ariaLabel": "פורט כניסה IN1",
            "left": 72.44,
            "top": 81.31,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn2",
            "ariaLabel": "פורט כניסה IN2",
            "left": 76.52,
            "top": 81.49,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn3",
            "ariaLabel": "פורט כניסה IN3",
            "left": 80.18,
            "top": 81.68,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut0",
            "ariaLabel": "פורט יציאה OUT0",
            "left": 83.01,
            "top": 81.77,
            "width": 3.11,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut1",
            "ariaLabel": "פורט יציאה OUT1",
            "left": 87.09,
            "top": 82.04,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut2",
            "ariaLabel": "פורט יציאה OUT2",
            "left": 91.78,
            "top": 82.5,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut3",
            "ariaLabel": "פורט יציאה OUT3",
            "left": 96.62,
            "top": 82.69,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "resetSwitch",
            "ariaLabel": "המפסק של הריסט",
            "left": 54.01,
            "top": 77.62,
            "width": 3.18,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "nuclearWaste",
            "ariaLabel": "פסולת גרעינית",
            "left": 4.04,
            "top": 38.49,
            "width": 11.46,
            "height": 11.05
          },
          {
            "action": "panel-object",
            "objectId": "popy",
            "ariaLabel": "פופי",
            "left": 2.76,
            "top": 56.35,
            "width": 27.28,
            "height": 31.26
          },
          {
            "action": "panel-object",
            "objectId": "demoNote",
            "ariaLabel": "הפתק",
            "left": 38.4,
            "top": 79.01,
            "width": 5.52,
            "height": 4.42
          },
          {
            "action": "panel-object",
            "objectId": "tapeReader",
            "ariaLabel": "קורא סרטים מנוקבים",
            "left": 55.25,
            "top": 54.14,
            "width": 10.5,
            "height": 17.13
          }
        ]
      },
      {
        "comment": "The same room once the first demonstration is done — the two counters are off the floor, so their two zones are gone with them. Everything else, the note included, is 273's room unchanged. Reached only through demoReturnTarget.",
        "image": "assets/panels/277_5.1_demo-room-done.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          {
            "action": "panel-object",
            "objectId": "workArea",
            "ariaLabel": "אזור העבודה",
            "left": 0.0,
            "top": 48.08,
            "width": 100.0,
            "height": 53.02
          },
          {
            "action": "panel-object",
            "objectId": "cpuRack",
            "ariaLabel": "ארון ה-CPU",
            "left": 34.88,
            "top": 18.88,
            "width": 20.03,
            "height": 38.67
          },
          {
            "action": "panel-object",
            "objectId": "ramRack",
            "ariaLabel": "ארונות ה-RAM",
            "left": 59.53,
            "top": 15.84,
            "width": 40.47,
            "height": 47.42
          },
          {
            "action": "panel-object",
            "objectId": "ramIn0",
            "ariaLabel": "פורט כניסה IN0",
            "left": 68.78,
            "top": 81.59,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn1",
            "ariaLabel": "פורט כניסה IN1",
            "left": 72.16,
            "top": 80.67,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn2",
            "ariaLabel": "פורט כניסה IN2",
            "left": 76.24,
            "top": 80.85,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn3",
            "ariaLabel": "פורט כניסה IN3",
            "left": 79.9,
            "top": 81.04,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut0",
            "ariaLabel": "פורט יציאה OUT0",
            "left": 82.73,
            "top": 81.13,
            "width": 3.11,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut1",
            "ariaLabel": "פורט יציאה OUT1",
            "left": 86.81,
            "top": 81.4,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut2",
            "ariaLabel": "פורט יציאה OUT2",
            "left": 91.5,
            "top": 81.86,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut3",
            "ariaLabel": "פורט יציאה OUT3",
            "left": 96.34,
            "top": 82.05,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "resetSwitch",
            "ariaLabel": "המפסק של הריסט",
            "left": 54.01,
            "top": 77.62,
            "width": 3.18,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "nuclearWaste",
            "ariaLabel": "פסולת גרעינית",
            "left": 4.04,
            "top": 38.49,
            "width": 11.46,
            "height": 11.05
          },
          {
            "action": "panel-object",
            "objectId": "popy",
            "ariaLabel": "פופי",
            "left": 2.76,
            "top": 56.35,
            "width": 27.28,
            "height": 31.26
          },
          {
            "action": "panel-object",
            "objectId": "demoNote",
            "ariaLabel": "הפתק",
            "left": 38.4,
            "top": 79.01,
            "width": 5.52,
            "height": 4.42
          },
          {
            "action": "panel-object",
            "objectId": "tapeReader",
            "ariaLabel": "קורא סרטים מנוקבים",
            "left": 55.25,
            "top": 54.14,
            "width": 10.5,
            "height": 17.13
          }
        ]
      }
    ]
  },
  "conditions": {
    "id": "conditions",
    "title": "תנאי",
    "panels": [
      {
        "comment": "5.2 opens in the room the machine now fills: what is still missing is a way to CHOOSE what it does.",
        "image": "assets/panels/278_5.2_choose-operation.svg",
        "year": "1944",
        "read": "מצויין. נראה שהכל עובד. עכשיו אנחנו רוצים להדגים שהמכונה שלנו יכולה לעשות הרבה דברים שונים. אנחנו רוצים לאפשר לבחור איזה פעולה עושים. נחבר עוד פורט בו נכניס את הפעולה למכונה. זה יהיה משהו כמו ה-ALU שלנו אבל עם פעולות מתקדמות יותר, כמו כפל וחילוק.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 41.2, "top": 25.0, "width": 14.6, "height": 61.0 }
        ]
      },
      {
        "comment": "…and doing different things in different cases is the conditional jump again. The red teaser closes the dialogue, as 5.1's does.",
        "image": "assets/panels/279_5.2_two-cases.svg",
        "year": "1944",
        "read": "בשביל זה נצטרך לגרום למכונה לעבוד באופן שונה במקרים שונים. זה עוד מקרה שבו נשתמש בקפיצה מותנית. נניח שיש לנו 2 מקרים שבכל אחד מהם אנחנו רוצים לעשות משהו אחר. אנחנו יכולים לעשות חישוב שבודק האם אנחנו במקרה הראשון ואם כן אז לקפוץ למקום שבו עושים את המקרה הראשון. אם לא, להמשיך ולעשות את השני. בסוף צריך לזכור לדלג מעל המקרה הראשון אם עשינו את השני כדי לא לעשות את שניהם.",
        "cornerLink": {
          "text": "ג'ון לא ידע את כל האמת, אם אתה רוצה לדעת איך מטפלים בדברים כאלה בעולם המודרני, לחץ כאן.",
          "action": "open-modern-conditions",
          "side": "left"
        },
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 41.2, "top": 25.0, "width": 14.6, "height": 61.0 }
        ]
      },
      {
        "comment": "Wordless: the next note goes onto the table, the way each chapter's tasks are handed over.",
        "image": "assets/panels/280_5.2_note-placed.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 35.0, "top": 25.0, "width": 25.0, "height": 72.2 }
        ]
      },
      {
        "comment": "One word before the work: the room and the pose of the two slides above it.",
        "image": "assets/panels/281_5.2_good-luck.svg",
        "year": "1944",
        "read": "בהצלחה",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 41.2, "top": 25.0, "width": 14.6, "height": 61.0 }
        ]
      },
      {
        "comment": "5.2's room: 5.1's second click-slide again — the same camera, the same zones — with 5.2's note on the table.",
        "image": "assets/panels/282_5.2_room.svg",
        "year": "1944",
        "read": "",
        "hotspots": [
          {
            "action": "panel-object",
            "objectId": "workArea",
            "ariaLabel": "אזור העבודה",
            "left": 0.0,
            "top": 48.08,
            "width": 100.0,
            "height": 53.02
          },
          {
            "action": "panel-object",
            "objectId": "cpuRack",
            "ariaLabel": "ארון ה-CPU",
            "left": 34.88,
            "top": 18.88,
            "width": 20.03,
            "height": 38.67
          },
          {
            "action": "panel-object",
            "objectId": "ramRack",
            "ariaLabel": "ארונות ה-RAM",
            "left": 59.53,
            "top": 15.84,
            "width": 40.47,
            "height": 47.42
          },
          {
            "action": "panel-object",
            "objectId": "ramIn0",
            "ariaLabel": "פורט כניסה IN0",
            "left": 68.78,
            "top": 81.59,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn1",
            "ariaLabel": "פורט כניסה IN1",
            "left": 72.16,
            "top": 80.67,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn2",
            "ariaLabel": "פורט כניסה IN2",
            "left": 76.24,
            "top": 80.85,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn3",
            "ariaLabel": "פורט כניסה IN3",
            "left": 79.9,
            "top": 81.04,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut0",
            "ariaLabel": "פורט יציאה OUT0",
            "left": 82.73,
            "top": 81.13,
            "width": 3.11,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut1",
            "ariaLabel": "פורט יציאה OUT1",
            "left": 86.81,
            "top": 81.4,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut2",
            "ariaLabel": "פורט יציאה OUT2",
            "left": 91.5,
            "top": 81.86,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut3",
            "ariaLabel": "פורט יציאה OUT3",
            "left": 96.34,
            "top": 82.05,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "resetSwitch",
            "ariaLabel": "המפסק של הריסט",
            "left": 54.01,
            "top": 77.62,
            "width": 3.18,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "nuclearWaste",
            "ariaLabel": "פסולת גרעינית",
            "left": 4.04,
            "top": 38.49,
            "width": 11.46,
            "height": 11.05
          },
          {
            "action": "panel-object",
            "objectId": "popy",
            "ariaLabel": "פופי",
            "left": 2.76,
            "top": 56.35,
            "width": 27.28,
            "height": 31.26
          },
          {
            "action": "panel-object",
            "objectId": "casesNote",
            "ariaLabel": "הפתק",
            "left": 38.4,
            "top": 79.01,
            "width": 5.52,
            "height": 4.42
          },
          {
            "action": "panel-object",
            "objectId": "tapeReader",
            "ariaLabel": "קורא סרטים מנוקבים",
            "left": 55.25,
            "top": 54.14,
            "width": 10.5,
            "height": 17.13
          }
        ]
      },
      {
        "comment": "5.2's last task is done: the machine ran the five operations, and von Neumann sets the demonstration for the morning. Its own art — the finished room, CPU0 and RAM racks wired to the ports, with him standing in it.",
        "image": "assets/panels/283_5.2_all-works.svg",
        "year": "1944",
        "read": "מצוין! הכל עובד. מחר בבוקר נציג הכל לרוברט. תבוא בשמונה לוודא שהכול מוכן. אני אגיע עם רוברט בסביבות שמונה וחצי.",
        "femaleImage": "assets/panels/283_5.2_all-works_female.svg",
        "femaleRead": "מצוין! הכל עובד. מחר בבוקר נציג הכל לרוברט. תבואי בשמונה לוודא שהכול מוכן. אני אגיע עם רוברט בסביבות שמונה וחצי.",
        "hotspots": [
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 40.0, "top": 22.2, "width": 14.6, "height": 62.5 }
        ]
      },
      {
        "comment": "Night over Los Alamos again, before the morning of the demonstration.",
        "image": "assets/panels/284_5.2_night.svg",
        "year": "1944",
        "read": ""
      }
    ]
  },
  "ending": {
    "id": "ending",
    "title": "סוף",
    "type": "story",
    "chapterId": "chapter-22",
    "year": "1944",
    "panels": [
      {
        "comment": "5.3 (story only) opens at 08:05, the morning of the demonstration: the finished room without von Neumann. A yes/no box asks whether the machine is ready; כן walks on to Oppenheimer's visit, לא shrinks the box to a button at the bottom and lets the learner click around the room (everything but the note — the tasks are done). See panel.prompt in renderStory.",
        "image": "assets/panels/285_5.3_morning-check.svg",
        "year": "08:05",
        "read": "",
        "prompt": {
          "text": "מוכן להציג להנהלה?",
          "yes": "כן",
          "no": "לא"
        },
        "hotspots": [
          {
            "action": "panel-object",
            "objectId": "workArea",
            "ariaLabel": "אזור העבודה",
            "left": 0.0,
            "top": 48.08,
            "width": 100.0,
            "height": 53.02
          },
          {
            "action": "panel-object",
            "objectId": "cpuRack",
            "ariaLabel": "ארון ה-CPU",
            "left": 34.88,
            "top": 18.88,
            "width": 20.03,
            "height": 38.67
          },
          {
            "action": "panel-object",
            "objectId": "ramRack",
            "ariaLabel": "ארונות ה-RAM",
            "left": 59.53,
            "top": 15.84,
            "width": 40.47,
            "height": 47.42
          },
          {
            "action": "panel-object",
            "objectId": "ramIn0",
            "ariaLabel": "פורט כניסה IN0",
            "left": 68.78,
            "top": 81.59,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn1",
            "ariaLabel": "פורט כניסה IN1",
            "left": 72.16,
            "top": 80.67,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn2",
            "ariaLabel": "פורט כניסה IN2",
            "left": 76.24,
            "top": 80.85,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramIn3",
            "ariaLabel": "פורט כניסה IN3",
            "left": 79.9,
            "top": 81.04,
            "width": 3.04,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut0",
            "ariaLabel": "פורט יציאה OUT0",
            "left": 82.73,
            "top": 81.13,
            "width": 3.11,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut1",
            "ariaLabel": "פורט יציאה OUT1",
            "left": 86.81,
            "top": 81.4,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut2",
            "ariaLabel": "פורט יציאה OUT2",
            "left": 91.5,
            "top": 81.86,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "ramOut3",
            "ariaLabel": "פורט יציאה OUT3",
            "left": 96.34,
            "top": 82.05,
            "width": 3.18,
            "height": 4.24
          },
          {
            "action": "panel-object",
            "objectId": "resetSwitch",
            "ariaLabel": "המפסק של הריסט",
            "left": 54.01,
            "top": 77.62,
            "width": 3.18,
            "height": 5.34
          },
          {
            "action": "panel-object",
            "objectId": "nuclearWaste",
            "ariaLabel": "פסולת גרעינית",
            "left": 4.04,
            "top": 38.49,
            "width": 11.46,
            "height": 11.05
          },
          {
            "action": "panel-object",
            "objectId": "popy",
            "ariaLabel": "פופי",
            "left": 2.76,
            "top": 56.35,
            "width": 27.28,
            "height": 31.26
          },
          {
            "action": "panel-object",
            "objectId": "tapeReader",
            "ariaLabel": "קורא סרטים מנוקבים",
            "left": 55.25,
            "top": 54.14,
            "width": 10.5,
            "height": 17.13
          }
        ]
      },
      {
        "comment": "Oppenheimer's visit. Left to right: Oppenheimer, von Neumann, Feynman, Livesay. The four stand close together, so each bubble sits ABOVE the group and its short tail drops to the speaker's head. Art: drafts/ending-scene/280_5.2_full-room-group-neutral.png; where von Neumann shows a part of the machine, the matching points-to-* draft, with the part ringed in a Highlight layer (the device at the end of the cable, not the tag).",
        "image": "assets/panels/286_5.3_who-is-he.svg",
        "year": "08:30",
        "read": "אופנהיימר: ג'ון, מי זה הבחור הזה, ולמה אני לא רואה עליו אישור כניסה?",
        "femaleImage": "assets/panels/286_5.3_who-is-he_female.svg",
        "femaleRead": "אופנהיימר: ג'ון, מי זאת הבחורה הזאת, ולמה אני לא רואה עליה אישור כניסה?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/287_5.3_recruited.svg",
        "year": "08:30",
        "read": "פון נוימן: הוא הסתובב כאן באזור, אז גייסתי אותו לבנות את המכונה הזאת.",
        "femaleImage": "assets/panels/287_5.3_recruited_female.svg",
        "femaleRead": "פון נוימן: היא הסתובבה כאן באזור, אז גייסתי אותה לבנות את המכונה הזאת.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/288_5.3_no-clearance.svg",
        "year": "08:30",
        "read": "אופנהיימר: הבאת לכאן אזרח בלי שום סיווג!? ועוד לחדר רדיואקטיבי!? אתה יודע מה הגנרל גרובס יעשה לנו אם הוא יגלה!?",
        "femaleImage": "assets/panels/288_5.3_no-clearance_female.svg",
        "femaleRead": "אופנהיימר: הבאת לכאן אזרחית בלי שום סיווג!? ועוד לחדר רדיואקטיבי!? אתה יודע מה הגנרל גרובס יעשה לנו אם הוא יגלה!?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/289_5.3_keep-quiet.svg",
        "year": "08:30",
        "read": "פון נוימן: אז אולי עדיף שלא יגלה בינתיים?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/290_5.3_groves-security.svg",
        "year": "08:30",
        "read": "פון נוימן: בכל מקרה, הביטחון הוא באחריותו, אז אם הבחור הזה הגיע לכאן בלי סיווג אז זה אחריות של גרובס, ואם יש לו סיווג אז אין בעיה. זה לא אחריות שלי לעשות בדיקה ביטחונית.",
        "femaleImage": "assets/panels/290_5.3_groves-security_female.svg",
        "femaleRead": "פון נוימן: בכל מקרה, הביטחון הוא באחריותו, אז אם הבחורה הזאת הגיעה לכאן בלי סיווג אז זה אחריות של גרובס, ואם יש לה סיווג אז אין בעיה. זה לא אחריות שלי לעשות בדיקה ביטחונית.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/291_5.3_groves-radiation.svg",
        "year": "08:30",
        "read": "פון נוימן: הרדיואקטיביות אגב אף פעם לא הדאיגה את גרובס. הוא תמיד אומר שזה המצאה של מדענים כדי לא לתת לאנשי צבא להסתובב להם בין הרגליים.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/292_5.3_not-how-it-works.svg",
        "year": "08:30",
        "read": "אופנהיימר: ג'ון, אתה יודע שזה לא עובד כך...",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/293_5.3_let-me-show.svg",
        "year": "08:30",
        "read": "פון נוימן: בסדר, אבל לפני שאתה תולה אותי, תן לי להציג לך את המכונה?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/294_5.3_well.svg",
        "year": "08:30",
        "read": "אופנהיימר: טוב...",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/295_5.3_show-instructions.svg",
        "year": "08:30",
        "read": "פון נוימן: תראה, כאן אנחנו שמים את ההוראות שלה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/296_5.3_show-operation.svg",
        "year": "08:30",
        "read": "פון נוימן: כאן את הפעולה שאנחנו רוצים לעשות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/297_5.3_show-multiply.svg",
        "year": "08:30",
        "read": "פון נוימן: עכשיו זה על כפל.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/298_5.3_show-numbers.svg",
        "year": "08:30",
        "read": "פון נוימן: וכאן את המספרים שאנחנו רוצים לעשות עליהם את הפעולה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/299_5.3_show-result.svg",
        "year": "08:30",
        "read": "פון נוימן: כאן יוצאת התוצאה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/300_5.3_ibm-multiplier.svg",
        "year": "08:30",
        "read": "אופנהיימר: זה יפה, אבל בדיוק קנינו מכונת כפל מ-IBM, מה אנחנו צריכים עוד אחת?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/301_5.3_not-only-multiply.svg",
        "year": "08:30",
        "read": "פון נוימן: זה עושה לא רק כפל.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/302_5.3_show-divide.svg",
        "year": "08:30",
        "read": "פון נוימן: תראה, כאן אנחנו יכולים לעשות גם חילוק.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/303_5.3_interesting.svg",
        "year": "08:30",
        "read": "אופנהיימר: מעניין...",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/304_5.3_anything-explained.svg",
        "year": "08:30",
        "read": "פון נוימן: אבל זה לא העניין העיקרי, אנחנו יכולים לעשות כל דבר שאנחנו יכולים להסביר בצורה מסודרת.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "comment": "5.3: von Neumann points at the tape reader again (art and highlight as 295_5.3_show-instructions).",
        "image": "assets/panels/305_5.3_instructions-for-it.svg",
        "year": "08:30",
        "read": "פון נוימן: בשביל זה יש לנו את ההוראות.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/306_5.3_one-machine.svg",
        "year": "08:30",
        "read": "פון נוימן: היא יכולה לעשות כל מה שנגיד לה. זאת מכונה אחת שתחליף את כל מכונות החישוב.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/307_5.3_from-prison.svg",
        "year": "08:30",
        "read": "אופנהיימר: וואו, זו באמת מכונה מדהימה. היא יכולה לשנות את העולם, חבל רק שלא נוכל לראות את זה מהכלא...",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/308_5.3_inefficient.svg",
        "year": "08:30",
        "read": "פיינמן: מכונה פנטסטית, רק למה כתבתם הוראות כל-כך לא יעילות? בזמן שהיא מכפילה 2 מספרים תלת-ספרתיים, אני יכול לעשות את זה 3 פעמים בראש...",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/309_5.3_lead-programming.svg",
        "year": "08:30",
        "read": "פון נוימן: זה מצוין שאתה אומר את זה. מה דעתך על להוביל את צוות התכנות של המכונה? אתה תוכל לתת לה את ההוראות הכי יעילות שתרצה.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/310_5.3_want-livesay.svg",
        "year": "08:30",
        "read": "פיינמן: אמ... אה... אני אשמח. אבל אני רוצה את נעמי לייבסיי איתי.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/311_5.3_brilliant.svg",
        "year": "08:30",
        "read": "פיינמן: אני מזמן אמרתי לרוברט, שבחורה מבריקה כזאת לא הייתה צריכה לבזבז את הזמן על תואר במתמטיקה, היא הייתה צריכה להיות פיזיקאית.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/312_5.3_revolution.svg",
        "year": "08:30",
        "read": "פיינמן: אבל, עם הכישורים שלה, כאן היא תוכל לעשות מהפכה של ממש.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/313_5.3_me-too-math.svg",
        "year": "08:30",
        "read": "פון נוימן: אתה יודע שגם אני למדתי מתמטיקה?",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/314_5.3_you-dont-count.svg",
        "year": "08:30",
        "read": "פיינמן: אהא-אא, טוב, אתה לא נחשב...",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/315_5.3_focus.svg",
        "year": "08:30",
        "read": "אופנהיימר: חברים, להתמקד. דיק, אתה תעבוד עם לייבסיי על התוכנות למכונה המדהימה הזאת. אני מניח שג'וליוס אשקין יוכל להחליף אותך בניהול צוות 4. אבל אני צריך מישהו שיחליף את לייבסיי.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/316_5.3_ewing.svg",
        "year": "08:30",
        "read": "לייבסיי: פרופסור אופנהיימר, אני חושבת שאלינור יואינג תוכל לעשות עבודה מצוינת. היא אמנם חדשה, אבל היא הבן אדם החזק ביותר בצוות שלי.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/317_5.3_approved.svg",
        "year": "08:30",
        "read": "אופנהיימר: מצוין. אני מאשר.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/318_5.3_one-more-request.svg",
        "year": "08:30",
        "read": "פיינמן: יש לי עוד בקשה אחת. אני רוצה את הבחור שבנה את המכונה לצוות החדש שלי.",
        "femaleImage": "assets/panels/318_5.3_one-more-request_female.svg",
        "femaleRead": "פיינמן: יש לי עוד בקשה אחת. אני רוצה את הבחורה שבנתה את המכונה לצוות החדש שלי.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/319_5.3_your-call.svg",
        "year": "08:30",
        "read": "אופנהיימר: ג'ון, החלטה שלך.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "image": "assets/panels/320_5.3_deal.svg",
        "year": "08:30",
        "read": "פון נוימן: קיבלת.",
        "hotspots": [
          { "action": "panel-object", "objectId": "oppenheimer", "ariaLabel": "רוברט אופנהיימר", "left": 14.0, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "vonNeumann", "ariaLabel": "ג'ון פון נוימן", "left": 19.1, "top": 21.9, "width": 5.1, "height": 33.3 },
          { "action": "panel-object", "objectId": "feynman", "ariaLabel": "ריצ'רד פיינמן", "left": 24.3, "top": 21.9, "width": 5.0, "height": 33.3 },
          { "action": "panel-object", "objectId": "naomiLivesay", "ariaLabel": "נעמי לייבסיי", "left": 29.4, "top": 23.0, "width": 5.0, "height": 32.2 }
        ]
      },
      {
        "comment": "Epilogue, only from age 14 (minAge): a few months later — the bomb over Berlin. Both slides are marked epilogue so דלג stops at 'קיבלת'.",
        "image": "assets/panels/321_5.3_months-later.svg",
        "year": "",
        "minAge": 14,
        "epilogue": true,
        "read": "כעבור מספר חודשים"
      },
      {
        "image": "assets/panels/322_5.3_berlin-1945.svg",
        "year": "ברלין 1945",
        "minAge": 14,
        "epilogue": true,
        "read": "ברלין 1945"
      }
    ]
  }
};

const END_DIALOGS = {
  "helpPrompt": {
    "size": "small",
    "ariaLabel": "בקשת עזרה",
    "title": "האם אתה מסכים לעזור"
  },
  "helpRefusal": {
    "size": "large",
    "ariaLabel": "סירוב לעזור",
    "paragraphs": [
      "חבל מאוד. פון-נוימן לא יצליח לבנות את המחשב לבד בזמן הפרויקט. את הפצצה הגרעינית הם יצליחו לבנות, אבל מאוחר מדי. גרמניה הנאצית תיכנע כמה חודשים קודם לכן, אבל לא לפני שהיא תהרוס את אירופה ותרצח כמעט את כל היהודים בה. חלק גדול מהיהודים נרצחו ממש בחודשים האחרונים של המלחמה. אם הפצצה הייתה מוכנה שנה קודם לכן, מותם היה נמנע.",
      "בסופו של דבר הצליח פון-נוימן לממש את החזון של בבג', טיורינג ושלו, ובנה מחשב אלקטרוני. אבל זה לקח עוד 10 שנים. המחשבים האלקטרוניים לא רק החליפו את הַמֶחַשְּׁבִים האנושיים, הם הפכו לאחד הכלים המרכזיים בעולם המודרני. מלבד המחשבים האישיים המקיפים אותנו, היום יש מחשבים כמעט בכל מכשיר אלקטרוני. אפשר רק לדמיין איפה היינו היום אם המהפכה הזאת הייתה קורה 10 שנים קודם.",
      "אבל הי, כנראה שיש לך דברים יותר חשובים לעשות...",
      "או שאולי לא..., האם תרצה לשנות את דעתך?"
    ]
  },
  "returnToNandPrompt": {
    "size": "small",
    "ariaLabel": "חזרה אל Nand",
    "title": "היי, אתה כבר מכיר אותי. רוצה לשמוע עליי שוב?"
  }
};
