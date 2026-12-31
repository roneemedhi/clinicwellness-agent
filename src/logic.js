// Numeric inputs are limited to 0 to 1,000,000 unless a tighter range is
// stated, so a stray extra digit can never produce a wild demo result.
export function clampNumber(value, min = 0, max = 1000000) {
  const n = Number(value);
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
}
export function scoreLead({service,urgency,visit}){let s=0;const t={consult:35,physio:30,skin:30,wellness:20,report:10};s+=t[service]||0;const u={today:40,week:30,month:15,research:0};s+=u[urgency]||0;const v={inperson:25,either:20,tele:15};s+=v[visit]||0;s=clampNumber(s,0,100);return{score:s,label:s>=75?'Hot':s>=45?'Warm':'Cold',next:s>=75?'Offer earliest appointment slot':s>=45?'Offer appointment this week':'Share service guide, nurture monthly'}}
export function enquiryCheck(e){return Boolean(e&&typeof e.name==='string'&&e.name.trim()&&e.name.length<=120&&typeof e.email==='string'&&e.email.length<=160&&/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e.email)&&typeof e.message==='string'&&e.message.trim()&&e.message.length<=2000)}
export const SLOTS=['Today 4:00 pm','Today 6:30 pm','Tomorrow 10:00 am','Tomorrow 12:30 pm','Tomorrow 5:00 pm','Day after 11:00 am'];
