
export function getPageFromQueryParams(queryParams) {
  const queryPage = queryParams.get('page');
  return queryPage ? Number(queryPage) : 1;
}
