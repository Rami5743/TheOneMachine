import re,json,glob,collections,pathlib,hashlib
P=pathlib.Path(__file__).parent
RULES="""הַמְּכוֹנָה הָאַחַת — הנחיות מחייבות להקלטת הקריינית.
הקלט בפועל אך ורק בקול Gemini TTS Erinome, כמו בקבצים הקודמים. עברית ישראלית טבעית, דיבור רגיל ורגוע, ברור, רציף ובקצב בינוני כמו מורה טובה. הטון יכול להשתנות מעט בהתאם להקשר בלבד. אין לחישה אפילו אם התוכן סודי, אין ריכוך קיצוני, התלהבות מלאכותית, משחק תיאטרלי, מריחת מילים, נשיפות, צחקוקים או נשימות מוגזמות. אין להפריד הברות או מילים סמוכות שלא לצורך. אין לבלוע עיצורים, ובייחוד לא את האחרון. כבד סימני פיסוק קיימים, פסיק/נקודה, בלי הוספת הפסקות לא טבעיות. שאלות אמיתיות נקראות כשאלות; כותרות בקול חיווי רגיל. קריאות קצרות (מצוין, נהדר וכד') ענייניות, לא חגיגיות. קרא רק את שורת טקסט, לא את ההנחיות, השם או מפת השורות, בלי שינוי מילים או פיסוק, בלי חזרות והוספות. טקסט בסוגריים נקרא בטון רגיל כמו הערת אגב ולא בלחש. סימוני Markdown אינם נאמרים.
הגייה: נקד לפני יצירת השמע את כל הטקסט לפי ההקשר, ובפרט כל מילה דו-משמעית. הניקוד המוצע המופיע בגוף הטקסט מחייב; אין לעקוף אותו או לשנות מילים. רֶגִיסְטֶר re-GIS-ter, רֶגִיסְטֶרִים re-gis-te-RIM (הרי״ש הראשונה סגול e ולא פתח a, גם אחרי תחילית; גימ״ל קשה בחיריק, לא ג׳; הטעמה ביחיד על GIS וברבים על RIM). Register באותה הגייה. MUX / Mux מוּקְס (mooks), DMUX דִי־מוּקְס, גם בשמות מורכבים, בשום מקרה לא מַקְס. NOT נוֹט לא נורית; AND אֶנְד, OR אוֹר, NAND נֶנְד, XOR אֶקְס־אוֹר, RAM רֶם, ALU אֵיי־אֶל־יוּ, CPU סִי־פִּי־יוּ, PC פִּי־סִי, reset רִיסֶט, carry קֶרִי. קרא שמות כרטיסים וכניסות באנגלית ברור ובקצב טבעי; In0 אִין אֶפֶס, Out0 אָאוּט אֶפֶס וכן הלאה; ng אֶן־גִ׳י, zr זֶד־אַר; כוכבית A = כּוֹכָבִית אֵיי. שמות מורכבים כגון Mux4Way16: מוּקְס אַרְבַּע וֵיי שֵׁשׁ־עֶשְׂרֵה, לא לשנות את המספר. רֶגִיסְטֶר כאמור, בס בַּס ובסים בַּסִים בהטעמה על BA, כבל/כבלים במשמעות cable עם בי״ת דגושה b, ברבים קַבֶּלִים (ka-be-LIM), לא כְּבָלִים/ke-va-lim. שְׁפוֹפְרוֹת (להשמיע כל העיצורים כולל ר׳), ספרת/ספרות בפ׳ רפה, ראשון בשׁ ימנית, מַצָּב, אֶגַּשׁ, בּוֹר בחולם כשזה חור, מחשב כמכונה מַחְשֵׁב, ברבים מַחְשְׁבִים; מחשבים במובן מקצוע היסטורי מֶחַשְּׁבִים, עם סגול במ״ם ופתח בחי״ת; מחשבים כפועל מְחַשְּׁבִים. בבג׳ Babbage BA-bij (הטעמה ראשונה), עדה לאבלייס Lovelace LUV-lays, דיק דִּיק, לייבסיי ב׳ רפה, Ewing YOO-ing. אין ליידע מילים שלא מיודעות במשמעות המשפט. נקד תחיליות ב/כ/ל/מ/ה לפי ההקשר, מספרים לפי מין (למשל 19 לפני שם עצם זכר תשעה עשר, נקבה תשע עשרה). רצף כתובות וביטים נקרא ספרה-ספרה ולא כמספר עשרוני, 0/1 אֶפֶס/אַחַת; מספרים רגילים ככמות נקראים כמספרים; כותרת מספר פרק ומספר מספור רשימה לפי ההקשר. תרגם סימני מתמטיקה בהקראה בלבד (+ ועוד, − פחות, = שווה, ≠ לא שווה, ² בריבוע, 2¹⁶ שתיים בחזקת שש עשרה); לא לקרוא אותיות או סמלים מיותרים.
מין: הקריינית אינה משתנה ממין השחקן. התאם רק מילים הפונות לשחקן/שחקנית; מין האדם השלישי והעצמים נשמר, גם אם השחקנית נקבה. כתיב זהה יכול לדרוש הגייה שונה (לְךָ/לָךְ, שֶׁלְּךָ/שֶׁלָּךְ, בָּנִיתָ/בָּנִיתְ, רוֹצֶה/רוֹצָה, שֶׁבָּחַרְתָּ/שֶׁבָּחַרְתְּ). משפט זהה באמת, לרבות הגייה, נוצר פעם אחת ומשמש לשני המינים; שני טייקים של משפט שונה צריכים להיות זהים ככל האפשר בקצב, עוצמה וטון. לא להקליט מילה בנפרד ולהדביק; כל קובץ משפט שלם. 
תוצר: WAV מונו PCM16 24000Hz, בלי מוזיקה או אפקטים, שקט קצה עד רבע שנייה (בלי לקטוע), שמות הקבצים במדויק כפי שברשימה. זיפים שטוחים בלי תיקיות, עד 2.5MB כל חלק לפי הצורך. README.txt עם שם הקול המדויק, מספר הקבצים ורשימת SHA256. העלה לתיקייה פרטית ב-Google Drive, בלי שינוי הרשאות שיתוף. החזר קישורים לקובצי ZIP האמיתיים; אם חסר משהו, פרט במדויק את שמות הקבצים החסרים. אל תחזיר רק קוד, דוגמאות או הוראות עבודה.
"""
# Neutral entries that actually address the player. Keep original source untouched; map female versions.
same_ids=set('hints-1_016 hints-1_032 hints-2_028 hints-4_007 hints-4_012 hints-4_013 messages-2_053 messages-2_055 messages-2_056 messages-2_061 messages-3_001 messages-3_002 messages-3_003 messages-3_035 messages-3_037 messages-3_059 messages-5_004 messages-5_005 solutions-1_027 solutions-1_032 solutions-1_044 solutions-2_003 solutions-2_019 solutions-3_030 tasks-11_026 tests_001 tests_002'.split())
different={
'hints-1_007':{'שאתה צריך':'שאת צריכה'},
'hints-1_041':{'הפעל':'הפעילי'},
'hints-3_031':{'שאתה צריך':'שאת צריכה'},
'messages-3_009':{'חבר אותי':'חברי אותי'},
'messages-3_010':{'התאם':'התאימי','שאתה רוצה':'שאת רוצה'},
'messages-3_029':{'הצג':'הציגי'},
'messages-3_043':{'בוא תנסה':'בואי תנסי'},
'messages-3_055':{'בחר כינוי':'בחרי כינוי'},
'messages-3_007':{'השלך':'השליכי'},
'messages-3_047':{'תבדוק':'תבדקי'},
'messages-3_048':{'תבדוק':'תבדקי'},
'messages-3_060':{'תרצה':'תרצי'}
}
# Gender-sensitive spellings. Third-person subjects unchanged.
pairs={
'לך':('לְךָ','לָךְ'),'שלך':('שֶׁלְּךָ','שֶׁלָּךְ'),'בשבילך':('בִּשְׁבִילְךָ','בִּשְׁבִילֵךְ'),'אותך':('אוֹתְךָ','אוֹתָךְ'),'אליך':('אֵלֶיךָ','אֵלַיִךְ'),'ממך':('מִמְּךָ','מִמֵּךְ'),'איתך':('אִתְּךָ','אִתָּךְ'),'לדעתך':('לְדַעְתְּךָ','לְדַעְתֵּךְ'),'דעתך':('דַּעְתְּךָ','דַּעְתֵּךְ'),'עבורך':('עֲבוּרְךָ','עֲבוּרֵךְ'),'עליך':('עָלֶיךָ','עָלַיִךְ'),'אצלך':('אֶצְלְךָ','אֶצְלֵךְ'),'בידך':('בְּיָדְךָ','בְּיָדֵךְ'),
'בנית':('בָּנִיתָ','בָּנִיתְ'),'כתבת':('כָּתַבְתָּ','כָּתַבְתְּ'),'בחרת':('בָּחַרְתָּ','בָּחַרְתְּ'),'עשית':('עָשִׂיתָ','עָשִׂיתְ'),'סיימת':('סִיַּמְתָּ','סִיַּמְתְּ'),'הצלחת':('הִצְלַחְתָּ','הִצְלַחְתְּ'),'טיפלת':('טִפַּלְתָּ','טִפַּלְתְּ'),'ראית':('רָאִיתָ','רָאִיתְ'),'שמת':('שַׂמְתָּ','שַׂמְתְּ'),'קיבלת':('קִבַּלְתָּ','קִבַּלְתְּ'),'ניסית':('נִסִּיתָ','נִסִּיתְ'),'חיברת':('חִבַּרְתָּ','חִבַּרְתְּ'),'הכנסת':('הִכְנַסְתָּ','הִכְנַסְתְּ'),'הוספת':('הוֹסַפְתָּ','הוֹסַפְתְּ'),'הבנת':('הֵבַנְתָּ','הֵבַנְתְּ'),'מצאת':('מָצָאתָ','מָצָאתְ'),'הגעת':('הִגַּעְתָּ','הִגַּעְתְּ'),'גילית':('גִּלִּיתָ','גִּלִּיתְ'),'למדת':('לָמַדְתָּ','לָמַדְתְּ'),'בדקת':('בָּדַקְתָּ','בָּדַקְתְּ'),'השתמשת':('הִשְׁתַּמַּשְׁתָּ','הִשְׁתַּמַּשְׁתְּ'),'יצרת':('יָצַרְתָּ','יָצַרְתְּ'),'הרכבת':('הִרְכַּבְתָּ','הִרְכַּבְתְּ'),'שינית':('שִׁנִּיתָ','שִׁנִּיתְ'),'אמרת':('אָמַרְתָּ','אָמַרְתְּ'),'החלטת':('הֶחְלַטְתָּ','הֶחְלַטְתְּ')}
# regex for optional conjunction/subordinator, no lookbehind on combining marks.
pat=re.compile(r'(?<![א-ת])([וש]{0,2})('+'|'.join(sorted(pairs,key=len,reverse=True))+r')(?![א-ת])')
want=re.compile(r'(?:(?:ש?את(?:ה)?|אם (?:אתה|את))\s+|^\s*)רוצה(?![א-ת])')
def ambiguous(s):return bool(pat.search(s) or want.search(s))
def gender_point(s,g):
 if g not in ('male','female'):return s
 index=(g=='female')
 pf={'':'','ו':'וְ','ש':'שֶׁ','וש':'וְשֶׁ','שו':'שֶׁוְ'}
 s=pat.sub(lambda m:pf.get(m[1],m[1])+pairs[m[2]][index],s)
 s=want.sub(lambda m:m.group()[:-4]+('רוֹצָה' if index else 'רוֹצֶה'),s)
 return s
