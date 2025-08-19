import request from "@/utils/request";

//采购申请
export function getApply(params) {
    return request({
        url: '/purchase/audit/apply/list',
        method: 'get',
        params: params
    })
}

export function addApply(data) {
    return request({
        url: '/purchase/audit/apply/insert',
        method: 'post',
        data: data
    })
}

export function editApply(params) {
    return request({
        url: `/purchase/audit/apply/update`,
        method: 'post',
        data: params
    })
}

export function delApply(data) {
    return request({
        url: `/purchase/audit/apply/deleted?applyId=${data}`,
        method: 'get'
    })
}

//采购合同
export function getContract(params) {
    return request({
        url: '/purchase/audit/contract/list',
        method: 'get',
        params: params
    })
}

export function addContract(data) {
    return request({
        url: '/purchase/audit/contract/insert',
        method: 'post',
        data: data
    })
}

export function editContract(params) {
    return request({
        url: `/purchase/audit/contract/update`,
        method: 'post',
        data: params
    })
}

export function delContract(data) {
    return request({
        url: `purchase/audit/contract/deleted?contractId=${data}`,
        method: 'get'
    })
}

//检验规范
export function getStandard(params) {
    return request({
        url: '/purchase/audit/specification/list',
        method: 'get',
        params: params
    })
}

export function addStandard(data) {
    return request({
        url: '/purchase/audit/specification/insert',
        method: 'post',
        data: data
    })
}

export function editStandard(params) {
    return request({
        url: `/purchase/audit/specification/update`,
        method: 'post',
        data: params
    })
}

export function delStandard(data) {
    return request({
        url: `/purchase/audit/specification/deleted?specificationId=${data}`,
        method: 'get'
    })
}

//检验记录
export function getRecord(params) {
    return request({
        url: '/purchase/audit/record/list',
        method: 'get',
        params: params
    })
}

export function addRecord(data) {
    return request({
        url: '/purchase/audit/record/insert',
        method: 'post',
        data: data
    })
}

export function editRecord(params) {
    return request({
        url: `/purchase/audit/record/update`,
        method: 'post',
        data: params
    })
}

export function delRecord(data) {
    return request({
        url: `/purchase/audit/record/deleted?recordId=${data}`,
        method: 'get'
    })
}
