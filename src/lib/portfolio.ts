import portrait from '@/assets/images/IMG_5366.jpg.asset.json';
import sunset from '@/assets/images/IMG_0286.jpg.asset.json';
import graduation from '@/assets/images/IMG_8726.jpg.asset.json';
import hiking from '@/assets/images/IMG_9065.jpg.asset.json';
import mountains from '@/assets/images/IMG_5383.jpg.asset.json';
import china from '@/assets/images/IMG_1752.jpg.asset.json';
export const photos = {portrait:portrait.url,sunset:sunset.url,graduation:graduation.url,hiking:hiking.url,mountains:mountains.url,china:china.url};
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
