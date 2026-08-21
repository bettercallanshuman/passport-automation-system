const KEY = 'roi-prototype-v1';
export const demoUser = { id:'user-001', name:'Aarav Sen', email:'demo@republicofindia.in', password:'India@123', mobile:'+91 98765 43210', state:'West Bengal', dob:'1998-06-14' };
export const initialData = { user:null, session:false, application:{ id:'ROI-48291', type:'Fresh Passport', mode:'Normal', status:'Draft', progress:14, currentStep:0, form:{} }, documents:[['Present address proof',false],['Date of birth proof',false],['Identity proof',false],['Photograph',false],['Signature',false]].map(([title,uploaded],i)=>({id:`doc-${i}`,title,uploaded,status:uploaded?'Verified in demo':'Not uploaded'})), appointment:null, track:2 };
export function readData(){ try { return {...initialData,...JSON.parse(localStorage.getItem(KEY)||'{}')}; } catch { return initialData; } }
export function saveData(data){ localStorage.setItem(KEY,JSON.stringify(data)); }
