import request from '@/utils/request'

export function getInsitutionList(params) {
    return request({
        url: '/system/agency/agencyList',
        method: 'get',
        params: params
    })
}

export function changeInsitutionPublic(data) {
    return request({
        url: '/system/agency/changePublic',
        method: 'post',
        data: data
    })
}

export function getInstitutionDetail(params) {
    return request({
        url: '/system/agency/getAgencyById',
        method: 'get',
        params: params
    })
}
