import assert from 'node:assert/strict';
// The module's public-page initializer has no host in this Node check.
globalThis.document={querySelectorAll:()=>[]};
const {validDate,addDays,validateAvailability,statusFor,datesBetween,availabilityOverview}=await import('../assets/availability.js');
assert.equal(validDate('2028-02-29'),true);
assert.equal(validDate('2026-02-29'),false);
assert.equal(addDays('2026-10-24',2),'2026-10-26'); // UK daylight-saving transition.
assert.deepEqual(datesBetween('2026-12-31','2027-01-02'),['2026-12-31','2027-01-01','2027-01-02']);
const data=validateAvailability({timezone:'Europe/London',updated_at:'2026-11-01T12:00:00Z',ranges:[{start:'2026-11-01',end:'2026-11-10',status:'available'},{start:'2026-11-05',end:'2026-11-07',status:'pencilled'},{start:'2026-11-06',end:'2026-11-06',status:'booked'}]});
assert.equal(statusFor(data,'2026-11-02'),'available');
assert.equal(statusFor(data,'2026-11-05'),'pencilled');
assert.equal(statusFor(data,'2026-11-06'),'booked');
assert.equal(statusFor(data,'2026-11-11'),'enquire');
assert.throws(()=>validateAvailability({...data,ranges:[{start:'2026-11-10',end:'2026-11-01',status:'available'}]}));
assert.throws(()=>validateAvailability({...data,ranges:[{start:'2026-11-01',end:'2026-11-02',status:'client name'}]}));
assert.throws(()=>validateAvailability({...data,timezone:'UTC'}));
assert.throws(()=>validateAvailability({...data,updated_at:null}));
assert.throws(()=>validateAvailability({...data,updated_at:'2026'}));
console.log('Passed: date validity, DST/year boundaries, overrides and safe unknown defaults.');

const holiday=validateAvailability({timezone:'Europe/London',updated_at:'2026-11-01T12:00:00Z',ranges:[{start:'2026-11-12',end:'2026-11-15',status:'unavailable'}]});
assert.equal(statusFor(holiday,'2026-11-13'),'unavailable');
assert.equal(statusFor(holiday,'2026-11-16'),'enquire');

const overview=availabilityOverview(data,'2026-11-04','2026-11-11');
assert.deepEqual(overview.available,{count:4,ranges:[{start:'2026-11-04',end:'2026-11-04'},{start:'2026-11-08',end:'2026-11-10'}]});
assert.equal(overview.booked.count,1);
assert.equal(overview.enquire.count,1);
assert.equal(overview.unavailable.count,0);

const weekend=validateAvailability({timezone:'Europe/London',updated_at:'2026-12-12T12:00:00Z',ranges:[{start:'2027-02-06',end:'2027-02-06',status:'booked'},{start:'2027-02-13',end:'2027-02-13',status:'unavailable'}]});
assert.equal(statusFor(weekend,'2027-02-07'),'available');
assert.equal(statusFor(weekend,'2027-02-08'),'enquire');
assert.equal(statusFor(weekend,'2027-02-06'),'booked');
assert.equal(statusFor(weekend,'2027-02-13'),'unavailable');
assert.equal(statusFor({...weekend,updated_at:null,ranges:[]},'2027-02-07'),'enquire');
