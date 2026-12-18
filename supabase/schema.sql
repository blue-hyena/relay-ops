begin;
create table public.relay_snapshot(id int primary key, payload jsonb not null);
alter table public.relay_snapshot enable row level security;
revoke all on public.relay_snapshot from public, anon, authenticated;
grant select on public.relay_snapshot to anon, authenticated;
create policy demo_read on public.relay_snapshot for select to anon,authenticated using (id=1);
insert into public.relay_snapshot values (1, $${"ideas":[["Discovery call briefs",200,3,1.5,30,8],["Coaching follow-ups",60,8,3,45,6],["Weekly KPI digest",1,150,20,10,4],["Invoice reminders",30,4,2,15,5]],"prior":[22,27,25,33,32,40,34,43,41,51,46,58],"sales":[["Nova Labs","Nina Patel","09:30",18000,"Founder reviews every proposal","Cut proposal turnaround to two days"],["Orbit Media","Eli Rivers","11:00",24000,"Leads go cold between teams","Align sales and delivery"],["Peak Studio","Ian Cole","13:30",12000,"New coaches lack a checklist","Standardize onboarding"],["Forma Group","Ava Park","15:00",16000,"Reports take all Friday",null]],"clients":[["Cedar Studio","Mia",8,false,0],["Elm Advisory","Sam",32,true,null],["Atlas Goods","Mia",20,true,0],["Finch Design","Sam",6,false,0],["Olive Events","Mia",9,true,3],["Bay Works","Sam",3,false,1]],"revenue":[32,38,35,47,44,52,49,61,55,68,66,79]}$$);
commit;
