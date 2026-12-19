"""Render the public overview with Pillow and Node from the demo fixtures."""
import json,subprocess,os
from PIL import Image,ImageDraw,ImageFont
stats=json.loads(subprocess.check_output(['node','--input-type=module','-e','''
import {schedule} from "./app/calendar.mjs";
import {hours,signal} from "./app/logic.mjs";
import d from "./app/sample.json" with {type:"json"};
const calls=schedule(d.sales);
console.log(JSON.stringify([calls.length,calls.reduce((s,c)=>s+c.row[3],0),d.clients.filter(c=>signal(c)!=="On track").length,d.clients.length,d.ideas.reduce((s,a)=>s+hours(a),0),d.revenue.at(-1)*1000]))
''']))
calls,pipeline,alerts,clients,saved,revenue=stats
im=Image.new('RGB',(1920,1280),'#f3f7fa')
d=ImageDraw.Draw(im)
navy='#102337'; teal='#00766b'; muted='#486077'; white='#ffffff'
def txt(x,y,t,size=30,c=navy,b=False):
 name='Arial'+(' Bold' if b else '')+'.ttf'
 path='/System/Library/Fonts/Supplemental/'+name
 f=ImageFont.truetype(path if os.path.exists(path) else ('DejaVuSans-Bold.ttf' if b else 'DejaVuSans.ttf'),size)
 d.text((x,y),t,font=f,fill=c,anchor='lm')
def rect(x,y,w,h,c):
 d.rounded_rectangle((x,y,x+w,y+h),22,c)
def arrow(x,y):
 d.line((x,y,x+60,y),teal,5)
 d.polygon([(x+48,y-11),(x+68,y),(x+48,y+11)],teal)
d.rectangle((0,0,1920,196),navy)
txt(64,54,'RELAY    /    OPERATIONS MAP',28,'#69e2cf',1)
txt(64,126,'How operations teams act on changes',56,white,1)
txt(1460,118,'Synthetic demo data',32,white,1)
for i,(a,b) in enumerate([(f'${revenue:,}','Weekly revenue'),(f'${pipeline:,}',f'{calls} scheduled calls'),(f'{alerts} of {clients}','Accounts to review'),(f'{saved:g} h / week','Estimated net savings')]):
 x=64+454*i
 rect(x,228,430,150,white)
 txt(x+28,281,a,47,teal,1);txt(x+28,338,b,29,muted)
for x,t in [(64,'01    SOURCE'),(626,'02    AUTOMATIC CHECK'),(1280,'03    TEAM RESPONSE')]:txt(x,440,t,27,muted,1)
for i,(a,b,c,e,g,h) in enumerate([
('Google Calendar','Live discovery schedule','Match calls by ID','Apps Script to Supabase','Sales reviews the brief','A moved call needs a fresh check.'),
('Sample invoice','Payment or refund','Check invoice status','Ignore repeat payments','Operations checks revenue','A single payment adds $2,500.'),
('Sample coaching feed','Booking or cancellation','Check upcoming sessions','Pause drafts during outages','Coach reviews exceptions','A booking clears the overdue alert.'),
('Sample time study','Review minutes change','Recalculate net savings','Deduct review and upkeep','VP reassesses the pilot','At 3 min, briefs lose 0.5 h/week.')]):
 y=484+i*148
 for x,w,t,u,bg in [(64,474,a,b,white),(626,566,c,e,'#d9f3ee'),(1280,576,g,h,white)]:
  rect(x,y,w,128,bg);txt(x+23,y+42,t,33,navy,1);txt(x+23,y+90,u,29,muted)
 arrow(548,y+64);arrow(1202,y+64)
rect(64,1100,1792,128,navy)
txt(94,1141,'Execution history    /    Last 60 events in this browser profile',34,white,1)
txt(94,1190,'Trigger   •   Outcome   •   Manila timestamp   •   Local processing time',30,'#a7d8e1')
im.save('public/relay-overview.png')
im.resize((768,512)).save('../tmp/map-check.png')
