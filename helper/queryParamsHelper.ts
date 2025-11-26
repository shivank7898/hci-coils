/**
 * Builds query string from params object, filtering out undefined/null values
 * @param params - Object with key-value pairs for query parameters
 * @returns URLSearchParams object
 */
export const buildQueryParams = (params: Record<string, any>): URLSearchParams => {
    const queryParams = new URLSearchParams();
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        queryParams.append(key, String(value));
      }
    });
    
    return queryParams;
  };
  
  /**
   * Builds query string and returns as string
   * @param params - Object with key-value pairs for query parameters
   * @returns Query string (e.g., "action=get_all&page=1")
   */
  export const buildQueryString = (params: Record<string, any>): string => {
    return buildQueryParams(params).toString();
  };