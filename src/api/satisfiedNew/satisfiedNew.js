import request from "@/utils/request";

//在研项目
export function getResearch(params) {
    return request({
        url: '/internal/audit/research/list',
        method: 'get',
        params: params
    })
}

export function addResearch(data) {
    return request({
        url: '/internal/audit/research/insert',
        method: 'post',
        data: data
    })
}

export function editResearch(params) {
    return request({
        url: `/internal/audit/research/update`,
        method: 'post',
        data: params
    })
}

export function delResearch(data) {
    return request({
        url: `/internal/audit/research/deleted?researchId=${data}`,
        method: 'get'
    })
}


//交付项目
export function getDelivery(params) {
    return request({
        url: '/internal/audit/delivery/list',
        method: 'get',
        params: params
    })
}

export function addDelivery(data) {
    return request({
        url: '/internal/audit/delivery/insert',
        method: 'post',
        data: data
    })
}

export function editDelivery(params) {
    return request({
        url: `/internal/audit/delivery/update`,
        method: 'post',
        data: params
    })
}

export function delDelivery(data) {
    return request({
        url: `/internal/audit/delivery/deleted?deliveryId=${data}`,
        method: 'get'
    })
}

//年度报告
export function getReport(params) {
    return request({
        url: '/internal/audit/annual/list',
        method: 'get',
        params: params
    })
}

export function addReport(data) {
    return request({
        url: '/internal/audit/annual/insert',
        method: 'post',
        data: data
    })
}

export function editReport(params) {
    return request({
        url: `/internal/audit/annual/update`,
        method: 'post',
        data: params
    })
}

export function delReport(data) {
    return request({
        url: `/internal/audit/annual/deleted?annualId=${data}`,
        method: 'get'
    })
}