# Explicit technical spelling in speech text, not display/lookup text.
prefixes={'':'','ה':'הָ','ל':'לְ','לר':'לְר','ב':'בְּ','מ':'מֵ','כ':'כְּ','ו':'וְ','של':'שֶׁל','וה':'וְהָ','לַ':'לַ','בַּ':'בַּ','מה':'מֵהָ','שה':'שֶׁהָ','ובר':'וּבְר','וב':'וּבְ','ול':'וְלְ'}
def term_point(s):
 def reg(m):
  pref=m[1];val='רֶגִיסְטֶרִים' if m[3] else 'רֶגִיסְטֶר'
  # reg after definite prefix: Hebrew resh resists dagesh; retain original article context.
  return pref+val
 s=re.sub(r'(?<![א-ת])([א-ת]{0,3})(רגיסטר)(ים)?(?![א-ת])',reg,s)
 s=re.sub(r'(?i)(?<![A-Za-z])Register(?=\d|\b)','רֶגִיסְטֶר',s)
 s=re.sub(r'(?i)(?<![A-Za-z])dmux(?=\d|\b)','דִי־מוּקְס',s)
 s=re.sub(r'(?i)(?<![A-Za-z])mux(?=\d|\b)','מוּקְס',s)
 s=re.sub(r'(?i)(?<![A-Za-z])not(?=\d|\b)','נוֹט',s)
 # Already-pointed historical profession preserved; context for unpointed cases reviewed separately.
 s=re.sub(r'(?<![א-ת])([ובכלמהש]{0,3})(כבלים|קבלים)(?![א-ת])',lambda m:m[1]+'קַבֶּלִים',s)
 s=re.sub(r'(?<![א-ת])([ובכלמהש]{0,3})(כבל|קבל)(?![א-ת])',lambda m:m[1]+'קַבֶּל' if m[2]=='כבל' else m[0],s)
 s=re.sub(r'(?<![א-ת])([ובכלמהש]{0,3})(בס)(ים)?(?![א-ת])',lambda m:m[1]+('בַּסִים' if m[3] else 'בַּס'),s)
 s=re.sub(r'(?<![א-ת])([ובכלמהש]{0,3})(שפורפרות|שפופרות)(?![א-ת])',lambda m:m[1]+'שְׁפוֹפְרוֹת',s)
 s=s.replace('בבג\'','בַּבִּיג׳').replace('צנטרפוגות','צֶנְטְרִיפוּגוֹת')
 return s
