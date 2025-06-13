import request from '@/utils/request'


export function getQualification(params) {
    return request({
        url: '/company/certificate/list',
        method: 'get',
        params: params
    })
}

export function addQualification(data) {
    return request({
        url: '/company/certificate/insert',
        method: 'post',
        data: data
    })
}

export function editQualification(params) {
    return request({
        url: `/company/certificate/update`,
        method: 'post',
        data: params
    })
}

export function delQualification(data) {
    return request({
        url: `/company/certificate/deleted?companyCertificateId=${data}`,
        method: 'get'
    })
}


