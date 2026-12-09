import type { ZodType } from 'zod'

export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? 'http://127.0.0.1:8000/api/v1').replace(/\/$/, '')

export type Paginado<T> = {
  count: number
  next: string | null
  previous: string | null
  results: T[]
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public detalle: unknown,
  ) {
    super(
      typeof detalle === 'object' && detalle !== null && 'detail' in detalle
        ? String((detalle as { detail: unknown }).detail)
        : `Error ${status} al llamar a la API`,
    )
    this.name = 'ApiError'
  }
}

type Opciones = Omit<RequestInit, 'body'> & {
  /** Objeto que se envía como JSON. */
  json?: unknown
  /** Parámetros de query; se omiten los undefined/null/''. */
  params?: Record<string, string | number | boolean | null | undefined>
  /** Esquema zod para validar la respuesta. */
  esquema?: ZodType
  /** Token JWT, si la ruta lo requiere. */
  token?: string
}

function construirUrl(ruta: string, params?: Opciones['params']) {
  const url = new URL(`${API_URL}/${ruta.replace(/^\//, '')}`)
  for (const [k, v] of Object.entries(params ?? {})) {
    if (v !== undefined && v !== null && v !== '') url.searchParams.set(k, String(v))
  }
  return url.toString()
}

/** Cliente fetch para DRF: JSON, errores tipados y validación opcional con zod. */
export async function api<T = unknown>(ruta: string, { json, params, esquema, token, headers, ...init }: Opciones = {}): Promise<T> {
  const res = await fetch(construirUrl(ruta, params), {
    ...init,
    headers: {
      Accept: 'application/json',
      ...(json !== undefined && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
    body: json !== undefined ? JSON.stringify(json) : undefined,
  })

  const cuerpo = res.status === 204 ? null : await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, cuerpo)
  return (esquema ? esquema.parse(cuerpo) : cuerpo) as T
}
