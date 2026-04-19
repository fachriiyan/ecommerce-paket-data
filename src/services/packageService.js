// src/services/packageService.js
const BASE_URL = "http://localhost:3001";

export const packageService = {
  getPackages: async (page = 1, limit = 4, provider = "", maxPrice = "", minQuota = "") => {
    try {
      let url = `${BASE_URL}/packages?_page=${page}&_per_page=${limit}`;
      
      if (provider) url += `&provider=${provider}`;
      
      // Filter harga: price <= maxPrice
      if (maxPrice) url += `&price_lte=${maxPrice}`;
      
      // Filter kuota: quota >= minQuota
      if (minQuota) url += `&quota_gte=${minQuota}`;

      const response = await fetch(url);
      const result = await response.json();

      return {
        data: result.data || [],
        total: result.items || 0
      };
    } catch (error) {
      return { data: [], total: 0 };
    }
  }
};