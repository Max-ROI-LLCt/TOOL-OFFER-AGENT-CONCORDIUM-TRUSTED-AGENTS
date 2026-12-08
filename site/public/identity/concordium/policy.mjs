// Concordium's AttributeInRange includes lower and excludes upper. Dates are UTC calendar dates.
export function age21(day) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) throw Error('Invalid eligibility date');
    const current = new Date(day+'T00:00:00Z');
    if (!Number.isFinite(current.getTime()) || current.toISOString().slice(0,10)!==day) throw Error('Invalid eligibility date');
    const month=current.getUTCMonth(), year=current.getUTCFullYear()-21;
    const lastDay=new Date(Date.UTC(year,month+1,0)).getUTCDate();
    const cutoff=new Date(Date.UTC(year,month,Math.min(current.getUTCDate(),lastDay)));
    const upper=new Date(cutoff.getTime()+86400000).toISOString().slice(0,10).replaceAll('-','');
    return {cutoff:cutoff.toISOString().slice(0,10),statement:{type:'AttributeInRange',attributeTag:'dob',lower:'00010101',upper}};
}
