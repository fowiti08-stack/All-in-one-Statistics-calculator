import { apiRequest } from './client'

export type HealthResponse = {
  status: string
  engineVersion: string
}

let healthRequest: Promise<HealthResponse> | null = null

export function getHealth(): Promise<HealthResponse> {
  healthRequest ??= apiRequest<HealthResponse>('/api/v1/health')
  return healthRequest
}

export function resetHealthCache(): void {
  healthRequest = null
}
