import request from "@/utils/request";

export function getRiskControl(params) {
    return request({
        url: '/composite/risk/manage/list',
        method: 'get',
        params: params
    })
}
export function getRiskControlAll(params) {
    return request({
        url: '/composite/risk/manage/listAll',
        method: 'get',
        params: params
    })
}

export function addRiskControl(data) {
    return request({
        url: '/composite/risk/manage/insert',
        method: 'post',
        data: data
    })
}

export function editRiskControl(params) {
    return request({
        url: `/composite/risk/manage/update`,
        method: 'post',
        data: params
    })
}

export function delRiskControl(data) {
    return request({
        url: `/composite/risk/manage/deleted?riskManageId=${data}`,
        method: 'get'
    })
}

//监视记录
export function getMonitorRecord(params) {
    return request({
        url: '/composite/risk/monitor/list',
        method: 'get',
        params: params
    })
}

export function addMonitorRecord(data) {
    return request({
        url: '/composite/risk/monitor/insert',
        method: 'post',
        data: data
    })
}

export function editMonitorRecord(params) {
    return request({
        url: `/composite/risk/monitor/update`,
        method: 'post',
        data: params
    })
}

export function delMonitorRecord(data) {
    return request({
        url: `/composite/risk/monitor/deleted?riskMonitorId=${data}`,
        method: 'get'
    })
}
