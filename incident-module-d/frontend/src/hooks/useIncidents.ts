import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../utils/api";

export const useIncidents = (filters = {}) => {
  return useQuery({
    queryKey: ["incidents", filters],
    queryFn: async () => {
      const params = new URLSearchParams(filters as any);
      const { data } = await api.get(`/incidents?${params.toString()}`);
      return data;
    },
  });
};

export const useIncident = (id: string) => {
  return useQuery({
    queryKey: ["incident", id],
    queryFn: async () => {
      const { data } = await api.get(`/incidents/${id}`);
      return data;
    },
    enabled: !!id,
  });
};

export const useUpdateIncident = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: any }) => {
      const { data } = await api.put(`/incidents/${id}`, updates);
      return data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["incidents"] });
      queryClient.invalidateQueries({ queryKey: ["incident", data._id] });
    },
  });
};
