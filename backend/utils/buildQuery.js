// utils/buildQuery.js
export const buildQuery = (queryParams, allowedFilters = []) => {
  const query = {};

  allowedFilters.forEach((field) => {
    if (queryParams[field]) {
      query[field] = queryParams[field];
    }
  });

  return query;
};