# retain punctuation; do not divide list numerals or decimals. Split only at visible sentence end.
def split(s):
 s=s.strip()
 chunks=re.split(r'(?<=[!?…])\s+|(?<=\.)\s+(?=[^0-9])',s)
 out=[]
 for c in chunks:
  if out and re.fullmatch(r'\d+\.',out[-1]):out[-1]+=' '+c
  else:out.append(c)
 return [x for x in out if x]
def clean(s):return s.replace('**','').strip()
def build(group,rows):
 by={r['id']:dict(r) for r in rows}
 for r in rows:
  id=r['id']
  if (id in same_ids or id in different) and id+'_female' not in by:
   by[id]['to']='שחקן'
   female=dict(r,id=id+'_female',to='שחקנית')
   for a,b in different.get(id,{}).items():female['text']=female['text'].replace(a,b)
   female['supplemental_gender']=True
   female['requires_display_form_check']=female['text']!=r['text']
   by[female['id']]=female
 # row pairs can be same text with pronunciation changes; supplement provides explicit female.
 # tasks-11_026 is paired with separate source; no duplication across prompt groups; preserve original supplement.
 if group=='tasks-11' and 'tasks-11_026_female' in by: del by['tasks-11_026_female']
 jobs=[]; maps=[]; shared={}; exact={}
 for id,r in by.items():
  sex={'שחקן':'male','שחקנית':'female'}.get(r['to'],'single')
  base=id.removesuffix('_female')
  other=by.get(base if sex=='female' else base+'_female')
  segs=split(clean(r['text'])); other_segs=split(clean(other['text'])) if other else []
  refs=[]
  for n,s in enumerate(segs,1):
   # only share exact same sentence (including common punctuation) if gender-dependent sound cannot differ.
   common=bool(other and n<=len(other_segs) and s==other_segs[n-1] and not ambiguous(s))
   g='shared' if common else sex
   tag=f'{base}__{n:02d}-{g}'
   if group=='tasks-11-jmpcnt-female' and n==1:
    refs.append(f'{base}__{n:02d}-male');continue
   if group=='tasks-11-jmpcnt-female' and g=='female':tag=f'{base}__{n:02d}-female'
   speech=term_point(gender_point(s,g))
   if group=='messages-5' and id=='messages-5_002':speech=term_point(gender_point(s,'female'))
   key=(speech,g if ambiguous(s) else 'same')
   if key in exact and not (group=='tasks-11' and id=='tasks-11_026' and n==1):
    refs.append(exact[key]);continue
   if common and tag in shared:pass
   else:
    j={'id':tag,'wav':tag+'.wav','original':s,'spoken_text':speech,'gender':g,'source_group':group,'source_id':id}
    jobs.append(j);shared[tag]=j;exact[key]=tag
   refs.append(tag)
  maps.append({'id':id,'source_text':r['text'],'to':r['to'],'supplemental_gender':r.get('supplemental_gender',False),'requires_display_form_check':r.get('requires_display_form_check',False),'sentences':refs})
 return jobs,maps
