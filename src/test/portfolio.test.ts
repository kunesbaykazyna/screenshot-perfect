import { describe, expect, it } from 'vitest';
import { contactMailto, validateContact, projects } from '@/lib/portfolio';
describe('Portfolio contact privacy and rules',()=>{
 it('requires a name',()=>expect(validateContact({name:' ',email:'hello@example.com',message:'Hello'}).name).toBe('required'));
 it('requires a valid email',()=>expect(validateContact({name:'Visitor',email:'invalid',message:'Hello'}).email).toBe('invalidEmail'));
 it('requires a message',()=>expect(validateContact({name:'Visitor',email:'hello@example.com',message:' '}).message).toBe('required'));
 it('opens only an email draft to the supplied address',()=>{const href=contactMailto({name:'Visitor',email:'hello@example.com',message:'Hello & thanks'},'Portfolio');expect(href).toContain('mailto:kunesbaikazyna@gmail.com?');expect(href).toContain('Hello%20%26%20thanks');});
 it('contains all five supplied project destinations',()=>expect(projects.map(p=>p.url)).toEqual(['https://github.com/kunesbaykazyna/universitySystem-project','https://unihub-almaty.lovable.app/','https://github.com/kunesbaykazyna/Web-Dev-Project','https://github.com/kunesbaykazyna/job-search','https://github.com/kunesbaykazyna/VolunteerPlatform']));
});
