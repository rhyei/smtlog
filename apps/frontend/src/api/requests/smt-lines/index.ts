import type {
  ApiRequest,
  ApiResponse,
  CreateSMTLineData,
  DeleteSMTLineData,
  GetSMTLinesData,
  GetSMTLinesSummaryData,
  SMTLineDTO,
} from '@/api'
import { $api } from '@/api'

export type GetSMTLinesResponse = ApiResponse<{ smtLines: SMTLineDTO[]; meta: { total: number } }>
export const getSMTLines: ApiRequest<GetSMTLinesData, GetSMTLinesResponse> = ({ params, config }) =>
  $api.get('smt-lines/me', { searchParams: params as any, ...config }).json()

export type CreateSMTLineResponse = ApiResponse
export const createSMTLine: ApiRequest<CreateSMTLineData, CreateSMTLineResponse> = ({
  params,
  config,
}) => $api.post('smt-lines', { json: params, ...config }).json()

export type DeleteSMTLineResponse = ApiResponse
export const deleteSMTLine: ApiRequest<DeleteSMTLineData, DeleteSMTLineResponse> = ({
  params,
  config,
}) => $api.delete(`smt-lines/${params.id}`, config).json()

export type GetSMTLinesSummaryResponse = ApiResponse<{ donePerShiftPcb: number }>
export const getSMTLinesSummary: ApiRequest<GetSMTLinesSummaryData, GetSMTLinesSummaryResponse> = ({
  params,
  config,
}) =>
  $api
    .get('smt-lines/summary', {
      searchParams: {
        pcb: params.pcb,
        side: params.side,
        dateRangeFrom: new Date(params.dateRangeFrom).toISOString(),
        dateRangeTo: new Date(params.dateRangeTo).toISOString(),
      },
      ...config,
    })
    .json()