out=P/'prompts';out.mkdir(exist_ok=True)
(P/'rules.txt').write_text(RULES)
inventory=[]
for f in sorted((P/'source').glob('*.json')):
 group=f.stem;rows=json.loads(f.read_text())
 jobs,maps=build(group,rows)
 (out/(group+'-sentence-map.json')).write_text(json.dumps(maps,ensure_ascii=False,indent=2))
 (out/(group+'-jobs.json')).write_text(json.dumps(jobs,ensure_ascii=False,indent=2))
 # Limit requests to ~25 clips and 2 independent MB zip parts. Keep same original instruction group.
 batches=[]
 for i in range(0,len(jobs),25):
  part=jobs[i:i+25];name=f'{group}-p{i//25+1:02d}'
  header=f'קבוצת ההנחיות: {group}, חלק {i//25+1} מתוך {(len(jobs)+24)//25}. הקלט {len(part)} משפטים ייחודיים. שם בסיס לזיפים: remaining_{name}.\n'
  body='\n\n'.join(f"{j['wav']}\nטקסט: {j['spoken_text']}\nהנחיה (לא לקריאה): "+{'male':'פנייה לשחקן','female':'פנייה לשחקנית','shared':'משותף לשני המינים','single':'אין פנייה תלוית מין'}[j['gender']] for j in part)
  (out/(name+'.txt')).write_text(header+RULES+'\n== משפטים ==\n'+body+'\n')
  batches.append({'name':name,'expected':len(part),'status':'prepared'})
 inventory.append({'group':group,'source_rows':len(rows),'target_rows':len(maps),'sentence_jobs':len(jobs),'batches':batches})
(P/'inventory.json').write_text(json.dumps(inventory,ensure_ascii=False,indent=2))
print('Totals',sum(x['source_rows'] for x in inventory),sum(x['target_rows'] for x in inventory),sum(x['sentence_jobs'] for x in inventory),sum(len(x['batches']) for x in inventory))
for g in inventory: print(g['group'],g['source_rows'],g['target_rows'],g['sentence_jobs'],len(g['batches']))
