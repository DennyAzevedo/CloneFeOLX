// Une classes condicionais em uma unica string, ignorando valores vazios.
export const cn = (...classes) => classes.filter(Boolean).join(' ');
