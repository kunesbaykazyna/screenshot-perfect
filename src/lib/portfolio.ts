export const photos = {portrait:'/images/portrait.jpg',sunset:'/images/sunset.jpg',graduation:'/images/graduation.jpg',hiking:'/images/hiking.jpg',mountains:'/images/mountains.jpg',china:'/images/china.jpg',heroPortrait:'/images/hero-portrait.jpg',judo:'/images/judo.jpg',abai:'/images/abai.jpg',kbtu:'/images/kbtu.jpg'};
export const projects = [
 {tags:['Java'],url:'https://github.com/kunesbaykazyna/universitySystem-project',kind:'code'},
 {tags:['React','CSS','HTML'],url:'https://unihub-almaty.lovable.app/',kind:'demo'},
 {tags:['Django','Angular'],url:'https://github.com/kunesbaykazyna/Web-Dev-Project',kind:'code'},
 {tags:['HTML'],url:'https://github.com/kunesbaykazyna/job-search',kind:'code'},
 {tags:['React','Python'],url:'https://github.com/kunesbaykazyna/VolunteerPlatform',kind:'code'},
];
export type ContactFields = {name:string;email:string;message:string};
export function validateContact(values:ContactFields) { return {name:values.name.trim() ? null : 'required',email:!values.email.trim() ? 'required' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()) ? null : 'invalidEmail',message:values.message.trim() ? null : 'required'}; }
export function contactMailto(values:ContactFields,subject:string) { return `mailto:kunesbaikazyna@gmail.com?subject=${encodeURIComponent(`${subject} ${values.name.trim()}`)}&body=${encodeURIComponent(`${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`)}`; }
