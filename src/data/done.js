// علامة «تم ✓» بتظهر بس لما التنفيذ يحصل فعلًا — الدالة دي بتتنادى من مكان التنفيذ نفسه
export const showDone = () => window.dispatchEvent(new Event("hadiya-done"));
