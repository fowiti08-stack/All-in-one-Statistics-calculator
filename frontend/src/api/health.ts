import { apiRequest } from './client'

export type HealthResponse = {
  status: string
  engineVersion: string
}

export function getHealth(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>('/api/v1/health')
}
