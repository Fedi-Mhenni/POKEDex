function lirePagination(query) {
  const page = Number(query.page ?? 1);
  const limite = Number(query.limite ?? 50);

  // refuser les valeurs interdites
  if (!Number.isInteger(page) || !Number.isInteger(limite)) return null;
  if (page < 1 || limite < 1 || limite > 100) return null;

  const offset = (page - 1) * limite;
  return { page, limite, offset };
}

module.exports = { lirePagination };