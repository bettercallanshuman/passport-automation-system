export const validEmail=v=>/^\S+@\S+\.\S+$/.test(v);
export const validMobile=v=>/^(\+91[- ]?)?[6-9]\d{9}$/.test(v.replace(/\s/g,''));
