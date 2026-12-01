import crypto from 'crypto';
export const createCode=()=>{const s=crypto.randomBytes(4).toString('hex').toUpperCase();return `IC-${s.slice(0,4)}-${s.slice(4)}`;};
export const hashCode=c=>crypto.createHash('sha256').update(c.trim().toUpperCase()).digest('hex');
